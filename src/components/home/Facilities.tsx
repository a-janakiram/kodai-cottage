import { motion } from 'framer-motion'
import { facilities } from '../../data/content'
import { getIcon } from '../../utils/icons'
import SectionHeading from '../shared/SectionHeading'

export default function Facilities() {
  return (
    <section className="py-24 md:py-32" style={{ background: 'var(--color-forest-deep)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="On The Property"
          title="Everything you need, nothing you don't"
          light
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {facilities.map((facility, i) => {
            const Icon = getIcon(facility.icon)
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -6, borderColor: 'var(--color-gold)' }}
                className="glass-dark flex flex-col items-center gap-3 rounded-2xl px-4 py-8 text-center"
              >
                <Icon size={26} style={{ color: 'var(--color-gold-light)' }} />
                <p className="font-heading text-sm" style={{ color: 'var(--color-cream)' }}>
                  {facility.title}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
