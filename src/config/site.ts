/**
 * Single source of truth for business details (NAP = Name, Address, Phone).
 * Every page, the footer, JSON-LD and llms.txt read from here — edit once, updates everywhere.
 *
 * Phone / WhatsApp / Viber numbers are edited in the CMS ("Contact numbers") → src/data/cms/contact.json.
 */
import contactJson from '@/data/cms/contact.json';

/**
 * Accepts what people naturally type: "9821567447", "982-1567447", "+977 9821567447", "061-531234".
 * Returns the national number without leading 0 (e.g. "9821567447" or "61531234").
 */
function nationalNumber(raw: unknown, field: string, mobileOnly: boolean): string {
  const digits = String(raw ?? '').replace(/[^0-9]/g, '').replace(/^977/, '').replace(/^0+/, '');
  const ok = mobileOnly ? /^9\d{9}$/.test(digits) : /^(9\d{9}|[1-8]\d{6,8})$/.test(digits);
  if (!ok) {
    throw new Error(
      `[cms] src/data/cms/contact.json → "${field}" = "${raw}" is not a valid Nepali ${mobileOnly ? 'mobile number (10 digits starting with 9, e.g. 9821567447)' : 'phone number (mobile like 9821567447 or landline like 061-531234)'}.`,
    );
  }
  return digits;
}
const PHONE = nationalNumber(contactJson.phone, 'phone', false);
const WHATSAPP = nationalNumber(contactJson.whatsapp || contactJson.phone, 'whatsapp', true);
const VIBER = nationalNumber(contactJson.viber || contactJson.whatsapp || contactJson.phone, 'viber', true);
/** "9821567447" → "+977-9821567447"; landline "61531234" → "+977-61-531234" */
const intl = (n: string) => (n.startsWith('9') ? `+977-${n}` : `+977-${n.slice(0, 2)}-${n.slice(2)}`);
/** How the number is written locally: mobile "9821567447", landline "061-531234" */
const local = (n: string) => (n.startsWith('9') ? n : `0${n.slice(0, 2)}-${n.slice(2)}`);

export const SITE = {
  name: 'Gorkha Kalika Workshop and Recondition House',
  shortName: 'Gorkha Kalika Workshop',
  nameNe: 'गोरखा कालिका वर्कसप एण्ड रिकन्डिसन हाउस',
  foundedYear: 2010, // TODO(owner): replace with the real year the workshop opened
  /** "+977-9821567447" — used in the footer, JSON-LD and llms.txt */
  phone: intl(PHONE),
  /** Local style for body text, e.g. "9821567447" */
  phoneLocal: local(PHONE),
  phoneHref: `tel:+977${PHONE}`,
  /** wa.me format: country code + number, digits only */
  whatsapp: `977${WHATSAPP}`,
  whatsappLocal: WHATSAPP,
  viber: `+977${VIBER}`,
  viberLocal: VIBER,
  email: '', // optional — leave empty if none
  address: {
    street: 'Nayabazar (300 m above Prithvi Chowk, opposite CIT)',
    streetNe: 'नयाँबजार (पृथ्वीचोकभन्दा ३०० मिटर माथि, CIT अगाडि)',
    locality: 'Pokhara',
    localityNe: 'पोखरा',
    district: 'Kaski',
    districtNe: 'कास्की',
    region: 'Gandaki Province',
    regionNe: 'गण्डकी प्रदेश',
    postalCode: '33700',
    country: 'NP',
    countryName: 'Nepal',
    countryNameNe: 'नेपाल',
  },
  geo: { lat: 28.212082, lng: 83.987279 },
  mapsUrl: 'https://www.google.com/maps/place/28%C2%B012\'43.5%22N+83%C2%B059\'14.2%22E/@28.212082,83.9846987,917m/data=!3m2!1e3!4b1!4m10!1m5!8m4!1e4!2s115044120850737025956!3m1!1e1!3m3!8m2!3d28.212082!4d83.987279',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=28.212082,83.987279',
  mapEmbedUrl: 'https://maps.google.com/maps?q=28.212082,83.987279&z=17&output=embed',
  /**
   * Opening hours — TODO(owner): confirm. Days use schema.org two-letter codes.
   */
  hours: {
    days: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'] as const,
    opens: '07:00',
    closes: '19:00',
    closedDays: ['Sa'] as const,
  },
  priceRange: 'NPR 500 - NPR 450000',
  /** Leave a value empty ('') to hide it from the footer and JSON-LD sameAs. */
  social: {
    facebook: '', // TODO(owner): e.g. https://www.facebook.com/gorkhakalikaworkshop
    tiktok: '', // TODO(owner): e.g. https://www.tiktok.com/@gorkhakalikaworkshop
    googleBusiness: 'https://www.google.com/maps/place/28%C2%B012\'43.5%22N+83%C2%B059\'14.2%22E/@28.212082,83.987279,17z',
  },
  brands: ['Honda', 'Bajaj', 'Pulsar', 'TVS', 'Yamaha', 'Hero', 'Royal Enfield', 'Suzuki'] as const,
  areaServed: ['Pokhara', 'Kaski', 'Gandaki Province'] as const,
} as const;

export const YEARS_IN_BUSINESS = new Date().getFullYear() - SITE.foundedYear;

export const sameAs = (): string[] =>
  (Object.values(SITE.social) as string[]).filter(Boolean);

export type BookingFields = { name?: string; bike?: string; problem?: string };

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const viberLink = `viber://chat?number=${encodeURIComponent(SITE.viber)}`;
