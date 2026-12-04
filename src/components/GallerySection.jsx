import React from 'react';
import { Expand, ArrowUpRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/hotelData';

export default function GallerySection({ onOpenLightbox }) {
  return (
    <section id="gallery" className="py-3">
      <div className="bg-white rounded-[28px] p-7 sm:p-11 lg:p-12 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-black/[0.03]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B929A]">
              PROPERTY GALLERY
            </p>
            <h2 className="mt-2 text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] leading-tight text-[#111315]">
              Inside Crescent The Fern Budhni
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            className="self-start sm:self-auto inline-flex items-center gap-2 text-[13px] font-medium text-[#111315] hover:text-[#4B5563] px-4 py-2 rounded-full bg-[#F4F5F6] hover:bg-[#EAECEF] transition-colors cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" />
            <span>Open Full Tour ({GALLERY_IMAGES.length} Photos)</span>
          </button>
        </div>

        {/* Clean Bento Photo Grid */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {GALLERY_IMAGES.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => onOpenLightbox(index)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#ECEEF1] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#14171A]"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5">
                <div className="flex items-center justify-between gap-2 text-white">
                  <span className="text-[13px] font-medium truncate">{item.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
