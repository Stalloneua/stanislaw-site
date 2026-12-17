import { sources, type SourceKey } from '../sources.ts';
import { site } from '../site.ts';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Keeps "21 123", "500–550", "30 днів", "7 жовтня", "AI-продукти" and one-letter words with what follows them. */
const glue = (s: string) =>
  s
    .replace(/\b(AI|CEO)-(?=\p{L})/gu, '$1-\u2060')
    .replace(/(\d)\u2013(?=\d)/g, '$1\u2060\u2013\u2060')
    .replace(/(No\.|nr) (?=\d)/g, '$1\u00a0')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
    .replace(/(\d) (?=\p{Ll}|USD\b)/gu, '$1\u00a0')
    .replace(/(?<![\p{L}\p{N}\u2019'])(\p{L}) (?=[\p{L}\p{N}\u00ab\u201e\u201c])/gu, '$1\u00a0');

/** Turns [[key|link text]] into a link to a source from sources.ts. */
export function rich(text: string): string {
  return glue(escape(text)).replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (_, key: string, label: string) => {
    const href = sources[key as SourceKey];
    if (!href) throw new Error(`Unknown source key: ${key}`);
    return `<a href="${escape(href)}" rel="noopener" data-event="source_open" data-source="${key}">${label}</a>`;
  });
}

export const plain = (text: string) => glue(text.replace(/\[\[\w+\|([^\]]+)\]\]/g, '$1'));

export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
