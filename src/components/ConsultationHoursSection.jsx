import { Clock, Phone } from 'lucide-react'
import { BlurReveal, SpotlightCard } from './MotionPrimitives'
import { CLINIC_CONTACT, OPD_HOURS } from '../data/clinicData'

export function ConsultationHoursSection() {
  return (
    <section
      id="hours"
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#F2F6F3] via-[#F8FAF9] to-[#F8FAF9] overflow-x-clip"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-14">
          <BlurReveal className="lg:col-span-8">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A2E] mb-3">
              Consultation Schedule
            </span>
            <h2 className="text-[clamp(1.75rem,3.1vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.15] text-[#111111] max-w-[760px]">
              Plan your visit with convenient specialist OPD timings. Call ahead to confirm doctor availability.
            </h2>
          </BlurReveal>
          <BlurReveal delay={0.08} className="lg:col-span-4 flex lg:justify-end">
            <a
              href={CLINIC_CONTACT.phoneHref}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full brand-gradient text-white text-[13px] font-semibold uppercase tracking-[0.14em] shadow-[0_12px_28px_rgba(13,79,43,0.22)] hover:shadow-[0_16px_34px_rgba(13,79,43,0.34)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <Phone className="w-4 h-4 text-[#DFB64E]" strokeWidth={2} />
              <span>Call Now</span>
            </a>
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OPD_HOURS.map((slot, idx) => (
            <BlurReveal key={slot.clinic} delay={idx * 0.06}>
              <SpotlightCard className="group h-full rounded-[28px] p-6 md:p-7 flex flex-col justify-between overflow-hidden hover:-translate-y-1 transition-all duration-400">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0D4F2B] via-[#C99A2E] to-[#DFB64E] opacity-55 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 border border-[#C99A2E]/35 text-[#a97c1e] text-[10.5px] font-semibold uppercase tracking-[0.14em]">
                      {slot.specialty}
                    </span>
                    <Clock className="w-4 h-4 text-[#0D4F2B]/55 group-hover:text-[#0D4F2B] transition-colors" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.025em] text-[#111111]">
                    {slot.clinic}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#111111]/58">
                    {slot.doctor}
                  </p>
                </div>

                <div className="relative z-10 mt-7 pt-5 border-t border-[#0D4F2B]/8">
                  <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#0D4F2B]">
                    {slot.timing}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#111111]/60">
                    {slot.note}
                  </p>
                </div>
              </SpotlightCard>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
