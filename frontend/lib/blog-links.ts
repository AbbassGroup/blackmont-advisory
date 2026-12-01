/**
 * Link attributes for blog article HTML.
 *
 * Every link in an article body that leads to another page opens in a new tab,
 * so the reader keeps their place in the article:
 *
 * - Internal links (relative, or to blackmontadvisory.com): new tab with
 *   `rel="noopener"` only. Never `nofollow` — that would tell Google not to
 *   pass ranking signals through our own internal links (TipTap's Link
 *   extension adds it to every link by default).
 * - External links: new tab with `rel="noopener noreferrer"`. Any `nofollow`,
 *   `sponsored` or `ugc` an author set deliberately is preserved.
 * - `mailto:`, `tel:` and in-page `#anchor` links stay in the same tab.
 *
 * Applied at render time, so it also fixes articles saved before this rule
 * (whose links carry no `target` at all) without re-saving them.
 */

const SITE_HOSTS = new Set(['blackmontadvisory.com', 'www.blackmontadvisory.com']);
/** Author-chosen rel values worth keeping on external links. */
const KEPT_REL = ['nofollow', 'sponsored', 'ugc'];

export function isInternalHref(href: string): boolean {
  const value = href.trim();
  if (!value) return false;
  if (value.startsWith('#') || (value.startsWith('/') && !value.startsWith('//'))) return true;
  try {
    return SITE_HOSTS.has(new URL(value, 'https://blackmontadvisory.com').hostname.toLowerCase())
      && /^(https?:)?\/\//i.test(value);
  } catch {
    return false;
  }
}

/** Links that should never open a new tab: in-page anchors, email, phone. */
function staysInTab(href: string): boolean {
  const value = href.trim().toLowerCase();
  return !value || value.startsWith('#') || value.startsWith('mailto:') || value.startsWith('tel:') || value.startsWith('javascript:');
}

/** The `target`/`rel` a link to `href` should carry (null = attribute omitted). */
export function linkAttributesFor(href: string, existingRel = ''): { target: string | null; rel: string | null } {
  if (staysInTab(href)) return { target: null, rel: null };
  if (isInternalHref(href)) return { target: '_blank', rel: 'noopener' };
  const kept = existingRel.toLowerCase().split(/\s+/).filter((r) => KEPT_REL.includes(r));
  return { target: '_blank', rel: ['noopener', 'noreferrer', ...new Set(kept)].join(' ') };
}

const ATTR = (name: string) => new RegExp(`\\s${name}\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+)`, 'gi');
const ATTR_VALUE = (name: string) => new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
const HREF = ATTR_VALUE('href');
const REL = ATTR_VALUE('rel');

const valueOf = (m: RegExpMatchArray | null) => (m ? (m[1] ?? m[2] ?? m[3] ?? '') : '');

/**
 * Rewrites `target` and `rel` on every <a> in article HTML per the rules above.
 * String-based so it runs the same on server, client and in maintenance scripts.
 */
export function normalizeArticleLinks(html: string): string {
  if (!html || !html.includes('<a')) return html;
  return html.replace(/<a\b[^>]*>/gi, (tag) => {
    const href = valueOf(tag.match(HREF));
    if (!href) return tag;
    const { target, rel } = linkAttributesFor(href, valueOf(tag.match(REL)));
    const stripped = tag.replace(ATTR('target'), '').replace(ATTR('rel'), '');
    const extra = `${target ? ` target="${target}"` : ''}${rel ? ` rel="${rel}"` : ''}`;
    return stripped.replace(/\s*(\/?)>$/, `${extra}$1>`);
  });
}
