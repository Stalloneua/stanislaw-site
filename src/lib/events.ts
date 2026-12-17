/**
 * Visitor actions worth counting. No analytics service is connected, so the handler does nothing.
 * To connect one, call setHandler() in src/scripts/site.ts, for example:
 *   setHandler((name, data) => window.plausible?.(name, { props: data }));
 *
 * Never pass typed values, email addresses or message texts here.
 */
export type EventName =
  | 'contact_intent' // channel, topic, placement
  | 'example_open' // destination, placement
  | 'calculator_used' // placement; the first change that gives a valid result
  | 'source_open' // source_key
  | 'speaker_bio_copy'; // placement

export type EventData = Record<string, string>;
type Handler = (name: EventName, data: EventData) => void;

let handler: Handler = () => {};

export function setHandler(next: Handler) {
  handler = next;
}

export function track(name: EventName, data: EventData = {}) {
  const { lang } = document.documentElement;
  const page = document.body.dataset.page ?? '';
  try {
    handler(name, { ...data, locale: lang, page_key: page });
  } catch {
    // Counting must never break the page.
  }
}
