import { ArrowUpRight, Clock } from 'lucide-react'
import clinicInterior from '../assets/clinic-interior.jpg'
import diagnosticsLab from '../assets/diagnostics-lab.jpg'
import { BlurReveal, SpotlightCard } from './MotionPrimitives'
import { CAPABILITY_ITEMS } from '../data/clinicData'

const DOCTOR_INITIALS = ['SM', 'VK', 'SS', 'AS']

export function CapabilitiesGridSection() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#F8FAF9] via-[#F2F6F3] to-[#E8F0EB] overflow-x-clip">
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 md:mb-12">
          <BlurReveal className="lg:col-span-7">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D4F2B] mb-3">
              Designed For Calm, Clinical Precision
            </span>
            <h2 className="text-[clamp(2rem,3.8vw,3.3rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#111111]">
              One calm address for complete specialist healthcare.
            </h2>
          </BlurReveal>

          <BlurReveal delay={0.08} className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-5">
            <p className="max-w-[440px] text-[15px] md:text-[16px] leading-[1.6] text-[#111111]/64">
              Comprehensive specialist treatments, coordinated consultations, and rapid on-site diagnostics — built around seamless patient comfort and trust.
            </p>
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#071A12] text-white text-[12px] font-semibold uppercase tracking-[0.14em] border border-[#DFB64E]/25 hover:bg-[#0D4F2B] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_28px_rgba(7,26,18,0.2)]"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="w-4 h-4 text-[#DFB64E]" strokeWidth={1.8} />
            </a>
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BlurReveal className="lg:col-span-6">
            <div className="group relative h-[460px] md:h-[580px] rounded-[32px] overflow-hidden bg-white shadow-[0_24px_60px_-20px_rgba(7,26,18,0.16)] ring-1 ring-white/80">
              <img
                src={clinicInterior}
                alt="Bright modern minimalist interior of The Life Tree Clinics with calm indoor greenery"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A12]/62 via-[#071A12]/8 to-transparent" />

              <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="#doctors"
                  className="glass-light inline-flex items-center gap-3 pl-2 pr-4 py-2 rounded-full border border-white/80 shadow-[0_14px_34px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-transform duration-300"
                >
                  <div className="flex -space-x-2">
                    {DOCTOR_INITIALS.map((init, idx) => (
                      <span
                        key={init}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-[11px] font-semibold text-white ring-2 ring-white ${
                          idx % 2 === 0
                            ? 'bg-[#0D4F2B]'
                            : 'bg-gradient-to-br from-[#C99A2E] to-[#a97c1e]'
                        }`}
                      >
                        {init}
                      </span>
                    ))}
                  </div>
                  <span className="text-[12px] md:text-[13px] font-semibold text-[#111111]">
                    Meet Our Team Of Specialists
                  </span>
                </a>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-[300px]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB64E]">
                    Sanctuary of Care
                  </p>
                  <p className="mt-1 text-[20px] md:text-[24px] font-semibold tracking-[-0.025em] text-white leading-tight">
                    Calm spaces crafted for families & recovery.
                  </p>
                </div>

                <a
                  href="#hours"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/92 backdrop-blur-md text-[#111111] text-[13px] font-semibold shadow-[0_12px_28px_rgba(0,0,0,0.18)] hover:bg-[#0D4F2B] hover:text-white transition-colors duration-300"
                >
                  <Clock className="w-4 h-4" strokeWidth={1.8} />
                  <span>OPD Timings</span>
                </a>
              </div>
            </div>
          </BlurReveal>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <BlurReveal delay={0.1}>
              <div className="group relative h-[280px] md:h-[310px] rounded-[32px] overflow-hidden bg-white shadow-[0_24px_60px_-20px_rgba(7,26,18,0.16)] ring-1 ring-white/80">
                <img
                  src={diagnosticsLab}
                  alt="High-key white modern medical diagnostic laboratory desk with emerald accents"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#071A12]/72 via-[#071A12]/18 to-transparent" />
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <span className="inline-block text-[11px] uppercase tracking-[0.18em] text-[#DFB64E] font-semibold mb-1.5">
                        In-House Facility
                      </span>
                      <h3 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] text-white leading-tight max-w-[280px]">
                        Complete Diagnostics Under One Roof
                      </h3>
                    </div>
                    <a
                      href="#diagnostics"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D4F2B] text-white text-[13px] font-medium border border-[#DFB64E]/30 hover:bg-[#146338] hover:-translate-y-0.5 transition-all duration-300 shrink-0 self-start sm:self-auto"
                    >
                      <span>View Facilities</span>
                      <ArrowUpRight className="w-4 h-4 text-[#DFB64E]" strokeWidth={1.8} />
                    </a>
                  </div>
                </div>
              </div>
            </BlurReveal>

            <BlurReveal delay={0.16} className="flex-1 flex">
              <SpotlightCard className="flex-1 flex flex-col justify-center rounded-[32px] px-6 md:px-8 py-4">
                {CAPABILITY_ITEMS.map((item, idx) => (
                  <a
                    key={item.title}
                    href={idx === 2 ? '#location' : idx === 1 ? '#diagnostics' : '#specialties'}
                    className={`group relative z-10 flex items-center justify-between gap-5 py-5 md:py-6 ${
                      idx !== CAPABILITY_ITEMS.length - 1 ? 'border-b border-[#0D4F2B]/10' : ''
                    }`}
                  >
                    <div>
                      <h4 className="text-[17px] md:text-[19px] font-semibold tracking-[-0.02em] text-[#111111] group-hover:text-[#0D4F2B] transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[13.5px] md:text-[14px] leading-[1.55] text-[#111111]/62 max-w-[440px]">
                        {item.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#0D4F2B]/14 bg-white/85 text-[#111111] shrink-0 shadow-[0_4px_12px_rgba(7,26,18,0.06)] group-hover:bg-[#0D4F2B] group-hover:border-[#0D4F2B] group-hover:text-[#DFB64E] group-hover:rotate-45 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                    </span>
                  </a>
                ))}
              </SpotlightCard>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
