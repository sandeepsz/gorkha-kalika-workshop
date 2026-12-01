/**
 * Content edited through the CMS (Pages CMS → see .pages.yml) or by hand in src/data/cms/*.json.
 * Every file is validated at build time: a mistake stops the build with a message naming the field,
 * instead of publishing a broken page.
 */
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';
import { YEARS_IN_BUSINESS } from '@/config/site';
import { toNeDigits, type Lang } from '@/i18n/utils';
import { resolveImage } from '@/lib/images';
import statsJson from './cms/stats.json';
import reviewsJson from './cms/reviews.json';
import teamJson from './cms/team.json';
import galleryJson from './cms/gallery.json';

const text = z.string().trim().min(1);
const optText = z.string().nullish().transform((v) => (v && v.trim() ? v.trim() : undefined));
const flag = z.boolean().nullish().transform((v) => v ?? false);

function parse<T extends z.ZodType>(schema: T, data: unknown, file: string): z.output<T> {
  const r = schema.safeParse(data);
  if (!r.success) {
    const issues = r.error.issues.map((i) => `  • ${i.path.join('.') || '(root)'}: ${i.message}`).join('\n');
    throw new Error(`[cms] src/data/cms/${file} is invalid:\n${issues}`);
  }
  return r.data;
}

/** Pick the Nepali value when on /ne/ (falls back to English if left empty). */
const pick = (en: string, ne: string | undefined, lang: Lang) => (lang === 'ne' ? ne ?? en : en);

/* ---------------- Stats (home page trust strip) ---------------- */
const stats = parse(
  z.object({
    showSampleBadge: flag,
    items: z.array(z.object({ value: text, label_en: text, label_ne: optText })).min(1).max(6),
  }),
  statsJson,
  'stats.json',
);
export const statsShowSample = stats.showSampleBadge;
/** "{years}" in a value is replaced by the years since `foundedYear` (src/config/site.ts). Digits become Nepali on /ne/. */
export const getStats = (lang: Lang) =>
  stats.items.map((s) => {
    const v = s.value.replace('{years}', String(YEARS_IN_BUSINESS));
    return { value: lang === 'ne' ? toNeDigits(v) : v, label: pick(s.label_en, s.label_ne, lang) };
  });

/* ---------------- Reviews ---------------- */
const reviews = parse(
  z.object({
    showSampleBadge: flag,
    items: z.array(
      z.object({
        name_en: text,
        name_ne: optText,
        bike_en: optText,
        bike_ne: optText,
        rating: z.coerce.number().int().min(1).max(5),
        text_en: text,
        text_ne: optText,
      }),
    ),
  }),
  reviewsJson,
  'reviews.json',
);
export const reviewsShowSample = reviews.showSampleBadge;
export const getReviews = (lang: Lang) =>
  reviews.items.map((r) => ({
    name: pick(r.name_en, r.name_ne, lang),
    bike: r.bike_en ? pick(r.bike_en, r.bike_ne, lang) : '',
    rating: r.rating,
    text: pick(r.text_en, r.text_ne, lang),
  }));

/* ---------------- Team ---------------- */
const team = parse(
  z.object({
    items: z.array(
      z.object({
        initials: z.string().trim().min(1).max(3),
        name_en: text,
        name_ne: optText,
        role_en: text,
        role_ne: optText,
        proprietor: flag,
        sample: flag,
      }),
    ),
  }),
  teamJson,
  'team.json',
);
export const teamHasSample = team.items.some((m) => m.sample);
export const getTeam = (lang: Lang) =>
  team.items.map((m) => ({
    initials: m.initials,
    name: pick(m.name_en, m.name_ne, lang),
    role: pick(m.role_en, m.role_ne, lang),
    proprietor: m.proprietor,
    sample: m.sample,
  }));
export const getProprietor = (lang: Lang) => getTeam(lang).find((m) => m.proprietor && !m.sample);

/* ---------------- Gallery ---------------- */
const gallery = parse(
  z.object({
    showSampleBadge: flag,
    items: z.array(z.object({ image: text, alt_en: text, alt_ne: optText, caption_en: optText, caption_ne: optText })),
  }),
  galleryJson,
  'gallery.json',
);
export const galleryShowSample = gallery.showSampleBadge;
export const getGallery = (lang: Lang): { src: ImageMetadata; alt: string; caption?: string }[] =>
  gallery.items.map((g) => ({
    src: resolveImage(g.image, 'src/data/cms/gallery.json'),
    alt: pick(g.alt_en, g.alt_ne, lang),
    caption: g.caption_en ? pick(g.caption_en, g.caption_ne, lang) : undefined,
  }));
