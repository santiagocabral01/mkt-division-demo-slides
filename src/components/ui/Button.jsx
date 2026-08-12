/*
 * Mismo contrato que pxsol-home-mkt-division:
 *   primary = negro (bg-ink), brand = rojo PXSOL.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}) {
  const variants = {
    primary:
      'bg-ink text-white hover:bg-[#000] shadow-[0_4px_14px_rgba(0,0,0,0.18)]',
    secondary:
      'bg-card text-ink border border-border hover:border-border-strong hover:bg-surface-hover',
    ghost: 'bg-transparent text-ink-soft hover:text-ink hover:bg-surface-hover',
    brand:
      'bg-[color:var(--color-brand)] text-white hover:bg-[color:var(--color-brand-hover)]',
  }
  const sizes = {
    sm: 'h-8 px-3 text-[12px] rounded-full gap-1.5',
    md: 'h-10 px-4 text-[13px] rounded-full gap-2',
    lg: 'h-12 px-6 text-[14px] rounded-full gap-2',
  }
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand)] focus-visible:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
