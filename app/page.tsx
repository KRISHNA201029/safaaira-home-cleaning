'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import WhyChooseUs from '@/components/WhyChooseUs';
import PricingSection from '@/components/PricingSection';
import Testimonials from '@/components/Testimonials';
import FAQSection from '@/components/FAQSection';
import BookingSection from '@/components/BookingSection';
import TrackBookingModal from '@/components/TrackBookingModal';
import SecurityInfoModal from '@/components/SecurityInfoModal';
import Footer from '@/components/Footer';
import { ServiceCategory } from '@/lib/types';
import { MANAGER_CONTACT } from '@/lib/data';
import { MessageSquare, Calendar } from 'lucide-react';

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  
  // Booking Trigger States
  const [bookingCategory, setBookingCategory] = useState<ServiceCategory>('sofa');
  const [bookingDetails, setBookingDetails] = useState('');
  const [bookingPrice, setBookingPrice] = useState(899);
  const [bookingPackageType, setBookingPackageType] = useState<'basic' | 'standard' | 'premium' | 'custom'>('standard');
  
  // Modals
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);

  const handleOpenBooking = (
    serviceCategory: string = 'sofa',
    details: string = '',
    estimatedPrice: number = 899,
    packageType: 'basic' | 'standard' | 'premium' | 'custom' = 'standard'
  ) => {
    setBookingCategory((serviceCategory as ServiceCategory) || 'sofa');
    setBookingDetails(details);
    setBookingPrice(estimatedPrice);
    setBookingPackageType(packageType);

    // Scroll smoothly to contact/booking form
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950 font-sans">
      
      {/* Navigation */}
      <Navbar
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        onOpenBooking={() => handleOpenBooking()}
        onOpenTracking={() => setTrackingModalOpen(true)}
        onOpenSecurity={() => setSecurityModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          selectedCity={selectedCity}
          onOpenBooking={handleOpenBooking}
        />

        {/* 2. Core Services Section */}
        <Services
          onOpenBooking={handleOpenBooking}
        />

        {/* 3. Interactive Before/After Split Comparison */}
        <BeforeAfter />

        {/* 4. Why Choose Us & 5-Stage Scientific System */}
        <WhyChooseUs
          onOpenBooking={() => handleOpenBooking()}
          onOpenSecurity={() => setSecurityModalOpen(true)}
        />

        {/* 5. Pricing Cards & Custom Whole-Home Estimator */}
        <PricingSection
          onOpenBooking={handleOpenBooking}
        />

        {/* 6. Customer Testimonials & Verified Reviews */}
        <Testimonials />

        {/* 7. FAQ Section */}
        <FAQSection />

        {/* 8. Contact & Secure Booking Form */}
        <BookingSection
          key={`${bookingCategory}-${bookingPrice}-${bookingPackageType}`}
          selectedCity={selectedCity}
          initialServiceCategory={bookingCategory}
          initialServiceDetails={bookingDetails}
          initialEstimatedPrice={bookingPrice}
          initialPackageType={bookingPackageType}
        />
      </main>

      {/* Floating Bottom Quick Booking Bar (Visible on mobile & desktop) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          id="floating-whatsapp-btn"
          href={MANAGER_CONTACT.whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-2xl shadow-emerald-900/30 hover:scale-110 active:scale-95 transition-all border-2 border-white"
          title={`Chat on WhatsApp (${MANAGER_CONTACT.phone})`}
        >
          <MessageSquare className="w-6 h-6" />
        </a>

        <button
          id="floating-book-btn"
          onClick={() => handleOpenBooking()}
          className="hidden sm:flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-xs font-bold shadow-2xl shadow-blue-950/40 hover:scale-105 active:scale-95 transition-all border-2 border-amber-400/60"
        >
          <Calendar className="w-4 h-4 text-amber-400" />
          <span>Book Cleaning Slot</span>
        </button>
      </div>

      {/* Modals */}
      <TrackBookingModal
        isOpen={trackingModalOpen}
        onClose={() => setTrackingModalOpen(false)}
      />

      <SecurityInfoModal
        isOpen={securityModalOpen}
        onClose={() => setSecurityModalOpen(false)}
      />

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenTracking={() => setTrackingModalOpen(true)}
        onOpenSecurity={() => setSecurityModalOpen(true)}
      />

    </div>
  );
}
