import { FadeIn } from '../animations/FadeIn'
import { partnerBrands } from '../../data/company'

export function Partners() {
  return (
    <section className="relative py-16 border-t border-ink-200/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
            Drive Components We Work With
          </span>
        </FadeIn>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {partnerBrands.map((b) => (
            <span
              key={b}
              className="rounded-full glass px-5 py-2.5 text-sm font-semibold text-ink-200"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
