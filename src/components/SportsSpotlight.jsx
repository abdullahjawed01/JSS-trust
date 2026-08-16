import React from 'react'
import { jssData } from '../data/jssData'
import { Trophy, Star, ArrowRight } from 'lucide-react'

export default function SportsSpotlight({ onExploreGallery }) {
  const { sportsSpecial } = jssData

  return (
    <section id="sports" className="py-24 bg-white relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#24A625]/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#24A625]/15 border border-[#24A625]/30 text-[#24A625] text-xs font-bold uppercase tracking-wider mb-4">
          <Trophy className="w-3.5 h-3.5" />
          <span>Chapter 8 — Sports Infrastructure & Excellence</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              {sportsSpecial.title}
            </h2>

            <p className="text-[#1D8A99] font-extrabold text-lg">
              {sportsSpecial.subtitle}
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {sportsSpecial.description}
            </p>

            {/* 4 Feature Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {sportsSpecial.highlights.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#F7F5EE] border border-[#24A625]/15 shadow-sm">
                  <div className="flex items-center gap-2 text-slate-800 font-bold text-sm mb-1">
                    <Star className="w-4 h-4 text-[#24A625] fill-[#24A625]" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={onExploreGallery}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#24A625] hover:bg-[#176B18] shadow-md shadow-[#24A625]/15 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View Sports Photos in Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Visual Image Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#24A625]/30 bg-white shadow-md group">
              <picture>
                <source srcSet="/assets/works/shooting academy2.webp" type="image/webp" />
                <img
                  src="/assets/works/shooting academy2.jpg"
                  alt="1st East Zone Shooting Championship hosted by Jagvandan Sewa Sansthan JSS Trust in Patna Bihar"
                  width="500"
                  height="375"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </picture>
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#142224] via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="px-3 py-1 rounded-full bg-[#24A625]/20 border border-[#24A625]/45 text-[#E9F6E9] text-[10px] font-extrabold uppercase tracking-wider mb-2 inline-block">
                  Historical Landmark Event
                </span>
                <h3 className="font-display font-bold text-lg text-white mb-1">
                  1st East Zone Shooting Championship (2025)
                </h3>
                <p className="text-xs text-slate-300">
                  Hosted by Jagvandan Sewa Sansthan in Patna, uniting 8+ states shooters on Bihar soil.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
