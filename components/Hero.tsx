'use client';

import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Star,
  CheckCircle2,
  Calendar,
  ArrowRight,
  PhoneCall,
  Clock,
  Award,
  Layers,
  Sparkle,
  Check,
} from 'lucide-react';
import { ServiceCategory } from '@/lib/types';
import { MANAGER_CONTACT } from '@/lib/data';

interface HeroProps {
  onOpenBooking: (serviceCategory?: ServiceCategory, details?: string, estimatedPrice?: number) => void;
  selectedCity: string;
}

export default function Hero({ onOpenBooking, selectedCity }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0B1E3D] text-xs font-semibold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-600">Active in {selectedCity}</span>
              <span className="text-slate-300">•</span>
              <span className="text-amber-700 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                German Bio-Enzyme Technology
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B1E3D] tracking-tight leading-[1.12]">
                Deep Clean. Fresh Feel.{' '}
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#0B1E3D] via-[#1E3A8A] to-amber-600">
                  Safe Homes.
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-amber-400/60"
                    viewBox="0 0 100 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,8 Q50,0 100,8"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="transparent"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 font-normal max-w-2xl mx-auto lg:mx-0 pt-2 leading-relaxed">
                Professional fabric spa & steam sanitization for sofas, hanging curtains, mattresses, and carpets. Removes 99.9% dust mites, persistent odors, and tough stains with 100% child-safe bio-enzymes.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-book-now-btn"
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white font-bold text-base shadow-lg shadow-blue-950/25 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98] border border-amber-400/40 group"
              >
                <Calendar className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>Book Service Slot</span>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                id="hero-free-quote-btn"
                href="#pricing"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-300 shadow-sm flex items-center justify-center gap-2 transition-all hover:border-slate-400"
              >
                <span>View Packages</span>
              </a>

              <a
                id="hero-whatsapp-direct"
                href={MANAGER_CONTACT.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto p-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                title="Direct WhatsApp Booking"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span>WhatsApp ({MANAGER_CONTACT.phone})</span>
              </a>
            </div>

            {/* Trust Highlights Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-white/80 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0B1E3D] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-900 block">Non-Toxic</span>
                  <span className="text-[11px] text-slate-500">Child & Pet Safe</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-white/80 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-amber-600" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-900 block">Same-Day</span>
                  <span className="text-[11px] text-slate-500">2-Hr Dispatch</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-white/80 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-900 block">7-Day Warranty</span>
                  <span className="text-[11px] text-slate-500">100% Satisfaction</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-white/80 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-900 block">4.94 / 5.0</span>
                  <span className="text-[11px] text-slate-500">12,400+ Cleans</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200/90 p-6 sm:p-7 overflow-hidden">
              
              {/* Header inside Card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1E3D] text-amber-400 flex items-center justify-center">
                    <Sparkle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0B1E3D]">Specialized Fabric Services</h3>
                    <p className="text-[11px] text-slate-500">Doorstep service across {selectedCity}</p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  ✓ Certified Techs
                </span>
              </div>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-2 gap-3 pt-4 pb-2">
                {[
                  {
                    id: 'sofa',
                    title: 'Sofa Fabric Spa',
                    icon: '🛋️',
                    desc: 'Deep shampoo & extraction',
                    tag: 'From ₹220/seat',
                  },
                  {
                    id: 'curtain',
                    title: 'Curtain Steam',
                    icon: '🪟',
                    desc: 'Cleaned hanging, no takedown',
                    tag: 'From ₹180/panel',
                  },
                  {
                    id: 'mattress',
                    title: 'Mattress UV-C',
                    icon: '🛏️',
                    desc: '99.9% dust mite eradication',
                    tag: 'From ₹699/bed',
                  },
                  {
                    id: 'carpet',
                    title: 'Carpet & Rugs',
                    icon: '🧶',
                    desc: 'High-power dual vacuum',
                    tag: 'From ₹16/sqft',
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`hero-service-card-${item.id}`}
                    onClick={() => onOpenBooking(item.id as ServiceCategory)}
                    className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 hover:border-blue-300 text-left transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-2xl mb-1.5 block group-hover:scale-110 transition-transform">{item.icon}</span>
                      <h4 className="text-xs font-bold text-[#0B1E3D] group-hover:text-blue-900">{item.title}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-1">{item.desc}</p>
                    </div>
                    <span className="mt-2 text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded inline-block w-fit">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>

              {/* Quality Checklist */}
              <div className="py-3.5 space-y-2 border-t border-slate-100 mt-2">
                {[
                  'German bio-enzyme spot lifting formulations',
                  'Dual-motor industrial vacuum extraction (2.5 hr dry time)',
                  'Hospital-grade UV-C germicidal wand sterilization',
                  'Background-verified & police-cleared master technicians',
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Booking Trigger CTA */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <button
                  id="hero-quick-book-submit"
                  onClick={() => onOpenBooking()}
                  className="w-full py-3.5 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-sm font-bold shadow-md shadow-blue-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] border border-amber-400/40"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Book Technician Slot Today</span>
                </button>
                <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  Pay online or cash after inspection & satisfied cleaning
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
