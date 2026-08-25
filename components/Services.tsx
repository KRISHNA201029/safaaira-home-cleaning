'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Clock,
  Wind,
  Star,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  X,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { CleaningService, ServiceCategory } from '@/lib/types';

interface ServicesProps {
  onOpenBooking: (serviceCategory?: ServiceCategory, details?: string, estimatedPrice?: number) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<CleaningService | null>(null);

  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1E3D] text-xs font-bold uppercase tracking-wider mb-3 border border-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Specialized Fabric Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D] tracking-tight">
            Comprehensive Fabric Cleaning & Sanitization
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Each fabric requires customized chemistry. Our master technicians use German pH-balanced bio-enzymes calibrated specifically for every textile type.
          </p>
        </div>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.category}`}
              className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Service Image Banner */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Popular Badge */}
                {service.popular && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black uppercase tracking-wider shadow-sm">
                    Most Booked
                  </span>
                )}

                {/* Rating overlay */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{service.rating}</span>
                  <span className="text-slate-300 text-[10px]">({service.reviewCount})</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0B1E3D] group-hover:text-blue-900 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Time & Drying pills */}
                  <div className="grid grid-cols-2 gap-2 my-3 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-700" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wind className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{service.dryingTime.split('(')[0]}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing and CTAs */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-600">Starts at</span>
                      <div className="text-xl font-extrabold text-[#0B1E3D]">
                        ₹{service.startingPrice}{' '}
                        <span className="text-[11px] font-normal text-slate-600">/{service.priceUnit}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedServiceForModal(service)}
                      className="text-xs font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-0.5 hover:underline"
                    >
                      <span>Process</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    id={`book-btn-${service.category}`}
                    onClick={() => onOpenBooking(service.category, service.title, service.startingPrice)}
                    className="w-full py-2.5 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs border border-amber-400/30"
                  >
                    <span>Book {service.category.toUpperCase()} Clean</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Deep Process Information Modal */}
        {selectedServiceForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
              
              <button
                onClick={() => setSelectedServiceForModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-2">
                <span className="px-2.5 py-1 rounded-full bg-blue-100 text-[#0B1E3D] text-xs font-bold uppercase">
                  5-Step Process
                </span>
                <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  German Bio-Enzyme Technology
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-[#0B1E3D]">
                {selectedServiceForModal.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                {selectedServiceForModal.tagline}
              </p>

              {/* Step-by-Step Breakdown */}
              <div className="space-y-4 mb-6">
                {selectedServiceForModal.processSteps.map((step) => (
                  <div key={step.step} className="flex gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="w-8 h-8 rounded-full bg-[#0B1E3D] text-white flex items-center justify-center text-xs font-bold shrink-0">
                      0{step.step}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fabrics Handled Pills */}
              <div className="mb-6 p-4 rounded-xl bg-blue-50/70 border border-blue-100">
                <span className="text-xs font-bold text-[#0B1E3D] block mb-2">
                  Fabrics & Textiles Handled Safely:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedServiceForModal.fabricsHandled.map((fabric, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-blue-200 text-xs font-medium text-slate-800">
                      {fabric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Action CTA */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setSelectedServiceForModal(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const svc = selectedServiceForModal;
                    setSelectedServiceForModal(null);
                    onOpenBooking(svc.category, svc.title, svc.startingPrice);
                  }}
                  className="flex-1 py-3 rounded-xl bg-[#0B1E3D] text-white font-bold text-xs hover:bg-[#152e5a] transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Book This Service @ ₹{selectedServiceForModal.startingPrice}</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
