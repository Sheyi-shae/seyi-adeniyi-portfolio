"use client"

import { motion, type Variants } from "framer-motion"
import type { ReactNode } from "react"

interface SectionRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  yOffset?: number
  once?: boolean
}

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    filter: "blur(10px)",
  },
  visible: (custom: {
    delay: number
    duration: number
  }) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: custom.delay,
      duration: custom.duration,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function SectionReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  yOffset = 60,
  once = true,
}: SectionRevealProps) {
  return (
    <motion.div
      className={className}
      custom={{ delay, duration }}
      initial={{
        opacity: 0,
        y: yOffset,
        filter: "blur(10px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{
        once,
        amount: 0.15,
      }}
      transition={{
        delay,
        duration,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}