import React from 'react';
import { ArrowUp } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-2">
        {/* Left: Official Logo & Short Tagline */}
        <div className="flex items-center gap-5">
          <a href="#top" className="shrink-0" aria-label={HOTEL_INFO.name}>
            <img
              src="/images/logo.png"
              alt={HOTEL_INFO.name}
              className="h-12 w-auto object-contain"
            />
          </a>
          <p className="text-[12.5px] text-[#6B7280] max-w-[240px] leading-snug">
            {HOTEL_INFO.name} · {HOTEL_INFO.shortAddress}
          </p>
        </div>

        {/* Center: Copyright */}
        <div className="text-[12.5px] text-[#8B929A]">
          © {HOTEL_INFO.name}, {new Date().getFullYear()} · Tel: {HOTEL_INFO.phone}
        </div>

        {/* Right: Scroll-to-Top Circular Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-10 h-10 rounded-full bg-white border border-black/10 hover:bg-[#14171A] hover:text-white text-[#111315] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
