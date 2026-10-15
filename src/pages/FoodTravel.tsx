import { motion } from 'framer-motion'
import { foodItems, travelServices, attractions } from '../data/content'
import { getIcon } from '../utils/icons'
import SectionHeading from '../components/shared/SectionHeading'
import ContourDivider from '../components/shared/ContourDivider'

export default function FoodTravel() {
  return (
    <div className="pt-28" style={{ background: 'var(--color-cream)' }}>
      {/* Food */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <SectionHeading
            eyebrow="Food"
            title="Traditional food, cooked fresh"
            description="Breakfast, lunch, dinner, and a campfire BBQ most evenings — all cooked to order by our house kitchen."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {foodItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-2xl bg-white"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="h-88 overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg" style={{ color: 'var(--color-forest)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--color-ink-soft)' }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContourDivider />

      {/* Travel Services */}
      <section className="py-16 md:py-20" style={{ background: 'var(--color-mist)' }}>
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <SectionHeading
            eyebrow="Travel Guidance"
            title="Planning it for you, if you'd like"
            description="From a pickup at Kodai Road station to a full trekking day, our team can arrange it directly."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {travelServices.map((service, i) => {
              const Icon = getIcon(service.icon)
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: 'rgba(107,74,50,0.12)' }}>
                    <Icon size={20} style={{ color: 'var(--color-bark)' }} />
                  </div>
                  <h3 className="mt-4 font-display text-xl" style={{ color: 'var(--color-forest)' }}>
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--color-ink-soft)' }}>
                    {service.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <SectionHeading eyebrow="Nearby Attractions" title="Where to spend your day" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((place, i) => {
              const Icon = getIcon(place.icon)
              return (
                <motion.div
                  key={place.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl bg-white p-6"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="flex items-center justify-between">
                    <Icon size={22} style={{ color: 'var(--color-bark)' }} />
                    <span className="font-heading text-xs font-semibold" style={{ color: 'var(--color-gold)' }}>
                      {place.distance}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl" style={{ color: 'var(--color-forest)' }}>
                    {place.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--color-ink-soft)' }}>
                    {place.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
