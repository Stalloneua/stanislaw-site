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
      title: 'Станіслав Бучацький — експерт із впровадження AI в автобізнесі',
      description:
        'Проєктую програмні продукти, автоматизації та AI-агентів. Співвласник LATWO, засновник Інституту досліджень авторинку. Проєкти, моя історія, медіа.',
    },
    pl: {
      title: 'Stanisław Buczacki — wdrożenia AI w branży motoryzacyjnej',
      description:
        'Projektuję oprogramowanie, automatyzacje i agentów AI. Współwłaściciel LATWO, założyciel Ukraińskiego Instytutu Badań Rynku Motoryzacyjnego.',
    },
    en: {
      title: 'Stanislav Buchatskyi — AI Expert for the Automotive Business',
      description:
        'I design software, automations and AI agents for companies. Co-owner of LATWO and founder of Ukraine’s No. 1 automotive analytics centre.',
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
      title: 'Впровадження AI в автобізнесі — Станіслав Бучацький',
      description:
        'Від аудиту процесів до AI-агентів, інтеграцій і власного програмного продукту. Як я працюю, де AI корисний автобізнесу і які моделі для чого беру.',
    },
    pl: {
      title: 'Wdrożenia AI w branży motoryzacyjnej — Stanisław Buczacki',
      description:
        'Od audytu procesów po agentów AI, integracje i własne oprogramowanie. Jak pracuję, gdzie AI pomaga dealerom i importerom, jakich modeli używam.',
    },
    en: {
      title: 'AI in the Automotive Business — Stanislav Buchatskyi',
      description:
        'From process audits to AI agents, integrations and custom software. How I work, where AI helps dealers and importers, and which models I use.',
    },
  },
  press: {
    uk: {
      title: 'Станіслав Бучацький — спікер про AI та авторинок',
      description:
        'Запросіть експерта з AI й авторинку на ефір або конференцію. Біографія, теми виступів, записи, публікації й прямий контакт.',
    },
    pl: {
      title: 'Stanisław Buczacki — ekspert AI i motoryzacji dla mediów',
      description:
        'Komentarze o AI w firmach i rynku aut w Ukrainie, wystąpienia i warsztaty. Biogram dla redakcji, nagrania, publikacje i kontakt.',
    },
    en: {
      title: 'Stanislav Buchatskyi — Speaker on AI and the Car Market',
      description:
        'Request an interview or a talk on AI in business, Ukraine’s vehicle market or imports. Find a speaker bio, recordings and published work.',
    },
  },
};
