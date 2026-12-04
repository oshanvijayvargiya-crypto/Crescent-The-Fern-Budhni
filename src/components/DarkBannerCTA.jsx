import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function DarkBannerCTA({ onBookClick }) {
  return (
    <section className="py-3">
      <div className="relative rounded-[28px] overflow-hidden bg-[#121518] text-white min-h-[290px] sm:min-h-[320px] flex items-center shadow-[0_12px_36px_rgba(17,19,21,0.12)]">
        {/* Right Atmospheric Hotel Image */}
        <img
          src="/images/lobby-lounge.jpg"
          alt="Crescent The Fern Budhni Grand Atrium"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
          loading="lazy"
        />

        {/* Smooth Dark Editorial Gradient Overlay (mirrors reference bottom banner) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #111316 0%, rgba(17,19,22,0.96) 38%, rgba(17,19,22,0.70) 68%, rgba(17,19,22,0.28) 100%)',
          }}
        />

        <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-xl">
          <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.16] text-white">
            Plan your perfect stay —
            <span className="block">effortlessly and in comfort</span>
          </h2>

          <p className="mt-4 text-[14px] sm:text-[15px] leading-relaxed text-white/75 max-w-md">
            Leave a reservation request and our hospitality desk will prepare a tailored stay, dining table, or boardroom setup for you.
          </p>

          <button
            type="button"
            onClick={onBookClick}
            className="mt-7 group inline-flex items-center gap-4 bg-white hover:bg-[#F3F4F6] text-[#111315] text-[14px] font-medium pl-6 pr-2 py-2 rounded-full transition-all cursor-pointer shadow-sm"
          >
            <span>Request Reservation</span>
            <span className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
