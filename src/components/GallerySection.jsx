import React, { useState, useEffect } from 'react'
import { jssData } from '../data/jssData'
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null)

  const categories = [
    'All',
    'Healthcare & Emergency',
    'Sports Excellence',
    'Water & Sanitation',
    'Education & Citizen Services',
    'Community Infrastructure',
    'Environmental Sustainability'
  ]

  const filteredWorks = activeCategory === 'All'
    ? jssData.worksGallery
    : jssData.worksGallery.filter(w => w.category === activeCategory)

  const openLightbox = (index) => {
    setActiveLightboxIndex(index)
  }

  const closeLightbox = () => {
    setActiveLightboxIndex(null)
  }

  const prevImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev === 0 ? filteredWorks.length - 1 : prev - 1))
    }
  }

  const nextImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev === filteredWorks.length - 1 ? 0 : prev + 1))
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeLightboxIndex === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'ArrowRight') nextImage()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeLightboxIndex, filteredWorks.length])

  const getWebpFilename = (filename) => {
    return filename.replace(/\.(jpg|jpeg|png|JPG)$/i, '.webp')
  }

  return (
    <section id="gallery" className="py-24 bg-[#F7F5EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D8A99]/15 border border-[#1D8A99]/30 text-[#1D8A99] text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>Chapter 15 — Verified Proof of Work</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              Our Works & Ground <span className="text-gradient-royal">Portfolio (40 Photos)</span>
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed">
            Every photo represents authentic ground initiatives across 16 villages in Patna, Bihar. Click any image for full-screen inspection.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const count = cat === 'All'
              ? jssData.worksGallery.length
              : jssData.worksGallery.filter(w => w.category === cat).length
            const isSelected = activeCategory === cat

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#1D8A99] text-white shadow-sm ring-1 ring-[#1D8A99]/20'
                    : 'bg-white text-slate-600 hover:text-[#1D8A99] border border-slate-200 hover:border-[#1D8A99]/40'
                }`}
                aria-pressed={isSelected}
              >
                {cat} ({count})
              </button>
            )
          })}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredWorks.map((work, idx) => (
            <div
              key={work.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#1D8A99]/20 cursor-pointer shadow-sm hover:border-[#1D8A99]/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-black relative">
                <picture>
                  <source srcSet={`/assets/works/${getWebpFilename(work.file)}`} type="image/webp" />
                  <img
                    src={`/assets/works/${work.file}`}
                    alt={work.title}
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="300"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </picture>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#142224] via-black/10 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* Top Category Tag */}
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 border border-[#1D8A99]/20 text-[10px] font-bold text-[#1D8A99]">
                  {work.category}
                </div>

                {/* Hover Maximize Icon */}
                <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Title & Short Description */}
              <div className="p-4 bg-white border-t border-[#1D8A99]/10">
                <h3 className="font-display font-bold text-sm text-slate-800 line-clamp-1 mb-1 group-hover:text-[#1D8A99] transition-colors">
                  {work.title}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {work.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Screen Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview Lightbox"
        >
          
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-[#142224] border border-[#1D8A99]/40 text-slate-300 hover:text-white"
            aria-label="Close Lightbox Preview"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#142224]/85 border border-[#1D8A99]/40 text-slate-200 hover:text-white"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#142224]/85 border border-[#1D8A99]/40 text-slate-200 hover:text-white"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="relative max-h-[70vh] rounded-2xl overflow-hidden border border-[#1D8A99]/30 shadow-2xl mb-6 bg-black">
              <picture>
                <source srcSet={`/assets/works/${getWebpFilename(filteredWorks[activeLightboxIndex].file)}`} type="image/webp" />
                <img
                  src={`/assets/works/${filteredWorks[activeLightboxIndex].file}`}
                  alt={filteredWorks[activeLightboxIndex].title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </picture>
            </div>

            <div className="text-center max-w-2xl px-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#1D8A99]/20 text-[#E8F3F5] text-xs font-bold uppercase tracking-wider mb-2">
                {filteredWorks[activeLightboxIndex].category} • {activeLightboxIndex + 1} of {filteredWorks.length}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
                {filteredWorks[activeLightboxIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {filteredWorks[activeLightboxIndex].desc}
              </p>
            </div>
          </div>

        </div>
      )}

    </section>
  )
}
