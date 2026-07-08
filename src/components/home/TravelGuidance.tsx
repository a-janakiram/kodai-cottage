import { motion } from 'framer-motion'
import { attractions } from '../../data/content'
import { getIcon } from '../../utils/icons'
import SectionHeading from '../shared/SectionHeading'
import ContourDivider from '../shared/ContourDivider'

export default function TravelGuidance() {
  return (
    <section className="relative py-24 md:py-32" style={{ background: 'var(--color-mist)' }}>
      <div className="rotate-180">
        <ContourDivider color="var(--color-bark)" />
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-10 mt-10">
        <SectionHeading
          eyebrow="Around Kodaikanal"
          title="Nearby attractions worth the walk"
          description="Everything below is a short drive or a good walk from the cottage — our team can arrange transport or guide you personally."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {attractions.map((place, i) => {
            const Icon = getIcon(place.icon)
            return (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.09 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: 'rgba(107,74,50,0.12)' }}>
                    <Icon size={20} style={{ color: 'var(--color-bark)' }} />
                  </div>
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
  )
}
