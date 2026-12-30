import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BlurReveal, SpotlightCard } from './MotionPrimitives'
import { ORBIT_NODES, STATS } from '../data/clinicData'

const RING_RADII = {
  1: 28,
  2: 39,
  3: 48
}

export function MissionDiagramSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORBIT_NODES.length)
    }, 3100)
    return () => clearInterval(timer)
  }, [paused])

  const activeNode = ORBIT_NODES[activeIndex]
  const activeRad = (activeNode.angle * Math.PI) / 180
  const activeRadius = RING_RADII[activeNode.ring]
  const activeX = 50 + activeRadius * Math.cos(activeRad)
  const activeY = 50 + activeRadius * Math.sin(activeRad)

  return (
    <section
      id="specialties"
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#EEF4F0] via-[#F2F6F3] to-[#F8FAF9] overflow-x-clip"
    >
      <div className="pointer-events-none absolute top-16 right-[10%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1)_0%,rgba(223,182,78,0.07)_46%,transparent_72%)]" />
      <div className="pointer-events-none absolute bottom-10 left-[4%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(223,182,78,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <BlurReveal>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A2E] mb-4">
                Integrated Care Ecosystem
              </span>
              <h2 className="text-[clamp(1.9rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111111]">
                Care built around what matters most — bringing four focused specialist clinics together under one roof.
              </h2>
            </BlurReveal>

            <div className="mt-12 grid grid-cols-2 gap-4 md:gap-5">
              {STATS.map((stat, idx) => (
                <BlurReveal key={stat.label} delay={idx * 0.07} y={18}>
                  <SpotlightCard className="group rounded-[24px] p-6 md:p-7 hover:-translate-y-1 transition-all duration-400">
                    <div className="relative z-10">
                      <div className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold tracking-[-0.035em] text-[#0D4F2B] leading-none">
                        {stat.value}
                      </div>
                      <div className="mt-3 text-[13px] md:text-[15px] font-medium text-[#111111]/72">
                        {stat.label}
                      </div>
                      <div className="mt-4 h-[2px] w-8 rounded-full bg-gradient-to-r from-[#10B981] to-[#DFB64E] opacity-80 group-hover:w-16 transition-all duration-300" />
                    </div>
                  </SpotlightCard>
                </BlurReveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center">
            <BlurReveal delay={0.12} className="w-full max-w-[560px]">
              <div
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="relative w-full aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.68)_0%,rgba(235,242,238,0.45)_44%,transparent_72%)]"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="pulse-ray" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
                      <stop offset="65%" stopColor="#10B981" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#DFB64E" stopOpacity="1" />
                    </linearGradient>
                    <filter id="orb-glow" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="1.1" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <circle cx="50" cy="50" r="48" fill="none" stroke="#0D4F2B" strokeOpacity="0.1" strokeWidth="0.3" />
                  <circle cx="50" cy="50" r="39" fill="none" stroke="#0D4F2B" strokeOpacity="0.12" strokeWidth="0.3" />
                  <circle cx="50" cy="50" r="28" fill="none" stroke="#0D4F2B" strokeOpacity="0.18" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
                  <circle cx="50" cy="50" r="19" fill="none" stroke="#C99A2E" strokeOpacity="0.28" strokeWidth="0.35" />

                  <motion.circle
                    key={`ring-pulse-${activeNode.ring}`}
                    cx="50"
                    cy="50"
                    r={activeRadius}
                    fill="none"
                    stroke="url(#pulse-ray)"
                    strokeWidth="0.7"
                    strokeLinecap="round"
                    filter="url(#orb-glow)"
                    initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0.4 }}
                    animate={{ pathLength: 0.24, pathOffset: [0, 1], opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
                  />

                  <motion.line
                    x1="50"
                    y1="50"
                    animate={{ x2: activeX, y2: activeY }}
                    transition={{ type: 'spring', stiffness: 190, damping: 24 }}
                    stroke="#10B981"
                    strokeOpacity="0.45"
                    strokeWidth="0.45"
                    strokeDasharray="1.2 1.2"
                  />

                  <motion.circle
                    r="1.35"
                    fill="#DFB64E"
                    filter="url(#orb-glow)"
                    animate={{
                      cx: [50, activeX],
                      cy: [50, activeY],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 1.55,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center p-10 pointer-events-none">
                  <div className="w-[46%] max-w-[218px] aspect-square rounded-full bg-white/82 backdrop-blur-2xl border border-white/95 shadow-[0_24px_60px_rgba(7,26,18,0.12),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0D4F2B]/10 flex flex-col items-center justify-center text-center px-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeNode.id}
                        initial={{ opacity: 0, scale: 0.88, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
                        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        className="flex flex-col items-center"
                      >
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#10B981] shadow-[0_0_14px_rgba(16,185,129,0.9)] mb-2.5" />
                        <span className="text-[13px] md:text-[15px] font-semibold tracking-[-0.02em] text-[#111111] leading-tight">
                          {activeNode.title}
                        </span>
                        <span className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-[#C99A2E] font-semibold mt-1">
                          {activeNode.subtitle}
                        </span>
                        <p className="hidden sm:block mt-2 text-[11px] leading-[1.45] text-[#111111]/62 line-clamp-3">
                          {activeNode.detail}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {ORBIT_NODES.map((node, index) => {
                  const rad = (node.angle * Math.PI) / 180
                  const r = RING_RADII[node.ring]
                  const left = 50 + r * Math.cos(rad)
                  const top = 50 + r * Math.sin(rad)
                  const isActive = index === activeIndex

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 rounded-full px-3 md:px-3.5 py-1.5 md:py-2 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#071A12] text-white border border-[#DFB64E]/45 shadow-[0_14px_34px_rgba(7,26,18,0.3),0_0_20px_rgba(16,185,129,0.22)] scale-105'
                          : 'bg-white/85 backdrop-blur-xl text-[#111111]/82 border border-white/90 hover:border-[#0D4F2B]/30 shadow-[0_8px_22px_rgba(7,26,18,0.08)]'
                      }`}
                    >
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        {isActive && (
                          <span className="animate-pulse-halo absolute inset-0 rounded-full bg-[#10B981]" />
                        )}
                        <span
                          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                            isActive
                              ? 'bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.95)]'
                              : 'bg-[#0D4F2B]/35 group-hover:bg-[#10B981]'
                          }`}
                        />
                      </span>
                      <span className="text-[11px] md:text-[12px] font-semibold whitespace-nowrap tracking-[-0.01em]">
                        {node.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {ORBIT_NODES.map((node, index) => {
                  const isActive = index === activeIndex
                  return (
                    <button
                      key={`pill-${node.id}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-250 cursor-pointer ${
                        isActive
                          ? 'bg-[#0D4F2B] text-white shadow-[0_6px_18px_rgba(13,79,43,0.2)]'
                          : 'bg-white/70 backdrop-blur-md text-[#111111]/60 border border-[#0D4F2B]/8 hover:text-[#111111] hover:bg-white'
                      }`}
                    >
                      {node.fullLabel}
                    </button>
                  )
                })}
              </div>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
