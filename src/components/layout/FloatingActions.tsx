import { useEffect, useState } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiPhone, FiArrowUp } from 'react-icons/fi'
import { getWhatsAppLink, OWNER_WHATSAPP_NUMBER } from '../../utils/whatsapp'

export default function FloatingActions() {
  const { scrollYProgress } = useScroll()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-1 origin-left"
        style={{ scaleX: scrollYProgress, background: 'linear-gradient(90deg, var(--color-gold), var(--color-bark))' }}
      />

      <div className="fixed bottom-6 right-5 z-[60] flex flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid h-11 w-11 place-items-center rounded-full shadow-lg"
              style={{ background: 'var(--color-forest)', color: '#fff' }}
            >
              <FiArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={`tel:+${OWNER_WHATSAPP_NUMBER}`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Call Raamu Holidays"
          className="grid h-12 w-12 place-items-center rounded-full shadow-lg"
          style={{ background: 'var(--color-bark)', color: '#fff' }}
        >
          <FiPhone size={20} />
        </motion.a>

        <motion.a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          animate={{ boxShadow: ['0 0 0 0 rgba(37,211,102,0.5)', '0 0 0 14px rgba(37,211,102,0)'] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-label="Chat on WhatsApp"
          className="grid h-14 w-14 place-items-center rounded-full shadow-lg"
          style={{ background: '#25D366', color: '#fff' }}
        >
          <FaWhatsapp size={26} />
        </motion.a>
      </div>
    </>
  )
}
