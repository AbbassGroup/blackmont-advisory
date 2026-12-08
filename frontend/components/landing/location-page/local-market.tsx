import { ArrowRight, Check } from 'lucide-react';
import { LandingTextLink } from '@/components/landing/presentation';
import { SectionShell } from '@/components/landing/tabbed-page/section-shell';
import { INDUSTRY_STATES, industryStateCopy } from '@/lib/data/industry-states';
import type { SuburbLocal } from '@/lib/data/suburbs/local';

/** The industry guide for this state if one exists, otherwise the national guide. */
function industryHref(industry: string, state: string) {
  const stateSlug = INDUSTRY_STATES.find((s) => s.name === state)?.slug;
  return stateSlug && industryStateCopy(industry, stateSlug)
    ? `/selling-a/${industry}/${stateSlug}`
    : `/selling-a/${industry}`;
}

/**
 * Suburb-specific market section: the local business mix, key facts and our
 * work nearby. Only rendered on suburbs with an entry in suburbs/local.ts.
 */
export function LocalMarket({
  local,
  suburb,
  state,
  mode,
}: {
  local: SuburbLocal;
  suburb: string;
  state: string;
  mode: 'sell' | 'buy';
}) {
  return (
    <SectionShell
      id='local-market'
      heading={mode === 'sell' ? `The ${suburb} business market` : `What you can buy in ${suburb}`}
      intro={local.summary}
    >
      <div className='grid items-start gap-8 min-[931px]:grid-cols-[1.15fr_0.85fr] min-[931px]:gap-12'>
        <div>
          <h3 className='m-0 mb-4 font-advisory-heading text-lg leading-[1.35] font-bold text-midnight'>
            {mode === 'sell' ? `Businesses buyers look for in ${suburb}` : `The main types of business in ${suburb}`}
          </h3>
          <ul className='m-0 list-none p-0'>
            {local.industries.map(({ name, note, industry }) => (
              <li key={name} className='border-t border-advisory-rule py-4 last:border-b'>
                <p className='m-0 text-[15px] font-semibold text-midnight min-[681px]:text-base'>{name}</p>
                <p className='m-0 mt-1 text-[15px] leading-[1.7] text-ink'>{note}</p>
                {industry && (
                  <LandingTextLink
                    href={industryHref(industry, state)}
                    className='mt-2 inline-flex min-h-10 items-center gap-2 text-sm font-semibold'
                  >
                    {mode === 'sell' ? 'What these businesses sell for' : 'What buyers pay and check'}
                    <ArrowRight size={14} aria-hidden='true' className='text-gilt' />
                  </LandingTextLink>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className='border-t-[3px] border-gilt bg-midnight p-6 text-white min-[681px]:p-8'>
          <p className='m-0 mb-5 text-xs font-bold tracking-[0.14em] text-gilt uppercase'>{suburb} at a glance</p>
          <dl className='m-0 space-y-4'>
            {local.facts.map(({ label, value }) => (
              <div key={label}>
                <dt className='text-xs font-semibold tracking-[0.08em] text-white/60 uppercase'>{label}</dt>
                <dd className='m-0 mt-1 text-[15px] leading-[1.6] text-white/90'>{value}</dd>
              </div>
            ))}
          </dl>
          {local.track && local.track.length > 0 && (
            <>
              <p className='m-0 mt-7 mb-4 text-xs font-bold tracking-[0.14em] text-gilt uppercase'>
                Our work in and near {suburb}
              </p>
              <ul className='m-0 list-none space-y-3 p-0'>
                {local.track.map((line) => (
                  <li key={line} className='flex items-start gap-3 text-[15px] leading-[1.6] text-white/90'>
                    <Check size={18} strokeWidth={2.25} aria-hidden='true' className='mt-[3px] shrink-0 text-gilt' />
                    {line}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
