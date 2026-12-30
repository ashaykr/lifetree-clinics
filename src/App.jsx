import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { MarqueeTicker } from './components/MotionPrimitives'
import { MissionDiagramSection } from './components/MissionDiagramSection'
import { CapabilitiesGridSection } from './components/CapabilitiesGridSection'
import { StackedServicesSection } from './components/StackedServicesSection'
import { DiagnosticsTimelineSection } from './components/DiagnosticsTimelineSection'
import { HighlightsGridSection } from './components/HighlightsGridSection'
import { LiveHeartrateBanner } from './components/LiveHeartrateBanner'
import { ConsultationHoursSection } from './components/ConsultationHoursSection'
import { DoctorsSection } from './components/DoctorsSection'
import { MacroBannerSection } from './components/MacroBannerSection'
import { ContactSection } from './components/ContactSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAF9] text-[#111111]">
        <Navbar />
        <main>
          <HeroSection />
          <MarqueeTicker
            items={[
              'CARDIOLOGY CARE',
              'CHILD & NEWBORN',
              'ORTHOPAEDICS',
              'PULMONOLOGY'
            ]}
          />
          <MissionDiagramSection />
          <CapabilitiesGridSection />
          <StackedServicesSection />
          <DiagnosticsTimelineSection />
          <HighlightsGridSection />
          <LiveHeartrateBanner />
          <ConsultationHoursSection />
          <DoctorsSection />
          <MacroBannerSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  )
}
