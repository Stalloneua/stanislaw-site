import type { Locale } from '../routes.ts';
import type { Content } from './types.ts';
import { uk } from './uk.ts';
import { pl } from './pl.ts';
import { en } from './en.ts';

export const content: Record<Locale, Content> = { uk, pl, en };
export type { Content, MailTopic } from './types.ts';
