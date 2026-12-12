import { motion } from 'motion/react'

// Fades and slides content in when it scrolls into view (FR-45).
// Motion turns this off automatically when "reduce motion" is on.
export default function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}
