import { FiImage } from 'react-icons/fi'

interface ImagePlaceholderProps {
  label?: string
  className?: string
  iconSize?: number
}

// Shown wherever a real photo has not been added yet.
export default function ImagePlaceholder({
  label = 'Photo coming soon',
  className = '',
  iconSize = 40,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 ${className}`}
      style={{
        background: 'linear-gradient(135deg, var(--color-mist) 0%, rgba(22,51,43,0.14) 100%)',
        color: 'var(--color-forest)',
      }}
    >
      <FiImage size={iconSize} style={{ opacity: 0.55 }} />
      <span className="font-heading text-[11px] uppercase tracking-widest" style={{ opacity: 0.6 }}>
        {label}
      </span>
    </div>
  )
}
