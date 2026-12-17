import { site } from './site.ts';

export const locales = ['uk', 'pl', 'en'] as const;
export type Locale = (typeof locales)[number];
export const pageKeys = ['home', 'stock', 'ai', 'press'] as const;
export type PageKey = (typeof pageKeys)[number];

export const localeMeta: Record<Locale, { label: string; name: string; og: string }> = {
  uk: { label: 'UA', name: 'Українська', og: 'uk_UA' },
  pl: { label: 'PL', name: 'Polski', og: 'pl_PL' },
  en: { label: 'EN', name: 'English', og: 'en_US' },
};

export const paths: Record<PageKey, Record<Locale, string>> = {
  home: { uk: '/', pl: '/pl/', en: '/en/' },
  stock: { uk: '/oborotnist-avto/', pl: '/pl/rotacja-zapasu/', en: '/en/inventory-turnover/' },
  ai: { uk: '/ai-dlia-avtobiznesu/', pl: '/pl/ai-dla-dealerow/', en: '/en/automotive-ai/' },
  press: { uk: '/media/', pl: '/pl/media/', en: '/en/media/' },
};

export const absolute = (path: string) => new URL(path, site.url).href;

export const seo: Record<PageKey, Record<Locale, { title: string; description: string }>> = {
  home: {
    uk: {
      title: 'Станіслав Бучацький — експерт з авторинку та AI',
      description:
        'Найцитованіший експерт авторинку в Україні, засновник Інституту досліджень авторинку. Моя історія, дослідження ринку, консультації для автобізнесу та AI.',
    },
    pl: {
      title: 'Stanisław Buczacki — ukraiński rynek motoryzacyjny',
      description:
        'Najczęściej cytowany ekspert rynku motoryzacyjnego w Ukrainie, założyciel Instytutu Badań Rynku Motoryzacyjnego. Moja historia, analizy, doradztwo i AI.',
    },
    en: {
      title: 'Stanislav Buchatskyi — Ukraine Car Market Expert',
      description:
        'Ukraine’s most cited car market expert and founder of the Automotive Market Research Institute. My story, market research, advisory work and AI products.',
    },
  },
  stock: {
    uk: {
      title: 'Оборотність авто на майданчику — калькулятор для дилера',
      description:
        'Порахуйте, як строк продажу авто впливає на потребу в обігових коштах. Приклад розрахунку та розбір 69 030 авто на AUTO.RIA.',
    },
    pl: {
      title: 'Rotacja zapasu aut — kalkulator dla dealerów',
      description:
        'Sprawdź, ile kapitału wiążą auta na placu i co zmieni krótszy czas sprzedaży. Przykład i analiza ukraińskich ogłoszeń.',
    },
    en: {
      title: 'Car Dealer Inventory Calculator — Days to Sale and Capital',
      description:
        'Compare capital requirements at two holding periods. See how listing turnover differs from actual sales in a study of 69,030 used cars.',
    },
  },
  ai: {
    uk: {
      title: 'AI та CRM для автодилерів — Станіслав Бучацький',
      description:
        'Як знайти загублені заявки, перевірити обіцянки менеджерів і вибрати першу автоматизацію. Приклад для імпортера й навчання Dobrokar.',
    },
    pl: {
      title: 'AI i CRM dla dealerów samochodowych — Stanisław Buczacki',
      description:
        'Sprawdź, gdzie giną zapytania klientów i jak przetestować automatyzację sprzedaży. Analiza CRM i warsztaty AI dla dealerów.',
    },
    en: {
      title: 'AI and CRM for Car Dealers — Stanislav Buchatskyi',
      description:
        'Trace missed follow-ups, test CRM automation and train your sales team. Explore a vehicle import example and a dealer workshop.',
    },
  },
  press: {
    uk: {
      title: 'Станіслав Бучацький — спікер та експерт для медіа',
      description:
        'Запросіть експерта з авторинку на ефір або конференцію. Біографія, теми виступів, записи, публікації й прямий контакт.',
    },
    pl: {
      title: 'Stanisław Buczacki — ekspert motoryzacyjny dla mediów',
      description:
        'Komentarze o rynku aut w Ukrainie, wystąpienia i warsztaty. Biogram dla redakcji, nagrania, publikacje i kontakt.',
    },
    en: {
      title: 'Stanislav Buchatskyi — Automotive Speaker and Media Contact',
      description:
        'Request an interview or a talk on Ukraine’s vehicle market, imports or AI in dealerships. Find a speaker bio, recordings and published work.',
    },
  },
};
