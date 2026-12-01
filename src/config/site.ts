/**
 * Single source of truth for business details (NAP = Name, Address, Phone).
 * Every page, the footer, JSON-LD and llms.txt read from here — edit once, updates everywhere.
 */
export const SITE = {
  name: 'Gorkha Kalika Workshop and Recondition House',
  shortName: 'Gorkha Kalika Workshop',
  nameNe: 'गोरखा कालिका वर्कसप एण्ड रिकन्डिसन हाउस',
  foundedYear: 2010, // TODO(owner): replace with the real year the workshop opened
  phone: '+977-9821567447',
  phoneHref: 'tel:+9779821567447',
  whatsapp: '9779821567447', // international format, digits only
  viber: '+9779821567447',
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
