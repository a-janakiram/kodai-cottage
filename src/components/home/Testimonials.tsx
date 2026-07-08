import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { testimonials } from '../../data/content'
import SectionHeading from '../shared/SectionHeading'

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32" style={{ background: 'var(--color-cream)' }}>
      <div className="mx-auto max-w-4xl px-5 md:px-10">
        <SectionHeading eyebrow="Guest Stories" title="What it's like the morning after" />

        <div className="mt-16">
          <Swiper
            modules={[Autoplay, Pagination]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            spaceBetween={24}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="glass-card mx-auto mb-12 max-w-2xl rounded-3xl p-10 text-center"
                >
                  <div className="flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.08 }}
                      >
                        <FiStar
                          size={18}
                          style={{
                            color: i < t.rating ? 'var(--color-gold)' : 'rgba(107,74,50,0.2)',
                            fill: i < t.rating ? 'var(--color-gold)' : 'none',
                          }}
                        />
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-6 font-display text-xl italic leading-relaxed md:text-2xl" style={{ color: 'var(--color-forest)' }}>
                    "{t.quote}"
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <img src={t.image} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                    <div className="text-left">
                      <p className="font-heading text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>
                        {t.name}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>
                        {t.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
