import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-black text-white hover:bg-gray-800',
  outline: 'bg-white text-black border border-black hover:bg-gray-50',
  ghost:   'bg-transparent text-black hover:bg-gray-100',
}

const sizes = {
  sm: 'px-4 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  fullWidth = false,
  rounded = 'rounded-lg',
}) {
  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-condensed font-bold uppercase tracking-widest
        transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40
        disabled:opacity-40 disabled:cursor-not-allowed select-none
        ${variants[variant]}
        ${sizes[size]}
        ${rounded}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      )}
      {children}
    </motion.button>
  )
}
