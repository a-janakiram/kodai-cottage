import { motion } from 'framer-motion'
import SectionHeading from '../shared/SectionHeading'
import AnimatedCounter from '../shared/AnimatedCounter'
import ContourDivider from '../shared/ContourDivider'
import { getIcon } from '../../utils/icons'

export default function About() {
  const HotWaterIcon = getIcon('water')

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
                src="/images/b1/B1_1.jpg"
                alt="Private balcony overlooking the Kodaikanal valley"
                className="h-[420px] w-full object-cover md:h-[520px]"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-white shadow-xl md:block"
            >
              <img
                src="/images/b3/B3_1.jpg"
                alt="Room opening onto its private balcony"
                className="h-40 w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="About our property"
              description="Our property is designed to offer pleasant comfort and complete privacy for every guest. Each room features its own private valley-view balcony, allowing guests to relax and enjoy peaceful moments surrounded by nature."
            />

            <div className="mt-10 grid grid-cols-3 gap-6 border-t pt-8" style={{ borderColor: 'rgba(107,74,50,0.15)' }}>
              <AnimatedCounter value={5} label="Private Rooms" />
              <AnimatedCounter value={6} label="Valley-view Balconies" />
              <div className="text-center">
                <div className="flex h-12 items-center justify-center md:h-[48px]">
                  <HotWaterIcon size={40} style={{ color: 'var(--color-forest)' }} />
                </div>
                <p className="mt-2 font-heading text-xs tracking-widest uppercase" style={{ color: 'var(--color-ink-soft)' }}>
                  Hot Water
                </p>
              </div>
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
