'use client';

import React from 'react';
import {
  Leaf,
  Zap,
  ShieldCheck,
  BadgePercent,
  Sparkles,
  Wind,
  CheckCircle2,
  Lock,
  Award,
  Layers,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '@/lib/data';

interface WhyChooseUsProps {
  onOpenBooking: () => void;
  onOpenSecurity: () => void;
}

export default function WhyChooseUs({ onOpenBooking, onOpenSecurity }: WhyChooseUsProps) {
  const iconMap: Record<string, React.ReactNode> = {
    Leaf: <Leaf className="w-6 h-6 text-emerald-600" />,
    Zap: <Zap className="w-6 h-6 text-amber-500" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-blue-600" />,
    BadgePercent: <BadgePercent className="w-6 h-6 text-purple-600" />,
    Sparkles: <Sparkles className="w-6 h-6 text-amber-500" />,
    Sparkle: <Sparkles className="w-6 h-6 text-emerald-500" />,
  };

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1E3D] text-xs font-bold uppercase tracking-wider mb-3 border border-blue-200">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            The Safaaira Standard
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D] tracking-tight">
            Why 12,400+ Homeowners Trust Safaaira
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            We don’t just wipe surfaces. We combine hospital-grade fabric science, industrial German extraction machinery, and police-verified master technicians.
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-blue-50 shadow-xs border border-slate-200 flex items-center justify-center mb-4 transition-colors">
                  {iconMap[item.icon] || <Sparkles className="w-6 h-6 text-blue-600" />}
                </div>
                <h3 className="text-lg font-bold text-[#0B1E3D] group-hover:text-blue-900 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center text-xs font-semibold text-blue-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
                <span>100% Certified Standard</span>
              </div>
            </div>
          ))}
        </div>

        {/* 5-Stage Scientific Deep Extraction Journey */}
        <div className="bg-gradient-to-br from-[#0B1E3D] via-[#112852] to-[#0B1E3D] rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
          
          {/* Subtle Glows */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Engineering Cleanliness
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              The 5-Stage Deep Extraction System
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              How our industrial process pulls out 5 years of dust mites and trapped oils in under 90 minutes:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                num: '01',
                title: 'High-Power HEPA Vacuum',
                desc: '2400W deep-seam suction removes 90% of dry dust, pet dander, and hair particles.',
              },
              {
                num: '02',
                title: 'Enzyme Spot Injection',
                desc: 'German bio-enzymes break down oily stains, sweat rings, and food residue molecules.',
              },
              {
                num: '03',
                title: 'Rotary Foam Agitation',
                desc: 'Horsehair micro-orbital brushes lift deep grime without fraying delicate fabric fibers.',
              },
              {
                num: '04',
                title: '350 mbar Hydro Extraction',
                desc: 'Flushes out suspended soils and extracts 95% of moisture for deep fiber rinsing.',
              },
              {
                num: '05',
                title: 'UV-C Sanitization & Fast Dry',
                desc: 'Germicidal light pass + high-velocity turbo air movers ensure 2-hour rapid dry.',
              },
            ].map((stage, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:border-amber-400/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xl font-black text-amber-400 block mb-1 font-mono">
                    {stage.num}
                  </span>
                  <h4 className="text-sm font-bold text-white mb-1.5">{stage.title}</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Security & Guarantee Banner */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-200">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-white block">Zero Risk • 7-Day Free Re-clean Warranty</strong>
                <span className="text-slate-300">If you are not 100% happy with any spot, we re-clean at no charge.</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onOpenSecurity}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Security Standards</span>
              </button>

              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
