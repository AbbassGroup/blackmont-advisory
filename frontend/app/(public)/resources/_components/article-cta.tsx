import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import {
  articleCtaForm,
  BLACKMONT_EMAIL,
  BLACKMONT_PHONE,
  BLACKMONT_PHONE_HREF,
  type ArticlePrimaryCta,
  type ArticleSecondaryCta,
} from '@/lib/article-cta';
import { ArticleCtaModal } from './article-cta-modal';

/**
 * The article's closing call to action: the enquiry-form button (primary),
 * a link to a related service page (secondary), or both. Renders nothing when
 * the article has neither, which is every article saved before CTAs existed.
 */
export function ArticleCta({
  primary,
  secondary,
  articleTitle,
  articleUrl,
}: {
  primary?: ArticlePrimaryCta | null;
  secondary?: ArticleSecondaryCta | null;
  articleTitle: string;
  articleUrl: string;
}) {
  const hasSecondary = !!(secondary?.url && secondary.label);
  if (!primary?.formType && !hasSecondary) return null;

  const isExternal = hasSecondary && /^https?:\/\//i.test(secondary!.url);
  const secondaryLink = hasSecondary ? (
    isExternal ? (
      <a href={secondary!.url} className='group inline-flex items-center gap-2 font-semibold underline decoration-gilt underline-offset-4 hover:text-gilt'>
        {secondary!.label}
        <ArrowRight aria-hidden className='size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none' />
      </a>
    ) : (
      <Link href={secondary!.url} className='group inline-flex items-center gap-2 font-semibold underline decoration-gilt underline-offset-4 hover:text-gilt'>
        {secondary!.label}
        <ArrowRight aria-hidden className='size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none' />
      </Link>
    )
  ) : null;

  // Secondary only: a quiet "further reading" line, not a full panel.
  if (!primary?.formType) {
    return (
      <aside aria-label='Further reading' className='mt-12 border-t border-secondary/10 pt-8 text-[17px] text-midnight'>
        {secondaryLink}
      </aside>
    );
  }

  const form = articleCtaForm(primary.formType);
  const heading = primary.heading?.trim() || form.defaultHeading;
  const text = primary.text?.trim() || form.defaultText;
  const label = primary.label?.trim() || form.defaultLabel;

  return (
    <aside aria-labelledby='article-cta-title' className='mt-12 bg-midnight p-6 text-parchment min-[681px]:p-8'>
      <h2 id='article-cta-title' className='m-0 font-advisory-heading text-[24px] leading-[1.35] font-bold tracking-normal text-parchment md:text-[27px]'>
        {heading}
      </h2>
      <p className='m-0 mt-3 max-w-[62ch] text-[16px] leading-[1.75] text-parchment/90 md:text-[17px]'>{text}</p>

      <div className='mt-6 flex flex-col gap-4 min-[681px]:flex-row min-[681px]:items-center min-[681px]:gap-6'>
        <ArticleCtaModal formType={primary.formType} label={label} articleTitle={articleTitle} articleUrl={articleUrl} />
        {secondaryLink && <div className='text-[15px] text-parchment'>{secondaryLink}</div>}
      </div>

      <p className='m-0 mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-parchment/15 pt-5 text-[15px] text-parchment/90'>
        <a href={BLACKMONT_PHONE_HREF} className='inline-flex items-center gap-2 hover:text-gilt'>
          <Phone aria-hidden className='size-4 text-gilt' /> {BLACKMONT_PHONE}
        </a>
        <a href={`mailto:${BLACKMONT_EMAIL}`} className='inline-flex items-center gap-2 hover:text-gilt'>
          <Mail aria-hidden className='size-4 text-gilt' /> {BLACKMONT_EMAIL}
        </a>
      </p>
    </aside>
  );
}
