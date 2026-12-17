import type { Content } from './types.ts';

export const pl: Content = {
  name: 'Stanisław Buczacki',
  nav: { ai: 'AI w motoryzacji', projects: 'Projekty', about: 'Moja historia', cases: 'Analizy', press: 'Dla mediów', write: 'Napisz do mnie' },
  ui: {
    menu: 'Menu',
    language: 'Język',
    skip: 'Przejdź do treści',
    back: 'Do góry',
    copyBio: 'Kopiuj biogram',
    copyEmail: 'Kopiuj adres',
    success: 'Skopiowano',
    error: 'Skopiuj tekst ręcznie',
    phone: 'Telefon',
    email: 'E-mail',
    more: 'Więcej materiałów',
    notFound: 'Taka strona nie istnieje',
    notFoundText: 'Link mógł się zdezaktualizować. Zacznij od strony głównej.',
  },
  mail: {
    general: 'Wiadomość ze strony',
    stock: 'Zapas aut i kapitał obrotowy',
    ai: 'AI w naszej firmie',
    training: 'Szkolenie AI dla zespołu',
    press: 'Zapytanie prasowe lub zaproszenie na konferencję',
  },
  home: {
    role: 'Ekspert wdrożeń AI ze specjalizacją w branży motoryzacyjnej',
    lede: 'Rozkładam procesy firm na części, projektuję oprogramowanie, automatyzacje i agentów AI. Branżę znam od środka: zbudowałem od zera centrum analityczne rynku motoryzacyjnego nr 1 w Ukrainie i jestem najczęściej cytowanym ekspertem tej branży w kraju.',
    contact: 'Napisz do mnie',
    work: 'Co zbudowałem',
    head: 'Współwłaściciel [[latwoPl|LATWO]], założyciel i szef [[amri|Ukraińskiego Instytutu Badań Rynku Motoryzacyjnego]]',
    portraitAlt: 'Portret Stanisława Buczackiego',
    ai: {
      title: 'Od audytu procesów do produktu, którego zespół naprawdę używa',
      lede: 'Najpierw patrzę, jak firma pracuje na co dzień. Potem decyduję, gdzie potrzebne jest AI, gdzie wystarczy prosta automatyzacja, a gdzie warto napisać własny produkt.',
      items: [
        {
          title: 'Audyt procesów',
          body: 'Przechodzę drogę zapytania, samochodu i dokumentu przez całą firmę. Szukam, co ludzie przepisują ręcznie, gdzie rozmywa się odpowiedzialność i które decyzje zapadają bez danych.',
        },
        {
          title: 'Transformacja AI w firmach',
          body: 'Z audytu powstaje mapa drogowa: co zautomatyzować najpierw, co później, a co zostawić ludziom. Razem z programami zmieniają się role, wskaźniki i nawyki zespołu.',
        },
        {
          title: 'Oprogramowanie na miarę',
          body: 'Gdy dla danego procesu nie ma gotowego narzędzia, projektuję własne. CRM, ewidencja aut i serwisu, aplikacja, moduł analityczny. Od logiki biznesowej po wdrożenie.',
        },
        {
          title: 'Automatyzacje i agenci AI',
          body: 'Agenci odpowiadają klientom, rozdzielają zapytania, pilnują dostaw aut, przygotowują dokumenty i raporty. Pracują według harmonogramu i wzywają człowieka, gdy trzeba podjąć decyzję.',
        },
        {
          title: 'Integracje',
          body: 'Łączę CRM, komunikatory, stronę, bazy danych i modele AI, żeby nikt nie wpisywał tej samej informacji trzy razy.',
        },
        {
          title: 'Szkolenia zespołów',
          body: 'W trzy dni każdy uczestnik buduje własnych asystentów AI do swoich codziennych zadań.',
        },
      ],
      more: 'Jak wdrażam AI w branży motoryzacyjnej',
    },
    built: {
      title: 'Co już zbudowałem',
      newsroom: {
        title: 'Portal motoryzacyjny bez ani jednej osoby w redakcji',
        body: [
          'Pierwsza w Ukrainie w pełni autonomiczna platforma medialna. Z zespołem LATWO skonfigurowaliśmy ją raz i od tej pory działa sama.',
          'Pisze wyłącznie na podstawie sprawdzonych źródeł i zawsze do nich linkuje.',
        ],
        link: 'Zobacz, jak to działa',
        stepsLabel: 'Droga artykułu bez udziału redakcji',
        steps: [
          'Przegląda sprawdzoną listę stron',
          'Wybiera tylko to, co dotyczy rynku samochodowego',
          'Pisze tekst po ukraińsku',
          'Tłumaczy na polski i angielski',
          'Buduje interaktywne wykresy i tworzy okładkę',
          'Publikuje na stronie, w Telegramie, na LinkedInie, Facebooku i Instagramie',
        ],
      },
      items: [
        {
          where: 'Dilizy.ai, 2023–2026',
          title: 'Pierwsza w Ukrainie platforma AI dla branży motoryzacyjnej',
          body: 'Zaprojektowałem i uruchomiłem cały ekosystem: system dla dealerów i serwisów, aplikację, moduł BigData i rekomendacje aut oparte na AI. Wprowadziłem produkt na rynek polski. Przeniosłem rozwój do własnego zespołu, dzięki czemu koszty spadły o 40%, a tempo prac wzrosło dwukrotnie.',
        },
        {
          where: 'LATWO',
          title: 'Transformacja AI u dealera aut importowanych',
          body: 'Przeanalizowaliśmy procesy, koszty i system motywacyjny, wdrożyliśmy agentów AI dla kadry kierowniczej, monitoring finansowy i automatyczne raporty. Konwersja zapytań o auta z Europy wzrosła o 30%, przychody od klientów B2B o 45%, a import osiągnął 500–550 aut miesięcznie. [[latwoHomePl|Opis na stronie LATWO]]',
        },
        {
          where: 'Instytut, od 2020',
          title: 'Pierwsza w Ukrainie infrastruktura Big Data rynku samochodowego',
          body: 'Dashboardy, comiesięczne raporty, modele prognostyczne. Część danych jest dostępna dla wszystkich w serwisie Instytutu: [[live|rejestracje]] i [[listings|ogłoszenia]].',
        },
        {
          where: 'West Auto Hub, 2017–2024',
          title: 'Program do certyfikacji aut',
          body: 'Opracowałem go od zera, od rozpoznania potrzeb po odbiór. Uruchomiłem tam też dashboardy zarządcze i system KPI oraz pracowałem nad platformą Webex24.',
        },
        {
          where: 'Szkolenie, 2026',
          title: 'Asystenci AI dla każdego działu w trzy dni',
          body: 'Razem z Maryną Aleksandrową szkoliliśmy zespół dealera [[dobro|Dobrokar]]. Uczestnicy zbudowali asystentów dla swoich działów i szefa firmy oraz wskazali co najmniej dziesięć zadań do automatyzacji.',
        },
      ],
    },
    about: {
      title: 'Dlaczego to samo używane auto po dwóch stronach granicy ma tak różną cenę?',
      lede: 'Od tego pytania zaczęła się historia o tym, jak pasja do samochodów i wiara w siłę danych mogą zmienić całą branżę.',
      chapters: [
        {
          year: '2014',
          title: 'Architekt zostaje aktywistą',
          body: 'Właśnie skończyłem architekturę na Politechnice Lwowskiej i zacząłem walczyć o cywilizowany rynek aut używanych. W 2016 r. prawo zmieniło się po raz pierwszy: import zliberalizowano.',
        },
        {
          year: '2016–2017',
          title: '„Mikołaj Zaporożec” zbiera miliony wyświetleń',
          body: 'Byłem jednym z inicjatorów projektu, który stał się fenomenem medialnym. Bezpośrednio doprowadził do zmian w ukraińskim prawie celnym i otworzył rynek dla biznesu.',
        },
        {
          year: '2017–2020',
          title: 'Zakładam „Dostępne Auto”',
          body: 'Organizacja kontynuowała walkę o liberalizację importu. Normy ekologiczne obniżono do Euro-2, w 2018 r. zmieniono akcyzę, a Ukraińcy zyskali dostęp do dobrych aut z zagranicy. Zostałem [[case|współautorem badania]] o tym, ile ograniczenia importu kosztują kupujących i budżet, a na Ukraińskim Uniwersytecie Katolickim uczyłem się zarządzania organizacjami społecznymi.',
        },
        {
          year: '2017–2024',
          title: 'Poznaję branżę od środka',
          body: 'W West Auto Hub doradzałem w marketingu i PR, zostałem głównym analitykiem biznesowym, występowałem w filmach i stworzyłem od zera własny produkt programistyczny.',
        },
        {
          year: '2020',
          title: 'Tworzę centrum analityczne nr 1 w Ukrainie',
          body: 'Założyłem [[amri|Ukraiński Instytut Badań Rynku Motoryzacyjnego]] i doprowadziłem go od pomysłu do pozycji najbardziej znanego w kraju. Z naszych analiz korzystają tysiące firm, organy rządowe, partnerzy międzynarodowi i ponad 120 mediów.',
        },
        {
          year: '2020',
          title: 'Sprowadzam pierwsze w Ukrainie auto odprawione jako wartość historyczna',
          body: 'Aktywnie uczestniczyłem w legalizacji samochodów retro. W 2024 r. wyrosła z tego Staretro, moja firma z branży aut klasycznych.',
        },
        {
          year: '2021',
          title: 'Organizujemy pierwszą konferencję branżową',
          body: 'Instytut przeprowadził pierwszą w Ukrainie konferencję o imporcie i sprzedaży aut używanych. Przyjechało ponad 100 przedstawicieli branży.',
        },
        {
          year: '2021–2023',
          title: 'Otwieram ukraiński rynek przed firmami z Europy',
          body: 'Byłem doradcą strategicznym czeskiej Cebii i niemieckiej Lectury oraz partnerem i ekspertem ds. rynku ukraińskiego w IBRM SAMAR.',
        },
        {
          year: '2023–2026',
          title: 'Przechodzę drogę od analityka do CEO Dilizy.ai',
          body: 'Zaczynałem jako starszy analityk biznesowy, potem odpowiadałem za produkt, a w końcu za całą firmę. W kampaniach BigData osiągnąłem 90% celowanych leadów.',
        },
        {
          year: 'Teraz',
          title: 'Wdrażam AI w firmach i kieruję Instytutem',
          body: 'W 2025 r. ukończyłem studia magisterskie z zarządzania strategicznego w Lublinie i zostałem współwłaścicielem [[latwoPl|LATWO]], gdzie odpowiadam za strategię i architekturę produktów AI.',
        },
      ],
      photoAlt: 'Biały Zaporożec z napisem „Mikołaj Zaporożec” i polską tablicą rejestracyjną przed Radą Najwyższą Ukrainy',
      photoCaption: '„Mikołaj Zaporożec” przed Radą Najwyższą w Kijowie',
      stageAlt: 'Stanisław Buczacki na scenie przy dużym ekranie ze statystykami ukraińskiego rynku samochodowego za 2021 rok, przed nim pełna sala',
      stageCaption: 'Opowiadam o dynamice ukraińskiego rynku samochodowego, 2021 rok',
    },
    media: {
      title: 'Gdy mowa o rynku aut w Ukrainie, pytają mnie',
      figures: [
        { value: '200+', label: 'wzmianek w mediach' },
        { value: '120+', label: 'partnerów medialnych' },
        { value: '300+', label: 'publikacji na stronie Instytutu' },
      ],
      body: [
        'Cytują mnie [[forbes|Forbes]], Wired, [[wards|WardsAuto]], [[fr|Numerama]], Avtocentr i AUTO.RIA. Komentowałem rynek na antenie 1+1, ICTV, Kyiv24, Suspilne, Radia NV i maratonu narodowego.',
        'Piszę dla [[sam26|IBRM SAMAR]], [[a24profile|24 Kanału]] i lb.ua, a wszystkie analizy publikuję na [[author|stronie autora]] w Instytucie.',
      ],
      press: 'Tematy, nagrania i biogram',
      mail: 'Zaproś mnie na konferencję lub do rozmowy',
      photoAlt: 'Stanisław Buczacki na konferencji przy ekranie z miesięcznym wykresem rynku samochodowego',
    },
    people: {
      title: 'Co mówią ludzie, z którymi pracowałem',
      note: 'Rekomendacje z [[linkedin|mojego profilu na LinkedInie]]',
      more: 'Pięć kolejnych rekomendacji',
      items: [
        {
          name: 'Wojciech Drzewiecki',
          role: 'CEO & President, IBRM SAMAR',
          photo: 'drzewiecki',
          quote: 'Stworzył odpowiednik IBRM SAMAR na rynku ukraińskim, który szybko stał się podstawowym źródłem wiedzy o rynku motoryzacyjnym w Ukrainie.',
        },
        {
          name: 'Dmytro Dutko',
          role: 'Product Designer, Dilizy.ai',
          photo: 'dutko',
          quote: 'Idealnie łączy głęboką wiedzę motoryzacyjną z ostrym myśleniem produktowym. Proaktywny, praktyczny lider, który naprawdę wie, jak połączyć wielkie cele biznesowe z konkretnymi rozwiązaniami produktowymi.',
        },
        {
          name: 'Artem Umanets',
          role: 'CEO AUTO.RIA',
          photo: 'umanets',
          quote: 'Gorąco polecam Stanisława Buczackiego jako analityka biznesowego i eksperta od wejścia na rynek. Posiada rzadką kombinację głębokich umiejętności analitycznych i praktycznego myślenia przedsiębiorczego.',
        },
        {
          name: 'Piotr Baranowicz',
          role: 'Vice President CEE, AUTO1 Group',
          photo: 'baranowicz',
          quote: 'Pomógł nam lepiej zrozumieć to złożone środowisko prawne i biznesowe.',
        },
        {
          name: 'Klaudia Janczak',
          role: 'Country Manager, BCA Polska',
          photo: 'janczak',
          quote: 'Nasza współpraca zawsze przebiegała profesjonalnie i w dobrej atmosferze. To rzetelny i godny zaufania partner biznesowy!',
        },
        {
          name: 'Daniel Artisiuk',
          role: 'B2B Growth, carVertical',
          photo: 'artisiuk',
          quote: 'Stanisław to osoba, do której się zwracasz, gdy potrzebujesz zrozumieć, co naprawdę dzieje się na rynku motoryzacyjnym, szczególnie na Ukrainie. Prawdziwa przyjemność z nim pracować!',
        },
        {
          name: 'Maryna Aleksandrova',
          role: 'Senior Product Manager, Automotive & AI SaaS',
          quote: 'Z wielką przyjemnością polecam Stanisława jako wysoko wykwalifikowanego analityka danych, eksperta rynku motoryzacyjnego i specjalistę ds. strategicznego rozwoju biznesu.',
        },
        {
          name: 'Mikhail Hlushko',
          role: 'CEO, Automoto.ua',
          photo: 'hlushko',
          quote: 'Ma unikalne zdolności „wyczuwania” danych i budowania na ich podstawie trafnych wniosków.',
        },
        {
          name: 'Vladimir Dubrovskiy',
          role: 'Senior Economist, CASE Ukraine',
          photo: 'dubrovskyi',
          quote: 'Młody, ambitny i bardzo entuzjastyczny profesjonalista z silnymi umiejętnościami pisarskimi, analitycznymi i rzeczniczymi. Wie prawie wszystko o ukraińskim rynku motoryzacyjnym.',
        },
        {
          name: 'Waldemar Lichter',
          role: 'Senior Manager, Germany Trade and Invest',
          quote: 'Najlepszy ekspert od tematyki motoryzacyjnej dla Ukrainy i Europy, jakiego znam!',
        },
        {
          name: 'Felipe Munoz',
          role: 'Motor Industry Specialist',
          photo: 'munoz',
          quote: 'Jego profesjonalizm i oddanie wyjaśniają wysoką jakość jego danych.',
        },
      ],
    },
    cases: {
      title: 'Co widać w danych rynkowych',
      items: [
        {
          key: 'dealers',
          title: 'Jeden klient czy trzynastu?',
          body: [
            'Sprzedając oprogramowanie dealerom, łatwo policzyć jedną sieć trzynaście razy. W Instytucie przypisaliśmy 21 123 ogłoszenia do 620 rozpoznanych profili sprzedawców. Aż 13 profili należało do jednej sieci.',
          ],
          source: '[[dealers|Analiza sieci dealerskich]], październik 2026',
        },
        {
          key: 'ev',
          title: 'Gdzie szukać miejsca na szybką ładowarkę?',
          body: [
            'W obwodzie tarnopolskim wskaźnik pierwszych rejestracji elektrycznych aut osobowych na jedną lokalizację szybkiego ładowania wyniósł 25,7. W Kijowie i obwodzie kijowskim łącznie było to 7,9. Zestawiliśmy rejestracje ze stycznia–sierpnia 2026 r. z bazą lokalizacji EVBOOST o mocy co najmniej 40 kW z 21 października.',
          ],
          source: '[[ev|Analiza Instytutu na podstawie danych EVBOOST]], październik 2026',
        },
        {
          key: 'retro',
          title: 'Czy każde stare auto to klasyk?',
          body: [
            'We wrześniu 2026 r. na AUTO.RIA pojawiło się 2 588 samochodów osobowych z 1995 r. lub starszych. Mediana ceny w ogłoszeniach wynosiła 1 300 USD, a tylko 34 auta kosztowały 10 000 USD lub więcej. Sam wiek niczego nie gwarantuje: patrzę na wersję, oryginalność, stan i pochodzenie.',
          ],
          source: '[[retro|Co decyduje o wartości kolekcjonerskiej auta]], październik 2026',
        },
      ],
      tool: {
        title: 'Ile kapitału wiążą auta na placu?',
        body: 'Sprzedajesz 12 aut miesięcznie po 15 000 USD. Jeśli od zakupu do sprzedaży mija 45 dni zamiast 30, na zapas potrzeba dodatkowych 90 000 USD. Zrobiłem kalkulator, który policzy to na Twoich danych.',
        link: 'Otwórz kalkulator',
        base: '30 dni, 12 aut w zapasie',
        extra: '45 dni, jeszcze 6 aut',
        figureAlt: 'Schemat placu: 12 aut w zapasie przy 30 dniach do sprzedaży i 6 kolejnych, gdy sprzedaż trwa 45 dni',
      },
    },
    offwork: {
      title: 'Po pracy',
      items: [
        {
          title: 'Rodzinne archiwum i Gemini',
          body: 'Zajmuję się genealogią. Teczka osobowa mojego przodka to dziesiątki stron rękopisu w dawnej niemczyźnie z czasów Austro-Węgier. Tłumacze wzięliby ponad 5 000 euro. [[blogArchivePl|Odczytałem ją z pomocą AI w kilka dni]].',
        },
        {
          title: 'Samochody klasyczne',
          body: 'W garażu historia zaczyna się od numeru nadwozia. Czasem szukanie tego, co się za nim kryje, wciąga mnie nie mniej niż samo auto.',
        },
        {
          title: 'Vibe coding',
          body: 'Buduję programy zwykłymi słowami, bez zespołu programistów. Tak [[blogSitePl|zrobiłem stronę z Manusem i Codeksem]].',
        },
        {
          title: 'Podróże',
          body: 'Odwiedziłem ponad 40 krajów.',
        },
      ],
    },
    contactBlock: {
      title: 'Napisz do mnie',
      body: 'O AI w Twojej firmie, pomyśle na produkt, rynku samochodowym, wspólnej analizie albo wywiadzie. Wystarczy kilka zdań.',
      mail: 'Napisz do Stanisława',
    },
  },
  stock: {
    title: 'Ile kapitału potrzebujesz na zapas samochodów?',
    lede: 'Przy stałej sprzedaży 12 aut miesięcznie i średnim czasie od zakupu do sprzedaży wynoszącym 45 dni w zapasie masz średnio 18 aut. Gdy ten czas spada do 30 dni, wystarczy 12. Sprawdź, co taka różnica oznacza u Ciebie.',
    reading: {
      title: 'Jak czytać wynik?',
      body: [
        'W przykładzie różnica wynosi sześć aut po 15 000 USD. Dłuższy cykl wymaga więc dodatkowych 90 000 USD kapitału. Ta kwota nie oznacza utraconego zysku. Czasem warto poczekać na kupca, jeśli wyższa marża pokrywa koszty i ryzyko.',
        'Weź daty zakupu i sprzedaży z ewidencji. Przy imporcie uwzględnij też transport i przygotowanie auta. Oddziel własny zapas od samochodów przyjętych w komis.',
      ],
    },
    listing: {
      title: 'Czy po ogłoszeniu można poznać czas sprzedaży?',
      body: [
        'W Instytucie przeanalizowaliśmy 69 030 używanych samochodów osobowych z unikalnymi numerami VIN, które po raz pierwszy pojawiły się na AUTO.RIA we wrześniu 2026 r. W ciągu siedmiu dni z oferty zniknęły 10 932 auta i do 7 października nie pojawiły się ponownie.',
      ],
      after: [
        'W najtańszej grupie odsetek wycofanych ofert był czterokrotnie wyższy niż w przedziale 30–50 tys. USD. Sprzedający mógł usunąć ofertę z różnych powodów. Dlatego do obliczenia czasu zaangażowania kapitału używam dat rzeczywistych transakcji.',
      ],
      sources: ['[[rotation|Analiza Instytutu]], 8 października 2026', '[[a24|Mój artykuł w Auto24]], 9 października 2026'],
    },
    check: {
      title: 'Co sprawdziłbym w Twojej firmie?',
      body: [
        'Wybierz dwa modele o podobnym koszcie zakupu. Porównaj marżę po kosztach bezpośrednich oraz liczbę dni od zakupu do sprzedaży. Sprawdź też auta, które wciąż czekają na kupca. To one mogą wyjaśnić, dlaczego brakuje gotówki na kolejną partię.',
      ],
      mail: 'Porozmawiajmy o rotacji zapasu',
    },
    calc: {
      formula: 'Kapitał w zapasie = liczba aut sprzedanych w 30 dni × średni koszt auta × dni do sprzedaży ÷ 30',
      units: 'Sprzedaż w ciągu 30 dni, szt.',
      cost: 'Średni koszt auta, USD',
      a: 'Okres bazowy, dni',
      b: 'Drugi wariant, dni',
      avg: 'Średni zapas, szt.',
      cash: 'Kapitał w zapasie',
      diff: 'Zmiana zapotrzebowania na kapitał',
      reset: 'Przywróć przykład',
      errors: {
        positive: 'Podaj liczbę większą od zera',
        integer: 'Podaj liczbę całkowitą',
        decimals: 'Najwyżej dwa miejsca po przecinku',
        large: 'Zbyt duża liczba',
      },
      note: 'Szacunek przy stałej sprzedaży i stałym średnim koszcie. Pomija kredyt, sezonowość i odroczone płatności. Obliczenia w przeglądarce.',
    },
    chart: {
      title: 'Odsetek ofert wycofanych w ciągu 7 dni według ceny w USD',
      scope: 'AUTO.RIA, Ukraina, wrzesień 2026. Wycofanie oferty nie potwierdza sprzedaży.',
      price: 'Cena, USD',
      share: 'Wycofane w ciągu 7 dni',
      first: 'do 3 000',
    },
  },
  ai: {
    title: 'Jak wdrażam AI w branży motoryzacyjnej',
    lede: 'Według raportu handlowiec odpowiedział w dwie minuty. Ale czy klient dostał to, o co prosił? Od takich pytań zaczynam audyt, a modele i narzędzia wybieram później.',
    example: {
      title: 'Przykładowa rozmowa z importerem',
      quote: '„Ile ostatecznie zapłacę za tego Tucsona z dostawą do Lwowa i odprawą celną?”',
      reply:
        'Handlowiec odpowiada „Sprawdzę i wrócę z informacją”. CRM rejestruje odpowiedź. Kto teraz przygotuje wycenę i kiedy klient ją dostanie?',
      task: 'Ustawiłbym w CRM zadanie. Jeśli brakuje terminu, system prosi o jego wskazanie. Handlowiec sprawdza kwotę. Kierownik widzi, którzy klienci wciąż czekają na wycenę.',
      card: {
        title: 'Wpis w CRM',
        task: 'Wyślij pełną wycenę Hyundaia Tucsona z dostawą do Lwowa',
        due: 'Termin',
        dueValue: 'brak, zapytać handlowca',
        status: 'Klient',
        statusValue: 'czeka na wycenę',
        note: 'Przykład poglądowy',
      },
    },
    steps: {
      title: 'Od audytu do działającego systemu',
      items: [
        { title: 'Audyt', body: 'Biorę próbkę zanonimizowanych rozmów, dokumentów i zadań. Sprawdzam, kto za co odpowiada i w którym miejscu praca staje.' },
        { title: 'Proste poprawki', body: 'Jeśli w CRM brakuje obowiązkowego pola albo przypomnienia, zaczynam właśnie od nich. AI nie jest tu potrzebne.' },
        { title: 'Prototyp', body: 'Tam, gdzie trzeba zrozumieć treść rozmowy lub dokumentu, testuję AI. Liczę, ile obietnic pominęło i ile zbędnych zadań utworzyło.' },
        { title: 'Integracja albo własny produkt', body: 'Prototyp, który trzyma jakość, wbudowuję w istniejący CRM. Jeśli systemu dla takiego procesu nie ma, projektuję własny.' },
        { title: 'Szkolenie', body: 'Ludzie, którzy będą pracować z systemem na co dzień, uczą się sprawdzać odpowiedzi AI i wiedzą, kiedy przejąć rozmowę.' },
        { title: 'Pomiar', body: 'Porównuję odsetek wycen wysłanych na czas przed zmianą i po niej. Osobno liczę czas poświęcony na poprawki.' },
      ],
    },
    areas: {
      title: 'Gdzie AI pomaga w branży motoryzacyjnej',
      items: [
        { title: 'Sprzedaż', body: 'Pierwsza odpowiedź w komunikatorze, podział zapytań, pilnowanie obietnic złożonych klientowi.' },
        { title: 'Zakupy i aukcje', body: 'Analiza cen i historii aukcji, dobór auta do zapytania.' },
        { title: 'Dostawa', body: 'Status każdego auta i informacja dla klienta bez ręcznych telefonów.' },
        { title: 'Dokumenty', body: 'Umowy i faktury, odczytywanie skanów i rękopisów.' },
        { title: 'Zarządzanie', body: 'Monitoring finansowy, automatyczne raporty, wskaźniki działów.' },
        { title: 'Treści', body: 'Opisy aut, posty, artykuły z wykresami i tłumaczeniami.' },
      ],
    },
    tools: {
      title: 'Którego AI do czego używam',
      items: [
        { title: 'Claude', body: 'Duże zbiory danych, kod i złożona analityka. Listę 2 000 sprzedawców z jednego nieuporządkowanego pliku tekstowego uporządkowałem w jeden wieczór.' },
        { title: 'Gemini', body: 'Skany, rękopisy, dokumenty archiwalne i badania oparte na wielu źródłach.' },
        { title: 'ChatGPT', body: 'Teksty, pomysły i codzienne sprawy zawodowe.' },
      ],
    },
    teams: {
      title: 'Trzy dni z zespołem dealera',
      body: 'Razem z Maryną Aleksandrową szkoliłem zespół firmy [[dobro|Dobrokar]]. Uczestnicy zbudowali asystentów AI do zadań swoich działów i wskazali co najmniej dziesięć miejsc do automatyzacji.',
    },
    writing: {
      title: 'Piszę o AI z własnego doświadczenia',
      items: [
        '[[blogToolsPl|Claude, Gemini czy ChatGPT: które narzędzie do jakiego zadania]]',
        '[[blogArchivePl|Jak AI odczytało rękopis, za którego tłumaczenie trzeba było zapłacić 5 000 euro]]',
        '[[blogBrandPl|Jak raz wytłumaczyć AI swoją markę]]',
        '[[blogSitePl|Strona bez programisty: Manus i Codex]]',
      ],
    },
    company: 'Gdy do wdrożenia potrzebny jest zespół, pracuję razem z [[latwoHomePl|LATWO]]. Audyt, programowanie, integracje i szkolenia są tam w jednych rękach.',
    mailAi: 'Porozmawiajmy o AI w mojej firmie',
    mailTraining: 'Zaproś mnie na szkolenie',
    privacy: 'W pierwszej wiadomości wystarczy opisać proces, który zabiera najwięcej czasu. Pomiń dane klientów.',
  },
  press: {
    title: 'Stanisław Buczacki dla mediów i organizatorów konferencji',
    lede: 'Komentuję wdrożenia AI w firmach oraz ceny, import i sprzedaż samochodów w Ukrainie. Występuję na konferencjach i prowadzę warsztaty. Podaj temat, format, datę, godzinę i strefę czasową. Jeśli potrzebujesz komentarza, napisz, do kiedy mam go przesłać.',
    mail: 'Poproś o komentarz lub wystąpienie',
    tel: 'Zadzwoń',
    bio: {
      title: 'Biogram dla redakcji',
      text: 'Stanisław Buczacki jest ekspertem wdrożeń AI w branży motoryzacyjnej i najczęściej cytowanym ekspertem rynku motoryzacyjnego w Ukrainie. Współwłaściciel agencji doradczej AI LATWO, założyciel i szef Ukraińskiego Instytutu Badań Rynku Motoryzacyjnego, centrum analitycznego nr 1 w branży. Prowadzi audyty procesów, projektuje oprogramowanie, automatyzacje i agentów AI. Do marca 2026 r. był CEO Dilizy.ai, pierwszej w Ukrainie platformy AI dla branży motoryzacyjnej. Z wykształcenia architekt. Jeden z inicjatorów projektu „Mikołaj Zaporożec”, po którym zmieniło się prawo celne. W 2020 r. sprowadził pierwsze w Ukrainie auto odprawione jako wartość historyczna. Interesuje się klasycznymi samochodami i genealogią.',
    },
    topics: {
      title: 'Tematy wystąpień',
      items: [
        'Redakcja bez ludzi. Jak działa pierwszy w Ukrainie w pełni autonomiczny portal motoryzacyjny.',
        'Handlowiec odpisał. Czy klient dostał ofertę? AI w analizie sprzedaży.',
        'Nie ma gotowego narzędzia. Jak firma może zbudować własny produkt z AI.',
        'Co kupują Ukraińcy? Jak interpretować dane o rejestracjach, imporcie i odsprzedaży.',
        'Jak ruch obywatelski zmienił prawo. Historia „Mikołaja Zaporożca”.',
      ],
    },
    list: {
      title: 'Wystąpienia i publikacje',
      items: [
        { key: 'sam26', outlet: 'IBRM SAMAR', year: 2026, lang: 'pl', text: 'Mój artykuł o ukraińskich dealerach pod ostrzałem' },
        { key: 'sam', outlet: 'IBRM SAMAR', year: 2024, lang: 'pl', text: 'Moja analiza wpływu blokady granicy na import aut' },
        { key: 'newsroom', outlet: 'LATWO, YouTube', year: 2026, lang: 'uk', text: 'Film o autonomicznej platformie medialnej' },
        { key: 'wards', outlet: 'WardsAuto', year: 2023, lang: 'en', text: 'Komentarz o roli rynku wtórnego w czasie wojny' },
        { key: 'webinar', outlet: 'AUTO.RIA', year: 2024, lang: 'uk', text: 'Nagranie webinaru o kupujących na rynku wtórnym' },
        { key: 'radio', outlet: 'Hromadske Radio', year: 2025, lang: 'uk', text: 'Rozmowa o imporcie aut elektrycznych' },
        { key: 'fr', outlet: 'Numerama', year: 2024, lang: 'fr', text: 'Skąd popularność Volkswagena ID.4 w Ukrainie' },
        { key: 'forbes', outlet: 'Forbes Ukraine', year: 2022, lang: 'uk', text: 'Komentarz o ulgach i cenach aut używanych' },
        { key: 'conference', outlet: 'AUTO.RIA', year: 2022, lang: 'uk', text: 'Moje wystąpienie o konkurencji aut nowych i prawie nowych' },
      ],
    },
  },
};
