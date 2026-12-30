import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, MapPin, Phone } from 'lucide-react'
import cardiologyConsole from '../assets/cardiology-console.jpg'
import { BlurReveal } from './MotionPrimitives'
import { CLINIC_CONTACT } from '../data/clinicData'

const BPM_SEQUENCE = [74, 75, 73, 76, 78, 75, 72, 74, 77, 75]

export function LiveHeartrateBanner() {
  const [bpmIdx, setBpmIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setBpmIdx((prev) => (prev + 1) % BPM_SEQUENCE.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [])

  const bpm = BPM_SEQUENCE[bpmIdx]

  return (
    <section className="relative py-20 md:py-28 bg-[#071A12] overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-22 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_86%)]" />
      <div className="pointer-events-none absolute -top-24 left-[12%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.16)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 right-[8%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(223,182,78,0.12)_0%,transparent_72%)]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <BlurReveal>
          <div className="relative rounded-[36px] md:rounded-[42px] overflow-hidden border border-white/12 bg-[#0b2419] shadow-[0_36px_100px_rgba(0,0,0,0.45)] specular-dark-border">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px] md:min-h-[540px]">
              <div className="lg:col-span-6 p-7 md:p-12 flex flex-col justify-between gap-8 relative z-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 backdrop-blur-xl border border-[#DFB64E]/30 text-[#DFB64E] text-[11px] font-semibold uppercase tracking-[0.2em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
                    Precision Diagnostics
                  </span>
                </div>

                <div>
                  <h2 className="text-[clamp(2rem,3.9vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-white max-w-[520px]">
                    Advanced Cardiology & Diagnostics
                  </h2>
                  <p className="mt-4 text-[15px] md:text-[16px] leading-[1.6] text-white/65 max-w-[460px]">
                    Hospital-grade cardiac monitoring and non-invasive imaging inside a calm, modern suite designed for rapid, accurate evaluation.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['ECG', '2D ECHO', 'TMT'].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#10B981]/14 backdrop-blur-md border border-[#10B981]/35 text-[#86efac] text-[12px] font-semibold tracking-[0.1em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CLINIC_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/18 text-white text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-white/18 transition-all duration-300"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={2} />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#10B981] to-[#0D4F2B] text-white text-[12px] font-semibold uppercase tracking-[0.12em] border border-[#86efac]/30 shadow-[0_12px_28px_rgba(16,185,129,0.28)] hover:brightness-110 transition-all duration-300"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={2} />
                    <span>Call to Book</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full p-5 md:p-7 flex items-end justify-end">
                <div className="absolute inset-4 md:inset-6 rounded-[28px] overflow-hidden bg-[#F5F5F7] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/20">
                  <img
                    src={cardiologyConsole}
                    alt="Modern white cardiology echocardiography console with forest green and gold accents"
                    className="w-full h-full object-cover object-right"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#071A12]/28 via-transparent to-transparent" />
                </div>

                <div className="glass-dark specular-dark-border relative z-10 w-full max-w-[330px] rounded-[26px] p-5 m-2 md:m-4 shadow-[0_26px_64px_rgba(0,0,0,0.55),0_0_32px_rgba(16,185,129,0.16)]">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-pulse-halo absolute inset-0 rounded-full bg-[#10B981]" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981] shadow-[0_0_12px_#10B981]" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFB64E]">
                          CardioNova
                        </span>
                      </div>
                      <p className="text-[13px] font-medium text-white/75 mt-0.5">
                        ECG & Echo Monitoring
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981]">
                      <Activity className="w-4 h-4" strokeWidth={2} />
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl bg-black/35 border border-white/8 px-3 py-2.5 overflow-hidden">
                    <svg viewBox="0 0 320 56" className="w-full h-12" fill="none" aria-hidden="true">
                      <defs>
                        <filter id="ecg-neon" x="-20%" y="-40%" width="140%" height="180%">
                          <feGaussianBlur stdDeviation="2.2" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <path
                        d="M0 30 H44 L54 24 L62 34 L70 30 H96 L104 30 L110 8 L118 48 L125 22 L132 30 H176 L186 24 L194 34 L202 30 H226 L234 30 L240 10 L248 46 L255 24 L262 30 H320"
                        stroke="#10B981"
                        strokeOpacity="0.18"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M0 30 H44 L54 24 L62 34 L70 30 H96 L104 30 L110 8 L118 48 L125 22 L132 30 H176 L186 24 L194 34 L202 30 H226 L234 30 L240 10 L248 46 L255 24 L262 30 H320"
                        stroke="#10B981"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter="url(#ecg-neon)"
                        className="animate-ecg-dash"
                      />
                    </svg>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981] animate-pulse" />
                      <div className="relative h-[40px] w-[48px] overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={bpm}
                            initial={{ y: 18, opacity: 0, filter: 'blur(4px)' }}
                            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                            exit={{ y: -18, opacity: 0, filter: 'blur(4px)' }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 text-[36px] font-semibold tracking-[-0.04em] text-white tabular-nums leading-none"
                          >
                            {bpm}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#10B981]">
                        bpm
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-white/58">
                      Normal Sinus Rhythm
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BlurReveal>
      </div>
    </section>
  )
}
