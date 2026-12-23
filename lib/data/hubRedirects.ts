/**
 * City x service pages that 301 to their service hub.
 *
 * 2026-11-28: of the five indexable Denver combos, the two with no AI impressions in
 * Search Console over 3 months (scripts/gsc-genai/genai_stats.py --url) go to the hub.
 * The three with AI impressions stay as pages: wine-cooler, vent-hood, ice-machine.
 *
 * Consumers: next.config.ts turns this list into permanent redirects,
 * app/sitemap-phase2.xml drops the sources from the sitemap, and
 * scripts/seo-content-pipeline/index_allowlist.py keeps them out of the generated
 * allowlist (Search Console keeps reporting a redirected URL for a while).
 *
 * The geo rewrite in middleware.ts (ad traffic on /services/<x>?utm_source=google&utm_medium=cpc)
 * rewrites internally to /cities/<city>/services/<x> and is not affected: redirects only
 * apply to the URL the browser requested.
 */
export const HUB_REDIRECTS: { source: string; destination: string }[] = [
  { source: '/cities/denver/services/dishwasher-repair', destination: '/services/dishwasher-repair-denver' },
  { source: '/cities/denver/services/gas-dryer-repair', destination: '/services/gas-dryer-repair' },
];

const SOURCES = new Set(HUB_REDIRECTS.map((r) => r.source));

/** True when the path 301s to a hub and must not appear in a sitemap. */
export function isRedirectedToHub(pathname: string): boolean {
  return SOURCES.has(pathname.replace(/\/+$/, ''));
}
