// Edge Middleware for Google Ads Geolocation
// File: /middleware.ts (root of project)
// Purpose: Intercept ad traffic and rewrite URLs to add city-specific path

import { NextRequest, NextResponse } from 'next/server';
import { geolocation } from '@vercel/edge';
import { abApply, abPrepare } from '@/lib/ab/middleware';
import { comboSegmentForHub } from '@/lib/data/appliances';

// Every page runs through here so the A/B cookie (lib/ab) exists on the first request.
// The geo rewrite keeps its original scope: isGeoPath below = the old matcher.
export const config = {
  matcher: [
    '/((?!api/|_next/|keystatic|favicon\\.ico|.*\\.(?:png|jpe?g|gif|webp|avif|svg|ico|txt|xml|json|js|css|map|woff2?|ttf|mp4|webm|pdf)$).*)',
  ],
};

// Paths the geo rewrite ever applied to (the matcher before 2026-11-26).
const isGeoPath = (pathname: string): boolean =>
  pathname === '/services' || pathname.startsWith('/services/') ||
  pathname === '/brands' || pathname.startsWith('/brands/');

// ============================================
// CITY MAPPING (Denver Metro Area - CO)
// ============================================
const CITY_NAME_TO_SLUG: Record<string, string> = {
  // Denver County
  'Denver': 'denver',
  'Cherry Creek': 'cherry-creek',
  'Central Park': 'stapleton',
  'Stapleton': 'stapleton',
  'Lowry': 'lowry',

  // Arapahoe County
  'Aurora': 'aurora',
  'Centennial': 'centennial',
  'Englewood': 'englewood',
  'Littleton': 'littleton',
  'Greenwood Village': 'greenwood-village',
  'Cherry Hills Village': 'cherry-hills-village',
  'Sheridan': 'sheridan',
  'Glendale': 'glendale',
  'Foxfield': 'foxfield',

  // Jefferson County
  'Lakewood': 'lakewood',
  'Arvada': 'arvada',
  'Wheat Ridge': 'wheat-ridge',
  'Golden': 'golden',
  'Morrison': 'morrison',
  'Ken Caryl': 'ken-caryl',

  // Adams County
  'Westminster': 'westminster',
  'Thornton': 'thornton',
  'Northglenn': 'northglenn',
  'Federal Heights': 'federal-heights',
  'Commerce City': 'commerce-city',

  // Douglas County
  'Castle Rock': 'castle-rock',
  'Highlands Ranch': 'highlands-ranch',
  'Parker': 'parker',
  'Lone Tree': 'lone-tree',
  'Castle Pines': 'castle-pines',
  'Roxborough Park': 'roxborough-park',
  'Columbine Valley': 'columbine-valley',

  // Boulder County
  'Broomfield': 'broomfield',
  // Test cities
  'Tel Aviv': 'tel-aviv',
  'Tel Aviv-Yafo': 'tel-aviv',
  'Holon': 'holon',
  'Limassol': 'limassol',
};

export function middleware(request: NextRequest) {
  const prep = abPrepare(request);
  const init = { request: { headers: prep.requestHeaders } };
  const res = isGeoPath(request.nextUrl.pathname) ? geoMiddleware(request, init) : NextResponse.next(init);
  return abApply(res, prep);
}

type AbInit = { request: { headers: Headers } };

function geoMiddleware(request: NextRequest, init: AbInit): NextResponse {
  const { pathname, searchParams } = request.nextUrl;

  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');

  // If NOT ad traffic → pass through
  if (utmSource !== 'google' || utmMedium !== 'cpc') {
    return NextResponse.next(init);
  }

  const geo = geolocation(request);
  const rawCityName = geo.city;
  const cityName = rawCityName ? decodeURIComponent(rawCityName) : null;

  console.log('[GEO-MIDDLEWARE] Detected location:', {
    city: cityName,
    region: geo.region,
    country: geo.country,
  });

  // Default to Denver if no city detected
  if (!cityName) {
    console.log('[GEO-MIDDLEWARE] No city detected, using Denver as default');
    const url = request.nextUrl.clone();

    if (pathname.match(/^\/services\/.+/)) {
      const servicePath = comboSegmentForHub(pathname.replace('/services/', ''));
      url.pathname = `/cities/denver/services/${servicePath}`;
      return NextResponse.rewrite(url, init);
    }

    return NextResponse.next(init);
  }

  let citySlug = CITY_NAME_TO_SLUG[cityName];

  // Try case-insensitive if not found
  if (!citySlug) {
    const cityNameLower = cityName.toLowerCase();
    const matchedKey = Object.keys(CITY_NAME_TO_SLUG).find(
      key => key.toLowerCase() === cityNameLower
    );
    if (matchedKey) {
      citySlug = CITY_NAME_TO_SLUG[matchedKey];
    }
  }

  // If city not found → use Denver as default
  if (!citySlug) {
    console.log('[GEO-MIDDLEWARE] City not in service area, using Denver as default');
    citySlug = 'denver';
  }

  let newPathname = pathname;

  // Pattern 1: /services/[appliance]-repair → /cities/[city]/services/[appliance]-repair
  // A moved hub (lib/data/appliances.ts hubPathOverrides) maps back to the combo segment:
  // /services/garbage-disposal-repair-denver → /cities/<city>/services/garbage-disposal-repair.
  if (pathname.match(/^\/services\/.+/)) {
    const servicePath = comboSegmentForHub(pathname.replace('/services/', ''));
    newPathname = `/cities/${citySlug}/services/${servicePath}`;
  }

  // Pattern 2: /brands/[brand]/services/[appliance]-repair
  else if (pathname.match(/^\/brands\/[^\/]+\/services\/.+/)) {
    const brandAndService = pathname.replace('/brands/', '');
    const [brand, , ...rest] = brandAndService.split('/');
    const servicePath = rest.join('/');
    newPathname = `/cities/${citySlug}/brands/${brand}/services/${servicePath}`;
  }

  if (newPathname === pathname) {
    return NextResponse.next(init);
  }

  const url = request.nextUrl.clone();
  url.pathname = newPathname;

  console.log('[GEO-MIDDLEWARE] Rewrite:', {
    from: pathname,
    to: newPathname,
    city: cityName,
    slug: citySlug,
  });

  return NextResponse.rewrite(url, init);
}
