import { motion } from 'framer-motion'
import { FiFeather, FiShield, FiHeart, FiCompass } from 'react-icons/fi'
import SectionHeading from '../shared/SectionHeading'

const REASONS = [
  {
    icon: FiFeather,
    title: 'Quiet by design',
    text: 'Only five rooms on the property, each with its own private balcony, so everyone gets complete privacy.',
  },
  {
    icon: FiHeart,
    title: 'Family-run, not franchised',
    text: 'The same family that built the first cabin still checks guests in and cooks the meals.',
  },
  {
    icon: FiCompass,
    title: 'Genuinely local guidance',
    text: 'Our team walks the trails themselves — recommendations come from experience, not a brochure.',
  },
  {
    icon: FiShield,
    title: 'Honest, transparent booking',
    text: 'No hidden charges, no overbooking. What you confirm on WhatsApp is what you get.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32" style={{ background: 'var(--color-mist)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A stay that feels considered, not scaled"
          description="We turned down the volume on everything a big resort would add, and turned up the details that make a hillside stay memorable."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-7"
            >
              <div
                className="grid h-12 w-12 place-items-center rounded-xl"
                style={{ background: 'rgba(201,162,39,0.15)' }}
              >
                <reason.icon size={22} style={{ color: 'var(--color-bark)' }} />
              </div>
              <h3 className="mt-5 font-display text-xl" style={{ color: 'var(--color-forest)' }}>
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--color-ink-soft)' }}>
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
