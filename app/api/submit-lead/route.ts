import { NextRequest, NextResponse } from 'next/server';
import { TIME_SLOTS, closedRangeFor, isSlotOpen, isValidDateISO } from '@/lib/booking';

// Checks the lead and hands it to the lead route of the H-Prime gym site, which delivers it
// to the dispatchers' Telegram group and the client's CRM. The bot token and the CRM key
// live in that project only, so this site needs no secrets.
const LEAD_SERVICE_URL =
  process.env.LEAD_SERVICE_URL || 'https://www.hprime-gym.com/api/submit-lead';
const LEAD_SERVICE_TIMEOUT_MS = 15_000;

const text = (value: unknown, max = 500): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const name = text(data.name, 120);
    const phone = text(data.phone, 30);
    const email = text(data.email, 200);
    if (!name || phone.replace(/\D/g, '').length < 10 || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // A window that has already started, a weekend or a holiday is refused here too:
    // a tab can stay open for hours and its own check goes stale.
    const preferredDate = text(data.preferredDate, 10);
    const preferredTimeSlot = text(data.preferredTimeSlot, 30);
    if (isValidDateISO(preferredDate)) {
      if (closedRangeFor(preferredDate)) {
        return NextResponse.json({ error: 'slot_closed', reason: 'day_closed' }, { status: 409 });
      }
      if (TIME_SLOTS.includes(preferredTimeSlot) && !isSlotOpen(preferredDate, preferredTimeSlot)) {
        return NextResponse.json({ error: 'slot_closed', reason: 'closed' }, { status: 409 });
      }
    }

    const attribution: Record<string, string> = {};
    for (const [key, value] of Object.entries(data.attribution ?? {})) {
      if (text(value)) attribution[key] = text(value);
    }
    // "GARD (23624394945)": the code dispatchers know plus the Google Ads campaign id.
    const code = text(data.campaignCode, 30);
    if (code && attribution.utm_campaign) {
      attribution.utm_campaign = `${code} (${attribution.utm_campaign})`;
    }

    // Preview deployments never create real leads.
    if (process.env.VERCEL_ENV === 'preview') {
      return NextResponse.json({ success: true, message: 'Preview: lead not sent' });
    }

    const page = text(data.submission_page, 1000) || '/';
    const res = await fetch(LEAD_SERVICE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        site: 'denver-appliance',
        name,
        phone,
        email,
        street: text(data.street),
        apartment: text(data.apartment),
        city: text(data.city),
        zipCode: text(data.zipCode, 10),
        equipment: text(data.appliance, 1000),
        preferredDate,
        preferredTimeSlot,
        attribution,
        submission_page: `https://www.h-prime-co.com${page.startsWith('/') ? page : `/${page}`}`,
      }),
      signal: AbortSignal.timeout(LEAD_SERVICE_TIMEOUT_MS),
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('[LEAD] delivery failed:', res.status);
      const body = await res.json().catch(() => null);
      return res.status === 409
        ? NextResponse.json(body, { status: 409 })
        : NextResponse.json({ error: 'Notification failed' }, { status: 502 });
    }

    return NextResponse.json({ success: true, message: 'Lead submitted successfully' });
  } catch (error) {
    console.error('[LEAD] submission error:', error instanceof Error ? error.name : 'unknown');
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
