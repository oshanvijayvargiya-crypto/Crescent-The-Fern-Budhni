import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SPACES } from '../data/hotelData';

const CATEGORIES = ['Featured', 'All', 'Stays', 'Dining', 'Events', 'Spaces', 'Wellness'];

export default function SpacesSection({ activeFilter, onFilterChange, onSelectSpace }) {
  const visibleSpaces =
    activeFilter === 'Featured'
      ? SPACES.slice(0, 3)
      : activeFilter === 'All'
      ? SPACES
      : SPACES.filter((s) => s.category === activeFilter);

  const isExpanded = activeFilter !== 'Featured';

  return (
    <section id="spaces" className="py-3">
      <div className="bg-white rounded-[28px] p-7 sm:p-11 lg:p-12 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-black/[0.03]">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B929A]">
              SIGNATURE SPACES
            </p>
            <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-[#111315]">
              Spaces where your
              <span className="block">memorable stay begins</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onFilterChange(isExpanded ? 'Featured' : 'All')}
            className="self-start md:self-auto group inline-flex items-center gap-3 rounded-full border border-[#E2E5E9] bg-white hover:bg-[#F7F8F9] px-5 py-2.5 text-[13.5px] font-medium text-[#111315] transition-colors cursor-pointer"
          >
            <span>{isExpanded ? 'Show top 3 spaces' : 'View all spaces'}</span>
            <span className="w-7 h-7 rounded-full border border-[#E2E5E9] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onFilterChange(cat)}
                className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#14171A] text-white'
                    : 'bg-[#F4F5F6] text-[#5C646E] hover:bg-[#E9ECEF] hover:text-[#111315]'
                }`}
              >
                {cat === 'Featured' ? 'Signature 3' : cat}
              </button>
            );
          })}
        </div>

        {/* 3-Column Card Grid */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleSpaces.map((space) => (
            <div
              key={space.id}
              onClick={() => onSelectSpace(space)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectSpace(space)}
              className="group bg-[#F7F8F9] hover:bg-[#F1F3F5] rounded-2xl p-3.5 transition-all cursor-pointer border border-black/[0.03] flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E5E7EB]">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <div className="pt-4 px-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[17px] font-semibold text-[#111315]">
                      {space.title}
                    </h3>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white text-[#5C646E] border border-black/5">
                      {space.category}
                    </span>
                  </div>

                  <p className="mt-2 text-[12.5px] text-[#7B838D] flex flex-wrap items-center gap-x-2 gap-y-1">
                    {space.specs.map((spec, idx) => (
                      <React.Fragment key={spec}>
                        <span>{spec}</span>
                        {idx < space.specs.length - 1 && (
                          <span className="text-[#C2C7CE]">•</span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 px-1.5 pb-1 flex items-center justify-between border-t border-black/[0.05]">
                <span className="text-[13px] font-medium text-[#111315]">
                  Explore space
                </span>
                <span className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#111315] group-hover:bg-[#14171A] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
