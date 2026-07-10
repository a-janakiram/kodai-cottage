import { motion } from 'framer-motion'
import SectionHeading from '../shared/SectionHeading'
import AnimatedCounter from '../shared/AnimatedCounter'
import ContourDivider from '../shared/ContourDivider'

export default function About() {
  return (
    <section className="relative py-24 md:py-32" style={{ background: 'var(--color-cream)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?q=80&w=1200&auto=format&fit=crop"
                alt="Wooden cottage exterior surrounded by pine trees"
                className="h-[420px] w-full object-cover md:h-[520px]"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="glass-card absolute -bottom-8 -right-4 hidden w-56 rounded-2xl p-5 md:block"
            >
              <p className="font-display text-3xl" style={{ color: 'var(--color-forest)' }}>15+</p>
              <p className="mt-1 text-xs font-heading uppercase tracking-wider" style={{ color: 'var(--color-ink-soft)' }}>
                Years hosting travellers on this hillside
              </p>
            </motion.div>
          </motion.div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Built by hand, kept quiet on purpose"
              description="Raamu Holidays began as a single stone cabin built by our grandfather on a ridge above Vattakanal. Three generations later it has grown into five rooms and a shared garden — but the intention hasn't changed: a small, honestly-run stay where the mountain does the talking."
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-4 max-w-lg text-base leading-relaxed"
              style={{ color: 'var(--color-ink-soft)' }}
            >
              Every room is built from local timber and stone, warmed by wood fires, and looked after
              by the same family that has lived on this land for decades.
            </motion.p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t pt-8" style={{ borderColor: 'rgba(107,74,50,0.15)' }}>
              <AnimatedCounter value={15} suffix="+" label="Years Hosting" />
              <AnimatedCounter value={2400} suffix="+" label="Happy Guests" />
              <AnimatedCounter value={4} suffix=".9" label="Google Rating" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20">
        <ContourDivider />
      </div>
    </section>
  )
}
