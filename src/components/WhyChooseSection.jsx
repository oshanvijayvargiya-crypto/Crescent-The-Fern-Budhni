import React from 'react';
import { BedDouble, Utensils, Briefcase, Headphones } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/hotelData';

const ICONS = {
  BedDouble,
  Utensils,
  Briefcase,
  Headphones,
};

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="py-3">
      <div className="bg-white rounded-[28px] p-7 sm:p-11 lg:p-12 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-black/[0.03]">
        {/* Header Split Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B929A]">
              {WHY_CHOOSE_US.eyebrow}
            </p>
            <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-[#111315]">
              {WHY_CHOOSE_US.heading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <p className="text-[14px] leading-relaxed text-[#5C646E] max-w-sm lg:pb-1">
            {WHY_CHOOSE_US.description}
          </p>
        </div>

        {/* 4-Card Bento Grid */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_CHOOSE_US.cards.map((card) => {
            const Icon = ICONS[card.icon] || BedDouble;
            return (
              <div
                key={card.id}
                className="bg-[#F7F8F9] hover:bg-[#F1F3F5] transition-colors rounded-2xl p-6 flex flex-col justify-between min-h-[255px] border border-black/[0.03]"
              >
                <div>
                  <div className="w-11 h-11 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-2xs text-[#111315]">
                    <Icon className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <h3 className="mt-5 text-[16.5px] font-semibold text-[#111315]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#626973]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-3">
                  <div className="text-[32px] font-medium tracking-tight text-[#111315] leading-none">
                    {card.stat}
                  </div>
                  <div className="mt-1.5 text-[12px] text-[#8B929A]">{card.statLabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
