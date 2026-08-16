import React, { useState } from 'react'
import { jssData } from '../data/jssData'
import { HeartPulse, Droplets, GraduationCap, Trophy, Leaf, ShieldCheck, CheckCircle2 } from 'lucide-react'

export default function PillarsSection({ onSelectPillar }) {
  const [activePillarId, setActivePillarId] = useState('healthcare')

  const getIcon = (name) => {
    switch (name) {
      case 'HeartPulse': return <HeartPulse className="w-6 h-6" />
      case 'Droplets': return <Droplets className="w-6 h-6" />
      case 'GraduationCap': return <GraduationCap className="w-6 h-6" />
      case 'Trophy': return <Trophy className="w-6 h-6" />
      case 'Leaf': return <Leaf className="w-6 h-6" />
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />
      default: return <CheckCircle2 className="w-6 h-6" />
    }
  }

  const activePillar = jssData.corePillars.find(p => p.id === activePillarId) || jssData.corePillars[0]

  return (
    <section id="pillars" className="py-24 bg-[#F7F5EE] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#1D8A99]/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#24A625]/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Chapters 4 – 9 — Comprehensive Programs</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Our 6 Core <span className="text-gradient-royal">Development Pillars</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Addressing interconnected rural challenges through sustainable, structured intervention across 16 villages in Patna, Bihar.
          </p>
        </div>

        {/* 6 Tabs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {jssData.corePillars.map((pillar) => {
            const isActive = pillar.id === activePillarId
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillarId(pillar.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between group ${
                  isActive
                    ? 'bg-[#1D8A99] text-white border-[#1D8A99] shadow-md scale-[1.02]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D8A99]/40 hover:bg-[#F7F5EE]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold font-mono ${isActive ? 'text-[#F2CD93]' : 'text-slate-400'}`}>
                    {pillar.number}
                  </span>
                  <div className={`p-2 rounded-xl ${isActive ? 'bg-white/20 text-white' : 'bg-[#F7F5EE] text-[#1D8A99] group-hover:text-[#24A625]'}`}>
                    {getIcon(pillar.iconName)}
                  </div>
                </div>
                <h3 className={`font-display font-bold text-xs sm:text-sm line-clamp-2 ${isActive ? 'text-white font-extrabold' : 'text-slate-700'}`}>
                  {pillar.title}
                </h3>
              </button>
            )
          })}
        </div>

        {/* Active Pillar Detailed Feature Box */}
        <div className="bg-white border border-[#1D8A99]/20 rounded-3xl p-8 sm:p-12 shadow-md relative">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Pillar Overview Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold font-mono px-3 py-1 rounded-lg bg-[#1D8A99]/15 text-[#1D8A99]">
                  PILLAR {activePillar.number}
                </span>
                <span className="text-xs font-bold text-[#24A625] uppercase tracking-wider">
                  {activePillar.tagline}
                </span>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
                {activePillar.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activePillar.summary}
              </p>

              {/* SDG Badges */}
              <div className="pt-2">
                <span className="text-xs font-bold text-slate-500 block mb-2">UN SDG ALIGNMENT:</span>
                <div className="flex flex-wrap gap-2">
                  {activePillar.sdgs.map((sdg, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-[#F7F5EE] border border-slate-200 text-xs font-semibold text-slate-600">
                      {sdg}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pillar Key Deliverables Right */}
            <div className="lg:col-span-6 bg-[#F7F5EE] border border-[#1D8A99]/15 rounded-2xl p-6 sm:p-8 space-y-4">
              <h4 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#24A625]" />
                Key Deliverables & Verified Impact
              </h4>

              <div className="space-y-3">
                {activePillar.points.map((pt, i) => (
                  <div key={i} className="flex gap-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-[#1D8A99] shrink-0 mt-1.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
