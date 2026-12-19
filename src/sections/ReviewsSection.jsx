import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { REVIEWS, REVIEWS_META } from '../data/reviews';

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateView();
    window.addEventListener('resize', updateView, { passive: true });
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const maxIndex = Math.max(0, REVIEWS.length - cardsPerView);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  const handlePrev = () => setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const handleNext = () => setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  const visibleReviews = REVIEWS.slice(clampedIndex, clampedIndex + cardsPerView);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-warm-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div id="reviews-heading" className="flex flex-col items-center">
          <SectionHeader
            eyebrow={REVIEWS_META.eyebrow}
            heading={REVIEWS_META.heading}
          />
          <span className="mt-4 inline-flex items-center rounded-full border border-caramel/35 bg-soft-white/75 px-3.5 py-1 font-sans text-[11px] uppercase tracking-[0.18em] text-espresso/65">
            {REVIEWS_META.label}
          </span>
        </div>

        {/* Testimonial Cards */}
        <div
          data-reveal="fade-up"
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          aria-live="polite"
        >
          {visibleReviews.map((review) => (
            <figure
              key={review.id}
              className="flex h-full flex-col justify-between border border-beige/70 bg-soft-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-caramel/50 hover:shadow-[0_20px_42px_-26px_rgba(43,30,26,0.26)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-1 text-caramel" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-caramel" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5 font-display text-lg font-normal italic leading-[1.65] text-espresso/90">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-beige/55 pt-4">
                <p className="font-sans text-sm font-semibold text-espresso">{review.name}</p>
                <p className="mt-0.5 font-sans text-xs tracking-[0.06em] text-espresso/60">
                  {review.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Carousel Controls */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Show previous reviews"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/25 text-espresso transition-colors duration-200 hover:border-caramel hover:bg-caramel hover:text-espresso"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
              const isCurrent = idx === clampedIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show review slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    isCurrent ? 'w-7 bg-caramel' : 'w-2 bg-beige hover:bg-caramel/60'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Show next reviews"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/25 text-espresso transition-colors duration-200 hover:border-caramel hover:bg-caramel hover:text-espresso"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
