import { SITE, sameAs } from '@/config/site';
import type { Lang } from '@/i18n/utils';
import { lp } from '@/i18n/utils';

/** Absolute URL helper (uses `site` from astro.config.mjs). */
export const abs = (path: string, site: URL | string) => new URL(path, site).toString();

export const BUSINESS_ID = (site: URL | string) => abs('/#business', site);

const DAY_NAMES: Record<string, string> = {
  Su: 'Sunday',
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
};

/** Full LocalBusiness entity — MotorcycleRepair + MotorcycleDealer (recondition sales). */
export function businessLD(lang: Lang, site: URL | string) {
  const a = SITE.address;
  const { days, opens, closes } = SITE.hours;
  return {
    '@context': 'https://schema.org',
    '@type': ['MotorcycleRepair', 'MotorcycleDealer'],
    '@id': BUSINESS_ID(site),
    name: SITE.name,
    alternateName: [SITE.shortName, SITE.nameNe],
    url: abs(lp(lang, '/'), site),
    image: abs('/og-image.jpg', site),
    logo: abs('/logo.png', site),
    telephone: SITE.phone,
    ...(SITE.email ? { email: SITE.email } : {}),
    priceRange: SITE.priceRange,
    currenciesAccepted: 'NPR',
    paymentAccepted: 'Cash, Bank transfer, eSewa, Khalti, Fonepay',
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: `${a.district}, ${a.region}`,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    openingHours: `${days[0]}-${days[days.length - 1]} ${opens}-${closes}`,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days.map((d) => DAY_NAMES[d]),
        opens,
        closes,
      },
    ],
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    brand: SITE.brands.map((name) => ({ '@type': 'Brand', name })),
    knowsLanguage: ['ne', 'en', 'hi'],
    foundingDate: String(SITE.foundedYear),
    sameAs: sameAs(),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        contactType: 'customer service',
        availableLanguage: ['Nepali', 'English', 'Hindi'],
        areaServed: 'NP',
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLD(crumbs: Crumb[], site: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path, site),
    })),
  };
}

export function serviceLD(
  o: { name: string; description: string; serviceType: string; url: string; priceFrom: number; lang: Lang },
  site: URL | string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: o.name,
    description: o.description,
    serviceType: o.serviceType,
    url: o.url,
    inLanguage: o.lang === 'ne' ? 'ne-NP' : 'en',
    provider: { '@id': BUSINESS_ID(site) },
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'NPR',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: o.priceFrom, priceCurrency: 'NPR' },
      availability: 'https://schema.org/InStock',
    },
  };
}

export function productLD(
  o: {
    name: string;
    description: string;
    image: string;
    url: string;
    brand: string;
    year: number;
    km: number;
    price: number;
    color?: string;
    cc?: number;
    status: 'available' | 'reserved' | 'sold';
  },
  site: URL | string,
) {
  const availability = {
    available: 'https://schema.org/InStock',
    reserved: 'https://schema.org/LimitedAvailability',
    sold: 'https://schema.org/SoldOut',
  }[o.status];
  return {
    '@context': 'https://schema.org',
    '@type': ['Product', 'Motorcycle'],
    name: o.name,
    description: o.description,
    image: o.image,
    url: o.url,
    brand: { '@type': 'Brand', name: o.brand },
    itemCondition: 'https://schema.org/UsedCondition',
    vehicleModelDate: String(o.year),
    mileageFromOdometer: { '@type': 'QuantitativeValue', value: o.km, unitCode: 'KMT' },
    ...(o.color ? { color: o.color } : {}),
    ...(o.cc ? { vehicleEngine: { '@type': 'EngineSpecification', engineDisplacement: { '@type': 'QuantitativeValue', value: o.cc, unitCode: 'CMQ' } } } : {}),
    offers: {
      '@type': 'Offer',
      price: o.price,
      priceCurrency: 'NPR',
      availability,
      itemCondition: 'https://schema.org/UsedCondition',
      url: o.url,
      seller: { '@id': BUSINESS_ID(site) },
    },
  };
}

export function faqLD(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
