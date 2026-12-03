import { motion, type HTMLMotionProps, type Transition } from 'motion/react'

interface MotionProps extends HTMLMotionProps<'div'> {
  className?: string
  stagger?: boolean
}

const EASE: Transition['ease'] = [0.22, 1, 0.36, 1]

export const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.35,
      delayChildren: 0.28,
    },
  },
}

export const item = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Motion({ children, ...props }: MotionProps) {
  const { className, viewport, transition } = props
  return (
    <motion.div
      className={className}
      viewport={viewport || { once: true, amount: 0.5 }}
      transition={transition || { duration: 0.5, ease: EASE }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
