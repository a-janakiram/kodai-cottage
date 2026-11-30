interface StartingPriceTagProps {
  variant?: 'light' | 'dark'
  className?: string
}

export default function StartingPriceTag({ variant = 'light', className = '' }: StartingPriceTagProps) {
  const isLight = variant === 'light'
  const fill = isLight ? '#FBF6E9' : 'var(--color-forest)'
  const textMain = isLight ? 'var(--color-forest)' : '#fff'
  const textSoft = isLight ? 'var(--color-bark)' : 'var(--color-gold-light)'
  const holeBg = isLight ? 'rgba(13,32,25,0.55)' : 'var(--color-cream)'

  return (
    <div
      className={`inline-block ${className}`}
      style={{ filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.35))', transform: 'rotate(-2deg)' }}
    >
      <div
        className="relative flex items-center gap-3 py-3 pl-12 pr-7"
        style={{
          background: fill,
          clipPath: 'polygon(28px 0, 100% 0, 100% 100%, 28px 100%, 0 50%)',
        }}
      >
        <span
          aria-hidden
          className="absolute left-[22px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
          style={{ background: holeBg, boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.5)' }}
        />
        <span
          className="text-left font-heading text-[10px] font-semibold uppercase leading-tight tracking-[0.2em]"
          style={{ color: textSoft }}
        >
          Rooms
          <br />
          starting from
        </span>
        <span className="font-display text-3xl font-bold leading-none sm:text-4xl" style={{ color: textMain }}>
          ₹3,000
        </span>
        <span
          className="font-heading text-xs font-semibold uppercase tracking-[0.15em]"
          style={{ color: textSoft }}
        >
          onwards
        </span>
      </div>
    </div>
  )
}
