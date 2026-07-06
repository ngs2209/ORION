import { ShieldCheck, Wrench, Truck, Clock } from 'lucide-react'
import { FadeIn } from '../animations/FadeIn'
import { StaggerGroup, StaggerItem } from '../animations/Stagger'

const features = [
  {
    icon: ShieldCheck,
    title: 'Built to Last',
    desc: 'EN8-bright shafts and 4mm-thick Apollo/Jindal/Surya pipe construction for continuous duty.',
  },
  {
    icon: Wrench,
    title: 'Custom Engineering',
    desc: 'Idlers and pulleys built for any belt width from 400mm to 1200mm, with offset and liner frame options.',
  },
  {
    icon: Truck,
    title: 'Reliable Logistics',
    desc: 'Dispatch from our Hosur facility with tracked delivery so your plant never stops for spares.',
  },
  {
    icon: Clock,
    title: 'Rapid Turnaround',
    desc: 'In-house CO2 MIG welding and rubber-lagging keep lead times short without compromising quality.',
  },
]

export function Features() {
  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-ink-200/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Why Orion Technologies</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-50">
            Engineered components your plant can depend on
          </h2>
        </FadeIn>

        <StaggerGroup className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group relative h-full rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/15 text-brand-300 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  <f.icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-50">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{f.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
