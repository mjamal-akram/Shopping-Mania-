export default function Button({
  children,
  className = '',
  variant = 'primary',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500';

  const variants = {
    primary:
      'bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 text-white shadow-[0_10px_30px_rgba(255,106,0,0.35)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(255,106,0,0.45)]',
    ghost:
      'border border-white/20 surface-glass text-white hover:border-orange-400 hover:bg-orange-500/15',
    light:
      'border border-black/10 bg-black text-white hover:bg-black/85',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
