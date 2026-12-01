/**
 * Post-build SEO audit: `npm run build && npm run audit`
 * Checks every HTML page in dist/ for title/description length, one H1, alt text,
 * canonical, hreflang and valid JSON-LD.
 */
import { readFile } from 'node:fs/promises';
import { globSync } from 'node:fs';

const files = globSync('dist/**/*.html').filter((f) => f !== 'dist/index.html');
let problems = 0;
const titles = new Map();
const bad = (f, m) => {
  problems++;
  console.log(`✗ ${f.replace('dist', '').replace('index.html', '')}: ${m}`);
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const f of files) {
  const html = await readFile(f, 'utf8');
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const is404 = f.includes('404');
  if (!title) bad(f, 'missing <title>');
  if ([...title].length > 60) bad(f, `title ${[...title].length} chars: ${title}`);
  if (!desc) bad(f, 'missing description');
  if ([...desc].length > 155) bad(f, `description ${[...desc].length} chars`);
  if (titles.has(title)) bad(f, `duplicate title with ${titles.get(title)}`);
  titles.set(title, f);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) bad(f, `${h1} <h1> elements`);
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) if (!/\balt="[^"]+"/.test(img)) bad(f, `img without alt: ${img.slice(0, 80)}`);
  if (!is404) {
    if (!/<link rel="canonical"/.test(html)) bad(f, 'missing canonical');
    for (const h of ['en', 'ne-NP', 'x-default']) if (!html.includes(`hreflang="${h}"`)) bad(f, `missing hreflang ${h}`);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      bad(f, 'invalid JSON-LD');
    }
  }
}
console.log(`\n${files.length} pages checked, ${problems} problem(s).`);
process.exit(problems ? 1 : 0);
