import { en } from './en';
import { type Dict, zh } from './zh';

export type Locale = 'zh' | 'en';
export type { Dict };

export const locales: Locale[] = ['zh', 'en'];

const dicts: Record<Locale, Dict> = { zh, en };

export const t = (locale: Locale): Dict => dicts[locale];

/** Prefix a site path with the locale; Chinese is the unprefixed default. */
export const localePath = (locale: Locale, path = '/'): string => (locale === 'zh' ? path : `/en${path === '/' ? '/' : path}`);

/** The same page in the other language. */
export const switchPath = (pathname: string, to: Locale): string => {
  const bare = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return localePath(to, bare);
};

export const github = 'https://github.com/TonyL1u/inx.sh';
export const connectCommand = 'curl -fsSL https://inx.sh/connect | sudo bash';
