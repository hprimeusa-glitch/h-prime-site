'use client';

import { useEffect } from 'react';
import { measureLead } from '@/lib/oaiq';
import { abTrack, getUid } from '@/lib/ab/client';

// window.dataLayer is declared globally in lib/ab/client.tsx.

export default function ThankYouTracker() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'thank_you' });
    measureLead();
    // A/B lead: the Workiz form is a cross-origin iframe, so the redirect to this page is the
    // only submit signal. Count it once per visitor per browser session: a reload, Back or a
    // second visit to this page in the same tab must not add leads.
    try {
      const key = `ab_lead_ty:${getUid() ?? ''}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        abTrack('lead');
      }
    } catch {
      /* sessionStorage blocked: skip the A/B lead rather than risk duplicates */
    }
  }, []);

  return null;
}
