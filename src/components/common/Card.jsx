import { motion } from 'framer-motion'

export default function Card({
  children,
  className = '',
  hover = true,
  onClick,
  padding = 'p-6',
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -3, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`
        bg-white rounded-card shadow-card
        ${onClick ? 'cursor-pointer' : ''}
        ${padding}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
