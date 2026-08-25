'use client';

import React, { useState } from 'react';
import {
  Search,
  X,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  User,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { BookingSubmission } from '@/lib/types';

interface TrackBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TrackBookingModal({ isOpen, onClose }: TrackBookingModalProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BookingSubmission | null>(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch(`/api/track?query=${encodeURIComponent(query.trim())}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'No booking found.');
      } else {
        setResult(data.booking);
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          aria-label="Close track booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0B1E3D] flex items-center justify-center mx-auto mb-3 border border-blue-200">
            <Search className="w-6 h-6 text-[#0B1E3D]" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#0B1E3D]">
            Track Your Fabric Cleaning
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Enter your Booking ID (e.g., <strong className="text-[#0B1E3D]">SAF-78291</strong>) or registered phone number.
          </p>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearch} className="mb-6 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. SAF-78291 or 9876543210"
              className="w-full pl-10 pr-24 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-1.5 top-1.5 bottom-1.5 px-4 rounded-lg bg-[#0B1E3D] text-white text-xs font-bold hover:bg-[#152e5a] transition-colors disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Track'}
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
            <span>Quick test ID:</span>
            <button
              type="button"
              onClick={() => setQuery('SAF-78291')}
              className="text-[#0B1E3D] font-bold hover:underline"
            >
              Use Demo: SAF-78291
            </button>
          </div>
        </form>

        {/* Error Display */}
        {error && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium flex items-start gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            {/* Status Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Status</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                  {result.status || 'Technician Assigned'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Booking ID</span>
                <span className="font-mono font-bold text-xs text-[#0B1E3D]">{result.id}</span>
              </div>
            </div>

            {/* Assigned Master Tech */}
            <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#0B1E3D] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Assigned Lead Tech:</span>
                  <strong className="text-slate-900">{result.technicianName}</strong>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-500 block">Service OTP</span>
                <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-xs">
                  {result.otp}
                </span>
              </div>
            </div>

            {/* Schedule & Address */}
            <div className="grid grid-cols-2 gap-3 text-xs text-slate-700">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Scheduled Window:</span>
                <strong className="text-slate-900">{result.preferredDate}</strong>
                <span className="text-[10px] text-slate-600 block">{result.preferredTimeSlot}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Estimated Amount:</span>
                <strong className="text-[#0B1E3D] text-sm font-black">₹{result.estimatedAmount}</strong>
                <span className="text-[10px] text-emerald-600 block">Pay after service</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-600 pt-1">
              <span className="font-bold text-slate-700">Location: </span>
              <span>{result.address}, {result.city}</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
