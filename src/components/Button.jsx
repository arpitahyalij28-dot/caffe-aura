/**
 * Reusable luxury button / anchor with smooth tactile fill transition.
 */
export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-caramel';

  const variants = {
    primary:
      'border border-espresso bg-espresso text-soft-white hover:border-caramel hover:bg-caramel hover:text-espresso',
    outline:
      'border border-espresso/75 bg-transparent text-espresso hover:border-espresso hover:bg-espresso hover:text-soft-white',
    outlineLight:
      'border border-caramel/90 bg-transparent text-soft-white hover:border-caramel hover:bg-caramel hover:text-espresso',
    caramel:
      'border border-caramel bg-caramel text-espresso hover:border-beige hover:bg-beige hover:text-espresso',
  };

  return (
    <Tag className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
