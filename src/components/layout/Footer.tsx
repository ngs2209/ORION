import { Mail, MapPin, Phone, Globe } from "lucide-react"
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa"
import { Link } from 'react-router-dom'
import { company, manufacturingScope } from '../../data/company'

const columns = [
  {
    title: 'Products',
    links: ['Impact Idlers', 'Nylon Carrying Idlers', 'Garland Idlers', 'Drum Pulleys', 'Drum Tyre Gear Box'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Manufacturing Capability', 'Brand Partners', 'Contact Sales'],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-ink-200/10 bg-ink-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-ink-50">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white font-display text-sm">
                OT
              </span>
              ORION <span className="text-gradient">TECHNOLOGIES</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
              {company.tagline}. Manufacturer of conveyor idlers, rollers, drum pulleys and gear-box
              drive units for mining, cement and aggregate industries — based in Hosur, Tamil Nadu.
            </p>
            <div className="mt-6 flex gap-3">
              {[FaLinkedin, FaFacebook, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink-200/15 text-ink-400 hover:text-accent-400 hover:border-accent-400/40 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-100">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-ink-400 hover:text-brand-300 transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-100">We Manufacture</h4>
            <ul className="mt-4 space-y-2">
              {manufacturingScope.map((m) => (
                <li key={m} className="text-sm text-ink-400">{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-4 border-t border-ink-200/10 pt-8 text-sm text-ink-400">
          <div className="flex items-start gap-2 sm:col-span-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" /> {company.factory}
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-brand-400" /> {company.phones.join(' / ')}
          </div>
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-brand-400" /> {company.email}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm text-ink-400">
          <Globe size={16} className="text-brand-400" /> {company.website}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-400">
          <p>© {new Date().getFullYear()} Orion Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-ink-100">Privacy Policy</a>
            <a href="#" className="hover:text-ink-100">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
