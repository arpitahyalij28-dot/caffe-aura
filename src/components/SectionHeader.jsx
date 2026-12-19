/**
 * Editorial section header with eyebrow, Playfair Display heading,
 * caramel hairline rule, and optional supporting subtitle.
 */
export default function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  align = 'center',
  tone = 'light',
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  return (
    <div
      data-reveal="heading"
      className={`${isCentered ? 'mx-auto text-center' : 'text-left'} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p
          className={`font-sans text-[11px] font-medium uppercase tracking-[0.26em] ${
            isDark ? 'text-caramel' : 'text-caramel'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 font-display text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.12] tracking-[0.01em] ${
          isDark ? 'text-soft-white' : 'text-espresso'
        }`}
      >
        {heading}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 h-px w-14 bg-caramel/75 ${isCentered ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p
          className={`mt-4 font-sans text-sm leading-relaxed sm:text-base ${
            isDark ? 'text-beige/80' : 'text-espresso/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
