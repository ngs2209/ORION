import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 20, suffix: '+', label: 'Years in Industry' },
  { value: 500, suffix: '+', label: 'Clients Served' },
  { value: 50000, suffix: '+', label: 'Components Shipped' },
  { value: 99, suffix: '%', label: 'On-Time Delivery' },
]

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1400
    const start = performance.now()
    let frame: number
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration)
      setVal(Math.floor(progress * to))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to])

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="relative py-20 border-y border-ink-200/10 bg-gradient-to-b from-transparent via-brand-900/10 to-transparent">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-center"
          >
            <p className="font-display text-3xl sm:text-4xl font-bold text-gradient">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-xs sm:text-sm text-ink-400">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
