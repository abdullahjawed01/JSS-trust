import React from 'react'
import { jssData } from '../data/jssData'
import { Sparkles, Calendar, CheckCircle2 } from 'lucide-react'

export default function Vision2036() {
  return (
    <section id="vision" className="py-24 bg-[#F7F5EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 10 — Decadal Strategic Plan</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            VISION 2036: <span className="text-gradient-royal">Building Future Villages</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our long-term blueprint to transform Bikram block into a benchmark of rural health, sports excellence, digital access, and clean energy.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {jssData.vision2036.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-3xl relative overflow-hidden border border-[#1D8A99]/15 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#24A625] font-mono">
                  <Calendar className="w-4 h-4" />
                  <span>{item.year}</span>
                </div>

                <h3 className="font-display font-bold text-lg text-slate-900">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-200 flex items-center justify-between text-[11px] font-semibold text-[#1D8A99]">
                <span>Phase {idx + 1} Milestone</span>
                <CheckCircle2 className="w-4 h-4 text-[#24A625]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
