'use client';

import { useEffect, useState } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Quote, Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import type { Testimonial } from '@/lib/data/testimonials';

// Same controls as the acquisitions carousel.
const CONTROL_CLASS =
  'static inset-auto size-11 shrink-0 translate-x-0 translate-y-0 rounded-none border border-advisory-rule bg-white text-midnight shadow-none transition-colors duration-200 hover:border-midnight hover:bg-midnight hover:text-white focus-visible:border-midnight focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gilt disabled:opacity-35 motion-reduce:transition-none';

/** Quotes longer than this get clamped with a "Read more" toggle. */
const CLAMP_AFTER_CHARS = 260;

function Stars({ rating }: { rating: Testimonial['rating'] }) {
  return (
    <p className='m-0 mb-4 flex gap-0.5 text-gilt'>
      <span className='sr-only'>Rated {rating} out of 5</span>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} aria-hidden='true' className={i < rating ? 'fill-current' : 'opacity-30'} />
      ))}
    </p>
  );
}

function ReviewCard({ review, cardClass }: { review: Testimonial; cardClass: string }) {
  const [expanded, setExpanded] = useState(false);
  const long = review.quote.length > CLAMP_AFTER_CHARS;
  return (
    <figure className={`relative m-0 flex h-full w-full flex-col border-t-2 border-gilt p-6 min-[681px]:p-7 ${cardClass}`}>
      <Quote size={28} aria-hidden='true' className='absolute top-5 right-5 text-gilt/25' />
      <Stars rating={review.rating} />
      {/* The full quote is always in the HTML; the clamp is visual only. */}
      <blockquote className='m-0 text-[15px] leading-[1.75] text-ink'>
        <p className={`m-0 ${long && !expanded ? 'line-clamp-6' : ''}`}>{review.quote}</p>
      </blockquote>
      {long && (
        <button
          type='button'
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
          className='mt-2 inline-flex min-h-10 cursor-pointer items-center self-start text-sm font-bold text-midnight underline decoration-gilt underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gilt'
        >
          {expanded ? 'Show less' : 'Read more'}
          <span className='sr-only'> of {review.name}’s review</span>
        </button>
      )}
      <figcaption className='mt-auto pt-5 text-sm'>
        <span className='font-bold text-midnight'>{review.name}</span>
        {review.role && <span className='text-ink'>, {review.role}</span>}
      </figcaption>
    </figure>
  );
}

export function TestimonialsCarousel({ reviews, cardClass }: { reviews: Testimonial[]; cardClass: string }) {
  const [api, setApi] = useState<CarouselApi>();
  // Pauses on hover/focus and stops once someone uses the controls or reads a review.
  const [autoplay] = useState(() =>
    Autoplay({
      delay: 6000,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
      breakpoints: { '(prefers-reduced-motion: reduce)': { active: false } },
    }),
  );

  // Only run while the carousel is on screen.
  useEffect(() => {
    if (!api || !('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced.matches) autoplay.play();
      else autoplay.stop();
    });
    observer.observe(api.rootNode());
    return () => {
      observer.disconnect();
      autoplay.stop();
    };
  }, [api, autoplay]);

  return (
    <Carousel
      aria-label='Client reviews'
      className='w-full min-w-0'
      setApi={setApi}
      plugins={[autoplay]}
      opts={{ align: 'start', containScroll: 'trimSnaps', loop: true }}
    >
      <CarouselContent className='-ml-5 touch-pan-y touch-pinch-zoom min-[1121px]:-ml-6'>
        {reviews.map((review, index) => (
          <CarouselItem
            key={review.name}
            aria-label={`Review ${index + 1} of ${reviews.length}`}
            className='flex basis-full pl-5 min-[681px]:basis-1/2 min-[1121px]:basis-1/3 min-[1121px]:pl-6'
          >
            <ReviewCard review={review} cardClass={cardClass} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className='mt-7 flex items-center justify-end gap-2.5'>
        <CarouselPrevious aria-label='Previous review' size='icon' className={CONTROL_CLASS} />
        <CarouselNext aria-label='Next review' size='icon' className={CONTROL_CLASS} />
      </div>
    </Carousel>
  );
}
