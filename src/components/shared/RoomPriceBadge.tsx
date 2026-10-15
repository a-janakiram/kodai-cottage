import type { Room } from '../../data/rooms'
import { formatINR } from '../../utils/pricing'

// Compact two-line rate badge shown over room photos.
export default function RoomPriceBadge({ price }: { price: Room['price'] }) {
  return (
    <div
      className="absolute right-4 top-4 rounded-2xl px-3 py-1.5 text-right font-heading leading-tight"
      style={{ background: 'rgba(246,243,234,0.94)', color: 'var(--color-bark)' }}
    >
      <p className="text-xs font-semibold">
        {formatINR(price.weekday)}
        <span className="font-normal"> /night · Sun–Thu</span>
      </p>
      <p className="mt-0.5 text-xs font-semibold">
        {formatINR(price.weekend)}
        <span className="font-normal"> /night · Fri &amp; Sat</span>
      </p>
    </div>
  )
}
