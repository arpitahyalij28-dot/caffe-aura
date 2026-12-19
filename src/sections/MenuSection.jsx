import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import SmartImage from '../components/SmartImage';
import SectionHeader from '../components/SectionHeader';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);
  const gridRef = useRef(null);
  const hasMountedRef = useRef(false);
  const prefersReduced = usePrefersReducedMotion();

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return undefined;
    }

    const grid = gridRef.current;
    if (!grid || prefersReduced) return undefined;

    const cards = grid.querySelectorAll('[data-menu-card]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory, prefersReduced]);

  const handleTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    setActiveCategory(MENU_CATEGORIES[nextIndex].id);
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 bg-warm-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div id="menu-heading">
          <SectionHeader
            eyebrow="Curated Menu"
            heading="Crafted to Be Savored."
            subtitle="Seasonal espresso pours, chilled house infusions, morning viennoiserie, and warm plates made fresh to order."
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {MENU_CATEGORIES.map((category, index) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                id={`tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative border px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300 motion-reduce:transition-none sm:px-6 ${
                  isActive
                    ? 'border-espresso bg-espresso text-soft-white shadow-sm'
                    : 'border-beige bg-soft-white/70 text-espresso/80 hover:border-caramel hover:text-espresso'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Filtered Menu Grid */}
        <div
          ref={gridRef}
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              data-menu-card
              className="group flex flex-col overflow-hidden border border-beige/65 bg-soft-white transition-all duration-300 hover:-translate-y-1 hover:border-caramel/55 hover:shadow-[0_22px_45px_-28px_rgba(43,30,26,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <SmartImage
                src={item.image}
                alt={item.alt}
                containerClassName="aspect-[4/3] w-full"
                className="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-medium leading-snug text-espresso">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-sans text-base font-semibold tracking-[0.02em] text-caramel">
                    ₹{item.price}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-3 h-px w-10 bg-beige transition-all duration-300 group-hover:w-16 group-hover:bg-caramel/80 motion-reduce:transition-none"
                />

                <p className="mt-3 font-sans text-sm leading-relaxed text-espresso/75">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
