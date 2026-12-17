import type { Content } from './types.ts';

export const en: Content = {
  name: 'Stanislav Buchatskyi',
  nav: { about: 'About', cases: 'Research', expertise: 'Work with me', press: 'Media & speaking', write: 'Get in touch' },
  ui: {
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
    back: 'Back to top',
    copyBio: 'Copy bio',
    copyEmail: 'Copy email',
    success: 'Copied',
    error: 'Select and copy the text',
    phone: 'Phone',
    email: 'Email',
    more: 'More coverage',
    notFound: 'This page does not exist',
    notFoundText: 'The link may be outdated. Start from the home page.',
  },
  mail: {
    general: 'Message from your website',
    stock: 'Inventory and purchasing review',
    market: 'Ukraine market entry',
    ai: 'CRM and sales automation',
    training: 'Team AI workshop',
    press: 'Media or speaking request',
  },
  home: {
    role: 'Ukraine’s most cited car market expert',
    lede: 'I built the country’s No. 1 automotive analytics centre from scratch. I was among the initiators of Mykola Zaporozhets, the campaign that changed the law. Today I research the market, advise automotive companies and build AI products.',
    contact: 'Get in touch',
    story: 'My story',
    head: 'Founder and head of the [[amri|Automotive Market Research Institute]] in Ukraine',
    portraitAlt: 'Portrait of Stanislav Buchatskyi',
    about: {
      title: 'Why does the same used car cost so much more on one side of a border?',
      lede: 'That question started a story about how a passion for cars and a belief in data can change a whole industry.',
      chapters: [
        {
          year: '2014',
          title: 'An architect turns activist',
          body: 'I had just finished architecture at Lviv Polytechnic when I joined the fight for a civilised used car market. In 2016 the law changed for the first time and imports were liberalised.',
        },
        {
          year: '2016–2017',
          title: 'Mykola Zaporozhets gets millions of views',
          body: 'I was one of the initiators of the project, which became a media phenomenon. It led directly to changes in Ukraine’s customs law and opened the market for business.',
        },
        {
          year: '2017–2020',
          title: 'I found Accessible Auto',
          body: 'The civic association kept fighting for open imports. Emission requirements were lowered to Euro 2, excise duties changed in 2018, and Ukrainians gained access to good cars from abroad. I also [[case|co-authored a study]] on what import restrictions cost buyers and the state budget.',
        },
        {
          year: '2017–2024',
          title: 'I build analytics and marketing at West Auto Hub',
          body: 'I was head business analyst and advised on marketing and PR. I developed the company’s vehicle certification software from scratch, launched management dashboards and a KPI system, and appeared in its videos.',
        },
        {
          year: '2020',
          title: 'I create Ukraine’s No. 1 automotive analytics centre',
          body: 'I founded the [[amri|Automotive Market Research Institute]] and took it from an idea to the best-known centre of its kind in the country. I created Ukraine’s first Big Data infrastructure for the car market. Thousands of companies, government agencies, international partners and more than 120 media outlets use our analysis.',
        },
        {
          year: '2020',
          title: 'I clear the first car through Ukrainian customs as a historical treasure',
          body: 'I took an active part in legalising classic cars. In 2024 this grew into Staretro, my classic car company.',
        },
        {
          year: '2021–2023',
          title: 'I open the Ukrainian market to European companies',
          body: 'I was a strategic adviser to Cebia in Czechia and Lectura in Germany, and a partner and Ukraine market expert at IBRM SAMAR in Poland.',
        },
        {
          year: '2023–2026',
          title: 'I go from analyst to CEO at Dilizy.ai',
          body: 'I designed and launched the ecosystem of Ukraine’s first AI platform for the automotive industry and took it to the Polish market. I moved development in-house, which cut costs by 40% and doubled delivery speed. Our Big Data campaigns reached 90% qualified leads.',
        },
        {
          year: 'Now',
          title: 'I lead the Institute and design AI products',
          body: 'In 2025 I completed a master’s in strategic management in Lublin and became a co-owner of [[latwo|LATWO]]. I like to go the whole way from an owner’s question to a tool their team will open tomorrow morning.',
        },
      ],
      photoAlt: 'A white Zaporozhets car lettered “Mykola Zaporozhets”, with Polish plates, outside the Ukrainian parliament',
      photoCaption: 'Mykola Zaporozhets outside the parliament in Kyiv',
    },
    cases: {
      title: 'What the data shows',
      items: [
        {
          key: 'dealers',
          title: 'One buyer or thirteen?',
          body: [
            'At the Institute, we matched 21,123 listings to 620 identifiable seller profiles. One dealer group accounted for 13 profiles.',
            'If I were selling software to that group, I’d first check whether each branch buys independently or head office makes the decision.',
          ],
          source: '[[dealers|Mapping Ukrainian dealer groups]], October 2026',
        },
        {
          key: 'ev',
          title: 'Where should an EV charging operator look first?',
          body: [
            'Ternopil region recorded 25.7 first registrations of electric passenger cars per fast-charging location, compared with 7.9 for Kyiv city and the surrounding region combined. We matched January–August 2026 registrations against EVBOOST’s 21 October snapshot of sites rated at 40 kW or more.',
            'I’d use that to prioritise regions, then check traffic, competition and grid connection costs for each site.',
          ],
          source: '[[ev|The Institute’s analysis using EVBOOST data]], October 2026',
        },
        {
          key: 'retro',
          title: 'Is every old car a classic?',
          body: [
            'In September 2026, 2,588 cars built in 1995 or earlier appeared on AUTO.RIA. The median asking price was $1,300, and only 34 of them were listed at $10,000 or more.',
            'Age alone guarantees nothing. I look at the exact version, originality, condition and provenance.',
          ],
          source: '[[retro|What makes an older car collectible]], October 2026',
        },
      ],
    },
    example: {
      title: 'How much cash is tied up in your inventory?',
      body: [
        'Suppose you sell 12 cars a month at an average cost of $15,000 per vehicle. If the time from purchase to sale rises from 30 days to 45, you need an extra $90,000 to carry the inventory, even though sales volume stays the same.',
        'That is the cost of six more cars waiting for a buyer.',
      ],
      link: 'Run your own numbers',
      base: '30 days, 12 cars in stock',
      extra: '45 days, 6 more cars',
      figureAlt: 'Diagram of a car lot: 12 cars in stock at 30 days to sale, and 6 more when a sale takes 45 days',
    },
    media: {
      title: 'When the story is Ukraine’s car market, they call me',
      figures: [
        { value: '200+', label: 'media mentions' },
        { value: '120+', label: 'media partners' },
        { value: '300+', label: 'publications on the Institute’s website' },
      ],
      body: [
        'I’m quoted by [[wards|WardsAuto]], [[forbes|Forbes]], Wired, [[fr|Numerama]], Avtocentr and AUTO.RIA. I’ve commented live on 1+1, ICTV, Kyiv24, Suspilne, Radio NV and the national telethon.',
        'I write for [[sam26|IBRM SAMAR]], [[a24profile|24 Kanal]] and lb.ua, and publish all my research on my [[author|author page]] at the Institute.',
      ],
      press: 'Speaking topics, recordings and bio',
      mail: 'Request an interview or a talk',
      photoAlt: 'Stanislav Buchatskyi speaking at a conference beside a screen with a monthly car market chart',
    },
    expertise: {
      title: 'Decisions I can help you make',
      items: [
        {
          key: 'market',
          title: 'Who would buy our product in Ukraine?',
          body: 'I look at how many businesses fit your target profile, how dealer groups operate and who makes the buying decision.',
          result:
            'You get a market estimate with its assumptions, a shortlist of potential partners and a plan for the first conversations.',
          mail: 'Discuss market entry',
        },
        {
          key: 'stock',
          title: 'Which vehicles should we stock?',
          body: 'I compare competitors’ asking prices with your acquisition costs, margins and actual time to sale.',
          result:
            'You get a buying shortlist by model and price band, with recommendations on where to reduce exposure and what to verify before buying.',
          mail: 'Review my inventory',
        },
        {
          key: 'ai',
          title: 'Why are enquiries up while sales are flat?',
          body: 'I follow an enquiry from the ad to the final payment, looking for missed replies, failed handovers and duplicate work.',
          result:
            'You get a list of CRM changes and a plan to test one automation. If you need it, I can help build a prototype and train your team.',
          mail: 'Discuss my sales process',
          more: 'See how I review a sales process',
        },
      ],
      startTitle: 'Starting a project',
      start:
        'Tell me which decision you face and what you’ve already tried. A single consultation may be enough. For research or implementation work, we’ll agree on the deliverables, scope and fee before we start.',
    },
    offwork: {
      title: 'Outside work',
      body: [
        'I spend time on classic cars and genealogy. A surname scribbled in the margin of a document or a chassis number in a garage can send me looking for the story behind it.',
        'I’m also into vibe coding and travel, with more than 40 countries visited so far.',
      ],
    },
    contactBlock: {
      title: 'Write to me',
      body: 'About the market, joint research, an interview or a work question. A few sentences are enough.',
      mail: 'Email me',
    },
    data: 'Looking for data? Explore [[live|vehicle registrations]] and [[listings|used car listings]] at the Institute.',
  },
  stock: {
    title: 'How much capital does your vehicle inventory need?',
    lede: 'At a steady 12 sales a month, an average of 45 days from purchase to sale means carrying 18 vehicles. At 30 days you’d carry 12. See what that difference means for your business.',
    reading: {
      title: 'Reading the result',
      body: [
        'The example shows a difference of six cars at $15,000 each. The longer cycle ties up an additional $90,000. That figure is not lost profit. Waiting for the right buyer may make sense if the additional margin covers the costs and risks.',
        'Use actual purchase and sale dates. Include transit and preparation time for imports. Keep vehicles you own separate from those you sell on consignment.',
      ],
    },
    listing: {
      title: 'Can a listing tell you how long a car took to sell?',
      body: [
        'At the Institute we tracked 69,030 used passenger cars with unique VINs first listed on AUTO.RIA in September 2026. Of those, 10,932 left the active listings within seven days and had not returned by 7 October.',
      ],
      after: [
        'The share of listings withdrawn in the lowest price band was four times that in the $30,000–50,000 band. Sellers can withdraw listings for many reasons. To measure how long your capital was tied up, I use actual transaction dates.',
      ],
      sources: ['[[rotation|Institute research]], 8 October 2026', '[[a24|My article in Auto24]], 9 October 2026'],
    },
    check: {
      title: 'What I’d check at your dealership',
      body: [
        'Pick two models with similar acquisition costs. Compare margins after direct costs and days from purchase to sale. Then look at the cars you still haven’t sold. They may explain why there’s so little cash available for the next purchase.',
      ],
      mail: 'Discuss my inventory',
    },
    calc: {
      formula: 'Capital tied up = units sold in 30 days × average vehicle cost × days to sale ÷ 30',
      units: 'Vehicles sold in 30 days',
      cost: 'Average cost per vehicle, USD',
      a: 'Baseline days to sale',
      b: 'Alternative days to sale',
      avg: 'Average vehicles in stock',
      cash: 'Capital tied up',
      diff: 'Change in capital required',
      reset: 'Reset example',
      errors: {
        positive: 'Enter a positive number',
        integer: 'Enter a whole number',
        decimals: 'Use at most two decimal places',
        large: 'This number is too large',
      },
      note: 'Assumes steady sales and a constant average cost. Excludes financing, seasonality and payment terms. Calculated in your browser.',
    },
    chart: {
      title: 'Share of listings withdrawn within 7 days by price in USD',
      scope: 'AUTO.RIA, Ukraine, September 2026. A withdrawn listing does not confirm a sale.',
      price: 'Price, USD',
      share: 'Withdrawn within 7 days',
      first: 'under 3,000',
    },
  },
  ai: {
    title: 'AI and CRM for car dealers. Where do enquiries slip through?',
    lede: 'The dashboard says a salesperson replied in two minutes. Did the customer get what they asked for? That’s where I start a sales review.',
    example: {
      title: 'An example from vehicle imports',
      quote: '“How much will this Tucson cost me, including delivery to Lviv and customs clearance?”',
      reply:
        'The salesperson replies, “Let me check and get back to you.” The CRM records a response. Who will prepare the quote, and when should the customer expect it?',
      task: 'I’d set up a CRM task. If the deadline is missing, the system asks for one. The salesperson checks the amount. The sales manager can see which customers are still waiting.',
      card: {
        title: 'CRM record',
        task: 'Send the full cost breakdown for the Hyundai Tucson delivered to Lviv',
        due: 'Deadline',
        dueValue: 'missing, ask the salesperson',
        status: 'Customer',
        statusValue: 'waiting for the quote',
        note: 'Illustrative example',
      },
    },
    steps: {
      title: 'What we’ll check before deployment',
      items: [
        'Review a sample of anonymised conversations for commitments and owners.',
        'Match them to CRM tasks. A required field or reminder may solve the problem.',
        'Test AI where the meaning of the conversation matters. Count both missed commitments and unnecessary tasks.',
        'Compare the share of quotes sent on time before and during the pilot. Track the time staff spend correcting errors.',
      ],
    },
    result: {
      title: 'What you get',
      body: 'The review gives you a process map, a list of points where enquiries go unanswered and a test plan with clear success criteria. We can scope a prototype, CRM integration and staff training separately.',
    },
    teams: {
      title: 'A training example',
      body: 'My colleague Maryna Aleksandrova and I spent three days with the team of [[dobro|Dobrokar]], a car dealer. Participants built AI assistants for their departments and identified at least ten tasks suitable for automation.',
    },
    mailAi: 'Discuss my CRM',
    mailTraining: 'Ask about training',
    privacy: 'For your first message, a CRM name and an example of a manual task are enough. Please leave out customer data.',
    serviceName: 'Sales process and CRM review for car dealers',
  },
  press: {
    title: 'Stanislav Buchatskyi for media and events',
    lede: 'I comment on vehicle prices, imports and sales in Ukraine. I also give talks and run workshops on dealer operations, CRM and AI. Please include the topic, format, date, time and time zone. For interviews, please add your editorial deadline.',
    mail: 'Request an interview or a talk',
    tel: 'Call me',
    bio: {
      title: 'Short speaker bio',
      text: 'Stanislav Buchatskyi is Ukraine’s most cited car market expert and the founder and head of the Automotive Market Research Institute, the country’s No. 1 automotive analytics centre. An architect by training, he was one of the initiators of Mykola Zaporozhets, the campaign that led to changes in customs law. In 2020 he cleared the first car through Ukrainian customs as a historical treasure. He has advised automotive businesses since 2017 and helps them use data and AI. He co-owns LATWO and is a classic car and genealogy enthusiast.',
    },
    topics: {
      title: 'Speaking topics',
      items: [
        'What Ukrainians buy and how to interpret vehicle registrations, imports and resales.',
        'The cost of another month on the lot. Planning dealer inventory.',
        'A salesperson replied. Did the buyer get a quote? Using AI to review sales conversations.',
      ],
    },
    list: {
      title: 'Talks and publications',
      items: [
        { key: 'wards', outlet: 'WardsAuto', year: 2023, lang: 'en', text: 'Interview comments on used cars in wartime Ukraine' },
        { key: 'sam26', outlet: 'IBRM SAMAR', year: 2026, lang: 'pl', text: 'My article on Ukrainian car dealerships under fire' },
        { key: 'fr', outlet: 'Numerama', year: 2024, lang: 'fr', text: 'Why the Volkswagen ID.4 took off in Ukraine' },
        { key: 'radio', outlet: 'Hromadske Radio', year: 2025, lang: 'uk', text: 'Radio interview on EV imports' },
        { key: 'webinar', outlet: 'AUTO.RIA', year: 2024, lang: 'uk', text: 'Webinar on used car buyers' },
        { key: 'sam', outlet: 'IBRM SAMAR', year: 2024, lang: 'pl', text: 'My analysis of how the border blockade affected imports' },
        { key: 'forbes', outlet: 'Forbes Ukraine', year: 2022, lang: 'uk', text: 'Comments on import relief and used car prices' },
        { key: 'conference', outlet: 'AUTO.RIA', year: 2022, lang: 'uk', text: 'My talk on competition between new and nearly new cars' },
      ],
    },
  },
};
