import { motion } from 'framer-motion'

interface ContourDividerProps {
  color?: string
  flip?: boolean
}

/**
 * Signature motif: hand-drawn topographic contour lines standing in for the
 * generic hairline divider — a nod to the hill-station survey maps of Kodaikanal.
 */
export default function ContourDivider({ color = 'var(--color-forest)', flip = false }: ContourDividerProps) {
  const paths = [
    'M0,40 C150,10 300,70 450,40 C600,10 750,70 900,40 C1050,10 1200,70 1350,40 C1440,25 1500,40 1500,40',
    'M0,55 C180,30 320,80 500,55 C650,32 800,78 950,55 C1100,32 1300,78 1500,55',
    'M0,25 C120,45 280,5 420,25 C560,45 720,5 880,25 C1040,45 1220,5 1500,25',
  ]

  return (
    <div className={flip ? 'rotate-180' : ''} style={{ lineHeight: 0 }}>
      <svg
        className="contour-divider"
        viewBox="0 0 1500 80"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={i === 1 ? 1.4 : 0.8}
            strokeOpacity={0.35 - i * 0.08}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
      </svg>
    </div>
  )
}
