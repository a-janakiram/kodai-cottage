
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiMenu,
  FiX,
  FiPhoneCall,
} from 'react-icons/fi'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/food-travel', label: 'Food & Travel' },
  { to: '/contact', label: 'Contact' },
]

const PHONE_NUMBER = '6383330469'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)

    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isHome = pathname === '/'
  const dark = !isHome || scrolled || open

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500"
      style={{
        background: dark
          ? 'rgba(246,243,234,0.96)'
          : 'transparent',
        backdropFilter: dark ? 'blur(14px)' : 'none',
        boxShadow: dark
          ? '0 8px 30px -12px rgba(22,51,43,0.25)'
          : 'none',
      }}
    >

      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">

        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span
            className="font-display text-xl tracking-wide md:text-2xl"
            style={{
              color: dark ? 'var(--color-forest)' : '#fff',
            }}
          >
            Raamu Holidays
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="font-heading text-sm tracking-wide transition-colors"
              style={({ isActive }) => ({
                color: dark
                  ? isActive
                    ? 'var(--color-gold)'
                    : 'var(--color-forest)'
                  : isActive
                    ? 'var(--color-gold-light)'
                    : '#fff',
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

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full md:hidden"
          style={{
            background: dark
              ? 'rgba(22,51,43,0.08)'
              : 'rgba(255,255,255,0.15)',
          }}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? (
            <FiX
              size={22}
              color={dark ? 'var(--color-forest)' : '#fff'}
            />
          ) : (
            <FiMenu
              size={22}
              color={dark ? 'var(--color-forest)' : '#fff'}
            />
          )}
        </button>
      </nav>

      {/* Premium Bulk Booking Marquee */}
      <div className="w-full overflow-hidden border-y border-[#d6bd8b]/30 bg-[#142B23] shadow-md">

        <div className="h-[2px] bg-gradient-to-r from-transparent via-[#DCC18B] to-transparent" />

        <div className="flex h-11 items-center overflow-hidden sm:h-[46px]">

          <div className="flex w-max animate-raamu-marquee hover:[animation-play-state:paused]">

            {[0, 1, 2, 3].map((group) => (
              <a
                key={group}
                href={`tel:${PHONE_NUMBER}`}
                aria-label={`Call ${PHONE_NUMBER} for bulk bookings`}
                className="mx-6 flex shrink-0 items-center gap-3 whitespace-nowrap sm:mx-9 sm:gap-5"
              >
                <FiPhoneCall
                  size={16}
                  className="shrink-0 text-[#E5CA94]"
                />

                <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5CA94] sm:text-xs sm:tracking-[0.28em]">
                  Bulk Bookings
                </span>

                <span className="text-[#DCC18B]">✦</span>

                <span className="font-display text-xs tracking-widest text-white sm:text-sm">
                  2BH
                  <span className="mx-2 text-[#E5CA94]">✦</span>
                  4BH
                  <span className="mx-2 text-[#E5CA94]">✦</span>
                  6BH
                </span>

                <span className="text-[#DCC18B]">✦</span>

                <span className="font-heading text-[9px] font-medium uppercase tracking-wider text-white/75 sm:text-[11px]">
                  Group Reservations
                </span>

                <span className="text-[#DCC18B]">✦</span>

                <span className="font-heading text-[11px] font-bold tracking-wider text-[#E5CA94] sm:text-sm">
                  Call Us: {PHONE_NUMBER}
                </span>

                <span className="text-[#DCC18B]">✦</span>
              </a>
            ))}

          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#DCC18B]/40 to-transparent" />
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
            style={{
              background: 'rgba(246,243,234,0.98)',
              backdropFilter: 'blur(16px)',
            }}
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
                    style={({ isActive }) => ({
                      borderColor: 'rgba(22,51,43,0.08)',
                      color: isActive
                        ? 'var(--color-gold)'
                        : 'var(--color-forest)',
                      fontWeight: isActive ? 600 : 500,
                    })}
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

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[#D6BD8B]/60 px-5 py-3 font-heading text-sm font-semibold text-[#16332B]"
              >
                <FiPhoneCall size={16} />
                Call for Bulk Bookings
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Marquee Animation */}
      <style>{`
        @keyframes raamu-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-raamu-marquee {
          animation: raamu-marquee 30s linear infinite;
          will-change: transform;
        }

        .animate-raamu-marquee:hover {
          animation-play-state: paused;
        }

        @media (max-width: 640px) {
          .animate-raamu-marquee {
            animation-duration: 24s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-raamu-marquee {
            animation: none;
          }
        }
      `}</style>
    </header>
  )
}
