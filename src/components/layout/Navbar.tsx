import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/food-travel', label: 'Food & Travel' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isHome = pathname === '/'
  const dark = !isHome || scrolled || open

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: dark ? 'rgba(246,243,234,0.9)' : 'transparent',
        backdropFilter: dark ? 'blur(14px)' : 'none',
        boxShadow: dark ? '0 8px 30px -12px rgba(22,51,43,0.25)' : 'none',
      }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-2">
          <span
            className="font-display text-xl md:text-2xl tracking-wide"
            style={{ color: dark ? 'var(--color-forest)' : '#fff' }}
          >
            Raamu Holidays
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="font-heading text-sm tracking-wide transition-colors"
              style={({ isActive }) => ({
                color: dark ? (isActive ? 'var(--color-gold)' : 'var(--color-forest)') : isActive ? 'var(--color-gold-light)' : '#fff',
                fontWeight: isActive ? 600 : 500,
              })}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/rooms"
            className="btn-luxury rounded-full px-5 py-2.5 font-heading text-sm font-semibold tracking-wide"
          >
            <span>Book Now</span>
          </Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full md:hidden"
          style={{ background: dark ? 'rgba(22,51,43,0.08)' : 'rgba(255,255,255,0.15)' }}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? (
            <FiX size={22} color={dark ? 'var(--color-forest)' : '#fff'} />
          ) : (
            <FiMenu size={22} color={dark ? 'var(--color-forest)' : '#fff'} />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden md:hidden"
            style={{ background: 'rgba(246,243,234,0.98)' }}
          >
            <div className="flex flex-col gap-1 px-5 pb-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    className="block border-b py-3 font-heading text-base"
                    style={{ borderColor: 'rgba(22,51,43,0.08)', color: 'var(--color-forest)' }}
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link
                to="/rooms"
                className="btn-luxury mt-4 rounded-full px-5 py-3 text-center font-heading text-sm font-semibold"
              >
                <span>Book Now</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
