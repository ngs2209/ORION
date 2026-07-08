import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FadeIn } from '../animations/FadeIn'
import { products } from '../../data/company'

export function Products() {
  return (
    <section id="products" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 max-w-4xl">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Product Range</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-50">
              Idlers, rollers &amp; pulleys manufactured in-house
            </h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-brand-300 hover:text-brand-200 inline-flex items-center gap-1">
            View full specifications <ArrowUpRight size={15} />
          </Link>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                className="group relative block overflow-hidden rounded-2xl border border-ink-200/10"
              >
                <div className={`relative h-56 bg-gradient-to-br ${p.gradient} flex items-end p-6`}>
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : null}
                  {p.image ? <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" /> : null}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
                  <div className="relative z-10 w-full flex items-end justify-between">
                    <div>
                      <span className="text-xs font-medium text-accent-300">{p.tag}</span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-white">{p.name}</h3>
                    </div>
                    <Link
                      to="/products"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
                <p className="bg-ink-900/60 p-5 text-sm leading-relaxed text-ink-300">{p.description}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
