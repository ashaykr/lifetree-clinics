import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Phone, X } from 'lucide-react'
import { BlurReveal, SpotlightCard } from './MotionPrimitives'
import { CLINIC_CONTACT, HIGHLIGHTS } from '../data/clinicData'

export function HighlightsGridSection() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-[#F8FAF9] via-[#F2F6F3] to-[#F8FAF9] overflow-x-clip">
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-14">
          <BlurReveal>
            <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#111111]">
              Your Health, Our Expertise
            </h2>
          </BlurReveal>
          <BlurReveal delay={0.08}>
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.18em] text-[#C99A2E]">
              Child & Wellness Highlights
            </span>
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, idx) => (
            <BlurReveal key={item.index} delay={idx * 0.08}>
              <SpotlightCard
                onClick={() => setSelected(item)}
                className="group h-[430px] md:h-[490px] rounded-[32px] p-7 md:p-8 flex flex-col justify-between overflow-hidden cursor-pointer hover:-translate-y-1.5 transition-all duration-500"
              >
                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,rgba(223,182,78,0.08)_50%,transparent_72%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/90 text-[#0D4F2B] text-[11px] font-semibold uppercase tracking-[0.16em] border border-[#0D4F2B]/10">
                    {item.tag}
                  </span>
                  <ArrowUpRight
                    className="w-11 h-11 md:w-14 md:h-14 text-[#0D4F2B] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.15}
                  />
                </div>

                <div className="relative z-10 mt-6 mb-auto">
                  <h3 className="text-[23px] md:text-[26px] font-semibold tracking-[-0.03em] leading-[1.18] text-[#111111]">
                    {item.index} {item.title}
                  </h3>
                  <p className="mt-3.5 text-[14.5px] md:text-[15px] leading-[1.6] text-[#111111]/64">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4 pt-6 border-t border-[#0D4F2B]/8">
                  <span className="text-[clamp(3.6rem,5vw,4.8rem)] font-semibold tracking-[-0.05em] leading-none text-[#111111]/10 group-hover:text-[#0D4F2B]/22 transition-colors duration-400 select-none">
                    {item.index}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(item)
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#071A12] text-white text-[12px] font-medium tracking-[0.06em] lowercase border border-[#DFB64E]/25 group-hover:bg-[#0D4F2B] transition-colors duration-300 cursor-pointer"
                  >
                    <span>explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={1.8} />
                  </button>
                </div>
              </SpotlightCard>
            </BlurReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#071A12]/48 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="highlight-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] rounded-[32px] bg-[#F8FAF9]/95 backdrop-blur-2xl p-7 md:p-9 shadow-[0_36px_90px_rgba(7,26,18,0.34)] border border-white/80"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#EBF2EE] text-[#0D4F2B] text-[11px] font-semibold uppercase tracking-[0.16em]">
                  {selected.tag} · {selected.index}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close highlight details"
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#111111] border border-black/8 hover:bg-[#071A12] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 id="highlight-modal-title" className="mt-5 text-[26px] font-semibold tracking-[-0.03em] text-[#111111] leading-tight">
                {selected.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#111111]/68">
                {selected.description}
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {selected.detailPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14.5px] text-[#111111]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#0D4F2B] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={CLINIC_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full brand-gradient text-white text-[13px] font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#DFB64E]" strokeWidth={2} />
                  <span>Book Consultation</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-6 py-3 rounded-full bg-white border border-black/8 text-[#111111] text-[13px] font-medium hover:bg-[#EBF2EE] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
