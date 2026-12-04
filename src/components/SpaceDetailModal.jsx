import React, { useEffect } from 'react';
import { X, Check, ArrowRight, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function SpaceDetailModal({ space, onClose, onBookSpace }) {
  useEffect(() => {
    if (!space) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [space, onClose]);

  if (!space) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-[26px] overflow-hidden shadow-2xl border border-black/5 max-h-[92vh] flex flex-col">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close space details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#111315] shadow-sm cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[16/9] w-full bg-[#E5E7EB] shrink-0 overflow-hidden">
          <img
            src={space.image}
            alt={space.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#F4F5F6] text-[#4B5563]">
              {space.category}
            </span>
            {space.specs.map((spec) => (
              <span
                key={spec}
                className="text-[12px] text-[#6B7280] px-2.5 py-1 rounded-full border border-black/5"
              >
                {spec}
              </span>
            ))}
          </div>

          <h3 className="mt-3 text-[24px] sm:text-[28px] font-semibold text-[#111315]">
            {space.title}
          </h3>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5C646E]">
            {space.shortDesc}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {space.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F8F9] text-[13px] text-[#374151]"
              >
                <Check className="w-4 h-4 text-[#111315] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
            <a
              href={HOTEL_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#4B5563] hover:text-[#111315]"
            >
              <Phone className="w-4 h-4" />
              <span>Call {HOTEL_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => onBookSpace(space.title)}
              className="group inline-flex items-center gap-3.5 bg-[#14171A] hover:bg-[#23272D] text-white text-[13.5px] font-medium pl-5 pr-2 py-2 rounded-full transition-colors cursor-pointer"
            >
              <span>Reserve / Inquire</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#14171A] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
