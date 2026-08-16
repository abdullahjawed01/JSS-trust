import React, { useState } from 'react'
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle2 } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phoneEmail: '',
    category: 'CSR Collaboration',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phoneEmail || !formData.message) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-[#F7F5EE] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1D8A99]/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Chapter 17 — Contact & Connect</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Let's Build Impact <span className="text-gradient-royal">Together</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Reach out to Jagvandan Sewa Sansthan for CSR partnerships, volunteer initiatives, emergency medical assistance, or general program inquiries.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Registered Office Box */}
            <div className="bg-white border border-[#1D8A99]/20 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1D8A99]/10 border border-[#1D8A99]/25 flex items-center justify-center text-[#1D8A99]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">Registered Office</h3>
                  <span className="text-xs text-[#1D8A99] font-semibold">Jagvandan Sewa Sansthan</span>
                </div>
              </div>

              <div className="text-xs text-slate-600 leading-relaxed space-y-1 pl-1 border-l-2 border-[#1D8A99]">
                <p><strong className="text-slate-800">Village & Post:</strong> Akhtiyarpur</p>
                <p><strong className="text-slate-800">Police Station:</strong> Bikram</p>
                <p><strong className="text-slate-800">District:</strong> Patna, Bihar – 801104, India</p>
              </div>
            </div>

            {/* Direct Phone & Email */}
            <div className="bg-white border border-[#1D8A99]/20 rounded-3xl p-6 shadow-sm space-y-4">
              
              <a 
                href="tel:+918926944444"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F5EE] border border-[#1D8A99]/15 hover:border-[#1D8A99] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1D8A99]/10 text-[#1D8A99] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block font-semibold uppercase">PHONE & AMBULANCE DISPATCH</span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-[#1D8A99] transition-colors">+91 89269 44444</span>
                  </div>
                </div>
              </a>

              <a 
                href="mailto:jsstrustindia@gmail.com"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F5EE] border border-[#1D8A99]/15 hover:border-[#1D8A99] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1D8A99]/10 text-[#1D8A99] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block font-semibold uppercase">EMAIL INQUIRIES</span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-[#1D8A99] transition-colors">jsstrustindia@gmail.com</span>
                  </div>
                </div>
              </a>

              {/* Direct WhatsApp CTA Button */}
              <a
                href="https://wa.me/918926944444?text=Hello%20JSS%20Trust,%20I%20want%20to%20know%20more%20about%20your%20initiatives."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-[#24A625] hover:bg-[#176B18] text-white font-bold text-xs shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat Instantly on WhatsApp (+91 89269 44444)</span>
              </a>

            </div>

          </div>

          {/* Right Interactive Form Box */}
          <div className="lg:col-span-7 bg-white border border-[#1D8A99]/20 rounded-3xl p-8 shadow-md">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-[#24A625] mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900">Thank You for Connecting!</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Your message has been logged with Jagvandan Sewa Sansthan management. Our team will contact you shortly regarding your inquiry.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#1D8A99] hover:bg-[#135C66] text-white text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="font-display font-bold text-xl text-slate-900">Inquiry & Partnership Form</h3>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#1D8A99]/15 text-[#1D8A99] border border-[#1D8A99]/30">
                    12AB Registered
                  </span>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#1D8A99]/25 text-slate-800 text-xs focus:border-[#1D8A99] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number or Email *</label>
                  <input
                    type="text"
                    required
                    value={formData.phoneEmail}
                    onChange={(e) => setFormData({ ...formData, phoneEmail: e.target.value })}
                    placeholder="e.g. +91 98765 43210 or email@domain.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#1D8A99]/25 text-slate-800 text-xs focus:border-[#1D8A99] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Inquiry Purpose</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#1D8A99]/25 text-slate-800 text-xs focus:border-[#1D8A99] focus:outline-none font-medium"
                  >
                    <option value="CSR Collaboration">CSR Collaboration & Corporate Partnership</option>
                    <option value="Financial Support">Program Donation & Financial Support</option>
                    <option value="Emergency Ambulance">24x7 Free Oxygen Ambulance Inquiry</option>
                    <option value="Sports Academy">Sports Shooting / Archery Academy Enrolment</option>
                    <option value="General Inquiry">General Community Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How would you like to collaborate with JSS Trust?"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#1D8A99]/25 text-slate-800 text-xs focus:border-[#1D8A99] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-4 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to JSS Management</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  )
}
