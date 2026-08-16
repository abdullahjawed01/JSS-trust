import React from 'react'
import { jssData } from '../data/jssData'
import { MessageSquareQuote, Quote, MapPin } from 'lucide-react'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Chapter 14 — Voices of the Community</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Stories of Trust & <span className="text-gradient-royal">Transformation</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            "The true impact of social development is reflected in the voices of the people whose lives have been touched."
          </p>
        </div>

        {/* Testimonials 2x2 Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {jssData.testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F7F5EE] border border-[#1D8A99]/15 rounded-3xl p-8 shadow-sm relative flex flex-col justify-between group hover:border-[#1D8A99]/40 transition-all"
            >
              <Quote className="w-10 h-10 text-[#1D8A99]/30 mb-4 group-hover:text-[#1D8A99]/60 transition-colors" />

              <blockquote className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 italic">
                "{item.quote}"
              </blockquote>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-sm text-slate-800">{item.author}</h3>
                  <span className="text-xs font-semibold text-[#24A625] block">{item.role}</span>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#1D8A99]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
