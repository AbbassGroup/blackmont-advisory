'use client';

import { useId, useState } from 'react';
import {
  ARTICLE_CTA_FORMS,
  SECONDARY_CTA_PRESETS,
  articleCtaForm,
  isSafeCtaUrl,
  type ArticleCtaFormType,
  type ArticlePrimaryCta,
  type ArticleSecondaryCta,
} from '@/lib/article-cta';
import { HINT_CLASS, INPUT_CLASS, LABEL_CLASS, TEXTAREA_CLASS } from './form-styles';

const CUSTOM = '__custom__';

/**
 * The article's calls to action. Both optional: "None" on either stores null,
 * and an article with neither renders no CTA block on the site.
 *
 * Primary — which enquiry form the CTA button opens, plus optional copy
 * overrides (blank uses the form's defaults, shown as placeholders).
 * Secondary — a link to a service page: a preset, or any site path / URL.
 */
export default function BlogCtaField({
  primary,
  onPrimaryChange,
  secondary,
  onSecondaryChange,
  disabled,
}: {
  primary: ArticlePrimaryCta | null;
  onPrimaryChange: (value: ArticlePrimaryCta | null) => void;
  secondary: ArticleSecondaryCta;
  onSecondaryChange: (value: ArticleSecondaryCta) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const form = primary ? articleCtaForm(primary.formType) : null;

  const preset = SECONDARY_CTA_PRESETS.find((p) => p.url === secondary.url);
  // Custom mode is its own state so clearing the URL box doesn't flip the
  // dropdown back to "None" mid-edit.
  // A saved non-preset URL also counts (the form loads values after first render).
  const [customMode, setCustomMode] = useState(false);
  const isCustom = customMode || (!!secondary.url && !preset);
  const secondaryChoice = isCustom ? CUSTOM : preset ? preset.url : '';
  const secondaryUrlInvalid = !!secondary.url.trim() && !isSafeCtaUrl(secondary.url.trim());

  return (
    <div className='flex min-w-0 flex-col gap-8'>
      {/* ── Primary ── */}
      <fieldset disabled={disabled} className='m-0 flex min-w-0 flex-col gap-4 border-0 p-0'>
        <legend className='mb-2 p-0 font-advisory-heading text-lg font-bold text-midnight'>Primary CTA — enquiry form</legend>
        <div className='flex min-w-0 flex-col gap-2'>
          <label htmlFor={`${id}-form`} className={LABEL_CLASS}>Form to open</label>
          <p id={`${id}-form-hint`} className={HINT_CLASS}>
            The button opens this form in a pop-up. Match it to the article&apos;s topic. Phone and email are shown alongside.
          </p>
          <select id={`${id}-form`} aria-describedby={`${id}-form-hint`} className={INPUT_CLASS}
            value={primary?.formType ?? ''}
            onChange={(event) => {
              const formType = event.target.value as ArticleCtaFormType | '';
              onPrimaryChange(formType ? { label: '', heading: '', text: '', ...primary, formType } : null);
            }}>
            <option value=''>None — no primary CTA</option>
            {ARTICLE_CTA_FORMS.map((f) => <option key={f.value} value={f.value}>{f.adminLabel}</option>)}
          </select>
          {form && <p className={HINT_CLASS}>Best for: {form.adminHint}</p>}
        </div>

        {primary && form && (
          <>
            <div className='flex min-w-0 flex-col gap-2'>
              <label htmlFor={`${id}-label`} className={LABEL_CLASS}>Button text <span className='font-normal text-ink'>(optional)</span></label>
              <input id={`${id}-label`} type='text' maxLength={80} className={INPUT_CLASS} value={primary.label ?? ''}
                placeholder={form.defaultLabel} onChange={(event) => onPrimaryChange({ ...primary, label: event.target.value })} />
            </div>
            <div className='flex min-w-0 flex-col gap-2'>
              <label htmlFor={`${id}-heading`} className={LABEL_CLASS}>Heading <span className='font-normal text-ink'>(optional)</span></label>
              <input id={`${id}-heading`} type='text' maxLength={120} className={INPUT_CLASS} value={primary.heading ?? ''}
                placeholder={form.defaultHeading} onChange={(event) => onPrimaryChange({ ...primary, heading: event.target.value })} />
            </div>
            <div className='flex min-w-0 flex-col gap-2'>
              <label htmlFor={`${id}-text`} className={LABEL_CLASS}>Supporting text <span className='font-normal text-ink'>(optional)</span></label>
              <p id={`${id}-text-hint`} className={HINT_CLASS}>
                Tie it to the reader&apos;s situation. Stress confidentiality and no obligation; never promise a price, speed or sale.
              </p>
              <textarea id={`${id}-text`} rows={2} maxLength={400} aria-describedby={`${id}-text-hint`} className={TEXTAREA_CLASS}
                value={primary.text ?? ''} placeholder={form.defaultText}
                onChange={(event) => onPrimaryChange({ ...primary, text: event.target.value })} />
            </div>
          </>
        )}
      </fieldset>

      {/* ── Secondary ── */}
      <fieldset disabled={disabled} className='m-0 flex min-w-0 flex-col gap-4 border-0 p-0'>
        <legend className='mb-2 p-0 font-advisory-heading text-lg font-bold text-midnight'>Secondary CTA — link</legend>
        <div className='flex min-w-0 flex-col gap-2'>
          <label htmlFor={`${id}-dest`} className={LABEL_CLASS}>Destination</label>
          <select id={`${id}-dest`} className={INPUT_CLASS} value={secondaryChoice}
            onChange={(event) => {
              const value = event.target.value;
              setCustomMode(value === CUSTOM);
              if (!value) return onSecondaryChange({ label: '', url: '' });
              if (value === CUSTOM) return onSecondaryChange({ label: secondary.label, url: preset ? '' : secondary.url });
              const next = SECONDARY_CTA_PRESETS.find((p) => p.url === value)!;
              // Swap in the preset's text unless the admin wrote their own.
              const ownLabel = secondary.label && !SECONDARY_CTA_PRESETS.some((p) => p.label === secondary.label);
              onSecondaryChange({ url: next.url, label: ownLabel ? secondary.label : next.label });
            }}>
            <option value=''>None — no secondary CTA</option>
            {SECONDARY_CTA_PRESETS.map((p) => <option key={p.url} value={p.url}>{p.topic} → {p.url}</option>)}
            <option value={CUSTOM}>Custom URL…</option>
          </select>
        </div>

        {secondaryChoice === CUSTOM && (
          <div className='flex min-w-0 flex-col gap-2'>
            <label htmlFor={`${id}-url`} className={LABEL_CLASS}>URL</label>
            <p id={`${id}-url-hint`} className={HINT_CLASS}>A site path like /selling-a-business, or a full https:// URL.</p>
            <input id={`${id}-url`} type='text' className={INPUT_CLASS} value={secondary.url} aria-invalid={secondaryUrlInvalid}
              aria-describedby={`${id}-url-hint`} onChange={(event) => { setCustomMode(true); onSecondaryChange({ ...secondary, url: event.target.value }); }} />
            {secondaryUrlInvalid && <p role='alert' className='m-0 text-xs text-red-800'>Use a path starting with / or an http(s) URL.</p>}
          </div>
        )}

        {secondaryChoice && (
          <div className='flex min-w-0 flex-col gap-2'>
            <label htmlFor={`${id}-link-label`} className={LABEL_CLASS}>Link text</label>
            <input id={`${id}-link-label`} type='text' maxLength={80} className={INPUT_CLASS} value={secondary.label}
              placeholder={preset?.label ?? 'e.g. Read our guides'}
              onChange={(event) => onSecondaryChange({ ...secondary, label: event.target.value })} />
          </div>
        )}
      </fieldset>
    </div>
  );
}
