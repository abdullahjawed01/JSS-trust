import React, { useEffect, useState } from 'react'
import { ShieldCheck, ArrowRight, CheckCircle2, Trophy, Sparkles, Heart } from 'lucide-react'

export default function Hero({ onCsrModalOpen, onExploreClick }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    // Staggered loading animations trigger on mount
    const timer = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden bg-[#F7F5EE]">
      {/* Background Radial Glow & Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-[#1D8A99]/5 via-[#24A625]/5 to-transparent blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Eyebrow Verified Badge */}
            <div className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#1D8A99]/20 shadow-sm transition-all duration-1000 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
              <div className="w-2 h-2 rounded-full bg-[#24A625] animate-ping" />
              <ShieldCheck className="w-4 h-4 text-[#1D8A99]" />
              <span className="text-[11px] font-extrabold tracking-widest text-[#1D8A99] uppercase">
                Registered Public Charitable Trust • Dedicated to Sustainable Development
              </span>
            </div>

            {/* Main Title & Slogan */}
            <div className={`space-y-3 transition-all duration-1000 delay-200 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-[#1D8A99]">
                Jagvandan Sewa Sansthan
              </h1>
              <p className="text-xl sm:text-2xl font-display font-extrabold text-[#24A625] tracking-tight leading-tight">
                Building Healthier, Safer & Self-Reliant Rural Communities
              </p>
            </div>

            {/* Subheading with Authentic Facts */}
            <p className={`text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl transition-all duration-1000 delay-400 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              For nearly six years, <strong className="text-slate-900 font-semibold">Jagvandan Sewa Sansthan (JSS)</strong> has delivered continuous grassroots development across <strong className="text-[#1D8A99] font-semibold">16 villages in Patna, Bihar</strong> — pioneering 24×7 free oxygen ambulances, restoring sight to 700+ cataract patients, and empowering village families.
            </p>

            {/* Core Pillars Grid Pills */}
            <div className={`grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 w-full max-w-xl transition-all duration-1000 delay-500 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-[#1D8A99]/15 rounded-xl px-3 py-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#24A625] shrink-0" />
                <span>24x7 Free Ambulance</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-[#1D8A99]/15 rounded-xl px-3 py-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#24A625] shrink-0" />
                <span>700+ Cataract Camps</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-[#1D8A99]/15 rounded-xl px-3 py-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#24A625] shrink-0" />
                <span>Bio-Toilet Sanitation</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-[#1D8A99]/15 rounded-xl px-3 py-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#24A625] shrink-0" />
                <span>Deep Hand Pumps</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-[#1D8A99]/15 rounded-xl px-3 py-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#24A625] shrink-0" />
                <span>Government Form Desk</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-[#1D8A99]/15 rounded-xl px-3 py-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#24A625] shrink-0" />
                <span>12AB Registered Trust</span>
              </div>
            </div>

            {/* CTAs */}
            <div className={`flex flex-wrap items-center gap-4 pt-4 w-full transition-all duration-1000 delay-600 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <button onClick={onCsrModalOpen} className="btn-primary">
                <Heart className="w-4 h-4 text-rose-600 fill-rose-600 animate-pulse" />
                <span>Donate</span>
              </button>

              <button onClick={onExploreClick} className="btn-secondary">
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Highlight Bar */}
            <div className={`pt-4 flex items-center gap-6 border-t border-slate-200 w-full text-xs text-slate-500 transition-all duration-1000 delay-700 transform ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div>
                <span className="text-slate-800 font-bold block text-sm">Reg. Office</span>
                Village Akhtiyarpur, Bikram, Patna
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <span className="text-slate-800 font-bold block text-sm">Founded</span>
                26 August 2020 (5+ Yrs Service)
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <span className="text-slate-800 font-bold block text-sm">Legal Status</span>
                Registered Public Trust
              </div>
            </div>

          </div>

          {/* Right Editorial Photo Collage Showcase */}
          <div className={`lg:col-span-5 relative mt-8 lg:mt-0 transition-all duration-1000 delay-300 transform ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="grid grid-cols-12 gap-4 relative">
              
              {/* Main Image Card: Child Support (Span 7, Row-span 2) */}
              <div className="col-span-7 row-span-2 relative group overflow-hidden rounded-3xl border border-[#1D8A99]/20 shadow-md hover:border-[#1D8A99]/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <div className="aspect-[3/4] bg-[#E8F3F5] overflow-hidden">
                  <picture>
                    <source srcSet="/assets/works/child care and support.webp" type="image/webp" />
                    <img 
                      src="/assets/works/child care and support.JPG" 
                      alt="Child Care & Education Support" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142224]/80 via-[#142224]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#1D8A99] text-white text-[9px] font-bold uppercase tracking-wider mb-1">
                      Child Welfare
                    </span>
                    <h4 className="text-white text-xs font-bold font-display leading-tight">
                      Child Study & Support Kits
                    </h4>
                  </div>
                </div>
              </div>

              {/* Top Right Card: Elder Help (Span 5) */}
              <div className="col-span-5 relative group overflow-hidden rounded-2xl border border-[#1D8A99]/20 shadow-sm hover:border-[#1D8A99]/40 transition-all duration-500 hover:-translate-y-1">
                <div className="aspect-[1/1] bg-[#E8F3F5] overflow-hidden animate-float" style={{ animationDelay: '1s', animationDuration: '7s' }}>
                  <picture>
                    <source srcSet="/assets/works/elderly help.webp" type="image/webp" />
                    <img 
                      src="/assets/works/elderly help.JPG" 
                      alt="Senior Citizen Medical Support" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142224]/80 to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="inline-block px-1.5 py-0.5 rounded-full bg-[#24A625] text-white text-[8px] font-bold uppercase tracking-wider mb-0.5">
                      Elderly Care
                    </span>
                    <h4 className="text-white text-[10px] font-bold font-display leading-tight">
                      Medical Care & Support
                    </h4>
                  </div>
                </div>
              </div>

              {/* Bottom Right Card: Normal Help (Span 5) */}
              <div className="col-span-5 relative group overflow-hidden rounded-2xl border border-[#1D8A99]/20 shadow-sm hover:border-[#1D8A99]/40 transition-all duration-500 hover:-translate-y-1">
                <div className="aspect-[1/1] bg-[#E8F3F5] overflow-hidden animate-float" style={{ animationDelay: '2s', animationDuration: '8s' }}>
                  <picture>
                    <source srcSet="/assets/works/normal help.webp" type="image/webp" />
                    <img 
                      src="/assets/works/normal help.JPG" 
                      alt="Village Relief & Supplies Support" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142224]/80 to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="inline-block px-1.5 py-0.5 rounded-full bg-[#1D8A99] text-white text-[8px] font-bold uppercase tracking-wider mb-0.5">
                      Community Relief
                    </span>
                    <h4 className="text-white text-[10px] font-bold font-display leading-tight">
                      Welfare & Supply Relief
                    </h4>
                  </div>
                </div>
              </div>

            </div>

            {/* Floating Metric Card (Left side overlap) */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-[#1D8A99]/20 rounded-2xl p-4 shadow-lg hidden sm:flex items-center gap-4 z-10 transition-all hover:scale-105">
              <div className="w-12 h-12 rounded-xl bg-[#E8F3F5] border border-[#1D8A99]/20 flex items-center justify-center text-[#1D8A99]">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black text-[#1D8A99] font-display block leading-none">3,600+</span>
                <span className="text-[11px] font-semibold text-slate-600">Direct Rural Beneficiaries</span>
              </div>
            </div>

            {/* Floating Supporting Tagline Badge (Top right overlap) */}
            <div className="absolute -top-6 -right-4 bg-white border border-[#24A625]/20 rounded-2xl p-3.5 shadow-lg hidden sm:flex items-center gap-3 z-10 transition-all hover:scale-105">
              <div className="w-10 h-10 rounded-xl bg-[#E9F6E9] border border-[#24A625]/20 flex items-center justify-center text-[#24A625]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#24A625] block leading-tight">Grassroots Focus</span>
                <span className="text-[10px] text-slate-500">16 Villages in Patna, Bihar</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
