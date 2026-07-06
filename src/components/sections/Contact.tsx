import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '../animations/FadeIn'
import { company } from '../../data/company'
import { FloatingInput } from '../ui/FloatingInput'
import { Button } from '../ui/Button'

interface FormState {
  name: string
  email: string
  phone: string
  message: string
}

const initial: FormState = { name: '', email: '', phone: '', message: '' }

export function Contact() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function validate(): boolean {
    const next: Partial<FormState> = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (!form.message.trim()) next.message = 'Please describe your requirement'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1100))
    setSubmitting(false)
    setSubmitted(true)
    setForm(initial)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-ink-200/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-12">
        <FadeIn direction="right">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Get in Touch</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-50">
            Let's discuss your spare parts requirement
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-400">
            Share your specifications and our engineering team will respond with a tailored
            quote within 24 hours.
          </p>

          <div className="mt-9 space-y-5">
            <div className="flex items-start gap-3 text-sm text-ink-200">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-400" />
              {company.factory}
            </div>
            <div className="flex items-start gap-3 text-sm text-ink-200">
              <Phone size={18} className="mt-0.5 text-brand-400" />
              {company.phones.join(' / ')}
            </div>
            <div className="flex items-start gap-3 text-sm text-ink-200">
              <Mail size={18} className="mt-0.5 text-brand-400" />
              {company.email}
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="left">
          <div className="relative rounded-3xl glass p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16"
                >
                  <CheckCircle2 size={42} className="text-accent-400" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink-50">Message sent</h3>
                  <p className="mt-2 text-sm text-ink-400 max-w-sm">
                    Thank you — our team will get back to you shortly with a quote.
                  </p>
                  <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FloatingInput
                      label="Full name"
                      value={form.name}
                      error={errors.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                    <FloatingInput
                      label="Email address"
                      type="email"
                      value={form.email}
                      error={errors.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                  <FloatingInput
                    label="Phone number"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                  <FloatingInput
                    as="textarea"
                    label="Your requirement"
                    value={form.message}
                    error={errors.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  />
                  <Button type="submit" variant="primary" className="w-full" disabled={submitting}>
                    {submitting ? 'Sending…' : 'Send Message'}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
