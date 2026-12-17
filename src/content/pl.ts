import type { Content } from './types.ts';

export const pl: Content = {
  name: 'Stanisław Buczacki',
  nav: { about: 'O mnie', cases: 'Analizy', expertise: 'Współpraca', press: 'Dla mediów', write: 'Napisz do mnie' },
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
    stock: 'Analiza zakupów i rotacji zapasu',
    market: 'Wejście na rynek ukraiński',
    ai: 'CRM i automatyzacja sprzedaży',
    training: 'Szkolenie AI dla zespołu',
    press: 'Zapytanie prasowe lub zaproszenie na konferencję',
  },
  home: {
    role: 'Najczęściej cytowany ekspert rynku motoryzacyjnego w Ukrainie',
    lede: 'Zbudowałem od zera centrum analityczne rynku motoryzacyjnego nr 1 w Ukrainie. Byłem wśród inicjatorów „Mikołaja Zaporożca”, po którym zmieniło się prawo. Dziś badam rynek, doradzam branży i tworzę produkty AI.',
    contact: 'Napisz do mnie',
    story: 'Moja historia',
    head: 'Założyciel i szef [[amri|Ukraińskiego Instytutu Badań Rynku Motoryzacyjnego]]',
    portraitAlt: 'Portret Stanisława Buczackiego',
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
          body: 'Organizacja kontynuowała walkę o liberalizację importu. Normy ekologiczne obniżono do Euro-2, w 2018 r. zmieniono akcyzę, a Ukraińcy zyskali dostęp do dobrych aut z zagranicy. Wtedy też zostałem [[case|współautorem badania]] o tym, ile ograniczenia importu kosztują kupujących i budżet.',
        },
        {
          year: '2017–2024',
          title: 'Buduję analitykę i marketing West Auto Hub',
          body: 'Byłem głównym analitykiem biznesowym, doradzałem w marketingu i PR. Opracowałem od zera program do certyfikacji aut, uruchomiłem dashboardy zarządcze i system KPI, występowałem w filmach.',
        },
        {
          year: '2020',
          title: 'Tworzę centrum analityczne nr 1 w Ukrainie',
          body: 'Założyłem [[amri|Ukraiński Instytut Badań Rynku Motoryzacyjnego]] i doprowadziłem go od pomysłu do pozycji najbardziej znanego w kraju. Stworzyłem pierwszą w Ukrainie infrastrukturę Big Data dla rynku samochodowego. Z naszych analiz korzystają tysiące firm, organy rządowe, partnerzy międzynarodowi i ponad 120 mediów.',
        },
        {
          year: '2020',
          title: 'Sprowadzam pierwsze w Ukrainie auto odprawione jako wartość historyczna',
          body: 'Aktywnie uczestniczyłem w legalizacji samochodów retro. W 2024 r. wyrosła z tego Staretro, moja firma z branży aut klasycznych.',
        },
        {
          year: '2021–2023',
          title: 'Otwieram ukraiński rynek przed firmami z Europy',
          body: 'Byłem doradcą strategicznym czeskiej Cebii i niemieckiej Lectury oraz partnerem i ekspertem ds. rynku ukraińskiego w IBRM SAMAR.',
        },
        {
          year: '2023–2026',
          title: 'Przechodzę drogę od analityka do CEO Dilizy.ai',
          body: 'Zaprojektowałem i uruchomiłem ekosystem pierwszej w Ukrainie platformy AI dla branży motoryzacyjnej i wprowadziłem ją na rynek polski. Przeniosłem rozwój do własnego zespołu: koszty spadły o 40%, a tempo prac wzrosło dwukrotnie. W kampaniach BigData osiągnąłem 90% celowanych leadów.',
        },
        {
          year: 'Teraz',
          title: 'Kieruję Instytutem i projektuję produkty AI',
          body: 'W 2025 r. ukończyłem studia magisterskie z zarządzania strategicznego w Lublinie i zostałem współwłaścicielem [[latwo|LATWO]]. Lubię przejść całą drogę od pytania właściciela firmy do narzędzia, które jego zespół otworzy jutro rano.',
        },
      ],
      photoAlt: 'Biały Zaporożec z napisem „Mikołaj Zaporożec” i polską tablicą rejestracyjną przed Radą Najwyższą Ukrainy',
      photoCaption: '„Mikołaj Zaporożec” przed Radą Najwyższą w Kijowie',
    },
    cases: {
      title: 'Co widać w danych',
      items: [
        {
          key: 'dealers',
          title: 'Jeden klient czy trzynastu?',
          body: [
            'W Instytucie przypisaliśmy 21 123 ogłoszenia do 620 rozpoznanych profili sprzedawców. Aż 13 profili należało do jednej sieci.',
            'Sprzedając oprogramowanie, najpierw sprawdziłbym, czy decyzję o zakupie podejmuje centrala, czy każdy oddział osobno.',
          ],
          source: '[[dealers|Analiza sieci dealerskich]], październik 2026',
        },
        {
          key: 'ev',
          title: 'Gdzie szukać miejsca na szybką ładowarkę?',
          body: [
            'W obwodzie tarnopolskim wskaźnik pierwszych rejestracji elektrycznych aut osobowych na jedną lokalizację szybkiego ładowania wyniósł 25,7. W Kijowie i obwodzie kijowskim łącznie było to 7,9. Zestawiliśmy rejestracje ze stycznia–sierpnia 2026 r. z bazą lokalizacji EVBOOST o mocy co najmniej 40 kW z 21 października.',
            'Przed wyborem działki sprawdziłbym jeszcze ruch, konkurencję i koszt przyłącza.',
          ],
          source: '[[ev|Analiza Instytutu na podstawie danych EVBOOST]], październik 2026',
        },
        {
          key: 'retro',
          title: 'Czy każde stare auto to klasyk?',
          body: [
            'We wrześniu 2026 r. na AUTO.RIA pojawiło się 2 588 samochodów osobowych z 1995 r. lub starszych. Mediana ceny w ogłoszeniach wynosiła 1 300 USD, a tylko 34 auta kosztowały 10 000 USD lub więcej.',
            'Sam wiek niczego nie gwarantuje. Patrzę na konkretną wersję, oryginalność, stan i pochodzenie auta.',
          ],
          source: '[[retro|Co decyduje o wartości kolekcjonerskiej auta]], październik 2026',
        },
      ],
    },
    example: {
      title: 'Ile kapitału wiążą auta na placu?',
      body: [
        'Sprzedajesz 12 aut miesięcznie. Każde kosztuje Cię średnio 15 000 USD. Jeśli od zakupu do sprzedaży mija 45 dni zamiast 30, przy tej samej sprzedaży potrzebujesz dodatkowych 90 000 USD na sfinansowanie zapasu.',
        'To wartość sześciu dodatkowych aut, które czekają na kupca.',
      ],
      link: 'Policz na własnych danych',
      base: '30 dni, 12 aut w zapasie',
      extra: '45 dni, jeszcze 6 aut',
      figureAlt: 'Schemat placu: 12 aut w zapasie przy 30 dniach do sprzedaży i 6 kolejnych, gdy sprzedaż trwa 45 dni',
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
    expertise: {
      title: 'W czym mogę pomóc?',
      items: [
        {
          key: 'market',
          title: 'Kto w Ukrainie kupi nasz produkt?',
          body: 'Sprawdzę, ilu potencjalnych odbiorców ma Twoja usługa, jak działają sieci dealerskie i kto podejmuje decyzje o zakupie.',
          result: 'Otrzymasz oszacowanie wielkości rynku, listę potencjalnych partnerów i plan pierwszych rozmów.',
          mail: 'Omówmy wejście na rynek ukraiński',
        },
        {
          key: 'stock',
          title: 'Które auta warto mieć na placu?',
          body: 'Porównam ceny ofertowe konkurencji z Twoimi kosztami, marżą i czasem sprzedaży.',
          result:
            'Wskażę modele i przedziały cenowe warte uwagi oraz te, w których warto ograniczyć zapas. Pokażę też, co trzeba jeszcze sprawdzić przed zakupem.',
          mail: 'Przeanalizujmy mój zapas',
        },
        {
          key: 'ai',
          title: 'Dlaczego przybywa zapytań, a sprzedaż stoi w miejscu?',
          body: 'Prześledzę drogę klienta od reklamy do zapłaty. Sprawdzę, które zapytania zostają bez odpowiedzi i co handlowcy przepisują ręcznie.',
          result:
            'Otrzymasz listę zmian w CRM i plan testu pierwszej automatyzacji. W razie potrzeby pomogę przygotować prototyp i przeszkolić zespół.',
          mail: 'Porozmawiajmy o CRM',
          more: 'Jak sprawdzam proces sprzedaży',
        },
      ],
      startTitle: 'Jak zaczniemy współpracę?',
      start:
        'Napisz, jaką decyzję chcesz podjąć i co już udało się sprawdzić. Czasem wystarczy jedna konsultacja. Jeśli potrzebna będzie analiza lub wdrożenie, przed rozpoczęciem uzgodnimy zakres, efekt pracy i cenę.',
    },
    offwork: {
      title: 'Po pracy',
      body: [
        'Zajmuję się klasycznymi samochodami i genealogią. Czasem wystarczy nazwisko na marginesie dokumentu albo numer nadwozia, żeby zacząć szukać całej historii.',
        'Wciąga mnie też vibe coding i podróże, odwiedziłem ponad 40 krajów.',
      ],
    },
    contactBlock: {
      title: 'Napisz do mnie',
      body: 'O rynku, wspólnej analizie, wywiadzie albo sprawie zawodowej. Wystarczy kilka zdań.',
      mail: 'Napisz do Stanisława',
    },
    data: 'Szukasz danych? Zobacz [[live|rejestracje]] i [[listings|ogłoszenia]] w serwisie Instytutu.',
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
    title: 'AI i CRM u dealera. Gdzie giną zapytania klientów?',
    lede: 'Raport pokazuje, że handlowiec odpowiedział w dwie minuty. Czy klient dostał to, o co prosił? Od tego zaczynam analizę sprzedaży.',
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
      title: 'Co sprawdzimy przed wdrożeniem?',
      items: [
        'Na próbce zanonimizowanych rozmów sprawdzimy, co obiecano i kto odpowiada za kolejny krok.',
        'Porównamy ustalenia z zadaniami w CRM. Czasem wystarczy obowiązkowe pole lub przypomnienie.',
        'Tam, gdzie trzeba zrozumieć treść rozmowy, przetestujemy AI. Policzymy pominięte ustalenia i zbędne zadania.',
        'Porównamy odsetek wycen wysłanych na czas przed pilotażem i w jego trakcie. Sprawdzimy też, ile czasu zajmują poprawki.',
      ],
    },
    result: {
      title: 'Co otrzymasz?',
      body: 'Po analizie dostaniesz schemat procesu, listę miejsc, w których giną zapytania, i plan testu z kryteriami oceny. Osobno możemy uzgodnić wykonanie prototypu, integrację z CRM i szkolenie zespołu.',
    },
    teams: {
      title: 'Przykład szkolenia',
      body: 'Razem z Maryną Aleksandrową przez trzy dni pracowałem z zespołem firmy dealerskiej [[dobro|Dobrokar]]. Uczestnicy przygotowali asystentów AI dla swoich działów i wskazali co najmniej dziesięć zadań do automatyzacji.',
    },
    mailAi: 'Omówmy mój CRM',
    mailTraining: 'Zapytaj o szkolenie',
    privacy: 'W pierwszej wiadomości wystarczy nazwa CRM i przykład ręcznie wykonywanej czynności. Pomiń dane klientów.',
    serviceName: 'Analiza procesu sprzedaży i CRM u dealera samochodów',
  },
  press: {
    title: 'Stanisław Buczacki dla mediów i organizatorów konferencji',
    lede: 'Komentuję ceny samochodów, import i sprzedaż w Ukrainie. Prowadzę prelekcje i warsztaty o pracy dealerów z danymi, CRM i AI. Podaj temat, format, datę, godzinę i strefę czasową. Jeśli potrzebujesz komentarza, napisz, do kiedy mam go przesłać.',
    mail: 'Poproś o komentarz lub wystąpienie',
    tel: 'Zadzwoń',
    bio: {
      title: 'Biogram dla redakcji',
      text: 'Stanisław Buczacki jest najczęściej cytowanym ekspertem rynku motoryzacyjnego w Ukrainie, założycielem i szefem Ukraińskiego Instytutu Badań Rynku Motoryzacyjnego, centrum analitycznego nr 1 w branży. Z wykształcenia architekt. Jeden z inicjatorów projektu „Mikołaj Zaporożec”, po którym zmieniło się prawo celne. W 2020 r. sprowadził pierwsze w Ukrainie auto odprawione jako wartość historyczna. Od 2017 r. doradza firmom motoryzacyjnym, pomaga im wykorzystywać dane i AI. Współwłaściciel LATWO. Interesuje się klasycznymi samochodami i genealogią.',
    },
    topics: {
      title: 'Tematy wystąpień',
      items: [
        'Co kupują Ukraińcy? Jak interpretować dane o rejestracjach, imporcie i odsprzedaży.',
        'Ile kosztuje dodatkowy miesiąc na placu? Planowanie zakupów u dealera.',
        'Handlowiec odpisał. Czy klient dostał ofertę? AI w analizie sprzedaży.',
      ],
    },
    list: {
      title: 'Wystąpienia i publikacje',
      items: [
        { key: 'sam26', outlet: 'IBRM SAMAR', year: 2026, lang: 'pl', text: 'Mój artykuł o ukraińskich dealerach pod ostrzałem' },
        { key: 'sam', outlet: 'IBRM SAMAR', year: 2024, lang: 'pl', text: 'Moja analiza wpływu blokady granicy na import aut' },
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
