import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { foodItems } from '../../data/content'
import SectionHeading from '../shared/SectionHeading'

export default function FoodExperience() {
  return (
    <section className="py-24 md:py-32" style={{ background: 'var(--color-cream)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Food Experience"
          title="Meals cooked, not catered"
          description="No buffet line — every meal is cooked to order using produce from the local Kodaikanal market."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {foodItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(13,32,25,0) 30%, rgba(13,32,25,0.85) 100%)' }}
                />
                {/* Steam wisp */}
                <motion.div
                  className="pointer-events-none absolute left-1/2 top-6 h-10 w-6 -translate-x-1/2 rounded-full opacity-0 blur-md group-hover:opacity-60"
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                  animate={{ y: [-4, -20], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-xl text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/food-travel"
            className="inline-block rounded-full border px-7 py-3 font-heading text-sm font-semibold tracking-wide transition-colors hover:bg-forest hover:text-white"
            style={{ borderColor: 'var(--color-forest)', color: 'var(--color-forest)' }}
          >
            See Full Menu & Travel Guide
          </Link>
        </div>
      </div>
    </section>
  )
}
