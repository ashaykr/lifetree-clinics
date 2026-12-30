import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, MapPin, Phone } from 'lucide-react'
import heroEmblem from '../assets/hero-emblem.jpg'
import { CLINIC_CONTACT } from '../data/clinicData'

const EASE = [0.22, 1, 0.36, 1]

export function HeroSection() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })

  const emblemY = useTransform(scrollYProgress, [0, 1], [0, 86])
  const emblemScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 32])
  const barY = useTransform(scrollYProgress, [0, 1], [0, -26])

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pt-[98px] md:pt-[116px] pb-10 md:pb-14 bg-[#F8FAF9] overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
      <div className="pointer-events-none absolute top-14 right-[6%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,rgba(223,182,78,0.08)_44%,transparent_72%)]" />
      <div className="pointer-events-none absolute top-44 -left-24 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(223,182,78,0.09)_0%,rgba(16,185,129,0.06)_48%,transparent_72%)]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[calc(100vh-235px)] lg:min-h-[610px]">
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-6 relative z-10 flex flex-col items-start"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.72, ease: EASE }}
              className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-xl border border-[#0D4F2B]/12 shadow-[0_6px_20px_rgba(13,79,43,0.06)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-halo absolute inset-0 rounded-full bg-[#10B981]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D4F2B]" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D4F2B]">
                Care that grows with you
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.88, delay: 0.1, ease: EASE }}
              className="text-[clamp(2.9rem,6vw,5.5rem)] font-semibold tracking-[-0.03em] leading-[1.01] text-[#111111]"
            >
              Thoughtful care.
              <br />
              <span className="animate-shimmer-metallic inline-block">
                Better tomorrows.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.84, delay: 0.2, ease: EASE }}
              className="mt-6 max-w-[500px] text-[17px] md:text-[19px] leading-[1.58] text-[#111111]/64 font-normal"
            >
              Specialist healthcare for every stage of life — from children’s health to heart, lung and joint care.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={CLINIC_CONTACT.phoneHref}
                className="group inline-flex items-center gap-3 px-6 md:px-7 py-3.5 rounded-full border border-[#0D4F2B]/30 bg-white/85 backdrop-blur-xl text-[#111111] text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.12em] hover:bg-[#0D4F2B] hover:border-[#0D4F2B] hover:text-white transition-all duration-300 shadow-[0_8px_28px_rgba(13,79,43,0.08)] hover:shadow-[0_16px_38px_rgba(13,79,43,0.24)]"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EBF2EE] text-[#0D4F2B] group-hover:bg-white/15 group-hover:text-[#DFB64E] transition-colors">
                  <Phone className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
                <span>Call to Book {CLINIC_CONTACT.phoneDisplay}</span>
              </a>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              style={{ y: emblemY, scale: emblemScale }}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.08, delay: 0.14, ease: EASE }}
              className="relative w-full max-w-[530px] aspect-square flex items-center justify-center"
            >
              <div className="pointer-events-none absolute inset-[-2%] rounded-full border border-[#0D4F2B]/14 animate-spin-slow">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#10B981] shadow-[0_0_16px_#10B981]" />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#DFB64E] shadow-[0_0_12px_#DFB64E]" />
              </div>

              <div className="pointer-events-none absolute inset-[4%] rounded-full border border-dashed border-[#C99A2E]/35 animate-spin-slow-reverse">
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#DFB64E] shadow-[0_0_14px_#DFB64E]" />
              </div>

              <div className="pointer-events-none absolute inset-[9%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.92)_0%,rgba(235,245,239,0.5)_42%,rgba(16,185,129,0.12)_76%,rgba(223,182,78,0.12)_100%)] border border-white/85 shadow-[0_0_0_1px_rgba(13,79,43,0.08),0_32px_80px_-16px_rgba(13,79,43,0.18),inset_0_2px_24px_rgba(255,255,255,0.9)] backdrop-blur-md animate-orb-breathe" />

              <div className="relative z-10 w-[82%] h-[82%] rounded-full bg-white flex items-center justify-center shadow-[inset_0_10px_40px_rgba(13,79,43,0.06)] overflow-hidden ring-1 ring-white/90">
                <img
                  src={heroEmblem}
                  alt="The Life Tree Clinics sculptural emerald and gold glass emblem"
                  className="w-[92%] h-[92%] object-contain mix-blend-multiply brightness-[1.03] contrast-[1.04] [mask-image:radial-gradient(circle,black_62%,transparent_98%)] animate-float-gentle select-none pointer-events-none"
                />
              </div>
            </motion.div>

            <motion.a
              href="#specialties"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
              className="hidden sm:inline-flex items-center gap-2.5 absolute right-0 bottom-4 z-20 px-5 py-3 rounded-full bg-[#071A12] text-white text-[13px] font-medium border border-[#DFB64E]/25 shadow-[0_14px_34px_rgba(7,26,18,0.28)] hover:bg-[#0D4F2B] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Scroll for more</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={2} />
            </motion.a>
          </div>
        </div>

        <motion.div
          style={{ y: barY }}
          initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.36, ease: EASE }}
          className="mt-8 md:mt-10 specular-card rounded-[28px] md:rounded-[32px] p-6 md:px-10 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
        >
          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 relative z-10">
            <span className="text-[13px] font-mono font-semibold tracking-[0.14em] text-[#0D4F2B] shrink-0">
              01 / 04
            </span>
            <div className="hidden sm:block w-px h-10 bg-[#0D4F2B]/12" />
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C99A2E] mb-1.5">
                <MapPin className="w-3 h-3" strokeWidth={2.2} />
                <span>Lakhanpur · Awadhpuri</span>
              </div>
              <h2 className="text-[19px] md:text-[22px] font-semibold tracking-[-0.025em] text-[#111111]">
                Specialist Consultations Under One Roof
              </h2>
            </div>
          </div>
          <p className="lg:col-span-6 relative z-10 text-[14px] md:text-[15px] leading-[1.6] text-[#111111]/64">
            Bringing together CardioNova, PediaNova, Ortheon, and PulmoNova with in-house ECG, 2D Echo, TMT, clinical laboratory, and pharmacy services opposite Metro Pillar Number 123.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
