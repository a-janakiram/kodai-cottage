import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiCheck } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import type { Room } from '../../data/rooms'
import { getWhatsAppLink } from '../../utils/whatsapp'
import BookingForm from './BookingForm'
import ImagePlaceholder from './ImagePlaceholder'
import ImageCarousel from './ImageCarousel'

interface RoomModalProps {
  room: Room | null
  onClose: () => void
}

export default function RoomModal({ room, onClose }: RoomModalProps) {
  const [showBooking, setShowBooking] = useState(false)

  if (!room) return null

  return (
    <AnimatePresence>
      {room && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            onClose()
            setShowBooking(false)
          }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl glass-card"
            style={{ background: 'rgba(246,243,234,0.97)' }}
          >
            <button
              onClick={() => {
                onClose()
                setShowBooking(false)
              }}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-md hover:scale-110 transition-transform"
            >
              <FiX size={20} />
            </button>

            {/* Gallery */}
            <div className="relative h-64 md:h-96 overflow-hidden rounded-t-2xl">
              {room.images.length ? (
                <ImageCarousel images={room.images} alt={room.name} interactive delay={3500} />
              ) : (
                <ImagePlaceholder label={`Room ${room.name} photos coming soon`} iconSize={56} />
              )}
            </div>

            <div className="p-6 md:p-8">
              {!showBooking ? (
                <>
                  <p className="eyebrow">{room.tagline}</p>
                  <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                    <h3 className="font-display text-3xl md:text-4xl" style={{ color: 'var(--color-forest)' }}>
                      {room.name}
                    </h3>
                  </div>

                  <p className="mt-4 leading-relaxed" style={{ color: 'var(--color-ink-soft)' }}>
                    {room.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4 text-sm md:grid-cols-3">
                    <InfoBlock label="Occupancy" value={room.capacity} />
                    <InfoBlock label="Food" value={room.foodIncluded} />
                    <InfoBlock label="Check In / Out" value={`${room.checkIn} – ${room.checkOut}`} />
                  </div>

                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="font-heading text-sm font-semibold tracking-wide" style={{ color: 'var(--color-forest)' }}>
                        Features
                      </p>
                      <ul className="mt-3 space-y-2">
                        {room.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-ink-soft)' }}>
                            <FiCheck className="shrink-0" style={{ color: 'var(--color-gold)' }} /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold tracking-wide" style={{ color: 'var(--color-forest)' }}>
                        Amenities
                      </p>
                      <ul className="mt-3 space-y-2">
                        {room.amenities.map((a) => (
                          <li key={a} className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-ink-soft)' }}>
                            <FiCheck className="shrink-0" style={{ color: 'var(--color-gold)' }} /> {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={() => setShowBooking(true)}
                      className="btn-luxury flex-1 rounded-full px-6 py-3 font-heading text-sm font-semibold tracking-wide"
                    >
                      <span>Book Now</span>
                    </button>
                    <a
                     href={getWhatsAppLink({ room: room.name })}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border px-6 py-3 font-heading text-sm font-semibold tracking-wide transition-colors hover:bg-[#25D366] hover:text-white"
                      style={{ borderColor: '#25D366', color: '#128C4A' }}
                    >
                      <FaWhatsapp size={18} /> WhatsApp
                    </a>
                  </div>
                </>
              ) : (
                <BookingForm room={room} onBack={() => setShowBooking(false)} />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/70 p-3">
      <p className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--color-bark)' }}>
        {label}
      </p>
      <p className="mt-1 font-medium" style={{ color: 'var(--color-ink)' }}>
        {value}
      </p>
    </div>
  )
}
