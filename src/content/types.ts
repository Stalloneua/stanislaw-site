import type { SourceKey } from '../sources.ts';

export type MailTopic = 'general' | 'stock' | 'ai' | 'training' | 'press';

/** Texts may contain source links written as [[key|link text]]. */
export type Rich = string;

export interface Entry {
  title: string;
  body: Rich;
}

/** File names in src/assets/people/. */
export type Face = 'artisiuk' | 'baranowicz' | 'drzewiecki' | 'dubrovskyi' | 'dutko' | 'hlushko' | 'janczak' | 'munoz' | 'umanets';

export interface Person {
  name: string;
  role: string;
  photo?: Face;
  quote: string;
}

export interface CaseNote {
  key: SourceKey;
  title: string;
  body: Rich[];
  source: Rich;
}

export interface Content {
  name: string;
  nav: { ai: string; projects: string; about: string; cases: string; press: string; write: string };
  ui: {
    menu: string;
    language: string;
    skip: string;
    back: string;
    copyBio: string;
    copyEmail: string;
    success: string;
    error: string;
    phone: string;
    email: string;
    more: string;
    notFound: string;
    notFoundText: string;
  };
  mail: Record<MailTopic, string>;
  home: {
    role: string;
    lede: string;
    contact: string;
    work: string;
    head: Rich;
    portraitAlt: string;
    ai: { title: string; lede: string; items: Entry[]; more: string };
    built: {
      title: string;
      newsroom: { title: string; body: string[]; link: string; stepsLabel: string; steps: string[] };
      items: (Entry & { where: string })[];
    };
    about: {
      title: string;
      lede: string;
      chapters: (Entry & { year: string })[];
      photoAlt: string;
      photoCaption: string;
      stageAlt: string;
      stageCaption: string;
    };
    media: {
      title: string;
      figures: { value: string; label: string }[];
      body: Rich[];
      press: string;
      mail: string;
      photoAlt: string;
    };
    /** The first six are always visible, the rest open on click. */
    people: { title: string; note: Rich; more: string; items: Person[] };
    cases: {
      title: string;
      items: CaseNote[];
      tool: { title: string; body: string; link: string; base: string; extra: string; figureAlt: string };
    };
    offwork: { title: string; items: Entry[] };
    contactBlock: { title: string; body: string; mail: string };
  };
  stock: {
    title: string;
    lede: string;
    reading: { title: string; body: Rich[] };
    listing: { title: string; body: Rich[]; after: Rich[]; sources: Rich[] };
    check: { title: string; body: Rich[]; mail: string };
    calc: {
      formula: string;
      units: string;
      cost: string;
      a: string;
      b: string;
      avg: string;
      cash: string;
      diff: string;
      reset: string;
      errors: { positive: string; integer: string; decimals: string; large: string };
      note: string;
    };
    chart: { title: string; scope: string; price: string; share: string; first: string };
  };
  ai: {
    title: string;
    lede: string;
    example: {
      title: string;
      quote: string;
      reply: Rich;
      task: Rich;
      card: {
        title: string;
        task: string;
        due: string;
        dueValue: string;
        status: string;
        statusValue: string;
        note: string;
      };
    };
    steps: { title: string; items: Entry[] };
    areas: { title: string; items: Entry[] };
    tools: { title: string; items: Entry[] };
    teams: { title: string; body: Rich };
    writing: { title: string; items: Rich[] };
    company: Rich;
    mailAi: string;
    mailTraining: string;
    privacy: string;
  };
  press: {
    title: string;
    lede: string;
    mail: string;
    tel: string;
    bio: { title: string; text: string };
    topics: { title: string; items: string[] };
    list: {
      title: string;
      items: { key: SourceKey; outlet: string; year: number; lang: 'uk' | 'pl' | 'en' | 'fr'; text: string }[];
    };
  };
}
