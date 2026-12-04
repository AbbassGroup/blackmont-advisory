'use client';

import { useId, useState, type FormEvent } from 'react';
import axios from 'axios';
import { Check, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LandingButton } from '@/components/landing/presentation';
import { landingFontVariables } from '@/components/landing/fonts';
import { apiClient } from '@/lib/api';
import { buildNexarNote } from '@/lib/nexar-note';
import { cn } from '@/lib/utils';
import {
  articleCtaForm,
  BLACKMONT_EMAIL,
  BLACKMONT_PHONE,
  BLACKMONT_PHONE_HREF,
  type ArticleCtaFormType,
} from '@/lib/article-cta';

const NEXAR_API_URL =
  process.env.NEXT_PUBLIC_NEXAR_API_URL || 'https://blackmont-api.nexartechnologies.com/api/v1';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BASE_FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', placeholder: 'Your full name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@business.com.au', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', placeholder: 'Your phone number', required: true },
] as const;

const INPUT_CLASS =
  'h-12 rounded-none border-advisory-input bg-white px-3 text-base text-midnight shadow-none transition-colors placeholder:text-ink/70 focus-visible:border-midnight focus-visible:ring-0 aria-invalid:border-red-700 aria-invalid:ring-0 motion-reduce:transition-none md:text-base';

/**
 * The article's primary CTA: a button that opens the enquiry form the article
 * chose in the admin. Emails the broker (critical path), then best-effort
 * pushes the lead to the Nexar CRM — a CRM hiccup must not lose the enquiry.
 */
