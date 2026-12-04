import React, { useState } from 'react';
import { Phone, MapPin, Clock, CheckCircle2, Copy, Check, ArrowRight, ExternalLink } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    inquiryType: 'Room Stay',
    checkIn: '',
    guests: '2 Guests',
    notes: '',
  });

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(HOTEL_INFO.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${HOTEL_INFO.name}, ${HOTEL_INFO.address}`
  )}`;

  return (
    <section id="contact" className="py-3">
      <div className="bg-white rounded-[28px] p-7 sm:p-11 lg:p-12 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-black/[0.03]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Location & Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B929A]">
                LOCATION & DESK
              </p>
              <h2 className="mt-2.5 text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] leading-[1.15] text-[#111315]">
                Visit Crescent The Fern Budhni
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5C646E]">
                Conveniently positioned along NH 46 (Bhopal–Nagpur Highway) in Bansapur for leisure travelers, families, and corporate visitors.
              </p>

              <div className="mt-7 space-y-4">
                {/* Phone Card */}
                <div className="bg-[#F7F8F9] rounded-2xl p-4 border border-black/[0.03] flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center shrink-0 text-[#111315]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11.5px] font-medium uppercase tracking-wider text-[#8B929A]">
                        Front Desk & Reservations
                      </div>
                      <a
                        href={HOTEL_INFO.phoneHref}
                        className="text-[17px] font-semibold text-[#111315] hover:underline mt-0.5 block"
                      >
                        {HOTEL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="px-3 py-1.5 rounded-full bg-white border border-black/10 text-[12px] font-medium text-[#111315] hover:bg-[#F1F3F5] transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Address Card */}
                <div className="bg-[#F7F8F9] rounded-2xl p-4 border border-black/[0.03] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center shrink-0 text-[#111315]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[11.5px] font-medium uppercase tracking-wider text-[#8B929A]">
                      Property Address
                    </div>
                    <p className="text-[14.5px] font-medium text-[#111315] leading-snug mt-0.5">
                      {HOTEL_INFO.address}
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#4B5563] hover:text-[#111315]"
                    >
                      <span>View directions on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Check-in / Check-out */}
                <div className="bg-[#F7F8F9] rounded-2xl p-4 border border-black/[0.03] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center shrink-0 text-[#111315]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11.5px] font-medium uppercase tracking-wider text-[#8B929A]">
                      Standard Timings
                    </div>
                    <p className="text-[14px] text-[#111315] font-medium mt-0.5">
                      Check-in: {HOTEL_INFO.checkIn} · Check-out: {HOTEL_INFO.checkOut}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Frontend Sample Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F8F9] rounded-2xl p-6 sm:p-8 border border-black/[0.04] h-full flex flex-col justify-center">
              {submitted ? (
                <div className="text-center py-8 px-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="mt-4 text-[22px] font-semibold text-[#111315]">
                    Inquiry Preview Recorded
                  </h3>
                  <p className="mt-2 text-[14px] text-[#5C646E] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#111315]">{form.name}</span>. Your{' '}
                    <span className="font-medium text-[#111315]">{form.inquiryType}</span> request has been prepared in this frontend demo. For immediate assistance, please call{' '}
                    <a href={HOTEL_INFO.phoneHref} className="font-semibold text-[#111315] underline">
                      {HOTEL_INFO.phone}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        phone: '',
                        inquiryType: 'Room Stay',
                        checkIn: '',
                        guests: '2 Guests',
                        notes: '',
                      });
                    }}
                    className="mt-6 px-5 py-2.5 rounded-full bg-[#14171A] text-white text-[13.5px] font-medium hover:bg-[#23272D] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[19px] font-semibold text-[#111315]">
                      Quick Stay & Event Inquiry
                    </h3>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white text-[#6B7280] border border-black/5">
                      Sample Interactive Form
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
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
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                        Inquiry For
                      </label>
                      <select
                        value={form.inquiryType}
                        onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                        className="w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                      >
                        <option>Room Stay</option>
                        <option>Dining Table</option>
                        <option>Executive Boardroom</option>
                        <option>Group / Event</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={form.checkIn}
                        onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                        className="w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                        Guests
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] focus:outline-none focus:ring-2 focus:ring-[#14171A]"
                      >
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>3–4 Guests</option>
                        <option>5+ Guests / Group</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-[#4B5563] mb-1.5">
                      Special Requests
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Balcony hill-view preference, airport pickup, or boardroom AV requirements..."
                      className="w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#14171A] resize-none"
                    />
                  </div>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-[12px] text-[#6B7280]">
                      Instant confirmation preview · No backend required
                    </span>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3.5 bg-[#14171A] hover:bg-[#23272D] text-white text-[13.5px] font-medium pl-5 pr-2 py-2 rounded-full transition-all cursor-pointer"
                    >
                      <span>Submit Inquiry</span>
                      <span className="w-7 h-7 rounded-full bg-white text-[#14171A] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
