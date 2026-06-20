import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

/**
 * Reveal — wraps children in a scroll-triggered fade/slide-up animation.
 * direction: 'up' | 'left' | 'right' | 'scale'
 */
export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const [ref, visible] = useReveal()

  const variants = {
    up: { hidden: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -32 }, shown: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 32 }, shown: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.92 }, shown: { opacity: 1, scale: 1 } },
  }

  const variant = variants[direction] || variants.up

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={variant.hidden}
      animate={visible ? variant.shown : variant.hidden}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
