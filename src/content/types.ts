import type { SourceKey } from '../sources.ts';

export type MailTopic = 'general' | 'stock' | 'market' | 'ai' | 'training' | 'press';

/** Texts may contain source links written as [[key|link text]]. */
export type Rich = string;

export interface Service {
  key: 'stock' | 'market' | 'ai';
  title: string;
  body: Rich;
  result: Rich;
  mail: string;
  /** Label of the link to the page about sales reviews. */
  more?: string;
}

export interface CaseNote {
  key: SourceKey;
  title: string;
  body: Rich[];
  source: Rich;
}

export interface Content {
  name: string;
  nav: { about: string; cases: string; expertise: string; press: string; write: string };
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
    story: string;
    head: Rich;
    portraitAlt: string;
    about: {
      title: string;
      lede: string;
      chapters: { year: string; title: string; body: Rich }[];
      photoAlt: string;
      photoCaption: string;
    };
    cases: { title: string; items: CaseNote[] };
    example: { title: string; body: Rich[]; link: string; base: string; extra: string; figureAlt: string };
    media: {
      title: string;
      figures: { value: string; label: string }[];
      body: Rich[];
      press: string;
      mail: string;
      photoAlt: string;
    };
    expertise: { title: string; items: Service[]; startTitle: string; start: string };
    offwork: { title: string; body: Rich[] };
    contactBlock: { title: string; body: string; mail: string };
    data: Rich;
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
    steps: { title: string; items: string[] };
    result: { title: string; body: string };
    teams: { title: string; body: Rich };
    mailAi: string;
    mailTraining: string;
    privacy: string;
    serviceName: string;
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
