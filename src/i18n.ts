import uk from './content/uk.json';
import en from './content/en.json';
import pl from './content/pl.json';

export const locales = ['uk', 'en', 'pl'] as const;
export type Locale = (typeof locales)[number];
export type Content = typeof uk;

export const content: Record<Locale, Content> = { uk, en: en as Content, pl: pl as Content };

export const localeMeta: Record<Locale, { label: string; name: string; path: string; og: string }> = {
  uk: { label: 'UA', name: 'Українська', path: '/', og: 'uk_UA' },
  en: { label: 'EN', name: 'English', path: '/en/', og: 'en_US' },
  pl: { label: 'PL', name: 'Polski', path: '/pl/', og: 'pl_PL' },
};

export const seo: Record<Locale, { title: string; description: string }> = {
  uk: {
    title: 'Станіслав Бучацький — експерт з авторинку та AI',
    description:
      'Засновник Інституту досліджень авторинку (AMRI) та співзасновник LATWO. 10+ років в автомобільній індустрії, аналітиці, SaaS-продуктах і впровадженні AI. Ринки України, Польщі та CEE.',
  },
  en: {
    title: 'Stanislav Buchatskyi — automotive market & AI expert',
    description:
      'Founder of the Automotive Market Research Institute (AMRI) and co-founder of LATWO. 10+ years in automotive, analytics, SaaS products and AI implementation across Ukraine, Poland and CEE.',
  },
  pl: {
    title: 'Stanisław Buczacki — ekspert rynku motoryzacyjnego i AI',
    description:
      'Założyciel Automotive Market Research Institute (AMRI) i współzałożyciel LATWO. Ponad 10 lat w motoryzacji, analityce, produktach SaaS i wdrażaniu AI na rynkach Ukrainy, Polski i CEE.',
  },
};

// Interface words that are not part of the biography content.
export const ui: Record<Locale, Record<string, string>> = {
  uk: {
    menu: 'Меню',
    language: 'Мова',
    skip: 'Перейти до змісту',
    road: 'Шлях: від архітектури до AI',
    roadHint: 'Гортайте вбік',
    visit: 'Відкрити сайт',
    results: 'Результати',
    read: 'Джерело:',
    outlets: 'Де виходили коментарі та колонки',
    call: 'Подзвонити',
    write: 'Написати листа',
    back: 'Нагору',
    notFound: 'Такої сторінки немає',
    notFoundText: 'Можливо, посилання застаріло. Почніть з головної.',
    home: 'На головну',
  },
  en: {
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
    road: 'The road: from architecture to AI',
    roadHint: 'Scroll sideways',
    visit: 'Visit website',
    results: 'Results',
    read: 'Source:',
    outlets: 'Where comments and columns appeared',
    call: 'Call',
    write: 'Send an email',
    back: 'Back to top',
    notFound: 'This page does not exist',
    notFoundText: 'The link may be outdated. Start from the home page.',
    home: 'Go to home page',
  },
  pl: {
    menu: 'Menu',
    language: 'Język',
    skip: 'Przejdź do treści',
    road: 'Droga: od architektury do AI',
    roadHint: 'Przewiń w bok',
    visit: 'Otwórz stronę',
    results: 'Wyniki',
    read: 'Źródło:',
    outlets: 'Gdzie ukazywały się komentarze i felietony',
    call: 'Zadzwoń',
    write: 'Napisz e-mail',
    back: 'Na górę',
    notFound: 'Taka strona nie istnieje',
    notFoundText: 'Link mógł się zdezaktualizować. Zacznij od strony głównej.',
    home: 'Strona główna',
  },
};

export const htmlLang = (l: Locale) => l;
