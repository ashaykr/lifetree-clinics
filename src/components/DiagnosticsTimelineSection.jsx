import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { BlurReveal, SpotlightCard } from './MotionPrimitives'
import { CLINIC_CONTACT, DIAGNOSTIC_STEPS } from '../data/clinicData'

export function DiagnosticsTimelineSection() {
  const [activeStep, setActiveStep] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % DIAGNOSTIC_STEPS.length)
    }, 3400)
    return () => clearInterval(timer)
  }, [paused])

  const progressWidth = `${(activeStep / (DIAGNOSTIC_STEPS.length - 1)) * 100}%`

  return (
    <section
      id="diagnostics"
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#F4F7F5] via-[#F8FAF9] to-[#F8FAF9] overflow-x-clip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <BlurReveal className="lg:col-span-7">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A2E] mb-4">
              On-Site Diagnostics & Facilities
            </span>
            <h2 className="text-[clamp(2.2rem,4.5vw,4rem)] font-semibold tracking-[-0.03em] leading-[1.04] text-[#111111]">
              Comprehensive Diagnostics & Child Care
            </h2>
          </BlurReveal>

          <BlurReveal delay={0.1} className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-5">
            <p className="max-w-[440px] text-[15px] md:text-[16px] leading-[1.6] text-[#111111]/64">
              Skip extra clinic visits. Complete cardiac screening, lab investigations, pediatric support, and prescription pickup right inside the clinic.
            </p>
            <a
              href={CLINIC_CONTACT.phoneHref}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#0D4F2B]/30 bg-white/80 backdrop-blur-md text-[#111111] text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-[#0D4F2B] hover:border-[#0D4F2B] hover:text-white transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Call {CLINIC_CONTACT.phoneDisplay}</span>
            </a>
          </BlurReveal>
        </div>

        <div className="hidden lg:block relative">
          <div className="relative h-[3px] bg-[#0D4F2B]/10 rounded-full mx-6 mb-10 overflow-visible">
            <motion.div
              className="relative h-full rounded-full bg-gradient-to-r from-[#0D4F2B] via-[#10B981] to-[#DFB64E] shadow-[0_0_16px_rgba(16,185,129,0.55),0_0_24px_rgba(223,182,78,0.3)]"
              animate={{ width: progressWidth }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#DFB64E] shadow-[0_0_16px_#DFB64E,0_0_26px_#10B981]" />
            </motion.div>
          </div>

          <div className="grid grid-cols-5 gap-6">
            {DIAGNOSTIC_STEPS.map((step, index) => {
              const isActive = index === activeStep
              const isCompleted = index < activeStep

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className="group relative text-left pt-1 cursor-pointer focus:outline-none"
                >
                  <div className="absolute -top-[54px] left-5 flex items-center justify-center">
                    <span
                      className={`relative flex items-center justify-center w-6 h-6 rounded-full transition-all duration-400 ${
                        isActive
                          ? 'bg-[#071A12] ring-[6px] ring-[#10B981]/22 shadow-[0_0_24px_rgba(223,182,78,0.65)] scale-115'
                          : isCompleted
                          ? 'bg-[#0D4F2B] ring-4 ring-[#EBF2EE]'
                          : 'bg-white border-2 border-[#0D4F2B]/18 group-hover:border-[#10B981]/70'
                      }`}
                    >
                      {isActive && (
                        <>
                          <span className="animate-pulse-halo absolute -inset-1 rounded-full bg-gradient-to-r from-[#10B981] to-[#DFB64E]" />
                          <span className="relative w-2 h-2 rounded-full bg-[#DFB64E]" />
                        </>
                      )}
                      {isCompleted && <span className="w-1.5 h-1.5 rounded-full bg-[#DFB64E]" />}
                    </span>
                  </div>

                  {isActive ? (
                    <SpotlightCard className="rounded-[24px] p-5 transition-all duration-500">
                      <div className="relative z-10">
                        <span className="text-[12px] font-mono font-semibold tracking-[0.12em] text-[#C99A2E]">
                          {step.step}
                        </span>
                        <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] leading-snug text-[#111111]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[14px] leading-[1.55] text-[#111111]/74">
                          {step.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  ) : (
                    <div className="rounded-[24px] p-5 border border-transparent opacity-48 group-hover:opacity-80 transition-all duration-400">
                      <span className="text-[12px] font-mono font-semibold tracking-[0.12em] text-[#111111]/45">
                        {step.step}
                      </span>
                      <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] leading-snug text-[#111111]/72">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.55] text-[#111111]/48">
                        {step.description}
                      </p>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="lg:hidden flex flex-col gap-3">
          {DIAGNOSTIC_STEPS.map((step, index) => {
            const isActive = index === activeStep
            return (
              <button
                key={`mob-${step.id}`}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`flex items-start gap-4 rounded-[22px] p-5 text-left transition-all duration-300 ${
                  isActive
                    ? 'specular-card'
                    : 'bg-white/60 border border-[#0D4F2B]/8 opacity-65'
                }`}
              >
                <span
                  className={`mt-1 w-3.5 h-3.5 rounded-full shrink-0 ${
                    isActive
                      ? 'bg-[#071A12] ring-4 ring-[#10B981]/25 shadow-[0_0_12px_rgba(223,182,78,0.55)]'
                      : 'bg-[#0D4F2B]/20'
                  }`}
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold text-[#C99A2E]">
                      {step.step}
                    </span>
                    <h3 className="text-[16px] font-semibold text-[#111111]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#111111]/65 leading-[1.5]">
                    {step.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
