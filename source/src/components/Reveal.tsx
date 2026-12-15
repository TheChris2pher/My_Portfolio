import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
// Scroll-triggered fade/slide used across sections.
export default function Reveal({ children, delay = 0, y = 36, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12% 0px' }}
    transition={{ duration: .9, delay, ease: [.2, .8, .2, 1] }}>{children}</motion.div>
}
