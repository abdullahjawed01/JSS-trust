import React from 'react'
import { ShieldCheck, ArrowUp } from 'lucide-react'

export default function Footer({ setActiveSection }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollTo = (id) => {
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#142224] border-t border-[#1D8A99]/20 text-slate-300 text-xs relative pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#1D8A99]/35 p-1 flex items-center justify-center">
                <picture>
                  <source srcSet="/assets/logo.webp" type="image/webp" />
                  <img src="/assets/logo.png" alt="Jagvandan Sewa Sansthan (JSS Trust) Logo" width="40" height="40" className="w-full h-full object-contain" />
                </picture>
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-white">Jagvandan Sewa Sansthan</h3>
                <span className="text-[11px] text-[#F2CD93] font-semibold">Registered Public Charitable Trust</span>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed text-xs max-w-sm">
              Dedicated to rural healthcare, free 24x7 oxygen ambulance, sports shooting & archery excellence, clean water, bio-toilets, and citizen empowerment across 16 villages in Bikram, Patna, Bihar.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#24A625]/20 border border-[#24A625]/40 text-[#E9F6E9] font-semibold text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#24A625]" />
              <span>12AB Registered Charitable Trust</span>
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollTo('about')} className="hover:text-[#F2CD93] transition-colors">About JSS Trust</button></li>
              <li><button onClick={() => scrollTo('pillars')} className="hover:text-[#F2CD93] transition-colors">6 Core Pillars</button></li>
              <li><button onClick={() => scrollTo('sports')} className="hover:text-[#F2CD93] transition-colors">Sports Excellence</button></li>
              <li><button onClick={() => scrollTo('gallery')} className="hover:text-[#F2CD93] transition-colors">Visual Gallery (40 Photos)</button></li>
              <li><button onClick={() => scrollTo('csr')} className="hover:text-[#F2CD93] transition-colors">CSR Partnerships</button></li>
              <li><button onClick={() => scrollTo('contact')} className="hover:text-[#F2CD93] transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Col 4: Key Pillars */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-wider">Development Pillars</h4>
            <ul className="space-y-2 text-slate-300">
              <li>24x7 Free Oxygen Ambulance</li>
              <li>700+ Cataract Surgeries</li>
              <li>Shooting & Archery Academy</li>
              <li>Deep Hand Pumps & Bio-Toilets</li>
              <li>Citizen Form Facilitation</li>
              <li>Mass Tree Plantation</li>
            </ul>
          </div>

          {/* Col 5: Registered Address */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-wider">Registered Office</h4>
            <div className="space-y-2 text-slate-300 text-xs">
              <p className="text-[#F7F5EE] font-bold">Jagvandan Sewa Sansthan</p>
              <p>Village & Post – Akhtiyarpur</p>
              <p>Police Station – Bikram</p>
              <p>District – Patna, Bihar – 801104</p>
              <p className="pt-2"><strong className="text-white">Phone:</strong> +91 89269 44444</p>
              <p><strong className="text-white">Email:</strong> jsstrustindia@gmail.com</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1D8A99]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} Jagvandan Sewa Sansthan (JSS Trust). All Rights Reserved.</p>
          
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-300 hover:text-[#F2CD93] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
