import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';
import { BRAND } from '../data/brand';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        isScrolled
          ? 'border-b border-beige/55 bg-soft-white/95 backdrop-blur-md'
          : 'border-b border-beige/35 bg-warm-cream/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label={`${BRAND.name} — back to top`}
          className="group inline-flex items-center gap-2.5 text-espresso transition-opacity duration-200 hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-caramel/45 text-caramel transition-colors duration-300 group-hover:border-caramel group-hover:bg-caramel/10"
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
          <span className="font-display text-xl font-semibold tracking-[0.04em] sm:text-2xl">
            {BRAND.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-espresso/80 transition-colors duration-200 hover:text-caramel"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#reservation"
            aria-label="Reserve a table at Caffè Aura"
            className="inline-flex items-center justify-center border border-espresso bg-espresso px-5 py-2.5 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-soft-white transition-colors duration-300 hover:border-caramel hover:bg-caramel hover:text-espresso"
          >
            {BRAND.reserveLabel}
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige/70 text-espresso transition-colors duration-200 hover:border-caramel hover:text-caramel lg:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-beige/45 bg-soft-white px-6 py-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-1 font-sans text-sm font-medium uppercase tracking-[0.15em] text-espresso/85 transition-colors duration-200 hover:text-caramel"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#reservation"
            onClick={closeMenu}
            aria-label="Reserve a table at Caffè Aura"
            className="mt-6 flex w-full items-center justify-center border border-espresso bg-espresso px-5 py-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-soft-white transition-colors duration-300 hover:border-caramel hover:bg-caramel hover:text-espresso"
          >
            {BRAND.reserveLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
