import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseSection from './components/WhyChooseSection';
import SpacesSection from './components/SpacesSection';
import GallerySection from './components/GallerySection';
import DarkBannerCTA from './components/DarkBannerCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import SpaceDetailModal from './components/SpaceDetailModal';
import LightboxModal from './components/LightboxModal';
import { SPACES } from './data/hotelData';

export default function App() {
  const [spaceFilter, setSpaceFilter] = useState('Featured');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState('King Balcony Guestroom');
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openBooking = (subject = 'King Balcony Guestroom') => {
    setBookingSubject(subject);
    setSelectedSpace(null);
    setBookingOpen(true);
  };

  const handleHighlightClick = () => {
    const reception = SPACES.find((s) => s.id === 'reception-concierge');
    if (reception) setSelectedSpace(reception);
  };

  return (
    <div className="min-h-screen bg-[#F4F5F6] text-[#111315]">
      <Navbar
        onBookClick={() => openBooking()}
        onNavFilter={(cat) => setSpaceFilter(cat)}
      />

      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection
          onBookClick={() => openBooking()}
          onOpenTour={() => setLightboxIndex(0)}
          onHighlightClick={handleHighlightClick}
        />

        <WhyChooseSection />

        <SpacesSection
          activeFilter={spaceFilter}
          onFilterChange={setSpaceFilter}
          onSelectSpace={(space) => setSelectedSpace(space)}
        />

        <GallerySection onOpenLightbox={(idx) => setLightboxIndex(idx)} />

        <DarkBannerCTA onBookClick={() => openBooking()} />

        <ContactSection />

        <Footer />
      </main>

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialSpace={bookingSubject}
      />

      <SpaceDetailModal
        space={selectedSpace}
        onClose={() => setSelectedSpace(null)}
        onBookSpace={(title) => openBooking(title)}
      />

      <LightboxModal
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
