import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ExternalLink,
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

          {/* Real Interactive Map (Google Maps embed, styled subtly to harmonize with palette) */}
          <div
            data-reveal="image"
            className="relative flex min-h-[380px] flex-col overflow-hidden border border-beige/80 bg-beige/40 lg:col-span-7"
          >
            <iframe
              title={`${BRAND.name} demo location map — Kala Ghoda, Mumbai`}
              src={BRAND.contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[360px] w-full flex-1 border-0 transition-[filter] duration-500 [filter:sepia(0.18)_saturate(0.86)_contrast(0.98)] hover:[filter:none] motion-reduce:transition-none"
            />

            {/* Bottom Location Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige/90 bg-soft-white px-4 py-3 sm:px-5">
              <div>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
                  Demo Location · Kala Ghoda, Mumbai
                </p>
                <p className="font-sans text-xs text-espresso/60">
                  {BRAND.contact.coordinatesLabel}
                </p>
              </div>
              <a
                href={BRAND.contact.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Caffè Aura demo location in Google Maps"
                className="inline-flex items-center gap-1.5 border border-espresso/25 px-3.5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso"
              >
                Open in Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
