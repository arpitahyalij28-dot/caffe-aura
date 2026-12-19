import { Coffee, Sparkles, Award } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import SectionHeader from '../components/SectionHeader';
import { STORY_DATA } from '../data/story';

const PILLAR_ICONS = {
  sourcing: Award,
  craft: Coffee,
  experience: Sparkles,
};

export default function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="scroll-mt-20 bg-soft-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Dual Imagery */}
          <div className="relative lg:col-span-6">
            <div data-reveal="image" className="relative mr-0 sm:mr-14">
              <SmartImage
                src={STORY_DATA.images.main.url}
                alt={STORY_DATA.images.main.alt}
                containerClassName="aspect-[4/5] w-full shadow-[0_24px_55px_-28px_rgba(43,30,26,0.28)]"
                className="transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>

            <div
              data-parallax="-20"
              className="mt-6 w-full sm:absolute sm:-bottom-10 sm:right-0 sm:mt-0 sm:w-[48%] sm:border-[6px] sm:border-soft-white sm:bg-soft-white sm:shadow-2xl"
            >
              <SmartImage
                src={STORY_DATA.images.secondary.url}
                alt={STORY_DATA.images.secondary.alt}
                containerClassName="aspect-[4/3] w-full"
                className="transition-transform duration-700 hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>
          </div>

          {/* Editorial Copy & Pillars */}
          <div className="lg:col-span-6 lg:pl-6">
            <div id="story-heading">
              <SectionHeader
                eyebrow={STORY_DATA.eyebrow}
                heading={STORY_DATA.heading}
                align="left"
              />
            </div>

            <div data-reveal="fade-up" className="mt-6 space-y-4">
              {STORY_DATA.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="font-sans text-base leading-[1.78] text-espresso/80"
                >
                  {text}
                </p>
              ))}
            </div>

            <div
              data-reveal-group
              className="mt-10 grid gap-6 border-t border-beige/65 pt-8 sm:grid-cols-3 sm:gap-5"
            >
              {STORY_DATA.pillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || Coffee;
                return (
                  <div key={pillar.id} data-reveal-item className="flex flex-col">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-caramel/40 bg-warm-cream text-caramel">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 font-display text-base font-semibold leading-snug text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-espresso/70">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
