import { useState } from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { FiArrowRight } from 'react-icons/fi'
import { rooms } from '../../data/rooms'
import type { Room } from '../../data/rooms'
import SectionHeading from '../shared/SectionHeading'
import RoomModal from '../shared/RoomModal'

export default function RoomShowcase() {
  const [activeRoom, setActiveRoom] = useState<Room | null>(null)

  return (
    <section className="py-24 md:py-32" style={{ background: 'var(--color-cream)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Stay With Us"
          title="Rooms built around the view"
          description="Each room is different in shape and light — pick the one that matches how you want the mountain to greet you."
        />
      </div>

      <div className="mt-16 px-5 md:px-10">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          spaceBetween={28}
          slidesPerView={1.05}
          autoplay={{ delay: 4500, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.4 },
            1440: { slidesPerView: 3.2 },
          }}
          className="!pb-4"
        >
          {rooms.map((room, i) => (
            <SwiperSlide key={room.id}>
              <motion.button
                onClick={() => setActiveRoom(room)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -10 }}
                className="group block w-full overflow-hidden rounded-3xl text-left shadow-lg"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    src={room.images[0]}
                    alt={room.name}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(13,32,25,0.55) 100%)' }}
                  />
                  <span
                    className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-heading font-semibold"
                    style={{ background: 'rgba(246,243,234,0.92)', color: 'var(--color-bark)' }}
                  >
                    ₹{room.price.toLocaleString('en-IN')}/night
                  </span>
                </div>
                <div className="p-6" style={{ background: '#fff' }}>
                  <p className="eyebrow">{room.tagline}</p>
                  <h3 className="mt-1.5 font-display text-2xl" style={{ color: 'var(--color-forest)' }}>
                    {room.name}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--color-ink-soft)' }}>
                    {room.capacity}
                  </p>
                  <span
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-heading font-semibold transition-all group-hover:gap-2.5"
                    style={{ color: 'var(--color-gold)' }}
                  >
                    View details <FiArrowRight />
                  </span>
                </div>
              </motion.button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <RoomModal room={activeRoom} onClose={() => setActiveRoom(null)} />
    </section>
  )
}
