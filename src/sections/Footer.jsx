import { BRAND } from '../data/brand';
import { NAV_LINKS } from '../data/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-soft-white">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label={`${BRAND.name} — back to top`}
              className="inline-flex items-center gap-3 text-soft-white transition-opacity hover:opacity-85"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-caramel/55 text-caramel"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <path
                    d="M5 10.5h11.5v3.2a5.75 5.75 0 0 1-11.5 0v-3.2Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.5 11.4h1.4a2.1 2.1 0 1 1 0 4.2h-1.6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.5 7.5c-.5-1 .5-1.8 0-2.8M12 7.5c-.5-1 .5-1.8 0-2.8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-display text-2xl font-medium tracking-[0.04em]">
                {BRAND.name}
              </span>
            </a>

            <p className="mt-4 font-display text-base italic text-caramel">
              {BRAND.tagline}
            </p>
            <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-beige/75">
              {BRAND.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-caramel">
              Explore
            </h3>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-beige/80 transition-colors hover:text-soft-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reservation"
                  className="font-sans text-sm text-beige/80 transition-colors hover:text-soft-white"
                >
                  {BRAND.reserveLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-caramel">
              Visit (Demo)
            </h3>
            <p className="mt-5 font-sans text-sm leading-relaxed text-beige/80">
              {BRAND.contact.addressLine1}
              <br />
              {BRAND.contact.addressLine2}
            </p>
            <ul className="mt-4 space-y-1 font-sans text-sm text-beige/75">
              {BRAND.contact.hours.map((entry) => (
                <li key={entry.days}>
                  {entry.days}: {entry.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-beige/15 pt-7 font-sans text-xs text-beige/60 sm:flex-row sm:items-center">
          <p>© {currentYear} {BRAND.name}. All rights reserved.</p>
          <div className="sm:text-right">
            <p>{BRAND.demoNotice}</p>
            <p className="mt-1 text-beige/80">{BRAND.conceptCredit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
