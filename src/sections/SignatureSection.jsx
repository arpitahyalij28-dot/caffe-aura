import { ArrowUpRight } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import { SIGNATURE_COLLECTION } from '../data/signature';

export default function SignatureSection() {
  return (
    <section
      id="signature"
      aria-labelledby="signature-heading"
      className="relative overflow-hidden bg-espresso py-24 text-soft-white sm:py-32 lg:py-36"
    >
      {/* Subtle warm radial vignette accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-caramel/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div id="signature-heading">
          <SectionHeader
            eyebrow="House Icons"
            heading="The Signature Collection."
            subtitle="Three house originals crafted exclusively for Caffè Aura — bold, velvety, and unmistakably memorable."
            tone="dark"
          />
        </div>

        <div className="mt-20 space-y-24 sm:space-y-28 lg:mt-24 lg:space-y-32">
          {SIGNATURE_COLLECTION.map((item, idx) => {
            const imageOnRight = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Editorial Image */}
                <div
                  data-reveal="image"
                  className={`relative lg:col-span-6 ${
                    imageOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-3 hidden h-full w-full border border-caramel/35 sm:block ${
                      imageOnRight ? '-right-3' : '-left-3'
                    }`}
                  />
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    darkFallback
                    containerClassName="relative aspect-[5/4] w-full shadow-[0_32px_70px_-28px_rgba(0,0,0,0.65)]"
                    className="transition-transform duration-700 hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>

                {/* Big Playfair Display Editorial Copy */}
                <div
                  data-reveal="fade-up"
                  className={`lg:col-span-6 ${
                    imageOnRight ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-2xl italic text-caramel/85">
                      {item.index}
                    </span>
                    <span aria-hidden="true" className="h-px w-10 bg-caramel/60" />
                    <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-beige/75">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-medium leading-[1.08] text-soft-white">
                    {item.name}
                  </h3>

                  <p className="mt-5 max-w-lg font-sans text-base leading-[1.8] text-beige/82">
                    {item.description}
                  </p>

                  {/* Tasting Notes */}
                  <ul className="mt-7 flex flex-wrap gap-2.5">
                    {item.notes.map((note) => (
                      <li
                        key={note}
                        className="border border-caramel/35 bg-soft-white/[0.04] px-3.5 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-beige/90"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap items-center gap-6">
                    <span className="font-sans text-2xl font-medium tracking-[0.02em] text-caramel">
                      ₹{item.price}
                    </span>
                    <Button as="a" href="#reservation" variant="outlineLight">
                      Reserve to Taste
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
