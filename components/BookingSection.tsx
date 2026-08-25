'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Clock,
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
  Lock,
  ArrowRight,
  User,
  Mail,
  Home,
  FileText,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { CITIES_SERVICED, MANAGER_CONTACT } from '@/lib/data';
import { BookingSubmission, ServiceCategory } from '@/lib/types';

interface BookingSectionProps {
  selectedCity: string;
  initialServiceCategory?: ServiceCategory;
  initialServiceDetails?: string;
  initialEstimatedPrice?: number;
  initialPackageType?: 'basic' | 'standard' | 'premium' | 'custom';
  onBookingSuccess?: (booking: BookingSubmission) => void;
}

export default function BookingSection({
  selectedCity,
  initialServiceCategory = 'sofa',
  initialServiceDetails,
  initialEstimatedPrice = 899,
  initialPackageType = 'standard',
  onBookingSuccess,
}: BookingSectionProps) {
  // Form States
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState(selectedCity || 'Mumbai');
  const [service, setService] = useState<ServiceCategory | 'custom'>(initialServiceCategory);
  const [serviceDetails, setServiceDetails] = useState(initialServiceDetails || '');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('10:00 AM - 01:00 PM');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [packageType, setPackageType] = useState(initialPackageType);
  const [estimatedAmount, setEstimatedAmount] = useState(initialEstimatedPrice);

  // Honeypot Bot Trap (Must remain empty for real humans)
  const [honeypot, setHoneypot] = useState('');

  // UI / Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingSubmission | null>(null);
  const [whatsappReceiptUrl, setWhatsappReceiptUrl] = useState('');
  const [copiedId, setCopiedId] = useState(false);

  // Client Validation
  const validateClientForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const cleanPhone = phone.replace(/\D/g, '');
    const normalizedPhone = cleanPhone.length === 12 && cleanPhone.startsWith('91')
      ? cleanPhone.slice(2)
      : cleanPhone;

    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number (starts with 6-9).';
    }

    if (pincode && !/^[1-9][0-9]{5}$/.test(pincode.replace(/\D/g, ''))) {
      errors.pincode = 'Please enter a valid 6-digit postal pincode.';
    }

    if (!address.trim() || address.trim().length < 6) {
      errors.address = 'Please enter complete flat/house number, building, and street.';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    // Prevent duplicate spam clicking
    if (isSubmitting) return;

    if (!validateClientForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName,
        phone,
        email: email || undefined,
        address,
        pincode: pincode || '400001',
        city,
        service,
        serviceDetails: serviceDetails || `${service.toUpperCase()} Deep Sanitization`,
        preferredDate,
        preferredTimeSlot,
        specialInstructions,
        packageType,
        estimatedAmount,
        honeypot, // If bot filled this, server blocks it
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setServerError(data.error || 'Failed to submit booking. Please try again.');
        setIsSubmitting(false);
        return;
      }

      // Success
      setConfirmedBooking(data.booking);
      setWhatsappReceiptUrl(data.whatsappUrl);
      if (onBookingSuccess) {
        onBookingSuccess(data.booking);
      }

      // Fire celebratory confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0B1E3D', '#D4AF37', '#10B981', '#3B82F6'],
        });
      } catch (err) {
        // Safe fallback if confetti isn't supported
      }

    } catch (err) {
      console.error('Booking submission error:', err);
      setServerError('Network error while securing slot. Please check your connection or use WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyBookingId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2500);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1E3D] text-xs font-bold uppercase tracking-wider mb-3 border border-blue-200">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            256-Bit Encrypted & Verified Booking
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D] tracking-tight">
            Schedule Your Fabric Spa or Get Free Inspection
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Select your preferred time window. Pay online or cash after full job completion & satisfaction.
          </p>
        </div>

        {/* Confirmed State Overlay / Confirmation Card */}
        {confirmedBooking ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-500 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="text-center space-y-3 pb-6 border-b border-slate-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Booking Confirmed & Master Tech Assigned
              </span>
              <h3 className="text-2xl font-black text-[#0B1E3D]">
                Thank You, {confirmedBooking.fullName}!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Your fabric sanitization slot has been reserved. A confirmation SMS with tracking link has been dispatched to {confirmedBooking.phone}.
              </p>
            </div>

            {/* Booking Details Ticket */}
            <div className="my-6 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500 font-semibold">Booking ID:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-[#0B1E3D] text-sm bg-white px-2 py-0.5 rounded border border-slate-200">
                    {confirmedBooking.id}
                  </span>
                  <button
                    onClick={() => copyBookingId(confirmedBooking.id!)}
                    className="p-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors"
                    title="Copy Booking ID"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  {copiedId && <span className="text-[10px] text-emerald-600 font-bold">Copied!</span>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 py-1">
                <div>
                  <span className="text-slate-500 block">Assigned Master Tech:</span>
                  <strong className="text-slate-900">{confirmedBooking.technicianName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Service Security OTP:</span>
                  <strong className="text-emerald-700 font-mono text-sm bg-emerald-50 px-1.5 py-0.5 rounded">
                    {confirmedBooking.otp}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 py-1">
                <div>
                  <span className="text-slate-500 block">Scheduled Date & Slot:</span>
                  <strong className="text-slate-900">{confirmedBooking.preferredDate} ({confirmedBooking.preferredTimeSlot})</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Estimated Amount:</span>
                  <strong className="text-[#0B1E3D] text-sm font-black">₹{confirmedBooking.estimatedAmount}</strong>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block">Address:</span>
                <span className="text-slate-800">{confirmedBooking.address}, {confirmedBooking.city} - {confirmedBooking.pincode}</span>
              </div>
            </div>

            {/* Next Steps Buttons */}
            <div className="space-y-3">
              {whatsappReceiptUrl && (
                <a
                  href={whatsappReceiptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Booking Details to My WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              <button
                onClick={() => setConfirmedBooking(null)}
                className="w-full py-3 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
              >
                Book Another Service
              </button>
            </div>
          </div>
        ) : (
          /* Main 2-Column Contact & Booking Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Contact Hotline & Direct Reach */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0B1E3D] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
                      Direct Support & Instant Booking
                    </span>
                    <h3 className="text-2xl font-black text-white">
                      Need Same-Day Dispatch?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      Our customer experience managers and dispatch hubs are active 7 days a week from 8:00 AM to 9:00 PM.
                    </p>
                  </div>

                  {/* Hotline Link */}
                  <a
                    id="contact-call-direct"
                    href={MANAGER_CONTACT.telUrl}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 font-bold group-hover:scale-105 transition-transform">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-300 block">Manager Helpline</span>
                      <strong className="text-lg font-black text-white">{MANAGER_CONTACT.formattedPhone}</strong>
                    </div>
                  </a>

                  {/* WhatsApp Direct Link */}
                  <a
                    id="contact-whatsapp-direct"
                    href={MANAGER_CONTACT.whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-emerald-300 block">Manager WhatsApp Direct</span>
                      <strong className="text-base font-bold text-white">Direct Chat: {MANAGER_CONTACT.phone}</strong>
                    </div>
                  </a>

                  {/* Guarantees list */}
                  <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Zero cancellation or rescheduling fees</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Police background-verified technicians</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Payment collected ONLY after job satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Badge Box */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">Safe & Private Data Guarantee</strong>
                  <span>Your address and contact info are strictly encrypted and shared only with your assigned technician on the day of service.</span>
                </div>
              </div>
            </div>

            {/* Right Secure Booking Form */}
            <div className="lg:col-span-7">
              <form
                id="safaaira-booking-form"
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/90 shadow-xl space-y-5"
                noValidate
              >
                {/* Honeypot Spam Traps (Completely hidden from humans, catches bots) */}
                <div style={{ display: 'none', position: 'absolute', left: '-9999px' }} aria-hidden="true">
                  <input
                    type="text"
                    name="bot_catch"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    autoComplete="off"
                  />
                  <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
                </div>

                {/* Server Error Notice */}
                {serverError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-name-input"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 ${
                          clientErrors.fullName
                            ? 'border-red-500 focus:ring-red-300'
                            : 'border-slate-300 focus:ring-[#0B1E3D]'
                        }`}
                      />
                    </div>
                    {clientErrors.fullName && (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{clientErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-phone-input"
                        type="tel"
                        required
                        maxLength={15}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 ${
                          clientErrors.phone
                            ? 'border-red-500 focus:ring-red-300'
                            : 'border-slate-300 focus:ring-[#0B1E3D]'
                        }`}
                      />
                    </div>
                    {clientErrors.phone && (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{clientErrors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Service & Package Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Primary Service Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="booking-service-select"
                      value={service}
                      onChange={(e) => setService(e.target.value as any)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                    >
                      <option value="sofa">🛋️ Sofa & Recliner Deep Shampooing</option>
                      <option value="curtain">🪟 Hanging Curtain Steam Cleaning</option>
                      <option value="mattress">🛏️ Mattress Anti-Allergen UV-C</option>
                      <option value="carpet">🧶 Carpet & Rug Spa</option>
                      <option value="custom">✨ Multi-Item Custom Whole Home</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Package Level
                    </label>
                    <select
                      value={packageType}
                      onChange={(e) => setPackageType(e.target.value as any)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                    >
                      <option value="basic">Basic Fresh Clean (₹499)</option>
                      <option value="standard">Standard Deep Spa (₹899 - Recommended)</option>
                      <option value="premium">Premium Royal Shield + UV-C (₹1399)</option>
                      <option value="custom">Custom Estimator Bundle</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: City & Pincode */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Service City <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                      >
                        {CITIES_SERVICED.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Postal Pincode <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="e.g. 400050"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 ${
                        clientErrors.pincode
                          ? 'border-red-500 focus:ring-red-300'
                          : 'border-slate-300 focus:ring-[#0B1E3D]'
                      }`}
                    />
                    {clientErrors.pincode && (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{clientErrors.pincode}</p>
                    )}
                  </div>
                </div>

                {/* Row 4: Complete Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Complete Street Address & Flat/House No. <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Home className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <textarea
                      id="booking-address-input"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Flat 402, Lotus Grandeur, 14th Road, Near Landmark..."
                      className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 ${
                        clientErrors.address
                          ? 'border-red-500 focus:ring-red-300'
                          : 'border-slate-300 focus:ring-[#0B1E3D]'
                      }`}
                    />
                  </div>
                  {clientErrors.address && (
                    <p className="text-[11px] text-red-600 mt-1 font-medium">{clientErrors.address}</p>
                  )}
                </div>

                {/* Row 5: Date & Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Preferred Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Time Window
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        value={preferredTimeSlot}
                        onChange={(e) => setPreferredTimeSlot(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                      >
                        <option value="09:00 AM - 12:00 PM">Morning (09:00 AM - 12:00 PM)</option>
                        <option value="12:00 PM - 03:00 PM">Afternoon (12:00 PM - 03:00 PM)</option>
                        <option value="03:00 PM - 06:00 PM">Evening (03:00 PM - 06:00 PM)</option>
                        <option value="Express Slot (within 2 hours)">⚡ Express Dispatch (Under 2 Hrs)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Instructions (Optional) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Fabric Notes / Specific Stains (Optional)
                  </label>
                  <input
                    type="text"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="e.g. Velvet fabric, old pet urine stain, high-floor balcony..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                  />
                </div>

                {/* Submit CTA Button with Double-Submission Prevention */}
                <div className="pt-2">
                  <button
                    id="booking-submit-button"
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white font-black text-sm shadow-xl shadow-blue-950/20 flex items-center justify-center gap-2.5 transition-all border border-amber-400/40 ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.01] active:scale-[0.99]'
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                        <span>Securing Slot & Verifying Master Tech...</span>
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>Confirm Slot Reservation</span>
                        <ArrowRight className="w-4 h-4 text-slate-300" />
                      </>
                    )}
                  </button>
                </div>

                {/* Security Assurance Tag */}
                <div className="text-center pt-2">
                  <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>No advance payment needed • 100% money-back satisfaction guarantee</span>
                  </p>
                </div>

              </form>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
