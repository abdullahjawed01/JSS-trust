import React, { useState } from 'react'
import { jssData } from '../data/jssData'
import { Globe, Award, CheckCircle2 } from 'lucide-react'

export default function ImpactStats() {
  const [selectedSdg, setSelectedSdg] = useState(null)

  return (
    <section id="impact" className="py-24 bg-[#F7F5EE] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#1D8A99]/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Chapter 12 & 13 — Impact Dashboard</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Our Journey & Ground Impact <span className="text-gradient-royal">At A Glance</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every metric reflects real human lives transformed across Bikram block, Patna. Grounded in grassroots service and measured against international United Nations Sustainable Development Goals.
          </p>
        </div>

        {/* Impact Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {jssData.impactDashboard.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#1D8A99]/10 to-transparent rounded-bl-full pointer-events-none" />
              
              <span className="text-xs font-bold uppercase tracking-widest text-[#1D8A99] mb-2 block">
                {stat.label}
              </span>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-display font-black text-4xl sm:text-5xl text-slate-900 tracking-tight group-hover:text-[#1D8A99] transition-colors">
                  {stat.value}
                </span>
                <span className="text-xs font-bold text-[#24A625]">
                  {stat.suffix}
                </span>
              </div>

              <p className="text-xs text-slate-500 font-medium">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* UN SDG Alignment Grid Section */}
        <div className="bg-white border border-[#1D8A99]/20 rounded-3xl p-8 sm:p-12 shadow-md relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#24A625] mb-2">
                <Globe className="w-4 h-4" />
                <span>Global Alignment • Local Action</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                Alignment with United Nations SDGs
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Jagvandan Sewa Sansthan's integrated rural development model directly supports 9 United Nations Sustainable Development Goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jssData.sdgs.map((sdg, i) => (
              <div
                key={i}
                onClick={() => setSelectedSdg(selectedSdg === i ? null : i)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedSdg === i
                    ? 'bg-[#1D8A99]/15 border-[#1D8A99] shadow-sm'
                    : 'bg-[#F7F5EE]/70 border-slate-200 hover:border-[#1D8A99]/50 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#1D8A99]/15 text-[#1D8A99] text-xs font-bold font-mono">
                    {sdg.code}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#24A625]" />
                </div>
                <h4 className="font-display font-bold text-base text-slate-800 mb-1">
                  {sdg.title}
                </h4>
                <p className="text-xs text-slate-600">
                  {sdg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
