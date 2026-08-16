import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ImpactStats from './components/ImpactStats'
import AboutSection from './components/AboutSection'
import PillarsSection from './components/PillarsSection'
import SportsSpotlight from './components/SportsSpotlight'
import GallerySection from './components/GallerySection'
import CsrGovernance from './components/CsrGovernance'
import Vision2036 from './components/Vision2036'
import Testimonials from './components/Testimonials'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import CsrModal from './components/CsrModal'

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [csrModalOpen, setCsrModalOpen] = useState(false)

  // Scroll Spy: Automatically update activeSection as user scrolls
  useEffect(() => {
    const trackedSections = [
      { id: 'hero', navId: 'hero' },
      { id: 'impact', navId: 'hero' },
      { id: 'about', navId: 'about' },
      { id: 'pillars', navId: 'pillars' },
      { id: 'sports', navId: 'sports' },
      { id: 'gallery', navId: 'gallery' },
      { id: 'csr', navId: 'csr' },
      { id: 'vision', navId: 'csr' },
      { id: 'testimonials', navId: 'csr' },
      { id: 'contact', navId: 'contact' }
    ]

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200 // offset for fixed header navbar

      for (let i = trackedSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(trackedSections[i].id)
        if (el) {
          const top = el.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(trackedSections[i].navId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#F7F5EE] text-slate-800 selection:bg-[#1D8A99] selection:text-white">
      {/* Fixed Header Navbar with Auto Scroll Spy */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onDonateClick={() => setCsrModalOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onCsrModalOpen={() => setCsrModalOpen(true)}
        onExploreClick={() => scrollToSection('gallery')}
      />

      {/* Impact Dashboard & SDGs */}
      <ImpactStats />

      {/* About JSS & Leadership */}
      <AboutSection />

      {/* 6 Core Development Pillars */}
      <PillarsSection
        onSelectPillar={(id) => scrollToSection('gallery')}
      />

      {/* Sports Excellence Spotlight (Shooting Range & Archery) */}
      <SportsSpotlight
        onExploreGallery={() => scrollToSection('gallery')}
      />

      {/* Visual Proof Gallery (40 Real Work Photos) */}
      <GallerySection />

      {/* CSR Partnerships & Governance */}
      <CsrGovernance
        onOpenCsrModal={() => setCsrModalOpen(true)}
      />

      {/* Vision 2036 Roadmap */}
      <Vision2036 />

      {/* Community Voices / Testimonials */}
      <Testimonials />

      {/* Contact & Connect */}
      <ContactSection />

      {/* Editorial Footer */}
      <Footer setActiveSection={setActiveSection} />

      {/* CSR Partnership Modal */}
      <CsrModal
        isOpen={csrModalOpen}
        onClose={() => setCsrModalOpen(false)}
      />
    </div>
  )
}
