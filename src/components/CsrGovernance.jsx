import React from 'react'
import { ShieldCheck, FileCheck, Download, CheckCircle } from 'lucide-react'

export default function CsrGovernance({ onOpenCsrModal }) {
  return (
    <section id="csr" className="py-24 bg-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#1D8A99]/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/10 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Chapter 10 & 16 — Institutional Governance & Compliance</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Partnering For <span className="text-gradient-royal">Greater Rural Impact</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Jagvandan Sewa Sansthan welcomes Corporate Social Responsibility (CSR) partnerships, philanthropic institutions, and individual donors under a fully compliant, transparent, and audited framework.
          </p>
        </div>

        {/* 2-Column CSR & Compliance Breakdown */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Left 12AB Legal Compliance Box */}
          <div className="lg:col-span-6 bg-[#F7F5EE] border border-[#1D8A99]/20 rounded-3xl p-8 shadow-sm relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#1D8A99]/10 border border-[#1D8A99]/25 flex items-center justify-center text-[#1D8A99]">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900">Trust Governance</h3>
                  <span className="text-xs text-[#24A625] font-semibold">Fully Registered & Audited</span>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#24A625] text-xs font-bold border border-emerald-300">
                COMPLIANT
              </span>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 mb-8">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#1D8A99]/15">
                <CheckCircle className="w-4 h-4 text-[#24A625] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 block">Registered Public Charitable Trust Deed</span>
                  Executed and registered under Indian Trust Laws on 26 August 2020.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#1D8A99]/15">
                <CheckCircle className="w-4 h-4 text-[#24A625] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 block">12AB Income Tax Registration</span>
                  Recognized charitable institution status with perpetual exemption validity.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#1D8A99]/15">
                <CheckCircle className="w-4 h-4 text-[#24A625] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 block">Annual Audited Financial Reports</span>
                  Strict financial accountability with yearly audits and statutory filings.
                </div>
              </div>
            </div>

            <button
              onClick={onOpenCsrModal}
              className="btn-primary w-full py-3.5 text-slate-950 font-extrabold"
            >
              <Download className="w-4 h-4" />
              <span>Download Master CSR Proposal & Registration Info</span>
            </button>
          </div>

          {/* Right Why Partner Card */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display font-bold text-2xl text-slate-900">
              Why Corporate CSR Partners Choose JSS
            </h3>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F7F5EE] border border-[#1D8A99]/20">
                <h4 className="text-sm font-bold text-slate-800 mb-1">Direct Grassroots Execution</h4>
                <p className="text-xs text-slate-600">No intermediaries. Our 6 full-time staff and local volunteer network manage projects directly in 16 villages.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F5EE] border border-[#1D8A99]/20">
                <h4 className="text-sm font-bold text-slate-800 mb-1">Measurable SDG Reporting</h4>
                <p className="text-xs text-slate-600">Quarterly progress reports, geotagged photos, and verified beneficiary documentation provided for every CSR project.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F5EE] border border-[#1D8A99]/20">
                <h4 className="text-sm font-bold text-slate-800 mb-1">Co-Branded Infrastructure Projects</h4>
                <p className="text-xs text-slate-600">Corporate logos and partnership dedication plaques on bio-toilets, hand pumps, and sports equipment.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
