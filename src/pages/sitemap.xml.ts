import { absolute, locales, pageKeys, paths } from '../routes.ts';
import { contentUpdated } from '../site.ts';

export function GET() {
  const urls = pageKeys.flatMap((page) =>
    locales.map((lang) => {
      const alternates = [...locales.map((l) => [l, paths[page][l]]), ['x-default', paths[page].uk]]
        .map(([l, path]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(path)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${absolute(paths[page][lang])}</loc>\n    <lastmod>${contentUpdated}</lastmod>\n${alternates}\n  </url>`;
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
