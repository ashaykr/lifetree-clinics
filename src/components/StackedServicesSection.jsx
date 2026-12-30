import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { MarqueeTicker, SpotlightCard } from './MotionPrimitives'
import { STACKED_SERVICES } from '../data/clinicData'

function ServiceCard({ service, index, scrollYProgress, activeCard, setActiveCard }) {
  const stepStart = index * 0.25
  const stepEnd = stepStart + 0.35

  const y = useTransform(
    scrollYProgress,
    [0, stepStart, stepEnd, 1],
    [48 * index, 14 * index, -8 * (2 - index), -18 * (2 - index)]
  )
  const rotateX = useTransform(
    scrollYProgress,
    [0, stepStart, stepEnd, 1],
    [4, 0, index < 2 ? -5 : 0, index < 2 ? -8 : 0]
  )
  const scale = useTransform(
    scrollYProgress,
    [0, stepStart, stepEnd, 1],
    [0.95 + index * 0.015, 1, index < 2 ? 0.94 + index * 0.025 : 1, index < 2 ? 0.91 + index * 0.03 : 1]
  )
  const isFocused = activeCard === index

  return (
    <motion.div
      style={{
        y,
        rotateX,
        scale,
        transformOrigin: 'center top',
        zIndex: isFocused ? 40 : 10 + index
      }}
      onClick={() => setActiveCard(index)}
      onMouseEnter={() => setActiveCard(index)}
      className="sticky top-[116px] md:top-[132px] mb-8 md:mb-10 cursor-pointer will-change-transform"
    >
      <SpotlightCard
        className={`rounded-[32px] md:rounded-[36px] p-7 md:p-11 transition-all duration-500 ${
          isFocused
            ? 'specular-card-dense shadow-[0_36px_90px_-20px_rgba(7,26,18,0.22)]'
            : 'specular-card-muted shadow-[0_20px_54px_-18px_rgba(7,26,18,0.12)]'
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0D4F2B]/10">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_6px_16px_rgba(13,79,43,0.2)]"
              style={{ backgroundColor: service.accent }}
            >
              {service.tag}
            </span>
            <span className="text-[12px] font-mono text-[#C99A2E] font-semibold">
              0{index + 1} / 03
            </span>
          </div>

          <a
            href="#location"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8FAF9] border border-[#0D4F2B]/12 text-[#111111] text-[13px] font-semibold hover:bg-[#0D4F2B] hover:text-white transition-all duration-300 self-start md:self-auto"
          >
            <span>Services</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
          </a>
        </div>

        <div className="relative z-10 mt-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-5">
            <h3 className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em] leading-[1.14] text-[#111111]">
              {service.title}
            </h3>
            <div className="mt-4 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#10B981] via-[#0D4F2B] to-[#DFB64E]" />
          </div>

          <ul className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {service.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-2xl bg-[#F8FAF9]/88 border border-[#0D4F2B]/7 p-3.5 md:p-4 text-[14px] leading-[1.45] text-[#111111]/86 font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0D4F2B] shrink-0 mt-0.5" strokeWidth={2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}

export function StackedServicesSection() {
  const containerRef = useRef(null)
  const [activeCard, setActiveCard] = useState(0)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#E8F0EB] via-[#EBF2EE] to-[#F4F7F5] overflow-x-clip"
    >
      <div className="pointer-events-none absolute top-24 left-[8%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1)_0%,transparent_72%)]" />
      <div className="pointer-events-none absolute bottom-16 right-[6%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(223,182,78,0.1)_0%,transparent_72%)]" />

      <div className="pointer-events-none absolute inset-x-0 top-10 md:top-16 opacity-100">
        <MarqueeTicker
          variant="sage"
          items={['PRECISION CARE', 'EXPERT DOCTORS', 'MODERN DIAGNOSTICS']}
        />
      </div>

      <div className="relative z-10 max-w-[1060px] mx-auto px-5 md:px-10 pt-10 md:pt-16">
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D4F2B] mb-3 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-[#0D4F2B]/12">
            Focused Departments
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#111111]">
            Specialized treatments, thoughtfully stacked.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {STACKED_SERVICES.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveCard(idx)}
                className={`px-4 py-2 rounded-full text-[12px] font-semibold transition-all duration-300 cursor-pointer ${
                  activeCard === idx
                    ? 'bg-[#071A12] text-white border border-[#DFB64E]/35 shadow-[0_8px_22px_rgba(7,26,18,0.22)]'
                    : 'bg-white/75 backdrop-blur-md text-[#111111]/70 border border-white/90 hover:bg-white'
                }`}
              >
                {service.tag}
              </button>
            ))}
          </div>
        </div>

        <div className="relative pb-6 [perspective:1200px]">
          {STACKED_SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              scrollYProgress={scrollYProgress}
              activeCard={activeCard}
              setActiveCard={setActiveCard}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
