import { absolute, paths, seo, type Locale, type PageKey } from '../routes.ts';
import { content } from '../content/index.ts';
import { site, stockPublished, contentUpdated } from '../site.ts';
import { sources } from '../sources.ts';
import { plain } from './text.ts';

const personId = `${site.url}/#person`;

const institute = {
  '@type': 'Organization',
  '@id': 'https://eauto.org.ua#organization',
  name: 'Automotive Market Research Institute',
  alternateName: ['Інститут досліджень авторинку', 'AMRI'],
  url: 'https://eauto.org.ua',
};
const latwo = { '@type': 'Organization', '@id': 'https://latwo.eu/#organization', name: 'LATWO', url: 'https://latwo.eu' };

function person(lang: Locale, image: string) {
  const c = content[lang];
  return {
    '@type': 'Person',
    '@id': personId,
    name: c.name,
    alternateName: Object.values(content).map((x) => x.name).filter((n) => n !== c.name),
    description: c.press.bio.text,
    jobTitle: plain(c.home.head),
    url: absolute(paths.home[lang]),
    image,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    sameAs: [sources.author, sources.a24profile, site.linkedin],
    affiliation: [institute, latwo],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Lviv Polytechnic National University' },
      { '@type': 'CollegeOrUniversity', name: 'WSEI University, Lublin' },
    ],
    knowsAbout: [
      'AI implementation',
      'Business process automation',
      'Process audit',
      'Custom software development',
      'AI agents',
      'Systems integration',
      'Ukrainian car market',
      'Vehicle imports',
      'Classic cars',
    ],
    knowsLanguage: ['uk', 'pl', 'en'],
  };
}

export function jsonLd(page: PageKey, lang: Locale, image: string): Record<string, unknown> {
  const c = content[lang];
  const url = absolute(paths[page][lang]);
  const base = {
    '@context': 'https://schema.org',
    '@id': `${url}#page`,
    url,
    inLanguage: lang,
    name: seo[page][lang].title,
    description: seo[page][lang].description,
  };
  const me = { '@type': 'Person', '@id': personId, name: c.name, url: absolute(paths.home[lang]) };

  if (page === 'home') return { ...base, '@type': 'ProfilePage', dateModified: contentUpdated, mainEntity: person(lang, image) };
  if (page === 'stock')
    return {
      ...base,
      '@type': 'Article',
      headline: c.stock.title,
      author: me,
      publisher: me,
      datePublished: stockPublished,
      dateModified: contentUpdated,
      mainEntityOfPage: url,
      image: absolute(`/og/stock-${lang}.jpg`),
      citation: [sources.rotation, sources.a24],
    };
  if (page === 'ai') return { ...base, '@type': 'WebPage', author: me, about: ['AI implementation', 'Automotive industry'].map((name) => ({ '@type': 'Thing', name })) };
  return { ...base, '@type': 'WebPage', about: me, mainEntity: me };
}
