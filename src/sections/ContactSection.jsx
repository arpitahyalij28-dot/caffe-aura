import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { BRAND } from '../data/brand';

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
};

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-warm-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div id="contact-heading">
          <SectionHeader
            eyebrow="Visit & Connect"
            heading="Find Us at the Salon."
            subtitle="All contact details, hours, and location information below are fictional demo placeholders."
          />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details Card */}
          <div
            data-reveal="fade-up"
            className="flex flex-col justify-between border border-beige/75 bg-soft-white p-8 sm:p-10 lg:col-span-5"
          >
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-caramel/40 bg-warm-cream text-caramel">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-medium text-espresso">Address</h3>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-espresso/75">
                    {BRAND.contact.addressLine1}
                    <br />
                    {BRAND.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-caramel/40 bg-warm-cream text-caramel">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-medium text-espresso">Opening Hours</h3>
                  <ul className="mt-1 space-y-1 font-sans text-sm text-espresso/75">
                    {BRAND.contact.hours.map((entry) => (
                      <li key={entry.days}>
                        <span className="font-medium text-espresso">{entry.days}:</span> {entry.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-caramel/40 bg-warm-cream text-caramel">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-medium text-espresso">Phone (Demo)</h3>
                  <p className="mt-1 font-sans text-sm text-espresso/75">{BRAND.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-caramel/40 bg-warm-cream text-caramel">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-medium text-espresso">Email (Demo)</h3>
                  <p className="mt-1 font-sans text-sm text-espresso/75">{BRAND.contact.email}</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-9 border-t border-beige/60 pt-6">
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-espresso/60">
                Follow (Demo Links)
              </p>
              <div className="mt-3.5 flex items-center gap-3">
                {BRAND.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id] || Instagram;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-warm-cream/60 text-espresso/80 transition-all duration-300 hover:border-caramel hover:bg-caramel hover:text-espresso motion-reduce:transition-none"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stylized Architectural Map Placeholder */}
          <div
            data-reveal="image"
            role="img"
            aria-label="Stylized map placeholder showing fictional Caffè Aura demo location"
            className="relative min-h-[340px] overflow-hidden border border-beige/80 bg-[#EDE3D5] lg:col-span-7"
          >
            <svg
              viewBox="0 0 800 500"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              className="h-full w-full"
            >
              <rect width="800" height="500" fill="#ECE2D3" />
              {/* City block tones */}
              <path d="M0 110 L240 165 L200 310 L0 265 Z" fill="#E3D5C2" />
              <path d="M275 0 L520 0 L485 170 L250 130 Z" fill="#E5D8C7" />
              <path d="M560 0 L800 0 L800 220 L515 178 Z" fill="#E0D1BC" />
              <path d="M230 185 L490 225 L455 390 L195 340 Z" fill="#E7DAC8" />
              <path d="M525 225 L800 265 L800 500 L485 450 Z" fill="#E4D6C3" />
              <path d="M0 310 L185 355 L150 500 L0 500 Z" fill="#DFD0BB" />
              <path d="M205 370 L450 420 L430 500 L180 500 Z" fill="#E6D9C7" />

              {/* Subtle street grid lines */}
              <g stroke="#FFFDF9" strokeWidth="10" strokeLinecap="round" opacity="0.88">
                <line x1="-20" y1="100" x2="820" y2="260" />
                <line x1="-20" y1="295" x2="820" y2="475" />
                <line x1="255" y1="-20" x2="155" y2="520" />
                <line x1="535" y1="-20" x2="455" y2="520" />
              </g>

              {/* Fine secondary lanes */}
              <g stroke="#FFFDF9" strokeWidth="4" opacity="0.6">
                <line x1="85" y1="-20" x2="20" y2="320" />
                <line x1="680" y1="-20" x2="625" y2="490" />
                <line x1="-20" y1="195" x2="820" y2="365" />
              </g>

              {/* Park / Plaza subtle dot */}
              <ellipse cx="360" cy="280" rx="58" ry="34" fill="#D8C3A5" opacity="0.55" />

              {/* Minimal road labels */}
              <text
                x="300"
                y="165"
                fill="#7B624C"
                fontSize="12"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="3"
                transform="rotate(11 300 165)"
              >
                ATELIER LANE
              </text>
              <text
                x="555"
                y="340"
                fill="#7B624C"
                fontSize="11"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="2.5"
                transform="rotate(-9 555 340)"
              >
                GALLERY QUARTER
              </text>
            </svg>

            {/* Centered Brand Pin */}
            <div className="pointer-events-none absolute left-[45%] top-[55%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
              <span className="mb-2 whitespace-nowrap border border-caramel/45 bg-soft-white px-3.5 py-1.5 font-display text-sm font-medium text-espresso shadow-md">
                {BRAND.name}
              </span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-soft-white bg-espresso text-caramel shadow-lg">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mt-1 h-1.5 w-6 rounded-full bg-espresso/25 blur-[2px]" />
            </div>

            {/* Bottom Map Placeholder Badge */}
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 border border-beige/90 bg-soft-white/95 px-4 py-2.5 backdrop-blur-sm">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                Map Placeholder — Demo Location
              </span>
              <span className="font-sans text-xs text-espresso/60">
                {BRAND.contact.coordinatesLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
