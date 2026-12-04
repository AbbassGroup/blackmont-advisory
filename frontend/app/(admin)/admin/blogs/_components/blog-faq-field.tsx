'use client';

import { useRef, useState } from 'react';
import { Link2, Plus, Trash2 } from 'lucide-react';
import type { BlogFaq } from '@/lib/blogs';
import { parseFaqAnswer } from '@/lib/faq-links';
import { HINT_CLASS, INPUT_CLASS, LABEL_CLASS, REMOVE_ACTION_CLASS, TEXTAREA_CLASS, TEXT_ACTION_CLASS } from './form-styles';

export const MAX_FAQS = 15;

interface BlogFaqFieldProps {
  value: BlogFaq[];
  onChange: (value: BlogFaq[]) => void;
  disabled?: boolean;
}

/** A site path or http(s) URL — the only links an answer may carry. */
function isValidLinkUrl(url: string): boolean {
  if (/^\/(?!\/)/.test(url)) return true;
  try {
    const { protocol } = new URL(url);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Tidies what an admin typed into a usable link: "blackmontadvisory.com/x" or
 * "www.ato.gov.au" gain https://, "business-valuation" becomes a site path.
 */
function normalizeLinkUrl(raw: string): string {
  const url = raw.trim();
  if (!url || /^(\/|https?:\/\/)/i.test(url)) return url;
  const host = url.split('/')[0];
  if (/^(www\.)?blackmontadvisory\.com$/i.test(host)) return `/${url.split('/').slice(1).join('/')}`;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(host)) return `https://${url}`;
  return `/${url}`;
}

/**
 * Inline "insert link" form for one answer. Inserts `[text](url)` at the
 * cursor, or wraps the selected words — the public page renders it as a link.
 */
function AnswerLinkInserter({
  index,
  textarea,
  answer,
  onInsert,
  onInserted,
  disabled,
}: {
  index: number;
  textarea: () => HTMLTextAreaElement | null;
  answer: string;
  onInsert: (answer: string) => void;
  onInserted: (label: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [range, setRange] = useState<[number, number]>([0, 0]);
  const resolvedUrl = normalizeLinkUrl(url);
  const urlInvalid = !!url.trim() && !isValidLinkUrl(resolvedUrl);
  const missing = !text.trim() ? 'Enter the link text.' : !url.trim() ? 'Enter the URL.' : '';

  const start = () => {
    const el = textarea();
    const from = el?.selectionStart ?? answer.length;
    const to = el?.selectionEnd ?? answer.length;
    setRange([from, to]);
    setText(answer.slice(from, to).trim());
    setUrl('');
    setOpen(true);
  };

  const insert = () => {
    const label = text.trim().replace(/[[\]]/g, '');
    const href = resolvedUrl;
    if (!label || !isValidLinkUrl(href)) return;
    const [from, to] = range;
    const next = `${answer.slice(0, from)}[${label}](${href})${answer.slice(to)}`;
    onInsert(next);
    onInserted(label);
    setOpen(false);
    requestAnimationFrame(() => textarea()?.focus());
  };

  if (!open) {
    return (
      <button type='button' onClick={start} disabled={disabled} className={TEXT_ACTION_CLASS}>
        <Link2 aria-hidden='true' className='size-4' />Insert link
      </button>
    );
  }

  return (
    <div className='flex min-w-0 flex-col gap-3 border border-advisory-rule bg-white p-3'>
      <div className='grid min-w-0 gap-3 min-[681px]:grid-cols-2'>
        <div className='flex min-w-0 flex-col gap-1'>
          <label htmlFor={`blog-faq-link-text-${index}`} className='text-xs font-medium text-midnight'>Link text</label>
          <input id={`blog-faq-link-text-${index}`} type='text' value={text} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); insert(); } }}
            placeholder='e.g. valuation tool' className={INPUT_CLASS} autoFocus={!text} />
        </div>
        <div className='flex min-w-0 flex-col gap-1'>
          <label htmlFor={`blog-faq-link-url-${index}`} className='text-xs font-medium text-midnight'>URL</label>
          <input id={`blog-faq-link-url-${index}`} type='text' value={url} onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); insert(); } }}
            placeholder='/business-valuation or https://…' aria-invalid={urlInvalid} className={INPUT_CLASS} autoFocus={!!text} />
        </div>
      </div>
      {urlInvalid ? (
        <p role='alert' className='m-0 text-xs text-red-800'>That URL doesn&apos;t look right. Use a site path like /business-valuation or a full https:// address.</p>
      ) : missing ? (
        <p className='m-0 text-xs text-ink'>{missing}</p>
      ) : resolvedUrl !== url.trim() ? (
        <p className='m-0 text-xs text-ink'>Will link to <span className='font-medium text-midnight'>{resolvedUrl}</span></p>
      ) : null}
      <div className='flex gap-4'>
        <button type='button' onClick={insert} disabled={!text.trim() || !isValidLinkUrl(resolvedUrl)} className={TEXT_ACTION_CLASS}>Insert</button>
        <button type='button' onClick={() => setOpen(false)} className={TEXT_ACTION_CLASS}>Cancel</button>
      </div>
    </div>
  );
}

