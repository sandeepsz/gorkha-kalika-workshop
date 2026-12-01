import type { ImageMetadata } from 'astro';

/**
 * Maps image paths saved by the CMS (or typed by hand) to Astro-optimised images.
 *
 * Pages CMS stores uploads in src/assets/<folder>/ and writes a web-style path into the content,
 * e.g. "/bikes/pulsar.jpg" or "/gallery/engine.jpg". Astro can only make AVIF/WebP + srcset from
 * files it imports, so we import everything in src/assets and look the path up here.
 *
 * Accepted forms (all point at src/assets/bikes/pulsar.jpg):
 *   /bikes/pulsar.jpg   bikes/pulsar.jpg   ../../assets/bikes/pulsar.jpg   /src/assets/bikes/pulsar.jpg
 */
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
});

const byKey = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) byKey.set(path.replace(/^\/src\/assets\//, '').toLowerCase(), mod.default);

const normalise = (p: string) =>
  p
    .trim()
    .replace(/\\/g, '/')
    .replace(/^(\.\.\/)+/, '')
    .replace(/^\/?(src\/)?assets\//, '')
    .replace(/^\//, '')
    .toLowerCase();

export function resolveImage(path: string, where = 'content'): ImageMetadata {
  const img = byKey.get(normalise(path));
  if (!img) {
    throw new Error(
      `[images] "${path}" (in ${where}) was not found in src/assets/. ` +
        `Upload it through the CMS or copy it into src/assets/, and check the spelling and extension.`,
    );
  }
  return img;
}
