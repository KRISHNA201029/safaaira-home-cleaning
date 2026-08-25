'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Star,
  CheckCircle2,
  Quote,
  ShieldCheck,
  Sparkles,
  MapPin,
  ThumbsUp,
} from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';

export default function Testimonials() {
  const [filter, setFilter] = useState<'all' | 'sofa' | 'mattress' | 'curtain' | 'carpet'>('all');

  const filteredReviews = filter === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.service.toLowerCase().includes(filter));

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1E3D] text-xs font-bold uppercase tracking-wider mb-3 border border-blue-200">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            Verified Customer Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E3D] tracking-tight">
            Loved by 12,400+ Homes Across Metro Cities
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Real experiences from families, pet owners, and homeowners whose fabrics were restored to showroom freshness.
          </p>
        </div>

        {/* Overall Rating Summary Bar */}
        <div className="bg-slate-50 rounded-2xl p-6 mb-12 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl sm:text-5xl font-black text-[#0B1E3D]">4.94</div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs text-slate-500 font-semibold block mt-1">
                Based on 12,480+ Google & Direct Verified Reviews
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center text-xs font-bold text-slate-700">
            <div className="p-3 bg-white rounded-xl border border-slate-200/80">
              <span className="text-emerald-600 text-base font-extrabold block">99.2%</span>
              <span className="text-[11px] text-slate-500 font-medium">Stain Removal Rate</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200/80">
              <span className="text-blue-600 text-base font-extrabold block">100%</span>
              <span className="text-[11px] text-slate-500 font-medium">Verified Master Techs</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200/80">
              <span className="text-amber-600 text-base font-extrabold block">0%</span>
              <span className="text-[11px] text-slate-500 font-medium">Chemical Residue</span>
            </div>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Review Header with Avatar and Rating */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200 bg-slate-100 shrink-0">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-slate-900">{review.name}</h4>
                        {review.verified && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Verified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin className="w-3 h-3 text-amber-600" />
                        <span>{review.location}</span>
                        <span>•</span>
                        <span>{review.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Service Tag */}
                <div className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-[#0B1E3D] text-[11px] font-bold mb-3 border border-blue-100">
                  Service: {review.service}
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Verified Trust Strip */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Cleaned using Safaaira 5-Stage German Bio-Extraction
                </span>
                <span className="flex items-center gap-1 text-slate-600 font-medium">
                  <ThumbsUp className="w-3 h-3 text-blue-600" />
                  Helpful Review
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
