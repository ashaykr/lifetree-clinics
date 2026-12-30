import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Instagram, MapPin, Phone } from 'lucide-react'
import { CLINIC_CONTACT, DOCTORS } from '../data/clinicData'

const OPD_PILLS = [
  'CardioNova: 5–8 PM · Sun 9–1 PM & 5 PM+',
  'PediaNova: 5–8 PM',
  'Ortheon: 5–7 PM',
  'PulmoNova: 1–5 PM'
]

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    department: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setSubmitted(false)
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section
      id="location"
      className="relative bg-[#FFFFFF] pb-12 pt-16 md:pt-20 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,154,46,0.065)_0%,rgba(163,193,175,0.07)_45%,transparent_75%)]" />

      <div className="relative z-10 max-w-[1120px] mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-14"
        >
          <h2 className="font-serif-editorial text-[clamp(3rem,6vw,5.2rem)] font-semibold tracking-[0.06em] leading-none text-[#0D4F2B] uppercase">
            Visit Us
          </h2>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C99A2E] to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[20px] p-7 md:p-9 bg-white/85 backdrop-blur-xl border border-[#C99A2E]/45 shadow-[0_22px_54px_-24px_rgba(13,79,43,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] flex flex-col justify-between"
          >
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0D4F2B]">
                The Life Tree Clinics
              </h3>

              <div className="mt-6 flex flex-col gap-4 text-[14.5px] text-[#475569]">
                <a
                  href={CLINIC_CONTACT.phoneHref}
                  className="inline-flex items-center gap-3 font-semibold text-[#0D4F2B] hover:text-[#146338] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8FAF9] border border-[#C99A2E]/35 text-[#0D4F2B] shrink-0">
                    <Phone className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span>{CLINIC_CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={CLINIC_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 hover:text-[#0D4F2B] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8FAF9] border border-[#C99A2E]/35 text-[#C99A2E] shrink-0">
                    <Instagram className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span>{CLINIC_CONTACT.instagram}</span>
                </a>

                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8FAF9] border border-[#C99A2E]/35 text-[#0D4F2B] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <p className="leading-[1.6] text-[#475569]">
                    754 Lakhanpur, Awadhpuri, GT Road · Opposite Metro Pillar Number 123
                  </p>
                </div>
              </div>

              <a
                href={CLINIC_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0D4F2B]/22 bg-white text-[#0D4F2B] text-[12.5px] font-semibold hover:border-[#C99A2E] hover:bg-[#F8FAF9] transition-all duration-300"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C99A2E]" strokeWidth={2} />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-900/[0.08]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A2E] mb-3.5">
                OPD Timings
              </p>
              <div className="flex flex-wrap gap-2">
                {OPD_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#F8FAF9] border border-[#0D4F2B]/10 text-[12px] font-medium text-[#475569]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[20px] p-7 md:p-9 bg-white/85 backdrop-blur-xl border border-slate-900/[0.08] shadow-[0_22px_54px_-24px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] flex flex-col justify-between"
          >
            <div>
              <h3 className="font-serif-editorial text-[28px] md:text-[32px] font-semibold tracking-[0.01em] text-[#0D4F2B] leading-tight">
                Request a Callback
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#64748B]">
                Our front desk will contact you to confirm specialist availability.
              </p>

              <div className="mt-6 flex flex-col gap-3.5">
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full rounded-[14px] bg-[#F8FAF9] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#64748B]/75 border border-slate-900/[0.08] focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all"
                />

                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full rounded-[14px] bg-[#F8FAF9] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#64748B]/75 border border-slate-900/[0.08] focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all"
                />

                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  aria-label="Department or Doctor"
                  className="w-full rounded-[14px] bg-[#F8FAF9] px-4 py-3 text-[14px] text-[#111111] border border-slate-900/[0.08] focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all"
                >
                  <option value="">Department / Doctor</option>
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={`${doc.clinic} — ${doc.name}`}>
                      {doc.clinic} — {doc.name}
                    </option>
                  ))}
                </select>

                <textarea
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full rounded-[14px] bg-[#F8FAF9] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#64748B]/75 border border-slate-900/[0.08] focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all resize-none"
                />
              </div>
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0D4F2B] text-white text-[13.5px] font-semibold tracking-[0.02em] shadow-[0_12px_28px_-10px_rgba(13,79,43,0.45)] hover:bg-[#146338] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="w-4 h-4 text-[#DFB64E]" strokeWidth={2} />
              </button>

              {submitted && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F8FAF9] border border-[#0D4F2B]/18 px-4 py-3 text-[13px] text-[#0D4F2B]">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C99A2E]" strokeWidth={2} />
                    <span>Request received for {form.department || 'our team'}. Call to confirm immediately.</span>
                  </span>
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="font-semibold underline underline-offset-2"
                  >
                    {CLINIC_CONTACT.phoneDisplay}
                  </a>
                </div>
              )}
            </div>
          </motion.form>
        </div>

        <footer className="mt-14 pt-7 border-t border-slate-900/[0.08] text-center">
          <p className="text-[12.5px] leading-[1.6] text-[#64748B]">
            © The Life Tree Clinics · 754 Lakhanpur, Awadhpuri, GT Road · +91 91940 80295. Doctor schedules are subject to change. Please call ahead to confirm availability.
          </p>
        </footer>
      </div>
    </section>
  )
}
