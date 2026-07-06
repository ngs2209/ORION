import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Factory, Gauge } from 'lucide-react'
import { Button } from '../ui/Button'
import { SplitText } from '../animations/SplitText'
import { FadeIn } from '../animations/FadeIn'
import { company } from '../../data/company'
import { VideoScrollSlider } from './VideoScrollSlider'

const stats = [
  { icon: Factory, label: 'Conveyor Systems Built', value: '500+' },
  { icon: ShieldCheck, label: 'OEM Brand Partners', value: '9+' },
  { icon: Gauge, label: 'Belt Widths Supported', value: '400–1200mm' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-brand-900)_0%,_var(--color-ink-950)_60%)]" />
        <motion.div
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          className="absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-brand-600/30 blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[-10%] left-[-10%] h-[420px] w-[420px] rounded-full bg-accent-500/20 blur-3xl"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="mb-10 overflow-hidden rounded-[32px] border border-white/10 bg-black/20 p-2 shadow-2xl">
            <VideoScrollSlider />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <FadeIn>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-brand-200">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400 animate-pulse" />
                {company.tagline}
              </span>
            </FadeIn>

            <SplitText
              as="h1"
              text="Conveyor Rollers, Idlers & Pulleys Built to Outlast the Plant"
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-ink-50"
            />

            <FadeIn delay={0.35}>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-300">
                {company.name} manufactures impact idlers, nylon carrying idlers, garland idlers,
                drum pulleys and gear-box drives for conveyor systems — engineered in-house at our
                Hosur facility and trusted across mining, cement, and aggregate plants.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button variant="primary">
                  Request a Quote <ArrowRight size={16} />
                </Button>
                <Button variant="secondary">View Product Range</Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.65}>
              <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1.5">
                    <s.icon size={18} className="text-accent-400" />
                    <span className="font-display text-xl font-bold text-ink-50">{s.value}</span>
                    <span className="text-xs text-ink-400 leading-tight">{s.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <FadeIn direction="left" delay={0.3}>
              <div className="rounded-3xl glass p-6 shadow-xl">
                <p className="text-xs uppercase tracking-[0.3em] text-brand-200">Manufactured in</p>
                <p className="mt-3 font-display text-2xl font-semibold text-ink-50">Hosur, Tamil Nadu</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-300">
                  Trusted across mining, cement, and aggregate plants for heavy-duty conveyor reliability.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
