'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import TestimonialCard from '@/components/TestimonialCard';
import type { Testimonial } from '@/types';

const LazyDigitalExperienceCarousel = lazy(() =>
  import('@/components/DigitalExperienceCarousel').then((module) => ({
    default: module.DigitalExperienceCarousel,
  }))
);

const LazyTestimonialsCarousel = lazy(() =>
  import('@/components/TestimonialsCarousel').then((module) => ({
    default: module.TestimonialsCarousel,
  }))
);

type DeferredCarouselProps =
  | {
      readonly kind: 'digital-experience';
      readonly highlights: readonly string[];
    }
  | {
      readonly kind: 'testimonials';
      readonly testimonials: readonly Testimonial[];
    };

const DigitalExperienceFallback = ({
  highlights,
}: {
  readonly highlights: readonly string[];
}): JSX.Element => (
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {highlights.map(
      (highlight: string, index: number): JSX.Element => (
        <div key={highlight} className="surface-card h-full">
          <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-pink-500 text-lg font-black text-white">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="font-semibold leading-7 text-slate-700 dark:text-slate-200">{highlight}</p>
        </div>
      )
    )}
  </div>
);

const TestimonialsFallback = ({
  testimonials,
}: {
  readonly testimonials: readonly Testimonial[];
}): JSX.Element => (
  <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
    {testimonials.map(
      (testimonial: Testimonial): JSX.Element => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      )
    )}
  </div>
);

export const DeferredCarousel = (props: DeferredCarouselProps): JSX.Element => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(false);

  useEffect((): (() => void) | undefined => {
    const container: HTMLDivElement | null = containerRef.current;

    if (container === null) {
      return undefined;
    }

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer: IntersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => {
        if (entries.some((entry: IntersectionObserverEntry): boolean => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' }
    );

    observer.observe(container);

    return (): void => observer.disconnect();
  }, []);

  const fallback: JSX.Element =
    props.kind === 'digital-experience' ? (
      <DigitalExperienceFallback highlights={props.highlights} />
    ) : (
      <TestimonialsFallback testimonials={props.testimonials} />
    );

  return (
    <div ref={containerRef}>
      {shouldLoad ? (
        <Suspense fallback={fallback}>
          {props.kind === 'digital-experience' ? (
            <LazyDigitalExperienceCarousel highlights={props.highlights} />
          ) : (
            <LazyTestimonialsCarousel testimonials={props.testimonials} />
          )}
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
};
