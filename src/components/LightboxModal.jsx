import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/hotelData';

export default function LightboxModal({ activeIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % GALLERY_IMAGES.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onClose, onNavigate]);

  if (activeIndex === null) return null;

  const current = GALLERY_IMAGES[activeIndex];

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between text-white max-w-6xl w-full mx-auto">
        <div>
          <span className="text-[12px] text-white/60 uppercase tracking-widest">
            {activeIndex + 1} / {GALLERY_IMAGES.length}
          </span>
          <h3 className="text-[17px] font-medium">{current.title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image */}
      <div className="relative max-w-5xl w-full mx-auto flex-1 flex items-center justify-center my-4">
        <button
          type="button"
          onClick={() =>
            onNavigate((activeIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
          }
          aria-label="Previous photo"
          className="absolute left-2 sm:-left-4 z-10 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <img
          src={current.src}
          alt={current.title}
          className="max-h-[68vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={() => onNavigate((activeIndex + 1) % GALLERY_IMAGES.length)}
          aria-label="Next photo"
          className="absolute right-2 sm:-right-4 z-10 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Caption & Thumbnail Strip */}
      <div className="max-w-5xl w-full mx-auto text-center">
        <p className="text-[13.5px] text-white/80 mb-3">{current.caption}</p>
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
          {GALLERY_IMAGES.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => onNavigate(idx)}
              className={`w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                idx === activeIndex ? 'border-white opacity-100 scale-105' : 'border-transparent opacity-50 hover:opacity-80'
              }`}
            >
              <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
