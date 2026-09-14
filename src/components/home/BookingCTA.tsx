import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import contactQr from '../../assets/contact_qr.jpeg'

export default function BookingCTA() {
  return (
    <section className="relative overflow-hidden py-28" style={{ background: 'var(--color-forest)' }}>
      <motion.div
        className="pointer-events-none absolute -left-20 top-0 h-full w-1/2 opacity-20"
        style={{ background: 'radial-gradient(circle, var(--color-gold) 0%, transparent 70%)' }}
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Limited Rooms, Every Season
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 font-display text-4xl text-white md:text-5xl"
        >
          The mist rolls in every evening. Be there for it.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link to="/rooms" className="btn-luxury rounded-full px-9 py-3.5 font-heading text-sm font-semibold tracking-wide">
            <span>Check Availability</span>
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-white/40 px-9 py-3.5 font-heading text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
          >
            Talk to the Owner
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <div className="flex flex-col items-center text-center text-white">
            <img
              src={contactQr}
              alt="Scan to save contact"
              className="mt-2 h-60 w-auto rounded-sm border border-white/20"
            />
            <span className="mt-2 text-xs opacity-90">Scan to save contact</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
