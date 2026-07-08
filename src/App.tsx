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

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed inset-0 z-[200] grid place-items-center"
      style={{ background: 'var(--color-forest-deep)' }}
    >
      <motion.p
        initial={{ opacity: 0, letterSpacing: '0.1em' }}
        animate={{ opacity: 1, letterSpacing: '0.35em' }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="font-display text-2xl uppercase text-cream"
        style={{ color: 'var(--color-cream)' }}
      >
        Kodai Cottage
      </motion.p>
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
    const timer = setTimeout(() => setLoading(false), 1200)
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
