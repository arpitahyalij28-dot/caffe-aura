import { useState } from 'react';
import { Expand } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import SectionHeader from '../components/SectionHeader';
import Lightbox from '../components/Lightbox';
import { GALLERY_ITEMS } from '../data/gallery';

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 bg-soft-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div id="gallery-heading">
          <SectionHeader
            eyebrow="Moments & Atmosphere"
            heading="Inside Caffè Aura."
            subtitle="Quiet light, warm stoneware, precision pours, and the everyday poetry of café culture."
          />
        </div>

        {/* Modern Editorial Bento / Masonry Grid */}
        <div
          data-reveal-group
          className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[240px] md:grid-cols-4 md:auto-rows-[235px] md:gap-5"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              data-reveal-item
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open gallery image: ${item.title}`}
              className={`group relative overflow-hidden bg-beige text-left focus-visible:outline-caramel ${item.spanClass}`}
            >
              <SmartImage
                src={item.url}
                alt={item.alt}
                containerClassName="h-full w-full"
                className="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />

              {/* Subtle gradient overlay on hover */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-soft-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:translate-y-2 motion-reduce:transform-none motion-reduce:transition-none">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-beige">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-display text-lg font-medium leading-snug">
                    {item.title}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-soft-white/40 bg-espresso/40">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
