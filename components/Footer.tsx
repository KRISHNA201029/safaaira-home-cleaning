'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  Lock,
  KeyRound,
  ArrowUp,
  Heart,
} from 'lucide-react';
import { CITIES_SERVICED, MANAGER_CONTACT } from '@/lib/data';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenTracking: () => void;
  onOpenSecurity: () => void;
}

export default function Footer({ onOpenBooking, onOpenTracking, onOpenSecurity }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1E3D] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1 & 2: Brand Story */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-md">
                S
              </div>
              <span className="font-black text-2xl text-white tracking-tight">
                Safaaira<span className="text-amber-400">.in</span>
              </span>
            </a>
            
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
              India’s premier fabric sanitization & steam cleaning service. We bring German bio-enzyme technology and 140°C thermal steam directly to your living room for sofas, curtains, mattresses & carpets.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-slate-200 text-xs font-semibold border border-white/10">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>ISO 9001:2015 Certified</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-slate-200 text-xs font-semibold border border-white/10">
                <Award className="w-4 h-4 text-amber-400" />
                <span>100% Non-Toxic Bio</span>
              </div>
            </div>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4">
              Fabric Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Sofa & Recliner Shampooing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Hanging Curtain Steam Spa
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Mattress UV-C Anti-Mite
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Persian & Wool Carpet Spa
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Dining Chair Fabric Cleaning
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Scotchgard™ Stain Protection
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Navigation & Security */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <a href="#before-after" className="hover:text-amber-400 transition-colors">
                  Before / After Gallery
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-amber-400 transition-colors">
                  Pricing & Calculator
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-amber-400 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <button onClick={onOpenTracking} className="hover:text-amber-400 transition-colors text-left">
                  Track Existing Booking
                </button>
              </li>
              <li>
                <button onClick={onOpenSecurity} className="hover:text-amber-400 transition-colors text-left flex items-center gap-1 text-emerald-400">
                  <Lock className="w-3 h-3" />
                  <span>Security Architecture</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Hotline */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Manager Helpline</span>
                  <a href={MANAGER_CONTACT.telUrl} className="text-white font-bold hover:underline">
                    {MANAGER_CONTACT.formattedPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Manager WhatsApp Direct</span>
                  <a
                    href={MANAGER_CONTACT.whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-300 font-bold hover:underline"
                  >
                    Direct Chat ({MANAGER_CONTACT.phone})
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Support Email</span>
                  <span className="text-white font-semibold">{MANAGER_CONTACT.email}</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Cities Coverage Strip */}
        <div className="py-6 border-b border-white/10 text-xs">
          <span className="text-slate-400 font-bold block mb-2">
            Serving Metro Cities with 2-Hour Express Dispatch:
          </span>
          <div className="flex flex-wrap gap-2">
            {CITIES_SERVICED.map((city) => (
              <span
                key={city.name}
                className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
              >
                📍 {city.name} ({city.activeTechs} active teams)
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Scroll to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Safaaira.in — Premium Fabric Care India. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenSecurity}
              className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
            >
              Security Policy & XSS Defense
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
