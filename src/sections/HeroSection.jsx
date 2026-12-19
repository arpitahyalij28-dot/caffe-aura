import { ArrowRight, ArrowDown } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import Button from '../components/Button';
import { HERO_DATA } from '../data/hero';

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Welcome to Caffè Aura"
      className="hero-canvas relative overflow-hidden"
    >
      {/* Subtle animated warm ambient light drift (disabled automatically under reduced motion) */}
      <div
        aria-hidden="true"
        className="hero-ambient-orb pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-caramel/10 blur-3xl motion-safe:animate-aura-drift motion-reduce:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-beige/35 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-16">
        {/* Left Editorial Copy */}
        <div className="flex flex-col items-start lg:col-span-6">
          <p
            data-hero="stagger"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-caramel"
          >
            {HERO_DATA.eyebrow}
          </p>

          <h1
            data-hero="stagger"
            className="mt-5 font-display text-[clamp(2.65rem,5.4vw,4.6rem)] font-medium leading-[1.06] tracking-[-0.01em] text-espresso"
          >
            {HERO_DATA.heading}
          </h1>

          <div
            data-hero="stagger"
            aria-hidden="true"
            className="mt-6 h-px w-20 bg-caramel/80"
          />

          <p
            data-hero="stagger"
            className="mt-5 max-w-md font-sans text-base leading-relaxed text-espresso/75 sm:text-lg"
          >
            {HERO_DATA.subtext}
          </p>

          <div
            data-hero="stagger"
            className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button as="a" href={HERO_DATA.primaryCta.href} variant="primary">
              {HERO_DATA.primaryCta.label}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Button>

            <Button as="a" href={HERO_DATA.secondaryCta.href} variant="outline">
              {HERO_DATA.secondaryCta.label}
            </Button>
          </div>

          <p
            data-hero="stagger"
            className="mt-10 font-sans text-xs tracking-[0.14em] text-espresso/55"
          >
            {HERO_DATA.metaNote}
          </p>
        </div>

        {/* Right Editorial Imagery */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:ml-auto lg:mr-0">
            {/* Decorative offset caramel architectural frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 hidden h-full w-full rounded-t-[10rem] border border-caramel/40 sm:block"
            />

            <div data-hero="image" className="relative">
              <SmartImage
                src={HERO_DATA.primaryImage.url}
                alt={HERO_DATA.primaryImage.alt}
                priority
                containerClassName="aspect-[4/5] w-full rounded-t-[9rem] shadow-[0_28px_65px_-28px_rgba(43,30,26,0.38)] sm:aspect-[5/6]"
                className="transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>

            {/* Subtle layered accent latte photo with gentle scroll parallax */}
            <div
              data-parallax="24"
              className="absolute -bottom-6 -left-4 hidden w-40 border-4 border-soft-white bg-soft-white shadow-xl sm:block md:-left-8 md:w-44"
            >
              <SmartImage
                src={HERO_DATA.accentImage.url}
                alt={HERO_DATA.accentImage.alt}
                containerClassName="aspect-square w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <a
        href="#story"
        aria-label="Scroll to Our Story section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-espresso/50 transition-colors hover:text-caramel lg:flex"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <ArrowDown
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transform-none"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
