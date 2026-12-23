import { motion } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion'

const EASE = [0.2, 0.7, 0.2, 1] as const

interface PageEntryProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  style?: CSSProperties
}

export default function PageEntry({
  children,
  delay = 0,
  y = 12,
  className,
  style,
}: PageEntryProps) {
  const reduced = useReducedMotion()
  const visible = { opacity: 1, y: 0 }

  return (
    <motion.div
      initial={reduced ? visible : { opacity: 0, y }}
      animate={visible}
      transition={reduced ? { duration: 0.01 } : { duration: 0.45, delay, ease: EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
