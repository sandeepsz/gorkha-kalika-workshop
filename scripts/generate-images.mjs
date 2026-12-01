/**
 * Generates every built-in image from the procedural 3D models:
 *   - static posters shown before / instead of the live 3D (hero, switcher, repair steps)
 *   - placeholder photos for sample bike listings and the gallery
 *   - the Open Graph / Twitter card (1200×630)
 *
 * Run:  npm run images      (needs Google Chrome or Chromium installed)
 * Output goes to src/assets/generated/ — Astro then converts to responsive AVIF/WebP at build time.
 * Replace the placeholder photos with real ones whenever you like; posters only need re-running
 * if you change the 3D models.
 */
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const renderDir = path.join(root, 'scripts/render');
const distDir = path.join(renderDir, 'dist');
const outDir = path.join(root, 'src/assets/generated');
await mkdir(outDir, { recursive: true });

console.log('› building renderer…');
await build({
  root: renderDir,
  logLevel: 'warn',
  plugins: [react()],
  resolve: { alias: { '@': path.join(root, 'src') } },
  build: { outDir: distDir, emptyOutDir: true },
});

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const file = path.join(distDir, url.pathname === '/' ? 'index.html' : url.pathname);
  let body;
  try {
    body = await readFile(file);
  } catch {
    return res.writeHead(404).end();
  }
  res.writeHead(200, { 'content-type': mime[path.extname(file)] ?? 'application/octet-stream' });
  res.end(body);
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}/`;

const exe =
  process.env.CHROME_PATH ??
  ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
const browser = await chromium.launch({
  executablePath: exe,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});

/**
 * name: 'poster-hero' → src/assets/generated/poster-hero.jpg (always re-rendered)
 *       'bikes/pulsar-150' → src/assets/bikes/pulsar-150.jpg (sample photo: only written if missing,
 *       so real photos uploaded through the CMS are never overwritten)
 */
async function shot(query, name, w, h) {
  const sample = name.includes('/');
  const file = path.join(root, 'src/assets', sample ? name : `generated/${name}`) + '.jpg';
  if (sample && existsSync(file)) {
    console.log('  – skip (exists)', name);
    return;
  }
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => console.error('  page error:', e.message));
  await page.goto(base + '?' + query);
  await page.waitForFunction(() => window.__READY === true, null, { timeout: 60000 });
  const buf = await page.screenshot({ type: 'png' });
  await page.close();
  // Store as high-quality JPEG source (smaller repo); Astro re-encodes to AVIF/WebP.
  await mkdir(path.dirname(file), { recursive: true });
  await sharp(buf).jpeg({ quality: 88, mozjpeg: true }).toFile(file);
  console.log('  ✓', name);
  return buf;
}

// `npm run images -- --og-only` → only re-compose the Open Graph card from the existing hero poster.
const ogOnly = process.argv.includes('--og-only');
let heroBuf, heroMime = 'image/png';
if (ogOnly) {
  heroBuf = await readFile(path.join(outDir, 'poster-hero.jpg'));
  heroMime = 'image/jpeg';
} else {
console.log('› rendering posters…');
// deviceScaleFactor 2 → output is 2× the viewport (e.g. 1600×1200)
heroBuf = await shot('scene=hero', 'poster-hero', 800, 600);
await shot('scene=switch-motorcycle', 'poster-motorcycle', 800, 600);
await shot('scene=switch-scooter', 'poster-scooter', 800, 600);
for (const s of [0, 1, 2, 3]) await shot(`scene=steps&stage=${s}`, `poster-step-${s}`, 720, 600);

console.log('› rendering placeholder photos…');
const photos = [
  // listings
  ['model=motorcycle&color=%23c81e1e&rot=-0.55', 'bikes/pulsar-150'],
  ['model=motorcycle&color=%23101a3a&rot=0.5', 'bikes/fz-s'],
  ['model=scooter&color=%23e8e8ea&rot=-0.6', 'bikes/activa-6g'],
  ['model=motorcycle&color=%232f3a2a&rot=-2.6', 'bikes/classic-350'],
  ['model=scooter&color=%23d4261c&rot=0.6', 'bikes/ntorq-125'],
  ['model=motorcycle&color=%23f2f2f2&rot=-0.35', 'bikes/splendor-plus'],
  // gallery
  ['model=motorcycle&color=%23ff6a13&rot=-1.57&cam=0.2,0.9,3.2&target=0,0.6,0', 'gallery/side-profile'],
  ['model=motorcycle&color=%23ff6a13&rot=-0.5&explode=1&cam=2.6,1.6,3.4', 'gallery/engine-strip'],
  ['model=scooter&color=%2300a1c9&rot=-0.9', 'gallery/scooter-service'],
  ['model=motorcycle&color=%23c81e1e&rot=2.4&cam=2.2,0.7,2.2&target=0,0.5,0', 'gallery/rear-detail'],
  ['model=motorcycle&color=%231b1d22&rot=-0.2&cam=1.6,2.6,2.4', 'gallery/top-view'],
  ['model=scooter&color=%23f2c200&rot=0.4&explode=0.8&cam=2.6,1.5,3.4', 'gallery/scooter-panels'],
];
for (const [q, name] of photos) await shot(`scene=photo&${q}`, name, 800, 600);
}

console.log('› composing Open Graph card…');
const font = (f) => readFile(path.join(root, 'node_modules/@fontsource', f)).then((b) => b.toString('base64'));
const [teko, tekoDeva, mukta] = await Promise.all([
  font('teko/files/teko-latin-600-normal.woff2'),
  font('teko/files/teko-devanagari-600-normal.woff2'),
  font('mukta/files/mukta-latin-700-normal.woff2'),
]);
const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await og.setContent(`<!doctype html><html><head><style>
@font-face{font-family:T;src:url(data:font/woff2;base64,${teko}) format('woff2')}
@font-face{font-family:T;src:url(data:font/woff2;base64,${tekoDeva}) format('woff2');unicode-range:U+0900-097F}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mukta}) format('woff2')}
body{margin:0;width:1200px;height:630px;background:#0f1013;overflow:hidden;font-family:M;color:#f3f4f6;position:relative}
img{position:absolute;right:-90px;top:-10px;width:900px;height:675px;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%)}
.t{position:absolute;left:64px;top:70px;width:620px}
.e{font-family:T;color:#ff7a1a;font-size:34px;letter-spacing:.18em}
h1{font-family:T;font-size:104px;line-height:.86;margin:10px 0 18px;text-transform:uppercase}
.ne{font-family:T;font-size:40px;color:#c9d1db}
.p{position:absolute;left:64px;bottom:56px;font-size:30px;font-weight:700}
.p b{color:#ff7a1a}
.bar{position:absolute;left:0;bottom:0;width:100%;height:10px;background:linear-gradient(90deg,#ff7a1a,#ffb067)}
</style></head><body>
<img src="data:${heroMime};base64,${heroBuf.toString('base64')}">
<div class="t"><div class="e">NAYABAZAR · POKHARA</div><h1>Gorkha Kalika Workshop</h1><div class="ne">बाइक मर्मत · सर्भिसिङ · रिकन्डिसन</div></div>
<div class="p">Repair · Servicing · Recondition bikes &nbsp;<b>Book on WhatsApp</b></div><div class="bar"></div>
</body></html>`);
await og.waitForTimeout(300);
await sharp(await og.screenshot({ type: 'png' })).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(root, 'public/og-image.jpg'));
console.log('  ✓ public/og-image.jpg');

await browser.close();
server.close();
console.log('done.');
