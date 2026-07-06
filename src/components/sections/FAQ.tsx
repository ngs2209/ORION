import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FadeIn } from '../animations/FadeIn'

const faqs = [
  {
    q: 'What belt widths do your idlers and rollers support?',
    a: 'Our idlers and rollers are manufactured for belt widths from 400mm to 1200mm, using EN8-bright shafts and 4mm-thick Apollo, Jindal, or Surya pipe.',
  },
  {
    q: 'Can you build pulleys to custom diameters?',
    a: 'Yes. Head drum pulleys are available in 323, 350, 400, and 500mm outer diameters, and tail drum pulleys in 275 and 323mm, with diamond-groove hot-process rubber lagging.',
  },
  {
    q: 'Do you supply chillargi chemicals for belt maintenance?',
    a: 'Yes, we supply all types of chillargi chemicals used in conveyor belt vulcanizing and maintenance.',
  },
  {
    q: 'Which OEM drive components do you work with?',
    a: 'We integrate motors, gearboxes, and belts from Siemens, ABB, Bharat Bijlee, Fenner, Crompton Greaves, Bonfiglioli, TGPL, and Premium.',
  },
  {
    q: 'How do I request a quote?',
    a: 'Use the contact form below or call our Hosur factory directly with your roller, idler, or pulley specifications.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32 border-t border-ink-200/10">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <FadeIn className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">FAQ</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-50">
            Frequently asked questions
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <FadeIn key={f.q} delay={i * 0.04}>
                <div className="rounded-2xl glass overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-ink-50">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 text-brand-300"
                    >
                      <Plus size={18} />
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-ink-400">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
