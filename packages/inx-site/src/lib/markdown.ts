// A Sätteri hast plugin for the docs, so the Markdown stays plain:
// - code blocks get a header with the language and a copy button;
// - GitHub-style alerts (`> [!NOTE] Title`, `> [!WARNING]`) become callouts.
import { defineHastPlugin } from 'satteri';

const alerts: Record<string, { className: string; zh: string; en: string }> = {
  NOTE: { className: 'note', zh: '提示', en: 'Note' },
  TIP: { className: 'note', zh: '提示', en: 'Tip' },
  WARNING: { className: 'warn', zh: '注意', en: 'Warning' },
  CAUTION: { className: 'warn', zh: '注意', en: 'Caution' }
};

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const icon = (paths: string, className: string, width = 2) =>
  `<svg class="${className}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const codeHead = (language: string, en: boolean) =>
  `<div class="code-head"><span>${escape(language === 'sh' ? 'bash' : language)}</span>` +
  `<button type="button" class="copy group code-copy" aria-label="${en ? 'Copy code' : '复制代码'}" data-done="${en ? 'Copied' : '已复制'}">` +
  icon('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>', 'group-data-[copied]:hidden') +
  icon('<path d="M20 6 9 17l-5-5"/>', 'hidden group-data-[copied]:block', 2.4) +
  '<span class="sr-only" aria-live="polite"></span></button></div>';

const isEnglish = (url: URL | undefined) => /\/docs\/en\//.test(url?.pathname ?? '');

export const docsPlugin = defineHastPlugin({
  name: 'inx-docs',
  // Runs after Shiki, so each code block is already a highlighted <pre data-language>.
  // wrapNode puts the <pre> first; .code-head is moved above it with CSS `order`.
  element: {
    filter: ['pre'],
    visit(node, ctx) {
      const language = String(node.properties.dataLanguage ?? 'text');
      ctx.wrapNode(node, { raw: `<div class="code">${codeHead(language, isEnglish(ctx.fileURL))}</div>` });
    }
  },
  text(node, ctx) {
    const match = /^\[!(NOTE|TIP|WARNING|CAUTION)\][ \t]*([^\n]*)\n?/.exec(node.value);
    if (!match) return;
    const p = ctx.parent(node);
    if (p.type !== 'element' || p.tagName !== 'p' || ctx.indexOf(node) !== 0) return;
    const quote = ctx.parent(p);
    if (quote?.type !== 'element' || quote.tagName !== 'blockquote') return;
    const kind = alerts[match[1]!]!;
    ctx.setProperty(quote, 'className', [kind.className]);
    ctx.replaceNode(node, [
      { type: 'element', tagName: 'span', properties: { className: ['callout-title'] }, children: [{ type: 'text', value: match[2] || (isEnglish(ctx.fileURL) ? kind.en : kind.zh) }] },
      { type: 'text', value: node.value.slice(match[0].length) }
    ]);
  }
});
