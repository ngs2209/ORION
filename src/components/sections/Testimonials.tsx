import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { FadeIn } from '../animations/FadeIn'

const testimonials = [
  {
    quote:
      'Orion Technologies has supplied our impact idlers for three years now. The build quality holds up well under continuous crusher feed loads.',
    name: 'Plant Engineer',
    company: 'Aggregate Crushing Unit, Hosur',
  },
  {
    quote:
      'Their drum pulleys with diamond-groove lagging gave us noticeably better belt grip than our previous supplier.',
    name: 'Maintenance Head',
    company: 'Cement Plant, Tamil Nadu',
  },
  {
    quote:
      'Custom roller sizes for our 1200mm belt were delivered exactly to spec and on schedule.',
    name: 'Procurement Manager',
    company: 'Mining Operations, Karnataka',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]

  function next() {
    setIndex((i) => (i + 1) % testimonials.length)
  }
  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="relative py-24 sm:py-32 border-t border-ink-200/10">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <FadeIn>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Client Voices</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-50">
            Trusted by plants across South India
          </h2>
        </FadeIn>

        <div className="relative mt-14 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl glass p-8 sm:p-10"
            >
              <Quote className="mx-auto text-brand-400" size={28} />
              <p className="mt-5 text-lg sm:text-xl leading-relaxed text-ink-100">"{t.quote}"</p>
              <div className="mt-6 flex items-center justify-center gap-1 text-accent-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 font-semibold text-ink-50">{t.name}</p>
              <p className="text-sm text-ink-400">{t.company}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-200/15 text-ink-200 hover:text-brand-300 hover:border-brand-400/40 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-brand-400' : 'w-2 bg-ink-200/20'}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-200/15 text-ink-200 hover:text-brand-300 hover:border-brand-400/40 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
