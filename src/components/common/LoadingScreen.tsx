import { motion, AnimatePresence } from 'framer-motion'
import { Cog } from 'lucide-react'

export function LoadingScreen({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink-950"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
              className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500 text-white shadow-glow"
            >
              <Cog size={26} />
            </motion.span>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 160 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-1 overflow-hidden rounded-full bg-ink-200/10"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-brand-400 to-accent-400"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
              />
            </motion.div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Orion Technologies</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