export function ArticleCtaModal({
  formType,
  label,
  articleTitle,
  articleUrl,
}: {
  formType: ArticleCtaFormType;
  label: string;
  articleTitle: string;
  articleUrl: string;
}) {
  const form = articleCtaForm(formType);
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [success, setSuccess] = useState(false);

  const value = (name: string) => values[name] ?? '';
  const update = (name: string, next: string) => {
    setValues((prev) => ({ ...prev, [name]: next }));
    if (failed) setFailed(false);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setErrors({});
      setFailed(false);
      if (success) {
        setSuccess(false);
        setValues({});
      }
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));

    const nextErrors: Record<string, string> = {};
    if (!trimmed.name) nextErrors.name = 'Please enter your name';
    if (!trimmed.email) nextErrors.email = 'Please enter your email';
    else if (!EMAIL_RE.test(trimmed.email)) nextErrors.email = 'Please enter a valid email address';
    if (!trimmed.phone) nextErrors.phone = 'Please enter your phone number';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    setFailed(false);
    try {
      await apiClient.post('/api/partnership-contact-form/article-cta', {
        ...trimmed,
        formType,
        articleTitle,
        articleUrl,
      });

      if (form.businessUnit) {
        const note = buildNexarNote([
          ['Enquiry', form.modalTitle],
          ...form.fields.map((f) => [f.label, trimmed[f.name]] as [string, string | undefined]),
          ['Comments', trimmed.comments],
          ['From article', articleTitle],
          ['Article URL', articleUrl],
        ]);
        axios
          .put(`${NEXAR_API_URL}/deals/update/by-email`, {
            stage: 'Enquiry',
            businessUnit: form.businessUnit,
            name: trimmed.name,
            email: trimmed.email,
            phone: trimmed.phone,
            ...(trimmed.industry ? { industry: trimmed.industry, typeOfBusiness: trimmed.industry } : {}),
            ...(trimmed.location ? { location: trimmed.location } : {}),
            ...(trimmed.comments ? { comments: trimmed.comments } : {}),
            resource: articleTitle,
            ...(note ? { notes: [{ content: note }] } : {}),
          })
          .catch((error) => console.error('Nexar sync failed for article CTA:', error));
      }

      setSuccess(true);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const renderField = (field: { name: string; label: string; placeholder: string; type?: string; autoComplete?: string; required?: boolean }) => {
    const inputId = `${formId}-${field.name}`;
    const errorId = `${inputId}-error`;
    const error = errors[field.name];
    return (
      <div key={field.name} className='space-y-1.5'>
        <Label htmlFor={inputId} className='text-sm font-medium text-midnight'>
          {field.label}
          {field.required ? <span className='text-red-700'>*</span> : <span className='font-normal text-ink'> (optional)</span>}
        </Label>
        <Input id={inputId} name={field.name} type={field.type ?? 'text'} autoComplete={field.autoComplete}
          value={value(field.name)} onChange={(e) => update(field.name, e.target.value)} placeholder={field.placeholder}
          disabled={loading} aria-required={field.required} aria-invalid={!!error} aria-describedby={error ? errorId : undefined}
          className={cn(INPUT_CLASS, error && 'border-red-700 focus-visible:border-red-700')} />
        {error && <p id={errorId} role='alert' className='text-sm font-medium text-red-700'>{error}</p>}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <LandingButton variant='gilt' className='w-full min-[681px]:w-auto'>{label}</LandingButton>
      </DialogTrigger>

      <DialogContent className={cn(landingFontVariables, 'max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-none border border-advisory-rule bg-white p-6 font-advisory-body text-ink ring-0 sm:max-w-[520px] sm:p-7 [&>[data-slot=dialog-close]]:rounded-none [&>[data-slot=dialog-close]]:text-midnight')}>
        {success ? (
          <div>
            <Check className='mb-4 size-6 text-midnight' aria-hidden />
            <DialogTitle className='pr-8 font-advisory-heading text-[23px] leading-[1.35] font-bold tracking-normal text-midnight sm:text-[25px]'>
              Thank you
            </DialogTitle>
            <DialogDescription className='mt-3 text-[15px] leading-[1.75] text-ink'>
              Your enquiry has been received in confidence. A senior Blackmont advisor will be in touch shortly.
            </DialogDescription>
            <LandingButton size='compact' onClick={() => handleOpenChange(false)} className='mt-6 w-full'>Close</LandingButton>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className='pr-8 font-advisory-heading text-[23px] leading-[1.35] font-bold tracking-normal text-midnight sm:text-[25px]'>
                {form.modalTitle}
              </DialogTitle>
              <DialogDescription className='mt-2 text-[15px] leading-[1.75] text-ink'>
                Confidential and no obligation. Prefer to talk now? Call{' '}
                <a href={BLACKMONT_PHONE_HREF} className='font-semibold text-midnight underline decoration-gilt underline-offset-4 hover:text-gilt'>{BLACKMONT_PHONE}</a>.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} noValidate className='mt-6 space-y-4'>
              {BASE_FIELDS.map(renderField)}
              {form.fields.map(renderField)}

              <div className='space-y-1.5'>
                <Label htmlFor={`${formId}-comments`} className='text-sm font-medium text-midnight'>
                  How can we help? <span className='font-normal text-ink'>(optional)</span>
                </Label>
                <textarea id={`${formId}-comments`} name='comments' rows={3} value={value('comments')} disabled={loading}
                  onChange={(e) => update('comments', e.target.value)} placeholder='Anything you would like us to know'
                  className={cn(INPUT_CLASS, 'h-auto w-full border py-3 leading-[1.6] outline-none')} />
              </div>

              {failed && (
                <p role='alert' className='text-sm font-medium text-red-700'>
                  Something went wrong. Please try again, or email{' '}
                  <a href={`mailto:${BLACKMONT_EMAIL}`} className='underline'>{BLACKMONT_EMAIL}</a>.
                </p>
              )}

              <LandingButton type='submit' size='compact' disabled={loading} className='w-full'>
                {loading && <Loader2 className='size-4 animate-spin' aria-hidden />}
                {loading ? 'Sending…' : 'Send confidentially'}
              </LandingButton>
              <p className='m-0 text-center text-xs leading-[1.6] text-ink'>Your details are kept strictly confidential.</p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
