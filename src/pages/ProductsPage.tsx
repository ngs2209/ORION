import { motion } from 'framer-motion'
import { FadeIn } from '../components/animations/FadeIn'
import { StaggerGroup, StaggerItem } from '../components/animations/Stagger'
import { CTA } from '../components/sections/CTA'
import {
  products,
  idlerSpecs,
  pulleySpecs,
  beltSizeTable,
  pulleyDiameters,
} from '../data/company'

function SpecCard({ title, specs }: { title: string; specs: { label: string; value: string }[] }) {
  return (
    <div className="rounded-2xl glass p-6 sm:p-8">
      <h3 className="font-display text-lg font-semibold text-accent-400">{title}</h3>
      <dl className="mt-5 space-y-3">
        {specs.map((s) => (
          <div key={s.label} className="flex gap-4 text-sm">
            <dt className="w-32 shrink-0 font-medium text-ink-200">{s.label}</dt>
            <dd className="text-ink-400">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function ProductsPage() {
  return (
    <div className="pt-32">
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Product Range</span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-50">
              Idlers, Rollers, Pulleys &amp; Drive Components
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-400">
              Every component is manufactured at our Hosur facility to the specifications below,
              and can be custom-built for belt widths from 400mm to 1200mm.
            </p>
          </FadeIn>

          <StaggerGroup className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <StaggerItem key={p.slug}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-ink-200/10"
                >
                  <div className={`relative h-44 bg-gradient-to-br ${p.gradient} flex items-end p-6`}>
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : null}
                    {p.image ? <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" /> : null}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
                    <div className="relative z-10">
                      <span className="text-xs font-medium text-accent-300">{p.tag}</span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">{p.name}</h3>
                    </div>
                  </div>
                  <p className="bg-ink-900/60 p-5 text-sm leading-relaxed text-ink-300">{p.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 border-t border-ink-200/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-50">
              Idler &amp; Pulley Specifications
            </h2>
          </FadeIn>
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            <FadeIn>
              <SpecCard title="Idler — Impact / Return" specs={idlerSpecs} />
            </FadeIn>
            <FadeIn delay={0.1}>
              <SpecCard title="Pulleys &amp; Frames" specs={pulleySpecs} />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 border-t border-ink-200/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-50">
              Roller &amp; Belt Size Chart
            </h2>
            <p className="mt-2 text-sm text-ink-400">All dimensions in millimetres (mm).</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-8 overflow-x-auto rounded-2xl glass">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-200/10 text-left text-ink-200">
                    <th className="px-4 py-3 font-semibold">SI. No.</th>
                    <th className="px-4 py-3 font-semibold">Description</th>
                    <th className="px-4 py-3 font-semibold">Pipe Length</th>
                    <th className="px-4 py-3 font-semibold">Pipe OD</th>
                    <th className="px-4 py-3 font-semibold">Rod Length</th>
                    <th className="px-4 py-3 font-semibold">Rod OD</th>
                  </tr>
                </thead>
                <tbody>
                  {beltSizeTable.map((row) => (
                    <tr key={row.sl} className="border-b border-ink-200/5 text-ink-400 hover:bg-ink-50/[0.03] transition-colors">
                      <td className="px-4 py-3">{row.sl}</td>
                      <td className="px-4 py-3 text-ink-200">{row.desc}</td>
                      <td className="px-4 py-3">{row.pipeLength}</td>
                      <td className="px-4 py-3">{row.pipeOD}</td>
                      <td className="px-4 py-3">{row.rodLength}</td>
                      <td className="px-4 py-3">{row.rodOD}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-6 rounded-2xl glass p-6 text-sm text-ink-400 space-y-2">
              <p><span className="font-medium text-ink-200">Conveyor pulleys (head drum):</span> {pulleyDiameters.head}</p>
              <p><span className="font-medium text-ink-200">Conveyor pulleys (tail drum):</span> {pulleyDiameters.tail}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTA />
    </div>
  )
}
