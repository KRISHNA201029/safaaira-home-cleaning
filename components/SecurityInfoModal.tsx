'use client';

import React from 'react';
import {
  ShieldCheck,
  Lock,
  X,
  Code2,
  CheckCircle2,
  AlertTriangle,
  Server,
  KeyRound,
  Fingerprint,
} from 'lucide-react';

interface SecurityInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SecurityInfoModal({ isOpen, onClose }: SecurityInfoModalProps) {
  if (!isOpen) return null;

  const securityFeatures = [
    {
      icon: <Fingerprint className="w-5 h-5 text-emerald-600" />,
      title: '1. Strict Input Sanitization & Anti-XSS',
      badge: 'Client & Server Defense',
      desc: 'All user submissions (names, addresses, special notes) pass through a server-side regex scrubber that strips HTML tags, <script> injections, and dangerous character entities, ensuring zero cross-site scripting vulnerabilities.',
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
      title: '2. Honeypot Anti-Bot & Spam Traps',
      badge: 'Zero Captcha Friction',
      desc: 'Hidden trap input fields (`bot_catch`, `website_url`) are invisible to human users via CSS positioning. Automated scraping bots auto-fill these fields, instantly triggering silent rejection without bothering real customers with annoying image puzzles.',
    },
    {
      icon: <Server className="w-5 h-5 text-blue-600" />,
      title: '3. In-Memory Sliding-Window Rate Limiting',
      badge: 'DDoS & Spam Flood Protection',
      desc: 'The server tracks requests by client IP with a sliding 1-minute window, capping submissions to a maximum of 5 requests per minute. Excess calls receive HTTP 429 (Too Many Requests) with a calculated Retry-After header.',
    },
    {
      icon: <Lock className="w-5 h-5 text-purple-600" />,
      title: '4. HTTP Security Headers (next.config.ts)',
      badge: 'OWASP Recommended Headers',
      desc: 'Configured with `X-Content-Type-Options: nosniff`, `X-XSS-Protection: 1; mode=block`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=()`.',
    },
    {
      icon: <KeyRound className="w-5 h-5 text-emerald-600" />,
      title: '5. Zero API Key Exposure',
      badge: 'Server-Only Secrets',
      desc: 'All booking logic, validation routines, and sensitive operations run exclusively on server API routes (`/api/bookings`, `/api/track`). No credentials, private tokens, or administrative keys are ever sent or exposed to browser JavaScript bundles.',
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-blue-600" />,
      title: '6. Double-Submission & Idempotency Locks',
      badge: 'Duplicate Prevention',
      desc: 'The booking interface locks UI buttons upon click (`isSubmitting` barrier) and assigns unique cryptographically randomized booking IDs (`SAF-XXXXX`), ensuring users are never charged or booked twice during connection drops.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          aria-label="Close security info modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-black text-[#0B1E3D]">
                Safaaira Cybersecurity Architecture
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                A+ Rating
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Production-grade data security, XSS defenses, and spam immunity overview.
            </p>
          </div>
        </div>

        {/* Security Items List */}
        <div className="space-y-3.5 my-6">
          {securityFeatures.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-xs border border-slate-200 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">{item.title}</h4>
                </div>
                <span className="text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200 shrink-0">
                  {item.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 pl-10 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Technical Footer Summary */}
        <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-[#0B1E3D] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-blue-700" />
            <span>Built with Next.js App Router API validation, Server Actions & CSP Compliance.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#0B1E3D] text-white text-xs font-bold hover:bg-[#152e5a] transition-colors"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
}
