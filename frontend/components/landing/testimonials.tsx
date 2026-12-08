import { SectionShell } from '@/components/landing/tabbed-page/section-shell';
import { TestimonialsCarousel } from '@/components/landing/testimonials-carousel';
import { TESTIMONIALS } from '@/lib/data/testimonials';

/** Client reviews as a slider: 3 equal cards per row on desktop, 2 on tablet, 1 on mobile. */
export function Testimonials({
  heading = 'What clients say',
  intro = 'Reviews from buyers, sellers and the professionals we work alongside.',
  tone,
}: {
  heading?: string;
  intro?: string;
  tone?: 'white' | 'canvas';
}) {
  return (
    <SectionShell id='reviews' tone={tone} heading={heading} intro={intro}>
      <TestimonialsCarousel reviews={TESTIMONIALS} cardClass={tone === 'canvas' ? 'bg-white' : 'bg-canvas'} />
    </SectionShell>
  );
}
