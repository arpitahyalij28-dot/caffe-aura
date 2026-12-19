import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage';
import { useScrollLock } from '../hooks/useScrollLock';

export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${current.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18100D]/92 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close gallery preview"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-beige/30 bg-espresso/60 text-soft-white transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso sm:right-7 sm:top-7"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex - 1 + items.length) % items.length);
        }}
        aria-label="Previous gallery image"
        className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-beige/30 bg-espresso/60 text-soft-white transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso sm:left-7"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex + 1) % items.length);
        }}
        aria-label="Next gallery image"
        className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-beige/30 bg-espresso/60 text-soft-white transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso sm:right-7"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <div
        className="relative flex w-full max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <SmartImage
          src={current.url}
          alt={current.alt}
          priority
          darkFallback
          containerClassName="aspect-[16/10] w-full max-h-[72vh] border border-beige/20 shadow-2xl"
        />

        <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-3 px-1 text-soft-white">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-caramel">
              {current.category}
            </p>
            <h3 className="mt-0.5 font-display text-xl font-medium">{current.title}</h3>
          </div>
          <span className="font-sans text-xs tracking-[0.2em] text-beige/75">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
