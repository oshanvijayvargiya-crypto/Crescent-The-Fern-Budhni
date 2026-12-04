import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function BookingModal({ isOpen, onClose, initialSpace }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    guestName: '',
    phone: '',
    space: initialSpace || 'King Balcony Guestroom',
    checkIn: '',
    checkOut: '',
    guests: '2 Adults',
  });

  useEffect(() => {
    if (initialSpace) {
      setForm((prev) => ({ ...prev, space: initialSpace }));
    }
  }, [initialSpace]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.guestName.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl border border-black/5 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F4F5F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#111315] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="mt-4 text-[22px] font-semibold text-[#111315]">
              Reservation Request Ready
            </h3>
            <p className="mt-2 text-[14px] text-[#5C646E] leading-relaxed">
              Thank you, <span className="font-semibold text-[#111315]">{form.guestName}</span>. Your sample request for{' '}
              <span className="font-semibold text-[#111315]">{form.space}</span> has been captured.
            </p>
            <div className="mt-5 p-4 rounded-2xl bg-[#F7F8F9] text-left text-[13px] text-[#4B5563] space-y-1.5">
              <div className="flex items-center gap-2 font-medium text-[#111315]">
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Front Desk: {HOTEL_INFO.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>{HOTEL_INFO.address}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full py-3 rounded-full bg-[#14171A] text-white text-[14px] font-medium hover:bg-[#23272D] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B929A]">
              RESERVATION REQUEST
            </p>
            <h3 className="mt-1.5 text-[24px] font-semibold text-[#111315]">
              {HOTEL_INFO.name}
            </h3>
            <p className="mt-1 text-[13px] text-[#626973]">
              No payment required · Instant sample preview or call{' '}
              <a href={HOTEL_INFO.phoneHref} className="font-semibold text-[#111315] underline">
                {HOTEL_INFO.phone}
              </a>
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                  Select Experience / Room
                </label>
                <select
                  value={form.space}
                  onChange={(e) => setForm({ ...form, space: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F8F9] border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                >
                  <option>King Balcony Guestroom</option>
                  <option>Signature Dining Room (Table)</option>
                  <option>Executive Boardroom</option>
                  <option>Group / Corporate Stay</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full rounded-xl bg-[#F7F8F9] border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Mobile Number"
                    className="w-full rounded-xl bg-[#F7F8F9] border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Check-In</span>
                  </label>
                  <input
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                    className="w-full rounded-xl bg-[#F7F8F9] border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Check-Out</span>
                  </label>
                  <input
                    type="date"
                    value={form.checkOut}
                    onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                    className="w-full rounded-xl bg-[#F7F8F9] border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                  Guests
                </label>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F8F9] border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                >
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>2 Adults, 1 Child</option>
                  <option>Corporate Group (6+)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-2 group inline-flex items-center justify-center gap-3 bg-[#14171A] hover:bg-[#23272D] text-white text-[14px] font-medium py-3 px-6 rounded-full transition-colors cursor-pointer"
              >
                <span>Confirm Sample Request</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
