'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  X,
  RefreshCw,
  ExternalLink,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { BookingSubmission } from '@/lib/types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('saf_admin_token');
    }
    return null;
  });
  const [quickBookings, setQuickBookings] = useState<BookingSubmission[]>([]);
  const [loadingList, setLoadingList] = useState(false);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Invalid password.');
      } else {
        setToken(data.token);
        localStorage.setItem('saf_admin_token', data.token);
        loadQuickData(data.token);
      }
    } catch {
      setError('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  const loadQuickData = async (activeToken: string) => {
    setLoadingList(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setQuickBookings(data.bookings.slice(0, 5));
      }
    } catch {
      // ignore
    } finally {
      setLoadingList(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('saf_admin_token');
    setToken(null);
    setQuickBookings([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          aria-label="Close admin modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0B1E3D] text-amber-400 flex items-center justify-center shadow-md border border-amber-400/30 shrink-0">
            <KeyRound className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black text-[#0B1E3D]">
                Safaaira Admin Access
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase">
                Staff Only
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Secure console for customer dispatch and queue oversight.
            </p>
          </div>
        </div>

        {!token ? (
          /* Login Form */
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-800">Enter Admin Password</label>
                <button
                  type="button"
                  onClick={() => setPassword('VKP0226')}
                  className="text-[11px] text-blue-700 font-bold hover:underline"
                >
                  Quick Fill: <code>VKP0226</code>
                </button>
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="e.g. VKP0226"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 text-slate-900 bg-slate-50 focus:bg-white text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                  <span>Checking Authorization...</span>
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4 text-amber-400" />
                  <span>Access Admin Control</span>
                </>
              )}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/admin"
                onClick={onClose}
                className="text-xs text-slate-500 hover:text-[#0B1E3D] font-bold inline-flex items-center gap-1"
              >
                <span>Open Full Admin Hub in Dedicated Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </form>
        ) : (
          /* Logged In Quick View */
          <div className="space-y-4 animate-in fade-in">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Authenticated as Master SuperAdmin</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-[11px] font-bold text-red-600 hover:underline"
              >
                Sign Out
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Recent Live Customer Bookings</span>
                <button
                  onClick={() => loadQuickData(token)}
                  className="text-blue-700 hover:underline flex items-center gap-1 text-[11px]"
                >
                  <RefreshCw className="w-3 h-3" /> Refresh
                </button>
              </div>

              {loadingList ? (
                <div className="p-6 text-center text-xs text-slate-400">Loading bookings...</div>
              ) : quickBookings.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
                  Click &apos;Launch Full Admin Hub&apos; below to inspect all bookings.
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {quickBookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-[#0B1E3D] font-mono">{b.id}</strong>
                          <span className="text-slate-800 font-bold">{b.fullName}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 block">
                          {b.service.toUpperCase()} • {b.city} • ₹{b.estimatedAmount}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-100 text-blue-800 shrink-0">
                        {b.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Launch Full Dashboard CTA */}
            <Link
              href="/admin"
              onClick={onClose}
              className="w-full py-3.5 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-950/20 transition-all"
            >
              <span>Launch Full Admin Command Hub</span>
              <ExternalLink className="w-4 h-4 text-amber-400" />
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
