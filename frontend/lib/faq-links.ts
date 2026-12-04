import { linkAttributesFor } from '@/lib/blog-links';

/**
 * Links inside blog FAQ answers.
 *
 * Answers are stored as plain text; a link is written Markdown-style:
 *   "Try our [valuation tool](/business-valuation) for a first estimate."
 * Only site paths (/…) and http(s) URLs become links — anything else (e.g. a
 * `javascript:` URL) is left as the literal text. Answers without links are
 * unaffected, so every existing FAQ renders exactly as before.
 */

export type FaqAnswerPart =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: string; target: string | null; rel: string | null };

const LINK_RE = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

function isAllowedHref(href: string): boolean {
  if (/^\/(?!\/)/.test(href)) return true;
  try {
    const { protocol } = new URL(href);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseFaqAnswer(answer: string): FaqAnswerPart[] {
  const parts: FaqAnswerPart[] = [];
  let last = 0;
  for (const match of answer.matchAll(LINK_RE)) {
    const [whole, text, href] = match;
    if (!isAllowedHref(href)) continue;
    const start = match.index ?? 0;
    if (start > last) parts.push({ type: 'text', text: answer.slice(last, start) });
    parts.push({ type: 'link', text, href, ...linkAttributesFor(href) });
    last = start + whole.length;
  }
  if (last < answer.length) parts.push({ type: 'text', text: answer.slice(last) });
  return parts;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * The answer as HTML for FAQPage structured data. Google accepts <a> (and <br>)
 * in `acceptedAnswer.text`; site paths are made absolute so the link resolves
 * outside the page. Answers without links come back unchanged.
 */
export function faqAnswerToHtml(answer: string, siteUrl: string): string {
  const parts = parseFaqAnswer(answer);
  // No links: keep the stored text exactly as before.
  if (!parts.some((part) => part.type === 'link')) return answer;
  return parts
    .map((part) => {
      if (part.type === 'text') return escapeHtml(part.text).replace(/\n/g, '<br>');
      const href = part.href.startsWith('/') ? `${siteUrl}${part.href}` : part.href;
      return `<a href="${escapeHtml(href)}">${escapeHtml(part.text)}</a>`;
    })
    .join('');
}

/** The answer with link syntax removed — just the link text. For snippets/search. */
export function faqAnswerPlainText(answer: string): string {
  return parseFaqAnswer(answer).map((part) => part.text).join('');
}
