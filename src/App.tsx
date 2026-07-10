import { useEffect, useState, Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingActions from './components/layout/FloatingActions'
import Home from './pages/Home'

const Rooms = lazy(() => import('./pages/Rooms'))
const Gallery = lazy(() => import('./pages/Gallery'))
const FoodTravel = lazy(() => import('./pages/FoodTravel'))
const Contact = lazy(() => import('./pages/Contact'))

const BRAND_NAME = 'Raamu Holidays'

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(circle at 50% 40%, var(--color-forest-light) 0%, var(--color-forest-deep) 65%, #081712 100%)' }}
    >
      {/* Drifting mist blobs */}
      <motion.div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: 'rgba(233,239,234,0.12)', left: '10%', top: '20%' }}
        animate={{ x: [0, 40, 0], y: [0, 20, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: 'rgba(201,162,39,0.10)', right: '12%', bottom: '18%' }}
        animate={{ x: [0, -30, 0], y: [0, -25, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        {/* Rotating gold ring loader */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-8 grid h-24 w-24 place-items-center sm:h-28 sm:w-28"
        >
          <svg viewBox="0 0 100 100" className="absolute h-full w-full">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(228,199,102,0.15)" strokeWidth="1.5" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--color-gold-light)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="60 204"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '50% 50%' }}
            />
          </svg>
          <motion.span
            className="font-display text-2xl italic"
            style={{ color: 'var(--color-gold-light)' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            RH
          </motion.span>
        </motion.div>

        {/* Brand name, letter-by-letter reveal */}
        <h1 className="flex flex-wrap justify-center font-display text-6xl italic tracking-wide text-white sm:text-7xl md:text-8xl">
          {BRAND_NAME.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.3 + i * 0.045, duration: 0.7, ease: 'easeOut' }}
              style={{ display: 'inline-block', whiteSpace: 'pre' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="mt-4 font-heading text-xs uppercase tracking-[0.4em]"
          style={{ color: 'var(--color-gold-light)' }}
        >
          Kodaikanal, Tamil Nadu
        </motion.p>

        {/* Progress line */}
        <motion.div
          className="mt-8 h-[2px] w-40 overflow-hidden rounded-full"
          style={{ background: 'rgba(255,255,255,0.12)' }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--color-gold), var(--color-gold-light))' }}
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="h-9 w-9 rounded-full border-2 border-t-transparent"
        style={{ borderColor: 'var(--color-gold)', borderTopColor: 'transparent' }}
      />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route
            path="/rooms"
            element={
              <Suspense fallback={<PageFallback />}>
                <Rooms />
              </Suspense>
            }
          />
          <Route
            path="/gallery"
            element={
              <Suspense fallback={<PageFallback />}>
                <Gallery />
              </Suspense>
            }
          />
          <Route
            path="/food-travel"
            element={
              <Suspense fallback={<PageFallback />}>
                <FoodTravel />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<PageFallback />}>
                <Contact />
              </Suspense>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-cream)' }}>
      <AnimatePresence>{loading && <LoadingScreen key="loader" />}</AnimatePresence>
      <Navbar />
      <main>
        <AnimatedRoutes />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}