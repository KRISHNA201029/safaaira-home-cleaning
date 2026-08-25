'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Phone,
  MessageSquare,
  MapPin,
  Calendar,
  Search,
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
  Clock,
  KeyRound,
  Lock,
} from 'lucide-react';
import { CITIES_SERVICED, MANAGER_CONTACT } from '@/lib/data';

interface NavbarProps {
  onOpenBooking: (serviceCategory?: string) => void;
  onOpenTracking: () => void;
  onOpenSecurity: () => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
}

export default function Navbar({
  onOpenBooking,
  onOpenTracking,
  onOpenSecurity,
  selectedCity,
  setSelectedCity,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  const currentCityObj = CITIES_SERVICED.find((c) => c.name === selectedCity) || CITIES_SERVICED[0];

  return (
    <>
      {/* Top Notification Bar */}
      <div id="top-announcement-bar" className="bg-[#0B1E3D] text-slate-100 text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium border border-emerald-500/30 text-[11px]">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              Verified Doorstep Service
            </span>
            <span className="text-slate-200">
              Professional Fabric Spa &amp; Steam Sanitization in <strong className="text-amber-300">{selectedCity}</strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-300">
            <button
              id="nav-track-btn-top"
              onClick={onOpenTracking}
              className="hover:text-amber-300 transition-colors flex items-center gap-1"
            >
              <Search className="w-3 h-3 text-amber-400" />
              <span>Track Booking</span>
            </button>
            <span className="text-white/20">|</span>
            <button
              id="nav-security-btn-top"
              onClick={onOpenSecurity}
              className="hover:text-emerald-300 transition-colors flex items-center gap-1 text-emerald-400"
            >
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Verified Techs</span>
            </button>
            <span className="text-white/20">|</span>
            <a
              id="nav-top-manager-contact"
              href={MANAGER_CONTACT.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors flex items-center gap-1 text-emerald-400 font-medium"
            >
              <MessageSquare className="w-3 h-3 text-emerald-400" />
              <span>Manager WhatsApp: {MANAGER_CONTACT.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & City Selector */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0B1E3D] to-[#1E3A8A] flex items-center justify-center shadow-md shadow-blue-950/20 text-white font-bold text-xl border border-amber-400/40 relative">
                <Sparkles className="w-5 h-5 text-amber-400 absolute -top-1 -right-1 animate-pulse" />
                <span className="tracking-tight text-white">S</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-2xl tracking-tight text-[#0B1E3D]">
                    Safaaira<span className="text-amber-500">.in</span>
                  </span>
                </div>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-500">
                  Premium Fabric Care & Spa
                </span>
              </div>
            </a>

            {/* City Selector Pill */}
            <div className="relative hidden md:block">
              <button
                id="city-selector-btn"
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-medium border border-slate-200 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>{currentCityObj.name}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[11px] text-emerald-700 font-semibold">{currentCityObj.activeTechs} Techs Ready</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {cityDropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 text-xs font-semibold text-slate-500 border-b border-slate-100">
                    Select Your Service City
                  </div>
                  <div className="py-1 max-h-60 overflow-y-auto">
                    {CITIES_SERVICED.map((city) => (
                      <button
                        key={city.name}
                        onClick={() => {
                          setSelectedCity(city.name);
                          setCityDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center justify-between transition-colors ${
                          selectedCity === city.name
                            ? 'bg-blue-50 text-[#0B1E3D] font-bold'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-amber-500" />
                          {city.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">
                          {city.activeTechs} active
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            <a href="#services" className="hover:text-[#0B1E3D] transition-colors">
              Services
            </a>
            <a href="#before-after" className="hover:text-[#0B1E3D] transition-colors">
              Before / After
            </a>
            <a href="#why-us" className="hover:text-[#0B1E3D] transition-colors">
              Why Safaaira
            </a>
            <a href="#pricing" className="hover:text-[#0B1E3D] transition-colors">
              Pricing & Estimator
            </a>
            <a href="#reviews" className="hover:text-[#0B1E3D] transition-colors">
              Reviews
            </a>
            <a href="#faqs" className="hover:text-[#0B1E3D] transition-colors">
              FAQs
            </a>
          </nav>

          {/* Contact Hotline & Booking CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Direct Call Button */}
            <a
              id="nav-call-btn"
              href={MANAGER_CONTACT.telUrl}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:text-[#0B1E3D] hover:bg-slate-100 transition-colors text-xs font-semibold"
              title="Call Safaaira Customer Care"
            >
              <div className="w-7 h-7 rounded-full bg-blue-100 text-[#0B1E3D] flex items-center justify-center">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="text-left leading-tight hidden xl:block">
                <span className="text-[10px] text-slate-500 block">Manager Helpline</span>
                <span>{MANAGER_CONTACT.formattedPhone}</span>
              </div>
            </a>

            {/* WhatsApp Booking */}
            <a
              id="nav-whatsapp-btn"
              href={MANAGER_CONTACT.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors text-xs font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            {/* Primary Book Now CTA */}
            <button
              id="nav-book-now-btn"
              onClick={() => onOpenBooking()}
              className="relative group overflow-hidden rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white px-4 py-2.5 text-xs font-bold shadow-md shadow-blue-950/20 transition-all hover:scale-[1.02] active:scale-[0.98] border border-amber-400/40"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                Book Cleaning
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/20 to-amber-400/0 -translate-x-full group-hover:translate-x-full duration-700 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-xl">
            {/* City Selector for Mobile */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <label className="text-xs font-semibold text-slate-600 block mb-1">Your City:</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full text-xs font-semibold bg-white border border-slate-300 rounded-lg p-2 text-slate-800 focus:ring-2 focus:ring-[#0B1E3D] outline-none"
              >
                {CITIES_SERVICED.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name} ({city.activeTechs} Techs Ready)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-center"
              >
                Services
              </a>
              <a
                href="#before-after"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-center"
              >
                Before / After
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-center"
              >
                Pricing & Plans
              </a>
              <a
                href="#why-us"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-center"
              >
                Why Safaaira
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-center"
              >
                Reviews
              </a>
              <a
                href="#faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-center"
              >
                FAQs
              </a>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                id="mobile-track-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTracking();
                }}
                className="w-full py-2.5 text-xs font-bold text-slate-700 bg-slate-100 rounded-xl flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4 text-amber-500" />
                Track Booking Status
              </button>

              <button
                id="mobile-book-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 text-sm font-bold text-white bg-[#0B1E3D] rounded-xl flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                Book Now (Get Instant Slot)
              </button>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={MANAGER_CONTACT.telUrl}
                  className="flex-1 py-2.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  Call Manager: {MANAGER_CONTACT.phone}
                </a>
                <a
                  href={MANAGER_CONTACT.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  WhatsApp Direct
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
