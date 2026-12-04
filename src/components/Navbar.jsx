import React, { useState } from 'react';
import { ArrowRight, Menu, X, Phone } from 'lucide-react';
import { HOTEL_INFO, NAV_LINKS } from '../data/hotelData';

export default function Navbar({ onBookClick, onNavFilter }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, link) => {
    setMobileOpen(false);
    if (link.filter && onNavFilter) {
      onNavFilter(link.filter);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F5F6]/90 backdrop-blur-md border-b border-black/[0.04]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-[82px] flex items-center justify-between gap-4">
        {/* Official Hotel Logo */}
        <a href="#top" className="flex items-center group shrink-0" aria-label={HOTEL_INFO.name}>
          <img
            src="/images/logo.png"
            alt={HOTEL_INFO.name}
            className="h-12 sm:h-[54px] w-auto object-contain"
          />
        </a>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="text-[13.5px] font-medium text-[#4B5563] hover:text-[#111315] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={HOTEL_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4B5563] hover:text-[#111315] px-3 py-2 rounded-full transition-colors"
            title="Call Front Desk"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{HOTEL_INFO.phone}</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-3 bg-[#14171A] hover:bg-[#23272D] text-white text-[13.5px] font-medium pl-5 pr-1.5 py-1.5 rounded-full transition-all cursor-pointer shadow-xs"
          >
            <span>Book a Stay</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#14171A] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#111315] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-black/5 px-6 py-5 shadow-lg">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="py-2 text-[15px] font-medium text-[#111315] border-b border-black/[0.04] last:border-none"
              >
                {link.label}
              </a>
            ))}
            <a
              href={HOTEL_INFO.phoneHref}
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#4B5563]"
            >
              <Phone className="w-4 h-4" />
              {HOTEL_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