/**
 * Question/answer pairs rendered under the article and emitted as FAQPage
 * structured data. A pair missing either half is dropped on save. Answers may
 * contain links written as [text](url) — see lib/faq-links.ts.
 */
export default function BlogFaqField({ value, onChange, disabled }: BlogFaqFieldProps) {
  const textareas = useRef<Array<HTMLTextAreaElement | null>>([]);
  // "Link added" note per answer, so it's clear the blog still needs saving.
  const [inserted, setInserted] = useState<Record<number, string>>({});
  const update = (index: number, patch: Partial<BlogFaq>) =>
    onChange(value.map((faq, i) => (i === index ? { ...faq, ...patch } : faq)));
  const remove = (index: number) => onChange(value.filter((_, i) => i !== index));

  return (
    <fieldset className='m-0 flex min-w-0 flex-col gap-3 border-0 p-0'>
      <legend className={`${LABEL_CLASS} mb-2 p-0`}>Frequently asked questions <span className='font-normal text-ink'>(optional)</span></legend>
      <p className={HINT_CLASS}>
        Real questions sellers or buyers ask, each with a direct 2–4 sentence answer. Shown at the end of the article and marked up for search and AI engines.
        To link inside an answer, use Insert link, or type <code>[link text](/page-url)</code>.
      </p>
      {value.map((faq, index) => {
        const n = index + 1;
        const links = parseFaqAnswer(faq.answer).filter((part) => part.type === 'link');
        return (
          <div key={index} className='flex min-w-0 flex-col gap-3 border border-advisory-rule bg-canvas/40 p-4'>
            <div className='flex min-w-0 flex-col gap-2'>
              <label htmlFor={`blog-faq-q-${index}`} className={LABEL_CLASS}>Question {n}</label>
              <input id={`blog-faq-q-${index}`} type='text' value={faq.question} disabled={disabled} maxLength={200}
                onChange={(event) => update(index, { question: event.target.value })}
                placeholder='e.g. How long does it take to sell a business?' className={INPUT_CLASS} />
            </div>
            <div className='flex min-w-0 flex-col gap-2'>
              <label htmlFor={`blog-faq-a-${index}`} className={LABEL_CLASS}>Answer {n}</label>
              <textarea id={`blog-faq-a-${index}`} rows={3} value={faq.answer} disabled={disabled} maxLength={1200}
                ref={(el) => { textareas.current[index] = el; }}
                onChange={(event) => update(index, { answer: event.target.value })}
                placeholder='Answer the question in the first sentence, then add context.' className={TEXTAREA_CLASS} />
              {links.length > 0 && (
                <p className={HINT_CLASS}>
                  Links: {links.map((link, i) => (
                    <span key={i}>{i > 0 && ', '}<span className='font-medium text-midnight'>{link.text}</span> → {link.type === 'link' && link.href}</span>
                  ))}
                </p>
              )}
              <AnswerLinkInserter index={index} textarea={() => textareas.current[index] ?? null} answer={faq.answer}
                onInsert={(answer) => update(index, { answer })}
                onInserted={(label) => setInserted((prev) => ({ ...prev, [index]: label }))} disabled={disabled} />
              {inserted[index] && links.some((link) => link.text === inserted[index]) && (
                <p role='status' className='m-0 text-xs font-medium text-green-800'>
                  Link &ldquo;{inserted[index]}&rdquo; added. Click Update blog to save it.
                </p>
              )}
            </div>
            <button type='button' onClick={() => remove(index)} disabled={disabled} className={REMOVE_ACTION_CLASS}>
              <Trash2 aria-hidden='true' className='size-4' />Remove question {n}
            </button>
          </div>
        );
      })}
      {value.length < MAX_FAQS ? (
        <button type='button' onClick={() => onChange([...value, { question: '', answer: '' }])} disabled={disabled} className={TEXT_ACTION_CLASS}>
          <Plus aria-hidden='true' className='size-4' />Add question
        </button>
      ) : (
        <p className={HINT_CLASS}>Maximum of {MAX_FAQS} questions.</p>
      )}
    </fieldset>
  );
}
