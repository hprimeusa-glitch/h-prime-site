/**
 * Real "last significant change" dates for the sitemaps.
 *
 * Until 2026-10-06 every <lastmod> carried the request time, and Google ignores a
 * lastmod that is always "now". The dates below are the day a page's content actually
 * changed. TEMPLATE_LAST_MODIFIED is the last change that touched every page
 * (2026-09-20: real reviews, live rating, unverified claims removed). Bump it only for a site-wide content change, not for footer or
 * metadata tweaks; add a page here when its body is rewritten.
 *
 * Blog posts are not listed here: their <lastmod> comes from the post's own
 * frontmatter (updatedDate, else publishedDate), see lib/blog.ts. '/blog' below is
 * the date of the listing page itself, used only while it has no newer post.
 */
export const TEMPLATE_LAST_MODIFIED = '2026-09-20';

const PAGE_LAST_MODIFIED: Record<string, string> = {
  '/blog': '2026-11-10',
  '/brands/thermador-repair': '2026-11-10', // back on the standard brand template
  '/brands/whirlpool-repair': '2026-09-21',
  '/brands/lg-repair': '2026-09-21',
  '/brands/ge-repair': '2026-09-21',
  '/brands/bosch-repair': '2026-09-21',
  '/brands/wolf-repair': '2026-09-28',
  '/brands/sub-zero-repair': '2026-09-28',
  '/brands/electrolux-repair': '2026-10-12',
  '/brands/fisher-paykel-repair': '2026-10-12',
  '/brands/hotpoint-repair': '2026-10-12',
  '/brands/frigidaire-repair': '2026-10-19',
  '/brands/jennair-repair': '2026-10-19',
  '/brands/samsung-repair': '2026-10-19',
  '/services/dryer-repair': '2026-10-26',
  '/services/freezer-repair': '2026-10-26',
  '/services/cooktop-repair': '2026-10-26',
  '/services/microwave-repair': '2026-10-26',
  '/services/gas-dryer-repair': '2026-11-02',
  '/services/wine-cooler-repair': '2026-11-02',
  '/services/ice-machine-repair': '2026-11-28',
  '/services/garbage-disposal-repair-denver': '2026-12-07', // hub moved to a new URL key
  '/services/dishwasher-repair-denver': '2026-12-23', // hub moved to a new URL key
  '/services/oven-repair': '2026-12-07',
};

/** Date for one pathname: the page's own rewrite date if it is newer than the template. */
export function lastModifiedFor(pathname: string): string {
  const key = pathname.replace(/\/+$/, '') || '/';
  const page = PAGE_LAST_MODIFIED[key];
  return page && page > TEMPLATE_LAST_MODIFIED ? page : TEMPLATE_LAST_MODIFIED;
}

/** Newest date across the site, used by the sitemap index. */
export function latestLastModified(): string {
  return Object.values(PAGE_LAST_MODIFIED).reduce(
    (latest, d) => (d > latest ? d : latest),
    TEMPLATE_LAST_MODIFIED
  );
}
