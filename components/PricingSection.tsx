'use client';

import React, { useState } from 'react';
import {
  Check,
  X as XIcon,
  Sparkles,
  Zap,
  ShieldCheck,
  Award,
  ArrowRight,
  Plus,
  Minus,
  Calculator,
} from 'lucide-react';
import { PRICING_PLANS } from '@/lib/data';
import { PricingPlan } from '@/lib/types';

interface PricingSectionProps {
  onOpenBooking: (serviceCategory?: string, details?: string, estimatedPrice?: number, packageType?: 'basic' | 'standard' | 'premium' | 'custom') => void;
}

export default function PricingSection({ onOpenBooking }: PricingSectionProps) {
  // Custom Estimator State
  const [sofaSeats, setSofaSeats] = useState(5);
  const [curtainWindows, setCurtainWindows] = useState(2);
  const [mattresses, setMattresses] = useState(1);
  const [carpetsSqft, setCarpetsSqft] = useState(40);
  const [includeScotchgard, setIncludeScotchgard] = useState(true);
  const [includeUVC, setIncludeUVC] = useState(true);

  // Calculate Custom Total
  const sofaCost = sofaSeats * 220;
  const curtainCost = curtainWindows * 320; // 2 panels per window
  const mattressCost = mattresses * 699;
  const carpetCost = Math.round(carpetsSqft * 16);
  const scotchgardCost = includeScotchgard ? 350 : 0;
  const uvcCost = includeUVC ? 200 : 0;

  const customTotal = sofaCost + curtainCost + mattressCost + carpetCost + scotchgardCost + uvcCost;
  const customOriginal = Math.round(customTotal * 1.35);

  const handleBookCustomPackage = () => {
    const breakdown = `Custom Spa: ${sofaSeats}-Seater Sofa + ${curtainWindows} Windows Drapes + ${mattresses} Mattress + ${carpetsSqft}sqft Carpet ${includeScotchgard ? '+ Scotchgard Shield' : ''} ${includeUVC ? '+ UV-C' : ''}`;
    onOpenBooking('custom', breakdown, customTotal, 'custom');
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            Clear, Transparent Rates
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D] tracking-tight">
            Curated Cleaning Packages & Transparent Rates
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            No surprise add-on charges at your doorstep. Choose a fixed package or build a tailored whole-home fabric package below.
          </p>
        </div>

        {/* 3 Tier Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              id={`pricing-card-${plan.id}`}
              className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-[#0B1E3D] text-white shadow-2xl shadow-blue-950/30 border-2 border-amber-400 scale-105 z-10'
                  : 'bg-white text-slate-800 border border-slate-200/90 shadow-md hover:shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider shadow-md">
                  ★ Most Popular Choice ★
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-4">
                  <h3 className={`text-xl font-extrabold ${plan.popular ? 'text-white' : 'text-[#0B1E3D]'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-1 ${plan.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.tagline}
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-4 my-2 border-y border-slate-200/20 flex items-baseline gap-2">
                  <span className={`text-4xl font-black ${plan.popular ? 'text-amber-400' : 'text-[#0B1E3D]'}`}>
                    ₹{plan.price}
                  </span>
                  <span className={`text-sm line-through ${plan.popular ? 'text-slate-400' : 'text-slate-400'}`}>
                    ₹{plan.originalPrice}
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    plan.popular ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    Save {Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)}%
                  </span>
                </div>

                {/* Best For & Warranty */}
                <div className={`p-3 rounded-xl my-4 text-xs font-medium ${
                  plan.popular ? 'bg-white/10 text-slate-200' : 'bg-blue-50 text-[#0B1E3D]'
                }`}>
                  <div className="flex items-center gap-1.5 font-bold mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{plan.warranty}</span>
                  </div>
                  <span className="text-[11px] opacity-90">{plan.recommendedFor}</span>
                </div>

                {/* Features List */}
                <ul className="space-y-3 my-6 text-xs">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      {feat.included ? (
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full bg-slate-200/50 text-slate-400 flex items-center justify-center shrink-0 mt-0.5">
                          <XIcon className="w-3 h-3" />
                        </div>
                      )}
                      <span className={feat.included ? (plan.popular ? 'text-slate-100' : 'text-slate-700') : 'text-slate-400 line-through'}>
                        {feat.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking CTA */}
              <div className="pt-4">
                <button
                  id={`btn-select-plan-${plan.id}`}
                  onClick={() => onOpenBooking(undefined, `${plan.name} Package`, plan.price, plan.id as any)}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
                    plan.popular
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-black'
                      : 'bg-[#0B1E3D] hover:bg-[#152e5a] text-white'
                  }`}
                >
                  <span>Select {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Whole-Home Custom Estimator */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">
                <Calculator className="w-4 h-4" />
                <span>Custom Whole-Home Package Builder</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B1E3D]">
                Customize Your Multi-Item Fabric Spa
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Mix and match sofas, curtains, mattresses, and carpets to unlock bundle savings!
              </p>
            </div>

            <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Multi-Item Bundle Discount Applied</span>
            </div>
          </div>

          {/* Stepper Grid for Custom Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6">
            
            {/* Sofa Stepper */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-700 block mb-1">🛋️ Sofa / Recliner Seats</span>
              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => setSofaSeats(Math.max(0, sofaSeats - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <div className="text-center">
                  <span className="text-lg font-black text-[#0B1E3D]">{sofaSeats}</span>
                  <span className="text-[10px] text-slate-500 block">Seats (₹{sofaCost})</span>
                </div>
                <button
                  onClick={() => setSofaSeats(sofaSeats + 1)}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Curtain Windows Stepper */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-700 block mb-1">🪟 Curtain Sets (Hanging)</span>
              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => setCurtainWindows(Math.max(0, curtainWindows - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <div className="text-center">
                  <span className="text-lg font-black text-[#0B1E3D]">{curtainWindows}</span>
                  <span className="text-[10px] text-slate-500 block">Sets ({curtainWindows * 2} panels)</span>
                </div>
                <button
                  onClick={() => setCurtainWindows(curtainWindows + 1)}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Mattress Stepper */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-700 block mb-1">🛏️ Double / King Mattresses</span>
              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => setMattresses(Math.max(0, mattresses - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <div className="text-center">
                  <span className="text-lg font-black text-[#0B1E3D]">{mattresses}</span>
                  <span className="text-[10px] text-slate-500 block">Beds (₹{mattressCost})</span>
                </div>
                <button
                  onClick={() => setMattresses(mattresses + 1)}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Carpet Stepper */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-700 block mb-1">🧶 Carpet & Area Rugs</span>
              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => setCarpetsSqft(Math.max(0, carpetsSqft - 15))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <div className="text-center">
                  <span className="text-lg font-black text-[#0B1E3D]">{carpetsSqft}</span>
                  <span className="text-[10px] text-slate-500 block">sq.ft (₹{carpetCost})</span>
                </div>
                <button
                  onClick={() => setCarpetsSqft(carpetsSqft + 15)}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Add-ons Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 pb-6 border-b border-slate-200">
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100/80 transition-colors">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeScotchgard}
                  onChange={(e) => setIncludeScotchgard(e.target.checked)}
                  className="w-4 h-4 text-[#0B1E3D] rounded border-slate-300 focus:ring-[#0B1E3D]"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">3M Scotchgard™ Stain Defense Shield</span>
                  <span className="text-[10px] text-slate-500">Repels future coffee, wine & water spills for 90 days</span>
                </div>
              </div>
              <span className="text-xs font-bold text-[#0B1E3D] shrink-0">+₹350</span>
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100/80 transition-colors">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeUVC}
                  onChange={(e) => setIncludeUVC(e.target.checked)}
                  className="w-4 h-4 text-[#0B1E3D] rounded border-slate-300 focus:ring-[#0B1E3D]"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Hospital-Grade UV-C Wand Sterilization</span>
                  <span className="text-[10px] text-slate-500">Kills 99.9% viruses, dust mites & bacterial spores</span>
                </div>
              </div>
              <span className="text-xs font-bold text-[#0B1E3D] shrink-0">+₹200</span>
            </label>
          </div>

          {/* Custom Summary Footer */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs text-slate-500 block font-medium">Estimated Custom Package Total:</span>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D]">
                  ₹{customTotal}
                </span>
                <span className="text-sm text-slate-400 line-through">
                  ₹{customOriginal}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Instant Savings: ₹{customOriginal - customTotal}
                </span>
              </div>
            </div>

            <button
              id="btn-book-custom-package"
              onClick={handleBookCustomPackage}
              className="w-full md:w-auto px-8 py-4 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-sm font-bold shadow-lg shadow-blue-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] border border-amber-400/40"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Book Custom Spa Package @ ₹{customTotal}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
