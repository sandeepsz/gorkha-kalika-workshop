import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Recondition bikes for sale. One Markdown file per bike in src/content/bikes/.
 * The file name becomes the URL: src/content/bikes/pulsar-150-2019.md → /en/recondition-bikes/pulsar-150-2019/
 * See README → "Add a bike listing".
 */
/** Optional text: the CMS may save an empty field as "" or null — treat both as "not set". */
const optText = z
  .string()
  .nullish()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

const bikes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bikes' }),
  schema: z.object({
    /** e.g. "Bajaj Pulsar 150 (2019)" */
    title: z.string().min(1),
    /** Optional Nepali title; falls back to `title` */
    titleNe: optText,
    brand: z.string().min(1),
    type: z.enum(['motorcycle', 'scooter']).default('motorcycle'),
    year: z.coerce.number().int().min(1980).max(2100),
    km: z.coerce.number().int().nonnegative(),
    /** Price in NPR, numbers only (no commas) */
    price: z.coerce.number().int().positive(),
    cc: z.coerce.number().int().positive().nullish().transform((v) => v ?? undefined),
    color: optText,
    /** Bluebook / ownership notes, e.g. "1st owner, tax paid till 2082" */
    papers: optText,
    /** Main photo, e.g. "/bikes/pulsar.jpg" → src/assets/bikes/pulsar.jpg (the CMS writes this for you) */
    photo: z.string().min(1),
    /** Describe the photo for blind visitors and Google, e.g. "Red Pulsar 150 parked in front of the workshop" */
    photoAlt: z.string().min(1),
    /** Extra photos (optional), same path style as `photo` */
    gallery: z.array(z.string()).nullish().transform((v) => (v ?? []).filter(Boolean)),
    status: z.enum(['available', 'reserved', 'sold']).default('available'),
    /** Short Nepali description (optional). The Markdown body is the English description. */
    descriptionNe: optText,
    /** Mark true while the photo is a placeholder render, so the site labels it */
    placeholder: z.boolean().nullish().transform((v) => v ?? false),
    /** Listing date — newest first */
    listed: z.coerce.date(),
  }),
});

export const collections = { bikes };
