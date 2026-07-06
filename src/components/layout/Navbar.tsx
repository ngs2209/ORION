import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { useTheme } from '../../context/ThemeContext'
import { Button } from '../ui/Button'
import { company } from '../../data/company'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const { direction, atTop } = useScrollDirection()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const hidden = direction === 'down' && !atTop && !open

  return (
    <motion.header
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-colors duration-300 ${
            atTop
              ? 'bg-transparent'
              : isDark
                ? 'glass shadow-lg'
                : 'border border-slate-300/80 bg-white/80 shadow-lg backdrop-blur'
          }`}
        >
          <Link to="/" className={`flex items-center gap-2 font-display font-bold text-lg ${isDark ? 'text-ink-50' : 'text-slate-900'}`}>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white shadow-glow font-display text-base">
              OT
            </span>
            <span className="hidden sm:inline leading-tight">
              ORION <span className="text-gradient">TECHNOLOGIES</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors relative group ${
                  location.pathname === l.to
                    ? isDark
                      ? 'text-white'
                      : 'text-slate-900'
                    : isDark
                      ? 'text-ink-200 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-accent-500 transition-all duration-300 ${
                    location.pathname === l.to ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
                isDark
                  ? 'border-ink-200/15 text-ink-200 hover:border-accent-400/40 hover:text-accent-400'
                  : 'border-slate-300/80 text-slate-700 hover:border-accent-400/40 hover:text-accent-500'
              }`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Button variant="primary" className="!py-2.5" onClick={() => (window.location.href = '/contact')}>
              Get a Quote
            </Button>
          </div>

          <button
            className={`lg:hidden grid h-10 w-10 place-items-center rounded-full ${isDark ? 'text-ink-50' : 'text-slate-900'}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-4 mt-2 rounded-2xl glass p-5 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-base font-medium text-ink-100">
                  {l.label}
                </Link>
              ))}
              <Button variant="primary" onClick={() => setOpen(false)}>
                Get a Quote
              </Button>
              <p className="text-xs text-ink-400 pt-2 border-t border-ink-200/10">
                {company.phones.join(' · ')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
