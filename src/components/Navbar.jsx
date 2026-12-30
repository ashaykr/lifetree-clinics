import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { CLINIC_CONTACT, NAV_LINKS } from '../data/clinicData'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F8FAF9]/94 backdrop-blur-md border-b border-[#0D4F2B]/10 shadow-[0_10px_34px_rgba(7,26,18,0.07)]'
          : 'bg-[#F8FAF9]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-[74px] flex items-center justify-between gap-4">
        <a href="#top" className="inline-flex items-center gap-3 group shrink-0">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-[0_4px_14px_rgba(13,79,43,0.12)] ring-1 ring-[#0D4F2B]/10 shrink-0 transition-transform duration-500 group-hover:scale-105">
            <BrandMark className="w-9 h-9" />
          </div>
          <div className="flex flex-col justify-center leading-none">
            <span className="text-[15.5px] md:text-[16.5px] font-semibold tracking-[-0.025em] text-[#111111]">
              The Life Tree Clinics
            </span>
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#0D4F2B]/78 mt-1 hidden sm:block">
              Complete Healthcare
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/75 backdrop-blur-xl px-2 py-1.5 border border-[#0D4F2B]/8 shadow-[0_4px_20px_rgba(7,26,18,0.04)]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-[13px] font-medium text-[#111111]/75 hover:text-[#0D4F2B] hover:bg-[#EBF2EE] transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={CLINIC_CONTACT.phoneHref}
            className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-full brand-gradient text-white text-[13px] font-medium tracking-[-0.01em] shadow-[0_10px_28px_rgba(13,79,43,0.24)] hover:shadow-[0_14px_34px_rgba(13,79,43,0.36)] hover:-translate-y-0.5 transition-all duration-300 ring-1 ring-white/25"
          >
            <Phone className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={2} />
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#111111] border border-black/8 hover:bg-[#EBF2EE] transition-colors"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#F8FAF9]/96 backdrop-blur-2xl border-t border-black/6 px-5 py-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-2xl text-[15px] font-medium text-[#111111] hover:bg-[#EBF2EE] hover:text-[#0D4F2B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={CLINIC_CONTACT.phoneHref}
                onClick={() => setOpen(false)}
                className="mt-2 px-4 py-3 rounded-2xl text-center text-[14px] font-medium bg-[#0D4F2B] text-white"
              >
                Call {CLINIC_CONTACT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
