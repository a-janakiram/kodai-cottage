
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiChevronDown } from 'react-icons/fi'
// import StartingPriceTag from '../shared/StartingPriceTag'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=2000&auto=format&fit=crop'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
    }

    window.addEventListener('mousemove', handleMove)

    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const title = 'Raamu Holidays'

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Misty pine forest and mountains at sunrise near Kodaikanal"
          className="h-full w-full object-cover"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,32,25,0.45) 0%, rgba(13,32,25,0.35) 45%, rgba(13,32,25,0.85) 100%)',
          }}
        />
      </motion.div>

      {/* Drifting Mist Layers */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            'linear-gradient(to top, rgba(233,239,234,0.35), transparent)',
          x: mouse.x * -14,
        }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="pointer-events-none absolute -inset-x-10 top-1/3 h-40 opacity-40 blur-2xl"
        style={{
          background: 'rgba(255,255,255,0.5)',
          x: mouse.x * 20,
        }}
        animate={{ x: ['-10%', '10%', '-10%'] }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Floating Leaves */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute text-2xl opacity-40"
          style={{
            left: `${12 + i * 15}%`,
            top: '-40px',
          }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, 200],
            x: [0, i % 2 ? 40 : -40],
          }}
          transition={{
            duration: 14 + i * 2,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 2.3,
          }}
        >
          🍃
        </motion.div>
      ))}

      {/* Main Hero Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center"
      >
        {/* Location */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="eyebrow"
          style={{ color: 'var(--color-gold-light)' }}
        >
          Kodaikanal · Tamil Nadu
        </motion.p>

        {/* Animated Title */}
        <h1 className="mt-4 flex flex-wrap justify-center font-display text-5xl font-medium text-white sm:text-6xl md:text-8xl">
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.5 + i * 0.045,
                duration: 0.6,
                ease: 'easeOut',
              }}
              style={{
                display: 'inline-block',
                whiteSpace: 'pre',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        {/* Tagline */}
        <div className="mt-8 flex items-center justify-center gap-3 sm:gap-6">
          {['Stay', 'Relax', 'Explore'].map((word, i) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.3 + i * 0.25,
                duration: 0.7,
              }}
              className="flex items-center gap-3 sm:gap-6"
            >
              {i > 0 && (
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rotate-45"
                  style={{
                    background: 'var(--color-gold-light)',
                  }}
                />
              )}

              <span className="font-heading text-sm font-medium uppercase tracking-[0.35em] text-white/95 sm:text-xl md:text-2xl md:tracking-[0.5em]">
                {word}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Booking Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7 }}
          className="mt-9 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            to="/rooms"
            className="btn-luxury rounded-full px-8 py-3.5 font-heading text-sm font-semibold tracking-wide"
          >
            <span>Book Now</span>
          </Link>

          <Link
            to="/rooms"
            className="rounded-full border border-white/50 px-8 py-3.5 font-heading text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            Explore Rooms
          </Link>
        </motion.div>

        {/* Starting Price - Optional */}
        {/*
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="mt-7"
        >
          <StartingPriceTag variant="light" />
        </motion.div>
        */}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 2 },
          y: { duration: 1.8, repeat: Infinity },
        }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/80"
      >
        <FiChevronDown size={26} />
      </motion.div>
    </section>
  )
}
