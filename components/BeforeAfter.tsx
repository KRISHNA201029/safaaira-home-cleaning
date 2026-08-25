'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Sliders,
  CheckCircle2,
  Clock,
  Award,
  ArrowLeftRight,
  ShieldCheck,
} from 'lucide-react';
import { BEFORE_AFTER_ITEMS } from '@/lib/data';

export default function BeforeAfter() {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeItem = BEFORE_AFTER_ITEMS[activeItemIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <section id="before-after" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Proof of Performance
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D] tracking-tight">
            See the Safaaira Transformation
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Drag the interactive slider horizontally to reveal how our 5-stage bio-enzyme extraction restores deep fabric luster and hygiene.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              id={`ba-tab-${item.category}`}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeItemIndex === idx
                  ? 'bg-[#0B1E3D] text-white shadow-md shadow-blue-950/20 scale-105'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{item.category === 'sofa' ? '🛋️ Sofa' : item.category === 'mattress' ? '🛏️ Mattress' : item.category === 'carpet' ? '🧶 Persian Carpet' : '🪟 Velvet Curtains'}</span>
            </button>
          ))}
        </div>

        {/* Main Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-4 sm:p-8 border border-slate-200/90 shadow-xl">
          
          {/* Left: Drag Slider Canvas */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative h-[320px] sm:h-[440px] w-full rounded-2xl overflow-hidden select-none cursor-ew-resize border border-slate-300 shadow-inner bg-slate-900"
            >
              {/* After Image (Full background) */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={activeItem.afterImage}
                  alt={`After clean - ${activeItem.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                  priority
                />
                <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                  ✨ Safaaira Clean
                </div>
              </div>

              {/* Before Image (Clipped layer on top) */}
              <div
                className="absolute inset-0 h-full overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <div className="relative w-[800px] sm:w-[1000px] h-[320px] sm:h-[440px]">
                  <Image
                    src={activeItem.beforeImage}
                    alt={`Before clean - ${activeItem.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover grayscale-25 brightness-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-slate-200 text-xs font-extrabold uppercase tracking-wider shadow-md">
                    ⚠️ Dirty / Stained
                  </div>
                </div>
              </div>

              {/* Dividing Slider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)] z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0B1E3D] text-amber-400 border-2 border-white shadow-xl flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Slider instruction overlay at bottom */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium pointer-events-none flex items-center gap-1.5">
                <ArrowLeftRight className="w-3 h-3 text-amber-400" />
                <span>Drag slider left or right</span>
              </div>
            </div>

            {/* Quick Percentage Buttons */}
            <div className="flex items-center justify-between mt-3 text-xs text-slate-500 font-semibold px-2">
              <button
                onClick={() => setSliderPosition(10)}
                className="hover:text-[#0B1E3D] transition-colors"
              >
                ← View 90% Clean
              </button>
              <button
                onClick={() => setSliderPosition(50)}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Reset Center
              </button>
              <button
                onClick={() => setSliderPosition(90)}
                className="hover:text-[#0B1E3D] transition-colors"
              >
                View 90% Dirty →
              </button>
            </div>
          </div>

          {/* Right: Detailed Case Metrics */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-1">
                {activeItem.tag}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0B1E3D] leading-tight">
                {activeItem.title}
              </h3>
            </div>

            {/* Stats Pills Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Stain Removal</span>
                <span className="text-xl font-extrabold text-emerald-600">{activeItem.stainRemovalRate}</span>
                <span className="text-[10px] text-slate-500 block">Complete lift</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Time Invested</span>
                <span className="text-xl font-extrabold text-[#0B1E3D]">{activeItem.timeSpent}</span>
                <span className="text-[10px] text-slate-500 block">On-site spa</span>
              </div>
            </div>

            {/* Specifications */}
            <div className="space-y-2 text-xs text-slate-700 bg-blue-50/50 p-3.5 rounded-xl border border-blue-100">
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Fabric:</span>
                <span>{activeItem.fabricType}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Target Stains:</span>
                <span>{activeItem.stainType}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Sanitization:</span>
                <span className="text-emerald-700 font-semibold">140°C Super-Heated Steam + UV-C</span>
              </div>
            </div>

            {/* Verified Testimonial Quote */}
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-slate-700 italic">
              <p className="line-clamp-3">{activeItem.customerFeedback}</p>
            </div>

            <a
              href="#pricing"
              className="w-full py-3 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all border border-amber-400/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Get Similar Results For Your Home</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
