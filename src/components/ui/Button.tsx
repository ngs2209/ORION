import { type ReactNode, useRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`
  }
  function handleMouseLeave() {
    if (ref.current) ref.current.style.transform = 'translate(0,0)'
  }

  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 ease-out overflow-hidden will-change-transform'
  const variants: Record<string, string> = {
    primary:
      'bg-brand-500 text-white shadow-glow hover:bg-brand-400 active:scale-95',
    secondary:
      'bg-ink-50/5 text-ink-50 border border-ink-200/20 hover:border-brand-400/60 hover:bg-ink-50/10 active:scale-95',
    ghost: 'text-ink-50 hover:text-brand-300',
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.94 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
