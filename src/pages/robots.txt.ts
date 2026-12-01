import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(
    `# Gorkha Kalika Workshop — all crawlers (including AI assistants) are welcome.
User-agent: *
Allow: /
Disallow: /404/

Sitemap: ${new URL('/sitemap-index.xml', site)}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
