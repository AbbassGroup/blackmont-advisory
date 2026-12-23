import { ArrowRight } from 'lucide-react';
import { LandingLink } from '@/components/landing/landing-link';
import { LandingButtonLink } from '@/components/landing/presentation';
import { indexableIndustryPages } from '@/lib/data/industry-benchmarks';
import { SectionShell } from '@/components/landing/tabbed-page/section-shell';

// Column spans for the healthcare hub card, so it fills the last row of the
// grid at every breakpoint (2, 3 and 5 columns). Full class names, so
// Tailwind keeps them.
const SPAN_2 = ['', 'min-[541px]:col-span-1', 'min-[541px]:col-span-2'];
const SPAN_3 = ['', 'min-[931px]:col-span-1', 'min-[931px]:col-span-2', 'min-[931px]:col-span-3'];
const SPAN_5 = ['', 'min-[1121px]:col-span-1', 'min-[1121px]:col-span-2', 'min-[1121px]:col-span-3', 'min-[1121px]:col-span-4', 'min-[1121px]:col-span-5'];
const fill = (count: number, cols: number) => cols - (count % cols);

export function Industries() {
  const industries = indexableIndustryPages();
  const n = industries.length;
  const hubSpan = [SPAN_2[fill(n, 2)], SPAN_3[fill(n, 3)], SPAN_5[fill(n, 5)]].join(' ');

  return (
    <SectionShell
      id='industries'
      heading='Selling a business in your industry'
      intro='Buyers look for different things in different industries. Check the typical multiple and time to sell for yours.'
    >
      <ul className='m-0 grid list-none gap-px border border-advisory-rule bg-advisory-rule p-0 min-[541px]:grid-cols-2 min-[931px]:grid-cols-3 min-[1121px]:grid-cols-5'>
        {industries.map(({ name, multi, days, page }) => (
          <li key={page.slug} className='bg-white'>
            <LandingLink
              href={`/selling-a/${page.slug}`}
              className='group flex h-full flex-col p-5 transition-colors duration-200 hover:bg-canvas focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gilt motion-reduce:transition-none'
            >
              <span className='mb-3 font-advisory-heading text-lg leading-[1.35] font-bold text-midnight'>
                {page.h1.replace(/ in Australia$/, '')}
              </span>
              <span className='text-sm leading-[1.6] text-ink'>
                <span className='sr-only'>{name}: </span>
                Typical multiple {multi.trim()}
                <br />
                Time to sell {days}
              </span>
              <ArrowRight
                size={16}
                aria-hidden='true'
                className='mt-4 text-gilt transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none'
              />
            </LandingLink>
          </li>
        ))}
        <li className={`bg-midnight ${hubSpan}`}>
          <LandingLink
            href='/selling-a/healthcare-business'
            className='group flex h-full flex-col justify-center p-5 text-white transition-colors duration-200 hover:bg-midnight/90 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gilt motion-reduce:transition-none'
          >
            <span className='mb-3 font-advisory-heading text-lg leading-[1.35] font-bold'>
              Selling a Healthcare Business
            </span>
            <span className='text-sm leading-[1.6] text-white/80'>
              Dental, GP, allied health and NDIS practices compared
            </span>
            <ArrowRight
              size={16}
              aria-hidden='true'
              className='mt-4 text-gilt transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none'
            />
          </LandingLink>
        </li>
      </ul>
      <div className='mt-10 flex justify-center'>
        <LandingButtonLink href='/selling-a' className='group'>
          Compare what businesses sell for in Australia
          <ArrowRight
            size={16}
            aria-hidden='true'
            className='transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none'
          />
        </LandingButtonLink>
      </div>
    </SectionShell>
  );
}
