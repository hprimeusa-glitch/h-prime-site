import Link from 'next/link';
import { allowlistPaths, isIndexable } from '@/lib/data/indexAllowlist';
import { appliances, comboSegmentForHub } from '@/lib/data/appliances';
import { brands } from '@/lib/data/brands';
import { cities } from '@/lib/data/cities';

/**
 * Links an indexable hub to the indexable pages that belong under it.
 *
 * The allowlist keeps some deep pages (city x service, brand x service) indexable
 * while their natural parents render `noindex, follow`. Google stops recrawling
 * long-standing noindex pages, so links that live only there stop passing. Each
 * kept page therefore gets a link from an indexable hub: the service, brand or
 * city page it belongs to, or /service-areas for city pages. The list follows the
 * generated allowlist, so it updates on every allowlist run.
 *
 * A second group gives each kept page a second indexable source: a service hub
 * also lists the kept pages of its closely related services (RELATED_SERVICES),
 * and a city hub lists the other indexable city hubs.
 */

/** Service hub combo segment -> related services whose kept pages it also links. */
const RELATED_SERVICES: Record<string, string[]> = {
  'gas-dryer-repair': ['dryer-repair'],
  'cooktop-repair': ['vent-hood-repair'],
  'refrigerator-repair': ['wine-cooler-repair'],
};

const applianceName = (slug: string) =>
  appliances.find((a) => `${a.slug}-repair` === slug)?.name ?? humanize(slug.replace(/-repair$/, ''));
const brandName = (slug: string) =>
  brands.find((b) => `${b.slug}-repair` === slug)?.name ?? humanize(slug.replace(/-repair$/, ''));
const cityName = (slug: string) => cities.find((c) => c.slug === slug)?.name ?? humanize(slug);

function humanize(slug: string) {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function label(path: string): string {
  const m = path.match(/^(?:\/cities\/([^/]+))?(?:\/brands\/([^/]+))?(?:\/services\/([^/]+))?$/);
  if (!m) return path;
  const [, city, brand, service] = m;
  const what = [brand ? brandName(brand) : '', service ? applianceName(service) : ''].filter(Boolean).join(' ');
  const repair = what ? `${what} Repair` : 'Appliance Repair';
  return city ? `${repair} in ${cityName(city)}` : repair;
}

function linksFor(path: string): string[] {
  let re: RegExp | null = null;
  let m: RegExpMatchArray | null;
  if ((m = path.match(/^\/services\/([^/]+)$/))) {
    // A moved hub (/services/garbage-disposal-repair-denver) still owns the combos that use
    // the <slug>-repair segment.
    re = new RegExp(`^/(cities/[^/]+/)?(brands/[^/]+/)?services/${comboSegmentForHub(m[1])}$`);
  } else if ((m = path.match(/^\/brands\/([^/]+)$/))) {
    re = new RegExp(`^/(cities/[^/]+/)?brands/${m[1]}(/services/[^/]+)?$`);
  } else if ((m = path.match(/^\/cities\/([^/]+)$/))) {
    re = new RegExp(`^/cities/${m[1]}/.+$`);
  } else if (path === '/service-areas') {
    re = /^\/cities\/[^/]+$/;
  }
  if (!re) return [];
  return allowlistPaths.filter((p) => p !== path && re!.test(p)).sort();
}

function relatedFor(path: string): { heading: string; links: string[] } | null {
  let m: RegExpMatchArray | null;
  if ((m = path.match(/^\/services\/([^/]+)$/))) {
    const segments = RELATED_SERVICES[comboSegmentForHub(m[1])] ?? [];
    if (segments.length === 0) return null;
    const re = new RegExp(`^/(cities/[^/]+/)?(brands/[^/]+/)?services/(${segments.join('|')})$`);
    return { heading: 'Related repair services', links: allowlistPaths.filter((p) => p !== path && re.test(p)).sort() };
  }
  if (/^\/cities\/[^/]+$/.test(path)) {
    return {
      heading: 'Other cities we serve',
      links: allowlistPaths.filter((p) => p !== path && /^\/cities\/[^/]+$/.test(p)).sort(),
    };
  }
  return null;
}

function LinkList({ links }: { links: string[] }) {
  return (
    <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-sm">
      {links.map((href) => (
        <li key={href}>
          <Link href={href} className="text-[#1B2A4A] hover:underline">
            {label(href)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function IndexedRelatedLinks({ path, title }: { path: string; title?: string }) {
  if (!isIndexable(path)) return null;
  const links = linksFor(path);
  const related = relatedFor(path);
  const relatedLinks = (related?.links ?? []).filter((p) => !links.includes(p));
  if (links.length === 0 && relatedLinks.length === 0) return null;
  return (
    <section className="py-10 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-5xl">
        {links.length > 0 && (
          <>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">{title ?? 'Related pages'}</h2>
            <LinkList links={links} />
          </>
        )}
        {relatedLinks.length > 0 && related && (
          <>
            {links.length > 0 ? (
              <h3 className="text-lg font-semibold text-gray-900 mt-8 mb-4">{related.heading}</h3>
            ) : (
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{related.heading}</h2>
            )}
            <LinkList links={relatedLinks} />
          </>
        )}
      </div>
    </section>
  );
}
