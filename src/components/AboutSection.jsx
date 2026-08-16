import React from 'react'
import { jssData } from '../data/jssData'
import { Building, Layers, CheckCircle, User } from 'lucide-react'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 pb-8 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider mb-3">
              <Building className="w-3.5 h-3.5" />
              <span>Chapter 2 & 3 — Institutional Profile</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              About Jagvandan Sewa Sansthan
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
            Founded on <strong className="text-slate-950 font-semibold">26 August 2020</strong> in memory of Late Shri Jagvandan Sharma, JSS is a registered Public Charitable Trust driven by selfless community service and grassroots development.
          </p>
        </div>

        {/* 2-Column Story & Integrated Model */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Visual Emblem / Logo Box */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-[#F7F5EE] border border-[#1D8A99]/20 p-8 shadow-md overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#1D8A99]/5 blur-3xl pointer-events-none" />
              
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-28 h-28 rounded-2xl bg-white border border-[#1D8A99]/30 p-3 shadow-sm flex items-center justify-center">
                <picture>
                  <source srcSet="/assets/logo.webp" type="image/webp" />
                  <img src="/assets/logo.png" alt="Jagvandan Sewa Sansthan (JSS Trust) Emblem" width="100" height="100" className="w-full h-full object-contain" />
                </picture>
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl text-slate-900">Jagvandan Sewa Sansthan</h3>
                  <span className="text-xs text-[#1D8A99] font-semibold uppercase tracking-wider">Registered Public Charitable Trust</span>
                </div>

                <blockquote className="italic text-xs text-slate-700 border-l-2 border-[#24A625] pl-4 py-1 text-left bg-[#24A625]/5 rounded-r-lg">
                  "Communities do not transform through charity alone. They transform through sustained commitment, collective participation and responsible leadership."
                </blockquote>

                <div className="w-full grid grid-cols-2 gap-3 text-left pt-4 border-t border-slate-200 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">TRUST REGISTRATION</span>
                    <span className="text-slate-800 font-bold">Public Charitable Trust</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">ESTABLISHED</span>
                    <span className="text-slate-800 font-bold">26 August 2020</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">HEADQUARTERS</span>
                    <span className="text-slate-800 font-bold">Akhtiyarpur, Patna</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">COMPLIANCE</span>
                    <span className="text-[#24A625] font-bold">12AB Registered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Text Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D8A99]/10 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase">
              <Layers className="w-3.5 h-3.5" />
              <span>Integrated Rural Development Model</span>
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Why We Are Different: Beyond One-Time Welfare
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed">
              Unlike single-sector NGOs, Jagvandan Sewa Sansthan adopts an <strong className="text-[#1D8A99] font-semibold">Integrated Rural Development Model</strong>. We recognize that rural healthcare, education, clean water, sports opportunity, and citizen rights are interconnected.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-4 p-4 rounded-2xl bg-[#F7F5EE]/70 border border-[#1D8A99]/15">
                <CheckCircle className="w-5 h-5 text-[#24A625] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 mb-1">Grassroots Physical Presence</h4>
                  <p className="text-xs text-slate-500">Operating year-round in 16 villages with 6 full-time staff and local volunteer networks.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-[#F7F5EE]/70 border border-[#1D8A99]/15">
                <CheckCircle className="w-5 h-5 text-[#24A625] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 mb-1">Zero Administrative Leakage</h4>
                  <p className="text-xs text-slate-500">100% of donor & CSR contributions go directly to program deployment with regular progress reports.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-[#F7F5EE]/70 border border-[#1D8A99]/15">
                <CheckCircle className="w-5 h-5 text-[#24A625] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 mb-1">World-Class Infrastructure in Villages</h4>
                  <p className="text-xs text-slate-500">Bringing national-standard sports shooting ranges and oxygen-fitted ambulances directly to rural Patna.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Leadership & Trustees Section */}
        <div className="pt-12 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D8A99] mb-2 block">
              Chapter 3 — Institutional Leadership
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Board of Trustees & Leadership
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {jssData.trustInfo.leadership.map((leader, i) => (
              <div
                key={i}
                className="bg-[#F7F5EE] p-6 rounded-3xl border border-[#1D8A99]/15 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-[#1D8A99]/30 transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1D8A99]/10 border border-[#1D8A99]/25 flex items-center justify-center text-[#1D8A99]">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-slate-900">{leader.name}</h4>
                    <span className="text-xs font-bold text-[#24A625] block">{leader.title}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {leader.bio}
                </p>

                <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500">
                  <span className="font-semibold text-[#1D8A99]">Focus: </span>{leader.role}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
