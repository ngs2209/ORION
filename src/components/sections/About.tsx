import { CheckCircle2 } from 'lucide-react'
import { FadeIn } from '../animations/FadeIn'
import { manufacturingScope } from '../../data/company'

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-ink-200/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn direction="right">
          <div className="relative rounded-3xl overflow-hidden glass p-2">
            <div className="aspect-[4/3] rounded-[20px] bg-gradient-to-br from-ink-800 to-brand-900 grid place-items-center">
              <span className="font-display text-sm uppercase tracking-[0.3em] text-ink-300">
                Hosur Manufacturing Unit
              </span>
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="left">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">About Orion Technologies</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-50">
            Excellent transmission solutions, manufactured at our own facility
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-400">
            Operating out of Vasantham Nagar, Begapalli, Hosur, Orion Technologies manufactures
            conveyor idlers, rollers, drum pulleys, and gear-box drive units used across mining,
            cement, and aggregate processing plants. We also supply chillargi chemicals used in
            belt vulcanizing and maintenance, alongside drive components from leading OEM brands.
          </p>
          <ul className="mt-8 space-y-3">
            {manufacturingScope.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-ink-200">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-400" />
                {p}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
