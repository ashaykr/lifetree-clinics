import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { CheckCircle2, Phone, X } from 'lucide-react'
import botanicalLeft from '../assets/botanical-left.jpg'
import botanicalRight from '../assets/botanical-right.jpg'
import { CLINIC_CONTACT, DOCTORS } from '../data/clinicData'

const FALLING_LEAVES = [
  { left: '4%', size: [14, 8], color: '#8fa88a', duration: '12.5s', delay: '0s' },
  { left: '11%', size: [12, 7], color: '#c2a473', duration: '15.2s', delay: '2.4s' },
  { left: '17%', size: [16, 9], color: '#8fa88a', duration: '11.4s', delay: '5.1s' },
  { left: '23%', size: [13, 7], color: '#a3c1af', duration: '14.6s', delay: '1.2s' },
  { left: '30%', size: [15, 8], color: '#c2a473', duration: '16.5s', delay: '3.8s' },
  { left: '36%', size: [11, 6], color: '#8fa88a', duration: '10.8s', delay: '7.4s' },
  { left: '43%', size: [14, 8], color: '#a3c1af', duration: '13.9s', delay: '0.6s' },
  { left: '50%', size: [12, 7], color: '#c2a473', duration: '15.8s', delay: '6.2s' },
  { left: '57%', size: [15, 8], color: '#8fa88a', duration: '12.1s', delay: '4.5s' },
  { left: '63%', size: [13, 7], color: '#a3c1af', duration: '14.1s', delay: '8.3s' },
  { left: '69%', size: [16, 9], color: '#c2a473', duration: '17.2s', delay: '1.9s' },
  { left: '75%', size: [12, 7], color: '#8fa88a', duration: '11.9s', delay: '5.7s' },
  { left: '81%', size: [14, 8], color: '#a3c1af', duration: '13.4s', delay: '3.1s' },
  { left: '87%', size: [13, 7], color: '#c2a473', duration: '16.1s', delay: '9.1s' },
  { left: '92%', size: [15, 8], color: '#8fa88a', duration: '12.8s', delay: '2.7s' },
  { left: '96%', size: [12, 6], color: '#a3c1af', duration: '14.9s', delay: '6.8s' }
]

const EASE = [0.22, 1, 0.36, 1]

export function MacroBannerSection() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.22 })
  const [storyOpen, setStoryOpen] = useState(false)

  useEffect(() => {
    if (!storyOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setStoryOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [storyOpen])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[72vh] md:min-h-[80vh] py-24 md:py-32 bg-gradient-to-b from-[#F8FAF9] via-[#FCFDFC] to-[#FFFFFF] overflow-hidden flex items-center justify-center"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(163,193,175,0.14)_0%,rgba(223,182,78,0.07)_46%,transparent_72%)]" />

      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-[62vw] max-w-[780px] z-[1] flex items-center ${
          inView ? 'botanical-left-active' : 'botanical-left-idle'
        }`}
        aria-hidden="true"
      >
        <img
          src={botanicalLeft}
          alt=""
          className="w-full h-full object-cover object-left mix-blend-multiply brightness-[1.03] contrast-[1.03] select-none"
        />
      </div>

      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-[62vw] max-w-[780px] z-[1] flex items-center justify-end ${
          inView ? 'botanical-right-active' : 'botanical-right-idle'
        }`}
        aria-hidden="true"
      >
        <img
          src={botanicalRight}
          alt=""
          className="w-full h-full object-cover object-right mix-blend-multiply brightness-[1.03] contrast-[1.03] select-none"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[2]" aria-hidden="true">
        {FALLING_LEAVES.map((leaf, idx) => (
          <i
            key={idx}
            className="falling-leaf"
            style={{
              left: leaf.left,
              width: `${leaf.size[0]}px`,
              height: `${leaf.size[1]}px`,
              backgroundColor: leaf.color,
              animationDuration: leaf.duration,
              animationDelay: leaf.delay
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F8FAF9] to-transparent z-[3]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FFFFFF] to-transparent z-[3]" aria-hidden="true" />

      <div className="relative z-10 max-w-[920px] mx-auto px-6 text-center flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="font-serif-editorial text-[clamp(3.1rem,7.8vw,6.8rem)] font-semibold tracking-[0.03em] leading-[1] text-[#0D4F2B] uppercase"
        >
          The Life Tree
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
          className="mt-5 text-[12px] sm:text-[14px] md:text-[15.5px] font-medium uppercase tracking-[0.16em] text-[#27332f]"
        >
          Complete Healthcare Services Under One Roof
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.65, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#specialties"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-[14px] bg-white/78 backdrop-blur-md border border-white text-[#27332f] text-[14px] font-medium shadow-[0_6px_22px_rgba(44,84,70,0.12)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(44,84,70,0.18)] transition-all duration-300"
          >
            <span className="text-[#0D4F2B] text-[17px] leading-none" aria-hidden="true">◎</span>
            <span>Explore Our Mission</span>
          </a>

          <button
            type="button"
            onClick={() => setStoryOpen(true)}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-[14px] bg-white/78 backdrop-blur-md border border-white text-[#27332f] text-[14px] font-medium shadow-[0_6px_22px_rgba(44,84,70,0.12)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(44,84,70,0.18)] transition-all duration-300 cursor-pointer"
          >
            <span className="text-[#0D4F2B] text-[17px] leading-none" aria-hidden="true">◎</span>
            <span>Watch Our Story</span>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStoryOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0D4F2B]/18 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="story-dialog-title"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[540px] rounded-[24px] bg-white/95 backdrop-blur-xl p-7 md:p-9 border border-[#C99A2E]/40 shadow-[0_32px_80px_-20px_rgba(13,79,43,0.2)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A2E]">
                  Our Story
                </span>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  aria-label="Close our story dialog"
                  className="w-9 h-9 rounded-full bg-[#F8FAF9] border border-slate-900/8 flex items-center justify-center text-[#0D4F2B] hover:bg-[#0D4F2B] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3
                id="story-dialog-title"
                className="mt-4 font-serif-editorial text-[34px] font-semibold text-[#0D4F2B] leading-tight"
              >
                Four Specialties. One Calm Sanctuary.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                The Life Tree Clinics unites CardioNova, PediaNova, Ortheon, and PulmoNova alongside in-house ECG, 2D ECHO, TMT, clinical laboratory, and pharmacy services — so families receive coordinated specialist care without traveling across the city.
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {DOCTORS.map((doc) => (
                  <li key={doc.id} className="flex items-center gap-2.5 text-[13.5px] text-[#0D4F2B] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#C99A2E] shrink-0" strokeWidth={2} />
                    <span>{doc.clinic} — {doc.name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={CLINIC_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0D4F2B] text-white text-[13px] font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={2} />
                  <span>{CLINIC_CONTACT.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F8FAF9] border border-slate-900/10 text-[#475569] text-[13px] font-medium cursor-pointer"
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
