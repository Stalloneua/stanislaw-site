(function () {
  "use strict";

  const DEFAULT_LANGUAGE = "ua";
  const SUPPORTED_LANGUAGES = new Set(["ua", "en", "pl"]);
  const HTML_LANG = { ua: "uk", en: "en", pl: "pl" };
  const OG_LOCALE = { ua: "uk_UA", en: "en_US", pl: "pl_PL" };
  const META = {
    ua: {
      title: "Станіслав Бучацький — Експерт з авторинку та AI | Stanislav Buchatskyi",
      socialTitle: "Станіслав Бучацький — Експерт з авторинку та AI",
      description:
        "Засновник Інституту досліджень авторинку (AMRI) та Co-Founder агенції LATWO. Побудував з нуля №1 аналітичний центр авторинку в Україні. 3 програмних продукти з нуля. 200+ згадок у медіа. 10+ років у автомобільній індустрії, розробці ПЗ, AI-продуктах, законотворенні та міжнародних партнерствах.",
    },
    en: {
      title: "Stanislav Buchatskyi — Automotive Market & AI Expert",
      socialTitle: "Stanislav Buchatskyi — Automotive Market & AI Expert",
      description:
        "Founder of the Automotive Market Research Institute (AMRI) and Co-Founder of LATWO. Built Ukraine's #1 automotive market analytics center from scratch. 3 software products, 200+ media mentions, and 10+ years in automotive, software, AI, legislation, and international partnerships.",
    },
    pl: {
      title: "Stanisław Buczacki — Ekspert rynku motoryzacyjnego i AI",
      socialTitle: "Stanisław Buczacki — Ekspert rynku motoryzacyjnego i AI",
      description:
        "Założyciel Automotive Market Research Institute (AMRI) i Co-Founder LATWO. Zbudował od zera centrum analityczne nr 1 ukraińskiego rynku motoryzacyjnego. 3 produkty programistyczne, ponad 200 wzmianek w mediach i ponad 10 lat doświadczenia w motoryzacji, oprogramowaniu, AI, legislacji i partnerstwach międzynarodowych.",
    },
  };

  function getLanguageFromUrl() {
    const value = new URLSearchParams(window.location.search)
      .get("lang")
      ?.toLowerCase();
    return SUPPORTED_LANGUAGES.has(value) ? value : DEFAULT_LANGUAGE;
  }

  function setMetaContent(selector, content) {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("content", content);
  }

  function languageUrl(language, absolute) {
    const url = new URL(window.location.href);
    url.hash = "";

    if (language === DEFAULT_LANGUAGE) {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", language);
    }

    return absolute ? url.href : `${url.pathname}${url.search}`;
  }

  function applyLanguageMetadata(language) {
    const meta = META[language];
    const url = languageUrl(language, true);

    document.documentElement.lang = HTML_LANG[language];
    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.socialTitle);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', url);
    setMetaContent('meta[property="og:locale"]', OG_LOCALE[language]);
    setMetaContent('meta[name="twitter:title"]', meta.socialTitle);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = url;
  }

  function updateLanguageUrl(language) {
    const nextUrl = languageUrl(language, false) + window.location.hash;
    window.history.pushState(window.history.state, "", nextUrl);
    applyLanguageMetadata(language);
  }

  function languageButtonFromEvent(event) {
    const button = event.target.closest?.("button");
    if (!button) return null;

    const language = button.textContent.trim().toLowerCase();
    return SUPPORTED_LANGUAGES.has(language) ? { button, language } : null;
  }

  function activateLanguageInApp(language) {
    const button = Array.from(document.querySelectorAll("button")).find(
      (candidate) => candidate.textContent.trim().toLowerCase() === language,
    );

    if (!button) return false;
    button.click();
    return true;
  }

  function activateWhenReady(language) {
    if (activateLanguageInApp(language)) return;

    const observer = new MutationObserver(() => {
      if (activateLanguageInApp(language)) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  document.addEventListener(
    "click",
    (event) => {
      const match = languageButtonFromEvent(event);
      if (!match) return;

      const currentLanguage = getLanguageFromUrl();
      const rawLanguage = new URLSearchParams(window.location.search).get("lang");
      if (
        match.language !== currentLanguage ||
        (match.language === DEFAULT_LANGUAGE && rawLanguage)
      ) {
        updateLanguageUrl(match.language);
      }
    },
    true,
  );

  window.addEventListener("popstate", () => {
    const language = getLanguageFromUrl();
    applyLanguageMetadata(language);
    activateWhenReady(language);
  });

  const initialLanguage = getLanguageFromUrl();
  applyLanguageMetadata(initialLanguage);
  activateWhenReady(initialLanguage);
})();
