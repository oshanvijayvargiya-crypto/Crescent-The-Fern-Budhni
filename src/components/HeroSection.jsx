import React from 'react';
import { ArrowRight, Play, MapPin } from 'lucide-react';
import { HERO_DATA, HOTEL_INFO } from '../data/hotelData';

export default function HeroSection({ onBookClick, onOpenTour, onHighlightClick }) {
  return (
    <section id="top" className="pt-2 pb-5">
      <div className="relative rounded-[28px] overflow-hidden min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] bg-[#DCE3EA] shadow-[0_8px_30px_rgba(17,19,21,0.06)] flex flex-col justify-between">
        {/* Background Hotel Exterior Photo */}
        <img
          src={HERO_DATA.heroImage}
          alt={HOTEL_INFO.name}
          className="absolute inset-0 w-full h-full object-cover object-right sm:object-center"
        />

        {/* Editorial Atmospheric Light Overlay (mirrors reference left-bright gradient) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, rgba(244,246,248,0.96) 0%, rgba(244,246,248,0.90) 34%, rgba(244,246,248,0.52) 56%, rgba(244,246,248,0.08) 78%, rgba(244,246,248,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28 pointer-events-none sm:hidden"
          style={{
            background: 'linear-gradient(180deg, rgba(244,246,248,0.92) 0%, rgba(244,246,248,0) 100%)',
          }}
        />

        {/* Top / Main Content */}
        <div className="relative z-10 p-7 sm:p-11 lg:p-14 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 backdrop-blur-xs border border-black/5 text-[11.5px] font-medium text-[#374151] mb-5">
            <MapPin className="w-3.5 h-3.5 text-[#111315]" />
            <span>{HOTEL_INFO.shortAddress}</span>
          </div>

          <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium tracking-[-0.025em] leading-[1.08] text-[#111315]">
            {HERO_DATA.headline.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#3F4752] max-w-md">
            {HERO_DATA.subheadline}
          </p>

          {/* CTA Row */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex items-center gap-4 bg-[#14171A] hover:bg-[#23272D] text-white text-[14px] font-medium pl-6 pr-2 py-2 rounded-full transition-all cursor-pointer shadow-sm"
            >
              <span>{HERO_DATA.primaryCta}</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#14171A] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenTour}
              className="group inline-flex items-center gap-3 text-[14px] font-medium text-[#111315] hover:text-[#374151] transition-colors cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-white/90 border border-black/10 shadow-xs flex items-center justify-center group-hover:scale-105 transition-transform">
                <Play className="w-4 h-4 fill-[#111315] text-[#111315] ml-0.5" />
              </span>
              <span>{HERO_DATA.secondaryCta}</span>
            </button>
          </div>
        </div>

        {/* Bottom-Left Floating Frosted Glass Card (matching reference) */}
        <div className="relative z-10 px-7 pb-7 sm:px-11 sm:pb-10 lg:px-14 lg:pb-12">
          <button
            type="button"
            onClick={onHighlightClick}
            className="group text-left backdrop-blur-md bg-[#181C20]/65 hover:bg-[#181C20]/80 border border-white/20 rounded-2xl p-2.5 pr-5 flex items-center gap-3.5 max-w-[310px] text-white transition-all cursor-pointer shadow-lg"
          >
            <img
              src={HERO_DATA.highlightCard.image}
              alt="Hotel Reception"
              className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/10"
            />
            <div className="flex flex-col justify-between min-w-0">
              <p className="text-[13px] font-medium leading-snug text-white/95">
                {HERO_DATA.highlightCard.title}
              </p>
              <span className="mt-2 inline-flex items-center gap-2 text-[11.5px] text-white/75 group-hover:text-white transition-colors">
                <span>{HERO_DATA.highlightCard.linkLabel}</span>
                <span className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
