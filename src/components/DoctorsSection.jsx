import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ChevronLeft, ChevronRight, Clock, HeartPulse, Stethoscope, Bone, Wind } from 'lucide-react'
import { BlurReveal } from './MotionPrimitives'
import { DOCTORS } from '../data/clinicData'

const CLINIC_ICONS = {
  CardioNova: HeartPulse,
  PediaNova: Stethoscope,
  Ortheon: Bone,
  PulmoNova: Wind
}

function DoctorCard({ doc, isActive, onSelect }) {
  const Icon = CLINIC_ICONS[doc.clinic] || Stethoscope
  const ref = useRef(null)
  const rawRx = useMotionValue(0)
  const rawRy = useMotionValue(0)
  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 20 })
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 20 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawRx.set((0.5 - py) * 9)
    rawRy.set((px - 0.5) * 9)
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  const handleMouseLeave = () => {
    rawRx.set(0)
    rawRy.set(0)
  }

  return (
    <motion.div
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={onSelect}
        onClick={onSelect}
        onFocus={onSelect}
        tabIndex={0}
        data-active={isActive ? 'true' : 'false'}
        className={`specular-card group relative h-[435px] rounded-[30px] overflow-hidden cursor-pointer transition-shadow duration-500 outline-none will-change-transform ${
          isActive
            ? 'shadow-[0_28px_70px_-14px_rgba(7,26,18,0.28)]'
            : 'hover:shadow-[0_24px_60px_-18px_rgba(7,26,18,0.18)]'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(223,182,78,0.16)_0%,rgba(235,242,238,0.42)_46%,transparent_80%)]" />

        <div
          className={`relative z-10 h-full p-6 flex flex-col justify-between transition-opacity duration-300 ${
            isActive ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 text-[#0D4F2B] text-[10.5px] font-semibold uppercase tracking-[0.15em] border border-[#0D4F2B]/10">
              {doc.clinic}
            </span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#0D4F2B] border border-[#0D4F2B]/8">
              <Icon className="w-4 h-4" strokeWidth={1.8} />
            </span>
          </div>

          <div className="flex flex-col items-center justify-center my-auto py-4">
            <div className="relative w-28 h-28 rounded-full bg-white border border-[#C99A2E]/35 shadow-[0_14px_34px_rgba(13,79,43,0.09)] flex items-center justify-center">
              <div className="absolute inset-1.5 rounded-full border border-dashed border-[#0D4F2B]/20" />
              <span className="text-[36px] font-semibold tracking-[-0.03em] bg-gradient-to-br from-[#0D4F2B] to-[#C99A2E] bg-clip-text text-transparent">
                {doc.initials}
              </span>
            </div>
            <span className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#111111]/48 font-semibold">
              {doc.accentLabel}
            </span>
          </div>

          <div className="pt-4 border-t border-[#0D4F2B]/8">
            <h3 className="text-[19px] font-semibold tracking-[-0.025em] text-[#111111]">
              {doc.name}
            </h3>
            <p className="mt-1 text-[13px] leading-[1.42] text-[#111111]/64">
              {doc.role}
            </p>
          </div>
        </div>

        <div
          style={{
            background: 'rgba(6, 38, 24, 0.88)',
            backdropFilter: 'blur(18px) saturate(155%)',
            WebkitBackdropFilter: 'blur(18px) saturate(155%)'
          }}
          className={`absolute inset-2 z-20 rounded-[24px] p-6 flex flex-col justify-between text-white border border-white/14 border-t-[#DFB64E]/80 shadow-[0_28px_64px_rgba(7,26,18,0.45),inset_0_1px_0_rgba(223,182,78,0.55)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isActive
              ? 'opacity-100 translate-y-0 -rotate-[1deg] pointer-events-auto'
              : 'opacity-0 translate-y-8 rotate-[2deg] pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:-rotate-[1deg]'
          }`}
        >
          <div className="pointer-events-none absolute -top-16 -right-12 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(223,182,78,0.28)_0%,transparent_72%)] blur-xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,transparent_72%)] blur-xl" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#DFB64E] border border-[#DFB64E]/35">
              {doc.clinic}
            </span>
            <span className="text-[12px] font-mono font-semibold text-white/75">
              {doc.initials}
            </span>
          </div>

          <div className="relative z-10">
            <h3 className="text-[22px] font-semibold tracking-[-0.025em] leading-tight text-white">
              {doc.name}
            </h3>
            <p className="mt-1.5 text-[13.5px] font-medium text-[#DFB64E]">
              {doc.role}
            </p>
            <p className="mt-4 text-[13px] leading-[1.58] text-white/86">
              {doc.credentials}
            </p>
          </div>

          <div className="relative z-10 pt-4 border-t border-white/16">
            <div className="flex items-start gap-2 text-[12.5px] leading-[1.45] text-white/92">
              <Clock className="w-3.5 h-3.5 text-[#DFB64E] shrink-0 mt-0.5" strokeWidth={2} />
              <span>OPD: {doc.timing}</span>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export function DoctorsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DOCTORS.length) % DOCTORS.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DOCTORS.length)
  }

  return (
    <section
      id="doctors"
      className="relative py-20 md:py-28 bg-[#F8FAF9] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
          <BlurReveal>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D4F2B] mb-3">
              Medical Leadership
            </span>
            <h2 className="text-[clamp(2.1rem,4.2vw,3.75rem)] font-semibold tracking-[-0.03em] leading-[1.04] text-[#111111]">
              Our Specialists
            </h2>
          </BlurReveal>

          <BlurReveal delay={0.08} className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous specialist"
              className="w-11 h-11 rounded-full border border-[#0D4F2B]/14 bg-white/85 backdrop-blur-md text-[#111111] flex items-center justify-center hover:bg-[#071A12] hover:border-[#071A12] hover:text-[#DFB64E] transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next specialist"
              className="w-11 h-11 rounded-full border border-[#0D4F2B]/14 bg-white/85 backdrop-blur-md text-[#111111] flex items-center justify-center hover:bg-[#071A12] hover:border-[#071A12] hover:text-[#DFB64E] transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {DOCTORS.map((doc, idx) => (
            <BlurReveal key={doc.id} delay={idx * 0.06}>
              <DoctorCard
                doc={doc}
                isActive={idx === activeIndex}
                onSelect={() => setActiveIndex(idx)}
              />
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
