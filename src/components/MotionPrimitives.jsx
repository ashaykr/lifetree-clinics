import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

export function BlurReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.82,
  amount = 0.16
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave
}) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`specular-card ${className}`}
    >
      {children}
    </div>
  )
}

export function MarqueeTicker({
  items,
  variant = 'light',
  className = ''
}) {
  const isSage = variant === 'sage'
  const repeated = [...items, ...items, ...items, ...items]

  return (
    <div
      className={`marquee-shell relative overflow-hidden select-none contain-layout ${
        isSage
          ? 'py-4 bg-transparent'
          : 'py-8 md:py-11 border-y border-[#0D4F2B]/8 bg-gradient-to-b from-[#F8FAF9] via-[#F2F6F3] to-[#EEF4F0]'
      } ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-28 bg-gradient-to-r ${
          isSage ? 'from-[#E8F0EB] to-transparent' : 'from-[#F5F8F6] to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-28 bg-gradient-to-l ${
          isSage ? 'from-[#E8F0EB] to-transparent' : 'from-[#F5F8F6] to-transparent'
        }`}
      />
      <div className={isSage ? 'marquee-track-sage' : 'marquee-track'}>
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span
              className={`uppercase font-semibold tracking-[-0.035em] whitespace-nowrap leading-none ${
                isSage
                  ? 'text-[clamp(3.2rem,8.5vw,8rem)] text-[#0D4F2B]/14 px-5 md:px-8'
                  : 'text-[clamp(2rem,4.6vw,4.35rem)] text-[#111111] px-4 md:px-7'
              }`}
            >
              {label}
            </span>
            <span
              className={`inline-flex items-center justify-center rounded-full shrink-0 ${
                isSage
                  ? 'w-10 h-10 md:w-12 md:h-12 border border-[#0D4F2B]/18 text-[#0D4F2B]/32'
                  : 'w-9 h-9 md:w-12 md:h-12 border border-[#0D4F2B]/18 text-[#0D4F2B] bg-white shadow-[0_4px_12px_rgba(13,79,43,0.06)]'
              }`}
            >
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.6} />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
