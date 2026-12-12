import { type CollectionEntry, getCollection } from 'astro:content';

import type { Locale } from '../i18n';

export type Doc = CollectionEntry<'docs'>;

const groups = ['start', 'install', 'use', 'reference'] as const;

/** A doc's id is `<locale>/<slug>`; the glob loader drops `/index`, so the docs home is just `<locale>` with an empty slug. */
export const slugOf = (doc: Doc): string => doc.id.split('/').slice(1).join('/');

export const docPath = (locale: Locale, doc: Doc): string => {
  const slug = slugOf(doc);
  const base = locale === 'zh' ? '/docs/' : '/en/docs/';
  return slug ? `${base}${slug}/` : base;
};

/** Every doc of one language, in sidebar order. */
export const docsFor = async (locale: Locale): Promise<Doc[]> => {
  const all = await getCollection('docs', d => d.id === locale || d.id.startsWith(`${locale}/`));
  return all.sort((a, b) => groups.indexOf(a.data.group) - groups.indexOf(b.data.group) || a.data.order - b.data.order);
};

export const groupsOf = (docs: Doc[]) => groups.map(g => ({ group: g, docs: docs.filter(d => d.data.group === g) })).filter(g => g.docs.length > 0);
