import React, { useState, useEffect } from 'react'
import { ShieldCheck, Phone, Menu, X, Heart, ArrowUpRight, Sparkles } from 'lucide-react'

export default function Navbar({ activeSection, setActiveSection, onDonateClick }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'pillars', label: 'Pillars' },
    { id: 'sports', label: 'Sports' },
    { id: 'gallery', label: 'Work' },
    { id: 'csr', label: 'CSR' },
    { id: 'contact', label: 'Contact' }
  ]

  const scrollTo = (id) => {
    setMobileMenuOpen(false)
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F7F5EE]/95 backdrop-blur-2xl border-b border-[#1D8A99]/20 py-3 shadow-md shadow-slate-200/30' 
        : 'bg-gradient-to-b from-[#F7F5EE]/95 via-[#F7F5EE]/50 to-transparent py-5'
    }`}>
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#1D8A99] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* LEFT: Logo & Brand Title */}
          <div 
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            {/* Logo Image */}
            <div className="relative w-11 h-11 rounded-2xl bg-white border border-[#1D8A99]/35 p-1 flex items-center justify-center shadow-md group-hover:border-[#24A625] group-hover:shadow-[0_0_15px_rgba(29,138,153,0.15)] transition-all duration-300">
              <picture>
                <source srcSet="/assets/logo.webp" type="image/webp" />
                <img 
                  src="/assets/logo.png" 
                  alt="Jagvandan Sewa Sansthan (JSS Trust) Emblem" 
                  width="44"
                  height="44"
                  className="w-full h-full object-contain"
                />
              </picture>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#F7F5EE] animate-pulse" />
            </div>

            {/* Title & Subtitle */}
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#1D8A99] group-hover:text-[#135C66] transition-colors">
                Jagvandan Sewa Sansthan
              </span>
              <span className="text-[11px] text-slate-500 font-medium tracking-wide">
                Akhtiyarpur, Bikram, Patna
              </span>
            </div>
          </div>

          {/* CENTER: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/95 border border-[#1D8A99]/15 rounded-full px-4 py-1.5 backdrop-blur-xl shadow-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all relative ${
                    isActive
                      ? 'bg-[#1D8A99] text-white shadow-sm ring-1 ring-[#1D8A99]/20'
                      : 'text-slate-600 hover:text-[#1D8A99] hover:bg-[#1D8A99]/10'
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
          </nav>

          {/* RIGHT: Phone & Primary CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a 
              href="tel:+918926944444"
              className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#1D8A99] bg-white border border-[#1D8A99]/30 hover:border-[#1D8A99] px-3.5 py-2 rounded-full transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#1D8A99]" />
              <span>+91 89269 44444</span>
            </a>

            <button
              onClick={onDonateClick}
              className="btn-primary"
            >
              <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600 animate-pulse" />
              <span>Donate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-2xl bg-white border border-[#1D8A99]/35 text-slate-600 hover:text-[#1D8A99] shadow-sm"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#1D8A99]" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#F7F5EE] border-b border-[#1D8A99]/35 py-6 px-6 shadow-xl animate-fade-in">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D8A99] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F2CD93]" />
                Navigation Menu
              </span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#24A625] border border-emerald-200 font-bold uppercase">
                Active
              </span>
            </div>

            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#1D8A99] text-white shadow-sm'
                      : 'text-slate-700 hover:bg-[#1D8A99]/10 hover:text-[#1D8A99]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                </button>
              )}
            )}

            <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a 
                href="tel:+918926944444"
                className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-white border border-[#1D8A99]/40 text-slate-700 font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-[#1D8A99]" />
                <span>Call Us: +91 89269 44444</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  onDonateClick()
                }}
                className="btn-primary w-full py-3.5"
              >
                <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
                <span>Donate</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  )
}
