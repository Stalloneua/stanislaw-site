// Checks the built pages. Run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { content } from '../src/content/index.ts';
import { absolute, locales, pageKeys, paths, seo } from '../src/routes.ts';
import { sources } from '../src/sources.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, dist), 'utf8');
const pages = pageKeys.flatMap((page) => locales.map((lang) => ({ page, lang, path: paths[page][lang] })));
const html = (path: string) => read(`.${path}index.html`);
const decode = (s: string) => s.replace(/&#38;|&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

test('there are exactly 12 pages and a 404', () => {
  const found = readdirSync(dist, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.html') && !f.startsWith('google'));
  assert.equal(found.length, 13, found.join(', '));
});

for (const { page, lang, path } of pages) {
  test(`${path} has correct metadata`, () => {
    const doc = html(path);
    assert.match(doc, new RegExp(`<html lang="${lang}"`));
    assert.equal(doc.match(/<h1[ >]/g)?.length, 1, 'one h1');
    assert.equal(decode(doc.match(/<title>(.*?)<\/title>/)![1]), seo[page][lang].title);
    assert.ok(decode(doc).includes(`<meta name="description" content="${seo[page][lang].description}">`), 'description');
    assert.ok(doc.includes(`<link rel="canonical" href="${absolute(path)}">`), 'canonical');
    for (const l of locales) assert.ok(doc.includes(`hreflang="${l}" href="${absolute(paths[page][l])}"`), `hreflang ${l}`);
    assert.ok(doc.includes(`hreflang="x-default" href="${absolute(paths[page].uk)}"`), 'x-default');
    assert.ok(doc.includes(`/og/${page}-${lang}.jpg`) && existsSync(new URL(`og/${page}-${lang}.jpg`, dist)), 'cover');
    assert.ok(!doc.includes('noindex'));
    const data = JSON.parse(doc.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    assert.equal(data['@type'], { home: 'ProfilePage', stock: 'Article', ai: 'WebPage', press: 'WebPage' }[page]);
    assert.ok(JSON.stringify(data).includes('https://stanislaw.latwo.eu/#person'));
  });

  test(`${path} links work and nothing internal leaks`, () => {
    const doc = html(path);
    const ids = [...doc.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, 'ids are unique');
    for (const [, raw] of doc.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      const href = decode(raw);
      if (/^(mailto|tel):/.test(href)) continue;
      const url = new URL(href, absolute(path));
      if (url.origin !== new URL(absolute('/')).origin) continue;
      const target = pages.find((p) => p.path === url.pathname);
      assert.ok(target, `unknown page ${href}`);
      if (url.hash) assert.ok(html(url.pathname).includes(`id="${url.hash.slice(1)}"`), `missing anchor ${href}`);
    }
    assert.doesNotMatch(doc, /\[\[|\]\]|\[(mail|contact|tel|key|H1)\b|undefined|NaN|\[object/);
    assert.ok(doc.includes('mailto:') && doc.includes('tel:+') && doc.includes('linkedin.com'), 'contacts without JavaScript');
  });
}

test('old anchors still lead somewhere', () => {
  for (const lang of locales) for (const id of ['about', 'expertise', 'cases', 'media', 'contact', 'projects', 'latwo', 'testimonials'])
    assert.ok(html(paths.home[lang]).includes(`id="${id}"`), `${lang} #${id}`);
});
test('the sitemap lists all pages', () => {
  const xml = read('sitemap.xml');
  assert.equal(xml.match(/<loc>/g)?.length, 12);
  for (const { path } of pages) assert.ok(xml.includes(`<loc>${absolute(path)}</loc>`), path);
});
test('languages have the same structure and only known sources', () => {
  const shape = (v: unknown): unknown => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
  for (const l of ['pl', 'en'] as const) assert.deepEqual(shape(content[l]), shape(content.uk));
  for (const l of locales) assert.equal(new Set(content[l].home.people.items.map((p) => p.photo ?? p.name)).size, 11, `${l} people`);
  for (const l of locales) for (const [, key] of JSON.stringify(content[l]).matchAll(/\[\[(\w+)\|/g)) assert.ok(key in sources, key);
});

test('testimonials keep the authors’ own words', () => {
  const words = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  for (const lang of locales) {
    const originals = JSON.parse(readFileSync(new URL(`../archive/2026-12-biography/${lang}.json`, import.meta.url), 'utf8')).testimonials.items;
    for (const p of content[lang].home.people.items)
      assert.ok(originals.some((o: { name: string; quote: string }) => o.name === p.name && words(o.quote).includes(words(p.quote))), `${lang}: ${p.name}`);
  }
});
