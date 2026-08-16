import React, { useEffect } from 'react'
import { X, ShieldCheck, Phone, Mail } from 'lucide-react'

export default function CsrModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csr-modal-title"
    >
      <div className="bg-white border border-[#1D8A99]/20 rounded-3xl max-w-3xl w-full p-6 sm:p-8 relative shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-[#F7F5EE] border border-[#1D8A99]/15 text-slate-500 hover:text-[#1D8A99]"
          aria-label="Close CSR Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#1D8A99]/10 border border-[#1D8A99]/25 flex items-center justify-center text-[#1D8A99]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1D8A99]">12AB Registered Trust</span>
            <h3 id="csr-modal-title" className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              CSR Partnerships & Donations
            </h3>
          </div>
        </div>

        {/* Proposal Summary Text */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 border-t border-slate-200 pt-4 leading-relaxed">
          <p>
            <strong className="text-slate-800">Jagvandan Sewa Sansthan (JSS)</strong> is registered as a Public Charitable Trust in Patna, Bihar (Founded 26 August 2020) and is dedicated to grassroots development and sports excellence.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 text-xs bg-[#F7F5EE] p-4 rounded-2xl border border-[#1D8A99]/15">
            <div>
              <span className="text-slate-500 block text-[10px]">TRUST REGISTRATION</span>
              <span className="text-slate-800 font-bold">Public Charitable Trust</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">INCOME TAX STATUS</span>
              <span className="text-[#24A625] font-bold">12AB Registered</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">HEADQUARTERS</span>
              <span className="text-slate-800 font-bold">Akhtiyarpur, Bikram, Patna</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">PRIMARY SECTORS</span>
              <span className="text-slate-800 font-bold">Healthcare, Sports, Water, Edu</span>
            </div>
          </div>

          <h4 className="font-bold text-slate-900 text-sm pt-2">Donation & Partnership Process:</h4>
          <ol className="list-decimal pl-4 space-y-2 text-xs text-slate-600">
            <li>Contact our team or send an email requesting bank transfer details for JSS Trust.</li>
            <li>Make a direct contribution via Bank Transfer, Cheque, or DD.</li>
            <li>Receive a contribution receipt and a detailed project impact deployment report.</li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
          <a
            href="tel:+918926944444"
            className="flex-1 btn-primary py-3"
          >
            <Phone className="w-4 h-4" />
            <span>Call CSR Desk: +91 89269 44444</span>
          </a>

          <a
            href="mailto:jsstrustindia@gmail.com?subject=CSR%20Partnership%20Proposal%20Request"
            className="flex-1 btn-secondary py-3"
          >
            <Mail className="w-4 h-4 text-white" />
            <span>Request Full CSR Master Deck</span>
          </a>
        </div>

      </div>
    </div>
  )
}
