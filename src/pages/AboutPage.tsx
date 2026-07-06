import { CheckCircle2 } from 'lucide-react'
import { FadeIn } from '../components/animations/FadeIn'
import { Partners } from '../components/sections/Partners'
import { Stats } from '../components/sections/Stats'
import { CTA } from '../components/sections/CTA'
import { manufacturingScope, company } from '../data/company'

export function AboutPage() {
  return (
    <div className="pt-32">
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">About Us</span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-50">
              {company.tagline}
            </h1>
            <p className="mt-5 max-w-2xl mx-auto text-base leading-relaxed text-ink-400">
              {company.name} is a Hosur-based manufacturer of conveyor idlers, rollers, drum
              pulleys, and gear-box drive units for mining, cement, and aggregate processing
              industries. We combine in-house fabrication with components from leading OEM
              drive-system brands to deliver dependable transmission solutions.
            </p>
          </FadeIn>
        </div>
      </section>

      <Stats />

      <section className="relative py-20 sm:py-24 border-t border-ink-200/10">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 grid sm:grid-cols-2 gap-10">
          <FadeIn direction="right">
            <div className="rounded-3xl glass p-8">
              <h2 className="font-display text-xl font-semibold text-ink-50">Manufacturing Scope</h2>
              <ul className="mt-6 space-y-3">
                {manufacturingScope.map((m) => (
                  <li key={m} className="flex items-start gap-3 text-sm text-ink-200">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-400" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn direction="left">
            <div className="rounded-3xl glass p-8">
              <h2 className="font-display text-xl font-semibold text-ink-50">Where We're Based</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-400">{company.factory}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-400">
                Our facility also supplies all types of chillargi chemicals for conveyor belt
                vulcanizing and maintenance, alongside motor and gearbox drive components from
                trusted manufacturers.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <Partners />
      <CTA />
    </div>
  )
}
