import { BrandMark } from './BrandMark'
import { CLINIC_CONTACT } from '../data/clinicData'

export function Footer() {
  return (
    <footer className="border-t border-[#0D4F2B]/10 bg-[#F8FAF9]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="inline-flex items-center gap-3 shrink-0 group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-[0_4px_14px_rgba(13,79,43,0.1)] ring-1 ring-[#0D4F2B]/10 shrink-0 transition-transform duration-500 group-hover:scale-105">
            <BrandMark className="w-9 h-9" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[14.5px] font-semibold tracking-[-0.025em] text-[#111111]">
              {CLINIC_CONTACT.name}
            </span>
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#0D4F2B]/70 mt-1">
              Lakhanpur · Awadhpuri
            </span>
          </div>
        </a>

        <p className="text-[12.5px] md:text-[13px] text-[#111111]/62 text-center md:text-right leading-[1.6] max-w-[760px]">
          © The Life Tree Clinics · 754 Lakhanpur, Awadhpuri, GT Road · +91 91940 80295. Doctor schedules are subject to change. Please call to confirm.
        </p>
      </div>
    </footer>
  )
}
