// Every external source the texts refer to, by key. Use in texts as [[key|link text]].
export const sources = {
  amri: 'https://eauto.org.ua/about',
  author: 'https://eauto.org.ua/authors/5-stanislav-bucackii',
  school: 'https://eauto.org.ua/school',
  latwo: 'https://latwo.eu/about-us',
  case: 'https://case-ukraine.com.ua/publications/ukrayintsi-ta-byudzhet-krayiny-vygrayut-vid-skasuvannya-obmezhen-na-import-vzhyvanyh-avto-doslidzhennya/',
  rotation: 'https://eauto.org.ua/news/101210-yaki-vzhivani-avto-prodayutsya-shvidshe-shcho-varto-znati-dileram-i-prodavcyam',
  a24: 'https://24tv.ua/auto/yaki_avto_nailikvidnishi_na_vtorynnomu_rynku_ukrainy_u_2026_rotsi_n76564',
  dealers: 'https://eauto.org.ua/news/101241-hto-z-prodavciv-maye-naybilshe-ogoloshen-pro-vzhivani-avto',
  ev: 'https://eauto.org.ua/news/101243-de-zaryadna-merezha-mozhe-ne-vstigati-za-elektromobilyami-pershiy-investiciyniy-zriz-ukrajini',
  dobro: 'https://ua.linkedin.com/posts/latwo-ai-consulting_%D0%BE%D1%82-%D1%96-%D0%B7%D0%B0%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB%D0%B8%D1%81%D1%8C-%D1%82%D1%80%D0%B8-%D0%B4%D0%BD%D1%96-%D0%BD%D0%B0%D0%B2%D1%87%D0%B0%D0%BD%D0%BD%D1%8F-%D0%B7-%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%BE%D1%8E-activity-7454521117018378240-MHrm',
  retro: 'https://eauto.org.ua/news/101212-ne-kozhne-stare-avto-retro-shcho-prodavali-na-auto-ria-u-veresni',
  live: 'https://eauto.org.ua/automarket-live',
  listings: 'https://eauto.org.ua/automarket-live/listings',
  a24profile: 'https://24tv.ua/auto/author/stanislav_buchatskyi_a5',
  sam26: 'https://www.samar.pl/wiadomosci/ukraina-inwazja-rynek-motoryzacyjny-2026',
  sam: 'https://www.samar.pl/wiadomosci/blokada-granic-a-import-samochodow-do-ukrainy-2024',
  wards: 'https://www.wardsauto.com/news/archive-wards-war-slows-but-doesn-t-stop-ukraine-s-auto-industry/797184/',
  forbes: 'https://forbes.ua/inside/cherez-pilgi-tsini-na-vzhivani-avto-vpali-na-chvert-do-5100-i-znovu-zrosli-skilki-budut-koshtuvati-bu-mashini-dali-28072022-7413',
  fr: 'https://www.numerama.com/vroom/1659040-comment-cette-voiture-electrique-simpose-en-ukraine-malgre-la-guerre.html',
  radio: 'https://hromadske.radio/news/2025/06/09/na-sohodni-znachna-chastyna-importu-elektromobili-holova-instytutu-doslidzhen-avtorynku',
  conference: 'https://auto.ria.com/uk/news/events/256957/antikrizovi-rishennya-dlya-avtobiznesu-yak-projshla-konferencziya-aut.html',
  webinar: 'https://www.youtube.com/watch?v=nv4Qr-lnT9Q',
} as const;

export type SourceKey = keyof typeof sources;
