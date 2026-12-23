import { motion } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion'

const EASE = [0.2, 0.7, 0.2, 1] as const

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  duration?: number
  once?: boolean
  className?: string
  style?: CSSProperties
}

export default function Reveal({
  children,
  delay = 0,
  y = 16,
  duration = 0.5,
  once = true,
  className,
  style,
}: RevealProps) {
  const reduced = useReducedMotion()
  const skip = { opacity: 1, y: 0 }

  return (
    <motion.div
      initial={reduced ? skip : { opacity: 0, y }}
      whileInView={skip}
      viewport={{ once, amount: 0.15, margin: '-40px' }}
      transition={reduced ? { duration: 0.01 } : { duration, delay, ease: EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
