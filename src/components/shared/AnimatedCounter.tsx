import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  label: string
}

export default function AnimatedCounter({ value, suffix = '', label }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 24, stiffness: 60 })

  useEffect(() => {
    if (isInView) motionValue.set(value)
  }, [isInView, value, motionValue])

  useEffect(() => {
    return springValue.on('change', (latest) => {
      if (ref.current) ref.current.textContent = Math.floor(latest).toString()
    })
  }, [springValue])

  return (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl text-forest" style={{ color: 'var(--color-forest)' }}>
        <motion.span ref={ref}>0</motion.span>
        {suffix}
      </div>
      <p className="mt-2 font-heading text-xs tracking-widest uppercase" style={{ color: 'var(--color-ink-soft)' }}>
        {label}
      </p>
    </div>
  )
}
