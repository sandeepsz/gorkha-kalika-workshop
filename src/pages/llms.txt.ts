import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, YEARS_IN_BUSINESS } from '@/config/site';
import { services } from '@/data/services';
import { faqs } from '@/data/faq';
import { getProprietor } from '@/data/cms';

/** /llms.txt — a plain-Markdown summary for AI assistants (https://llmstxt.org). */
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const a = SITE.address;
  const owner = getProprietor('en');
  const bikes = (await getCollection('bikes')).filter((b) => b.data.status === 'available');
  const body = `# ${SITE.name}

> Motorcycle and scooter repair workshop and recondition (second-hand) bike dealer in Nayabazar, Pokhara, Kaski, Gandaki Province, Nepal. In business for ${YEARS_IN_BUSINESS}+ years (since ${SITE.foundedYear}). Nepali name: ${SITE.nameNe}.

## Contact & location
${owner ? `- Proprietor: ${owner.name}\n` : ''}- Address: ${a.street}, ${a.locality}, ${a.district}, ${a.region}, ${a.countryName}
- Landmark: about 300 m uphill from Prithvi Chowk, directly opposite CIT
- Phone: ${SITE.phone}
- WhatsApp: +${SITE.whatsapp}
- Viber: ${SITE.viber}
- Opening hours: Sunday–Friday 07:00–19:00 (Nepal Time); closed Saturday
- Coordinates: ${SITE.geo.lat}, ${SITE.geo.lng}
- Google Maps: ${SITE.directionsUrl}
- Price range: ${SITE.priceRange}
- Payment: cash, bank transfer, eSewa, Khalti, Fonepay QR
- Languages: Nepali, English, Hindi

## Services
${services.map((s) => `- [${s.en.name}](${u(`/en/services/${s.slug}/`)}): ${s.en.short} From NPR ${s.priceFrom.toLocaleString('en-IN')}.`).join('\n')}
- Recondition bikes for sale: ${u('/en/recondition-bikes/')}
- We buy used bikes and scooters in any condition: ${u('/en/sell-your-bike/')}

## Brands serviced
${SITE.brands.join(', ')}

## Recondition bikes currently available
${bikes.map((b) => `- [${b.data.title}](${u(`/en/recondition-bikes/${b.id}/`)}): ${b.data.km.toLocaleString('en-IN')} km, NPR ${b.data.price.toLocaleString('en-IN')}`).join('\n') || '- Ask on WhatsApp for the current list.'}

## Frequently asked questions
${faqs.en.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
- [Home (English)](${u('/en/')}) · [गृहपृष्ठ (नेपाली)](${u('/ne/')})
- [Services](${u('/en/services/')})
- [About](${u('/en/about/')})
- [Contact](${u('/en/contact/')})
- [FAQ](${u('/en/faq/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
