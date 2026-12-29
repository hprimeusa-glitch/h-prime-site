// Captures the ads campaign of the visit and maps it to a short code,
// so a lead shows which campaign it came from.

const STORAGE_KEY = 'hp_ads_campaign';

// utm_campaign value ({campaignid} or {_campaign}) → campaign code.
// Codes match the lead-tracking sheet: PMAX / GARD / BSRD / BSRD-N / TR-DM / GER-DM.
const CAMPAIGN_TO_AD_GROUP: Record<string, string> = {
  '23624394945': 'GARD',
  '24393908323': 'GARD', // AI Max experiment trial of 23624394945 (2026-10-24 to 2026-11-20)
  '23629853246': 'BSRD',
  '23952499632': 'BSRD-N',
  '23744418940': 'PMAX',
  '23738369681': 'TR-DM',
  '23742990874': 'GER-DM',
  '24095002203': 'FORT-WORTH',
  'chatgpt_denver_test': 'CHATGPT',
};

// Call on every navigation: remembers the ads campaign for the session,
// so the booking form is attributed even if the user browses around first.
export function captureUtm(search: string): void {
  try {
    const params = new URLSearchParams(search);
    // google = Google Ads, chatgpt = ChatGPT Ads (OpenAI) test campaign
    if (!['google', 'chatgpt'].includes(params.get('utm_source') ?? '') || params.get('utm_medium') !== 'cpc') return;
    const campaign = params.get('utm_campaign');
    if (campaign) sessionStorage.setItem(STORAGE_KEY, campaign);
  } catch {
    // sessionStorage unavailable (privacy mode) — the lead goes without a code
  }
}

/** Short campaign code for the lead message, e.g. GARD; null when the visit is not from ads. */
export function getCampaignCode(): string | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? CAMPAIGN_TO_AD_GROUP[stored] ?? null : null;
  } catch {
    return null;
  }
}
