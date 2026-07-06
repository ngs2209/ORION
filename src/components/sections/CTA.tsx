import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { FadeIn } from '../animations/FadeIn'

export function CTA() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 px-8 py-14 sm:px-16 sm:py-20 text-center shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
            <h2 className="relative font-display text-3xl sm:text-4xl font-bold text-white">
              Ready to upgrade your conveyor idlers &amp; pulleys?
            </h2>
            <p className="relative mt-4 max-w-xl mx-auto text-brand-100/80">
              Talk to our Hosur engineering team about custom specifications, bulk
              orders, or urgent replacement parts.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" className="bg-white text-brand-700 hover:bg-brand-50">
                Get a Quote <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" className="border-white/30 text-white hover:bg-white/10">
                Download Catalog
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
