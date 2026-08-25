'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  Search,
  Filter,
  RefreshCw,
  Phone,
  MessageSquare,
  User,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Download,
  Plus,
  Trash2,
  Edit3,
  ArrowLeft,
  FileText,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { BookingSubmission } from '@/lib/types';
import { CITIES_SERVICED } from '@/lib/data';

export default function AdminPage() {
  // Auth state
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [sessionChecking, setSessionChecking] = useState(true);

  // Dashboard state
  const [bookings, setBookings] = useState<BookingSubmission[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    statusCounts: {
      Confirmed: 0,
      TechnicianAssigned: 0,
      InProgress: 0,
      Completed: 0,
      Cancelled: 0,
    },
  });

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('ALL');
  const [selectedCityFilter, setSelectedCityFilter] = useState('ALL');

  // Modals inside Admin
  const [newBookingModal, setNewBookingModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState<BookingSubmission | null>(null);
  const [viewingReceipt, setViewingReceipt] = useState<BookingSubmission | null>(null);

  // New Booking Form State
  const [manualForm, setManualForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: 'sofa',
    serviceDetails: 'Sofa Deep Shampooing',
    address: '',
    pincode: '400050',
    city: 'Mumbai',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTimeSlot: '10:00 AM - 01:00 PM',
    packageType: 'standard',
    estimatedAmount: 899,
    status: 'Confirmed',
    technicianName: 'Suresh Kumar (Verified Master Tech)',
  });

  // Fetch bookings callback
  const fetchAdminBookings = useCallback(async (authToken?: string) => {
    const activeToken = authToken || token;
    if (!activeToken) return;

    setLoadingBookings(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBookings(data.bookings);
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load bookings:', err);
    } finally {
      setLoadingBookings(false);
    }
  }, [token]);

  // Check saved session on mount
  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      const savedToken = typeof window !== 'undefined' ? localStorage.getItem('saf_admin_token') : null;
      if (!savedToken) {
        if (isMounted) setSessionChecking(false);
        return;
      }

      try {
        const res = await fetch('/api/admin/verify', {
          headers: { Authorization: `Bearer ${savedToken}` },
        });
        const data = await res.json();
        if (isMounted) {
          if (res.ok && data.authenticated) {
            setToken(savedToken);
            fetchAdminBookings(savedToken);
          } else {
            localStorage.removeItem('saf_admin_token');
            setToken(null);
          }
        }
      } catch {
        if (isMounted) {
          localStorage.removeItem('saf_admin_token');
          setToken(null);
        }
      } finally {
        if (isMounted) {
          setSessionChecking(false);
        }
      }
    }

    checkAuth();
    return () => {
      isMounted = false;
    };
  }, [fetchAdminBookings]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Invalid credentials.');
      } else {
        setToken(data.token);
        localStorage.setItem('saf_admin_token', data.token);
        fetchAdminBookings(data.token);
      }
    } catch {
      setAuthError('Connection error. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    localStorage.removeItem('saf_admin_token');
    setToken(null);
    setBookings([]);
  };

  const updateBookingStatus = async (id: string, newStatus: string) => {
    if (!token) return;
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: newStatus as any } : b))
        );
        fetchAdminBookings();
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const updateBookingTechnician = async (id: string, newTech: string) => {
    if (!token) return;
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, technicianName: newTech }),
      });

      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, technicianName: newTech } : b))
        );
      }
    } catch (err) {
      console.error('Error updating technician:', err);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!token || !confirm(`Are you sure you want to delete booking ${id}?`)) return;

    try {
      const res = await fetch(`/api/admin/bookings?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b.id !== id));
        fetchAdminBookings();
      }
    } catch (err) {
      console.error('Error deleting booking:', err);
    }
  };

  const handleCreateManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(manualForm),
      });

      if (res.ok) {
        setNewBookingModal(false);
        fetchAdminBookings();
        setManualForm({
          fullName: '',
          phone: '',
          email: '',
          service: 'sofa',
          serviceDetails: 'Sofa Deep Shampooing',
          address: '',
          pincode: '400050',
          city: 'Mumbai',
          preferredDate: new Date().toISOString().split('T')[0],
          preferredTimeSlot: '10:00 AM - 01:00 PM',
          packageType: 'standard',
          estimatedAmount: 899,
          status: 'Confirmed',
          technicianName: 'Suresh Kumar (Verified Master Tech)',
        });
      }
    } catch (err) {
      console.error('Error creating booking:', err);
    }
  };

  // Export Bookings as CSV
  const exportCSV = () => {
    if (bookings.length === 0) return;
    const headers = [
      'Booking ID',
      'Customer Name',
      'Phone',
      'Email',
      'Service',
      'Package',
      'Amount (INR)',
      'City',
      'Address',
      'Pincode',
      'Date',
      'Time Slot',
      'Status',
      'Technician',
      'OTP',
    ];

    const rows = bookings.map((b) => [
      b.id,
      `"${b.fullName}"`,
      b.phone,
      b.email || '',
      b.service,
      b.packageType,
      b.estimatedAmount,
      b.city,
      `"${b.address?.replace(/"/g, '""')}"`,
      b.pincode,
      b.preferredDate,
      `"${b.preferredTimeSlot}"`,
      b.status,
      `"${b.technicianName || ''}"`,
      b.otp,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Safaaira_Bookings_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.phone?.includes(searchQuery) ||
      b.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.service?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatusFilter === 'ALL' ||
      b.status?.toLowerCase() === selectedStatusFilter.toLowerCase();

    const matchesCity =
      selectedCityFilter === 'ALL' ||
      b.city?.toLowerCase() === selectedCityFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesCity;
  });

  if (sessionChecking) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-6 h-6 animate-spin text-amber-400" />
          <span className="font-bold text-sm">Verifying Safaaira Admin Session...</span>
        </div>
      </div>
    );
  }

  // --- 1. LOGIN SCREEN (If not authenticated) ---
  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0B1E3D] via-[#0D2447] to-[#132F5C] flex flex-col justify-between p-4 sm:p-6 selection:bg-amber-400 selection:text-slate-950 font-sans">
        
        {/* Top Header Link Back */}
        <div className="max-w-md w-full mx-auto flex items-center justify-between pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Safaaira Home</span>
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-Bit Protected</span>
          </div>
        </div>

        {/* Center Login Box */}
        <div className="max-w-md w-full mx-auto my-auto bg-white rounded-3xl p-6 sm:p-9 shadow-2xl border border-slate-200">
          <div className="text-center space-y-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#0B1E3D] text-amber-400 flex items-center justify-center mx-auto shadow-lg border border-amber-400/30">
              <KeyRound className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                Staff & Dispatch Control
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0B1E3D] mt-2">
                Safaaira Admin Portal
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Enter your administrative key to view live customer bookings & dispatch technicians.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-800">Admin Key / Password</label>
                <button
                  type="button"
                  onClick={() => setPassword('VKP0226')}
                  className="text-[11px] font-bold text-blue-700 hover:underline"
                >
                  Quick Fill: <strong className="font-mono">VKP0226</strong>
                </button>
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password (VKP0226)"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 text-slate-900 bg-slate-50 focus:bg-white text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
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
              disabled={authLoading}
              className="w-full py-3.5 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white font-bold text-sm shadow-xl shadow-blue-950/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {authLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4 text-amber-400" />
                  <span>Unlock Admin Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Access Helper */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-500">
              Assigned Password: <code className="font-mono font-black text-[#0B1E3D] bg-slate-100 px-1.5 py-0.5 rounded">VKP0226</code>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-slate-400 pb-4">
          © {new Date().getFullYear()} Safaaira.in Enterprise Operations • Secure Administrative Gateway
        </div>

      </div>
    );
  }

  // --- 2. AUTHENTICATED ADMIN DASHBOARD ---
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950 font-sans">
      
      {/* Top Admin Navbar */}
      <header className="bg-[#0B1E3D] text-white sticky top-0 z-30 shadow-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center font-black text-lg shadow-sm">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight leading-tight">
                  Safaaira <span className="text-amber-400">Admin Hub</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Operational Database
                </span>
              </div>
            </Link>

            <span className="hidden md:inline-block px-2.5 py-1 rounded-md bg-white/10 text-amber-300 text-xs font-mono font-bold border border-white/10">
              Auth: VKP0226 (SuperAdmin)
            </span>
          </div>

          {/* Top Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3 h-3 text-amber-400" />
            </Link>

            <button
              onClick={() => fetchAdminBookings()}
              disabled={loadingBookings}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loadingBookings ? 'animate-spin text-amber-400' : ''}`} />
            </button>

            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Admin Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow space-y-8">
        
        {/* KPI Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Bookings</span>
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0B1E3D] flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">{stats.totalBookings}</div>
            <span className="text-[11px] text-emerald-600 font-semibold block">Across all Metro Hubs</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Revenue</span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">₹{stats.totalRevenue.toLocaleString()}</div>
            <span className="text-[11px] text-slate-500 font-medium block">Total pipeline value</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Techs Assigned</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600">{stats.statusCounts.TechnicianAssigned}</div>
            <span className="text-[11px] text-emerald-700 font-semibold block">Dispatched & active</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">In Progress</span>
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-purple-600">{stats.statusCounts.InProgress}</div>
            <span className="text-[11px] text-purple-700 font-semibold block">Currently at site</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2 col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Completed</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">{stats.statusCounts.Completed}</div>
            <span className="text-[11px] text-slate-500 font-semibold block">100% Quality approved</span>
          </div>
        </div>

        {/* Operational Controls & Filter Toolbar */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID (SAF-...), Name, Phone, City..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm bg-slate-50 focus:bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
              />
            </div>

            {/* Filters & Action CTAs */}
            <div className="flex flex-wrap items-center gap-2.5">
              
              {/* City Filter */}
              <select
                value={selectedCityFilter}
                onChange={(e) => setSelectedCityFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
              >
                <option value="ALL">📍 All Cities</option>
                {CITIES_SERVICED.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1E3D]"
              >
                <option value="ALL">📋 All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Technician Assigned">Technician Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              {/* Export CSV */}
              <button
                onClick={exportCSV}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
                title="Download CSV report"
              >
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Export CSV</span>
              </button>

              {/* Manual Direct Booking CTA */}
              <button
                onClick={() => setNewBookingModal(true)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1E3D] hover:bg-[#152e5a] text-white text-xs font-bold shadow-md transition-colors"
              >
                <Plus className="w-4 h-4 text-amber-400" />
                <span>+ Phone Booking</span>
              </button>

            </div>

          </div>

          {/* Quick Filter Badges */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-400 font-semibold">Quick View:</span>
            {['ALL', 'Confirmed', 'Technician Assigned', 'In Progress', 'Completed'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatusFilter(st)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  selectedStatusFilter === st
                    ? 'bg-[#0B1E3D] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {st}
              </button>
            ))}
            <span className="text-slate-400 ml-auto font-mono text-[11px]">
              Showing {filteredBookings.length} of {bookings.length} jobs
            </span>
          </div>

        </div>

        {/* Live Bookings Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          
          <div className="p-5 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-black text-[#0B1E3D] flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-700" />
              <span>Customer Booking Dispatch Stream</span>
            </h2>
            <span className="text-xs text-slate-500 font-semibold">
              Real-Time Synchronized
            </span>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No bookings match your filter</h3>
              <p className="text-xs text-slate-500">Try changing your search keywords or status filter.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatusFilter('ALL');
                  setSelectedCityFilter('ALL');
                }}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-300"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase font-black text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">Booking ID & Date</th>
                    <th className="py-3.5 px-4">Customer Details</th>
                    <th className="py-3.5 px-4">Service & Amount</th>
                    <th className="py-3.5 px-4">City & Address</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Assigned Tech & OTP</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredBookings.map((booking) => {
                    const cleanPhone = booking.phone?.replace(/\D/g, '') || '';
                    const waLink = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=Hello%20${encodeURIComponent(
                      booking.fullName
                    )}%2C%20this%20is%20Safaaira%20Operations.%20Your%20booking%20${booking.id}%20is%20scheduled%20with%20Tech%20${encodeURIComponent(
                      booking.technicianName || 'Specialist'
                    )}.%20OTP%20for%20service%20is%20${booking.otp}.`;

                    return (
                      <tr key={booking.id} className="hover:bg-slate-50/80 transition-colors">
                        
                        {/* ID & Date */}
                        <td className="py-4 px-4 align-top">
                          <span className="font-mono font-black text-[#0B1E3D] text-xs bg-slate-100 px-2 py-0.5 rounded border border-slate-200 block w-max mb-1">
                            {booking.id}
                          </span>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{booking.preferredDate}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 font-medium">
                            {booking.preferredTimeSlot}
                          </div>
                        </td>

                        {/* Customer */}
                        <td className="py-4 px-4 align-top">
                          <strong className="text-slate-900 text-xs block font-bold">
                            {booking.fullName}
                          </strong>
                          <div className="flex items-center gap-2 mt-1">
                            <a
                              href={`tel:${booking.phone}`}
                              className="text-xs text-blue-700 hover:underline font-mono"
                            >
                              {booking.phone}
                            </a>
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                              title="Chat with customer on WhatsApp"
                            >
                              <MessageSquare className="w-3 h-3" />
                            </a>
                          </div>
                          {booking.email && (
                            <span className="text-[10px] text-slate-500 block truncate max-w-[150px]">
                              {booking.email}
                            </span>
                          )}
                        </td>

                        {/* Service & Amount */}
                        <td className="py-4 px-4 align-top">
                          <span className="font-bold text-slate-800 text-xs block capitalize">
                            {booking.service} Cleaning
                          </span>
                          <span className="text-[10px] text-slate-500 uppercase tracking-wide bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded border border-amber-200 font-bold">
                            {booking.packageType || 'Standard'}
                          </span>
                          <strong className="text-slate-950 text-sm font-black block mt-1">
                            ₹{booking.estimatedAmount}
                          </strong>
                        </td>

                        {/* Address & City */}
                        <td className="py-4 px-4 align-top max-w-[200px]">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[10px] font-bold mb-1">
                            <MapPin className="w-3 h-3 text-blue-600" />
                            {booking.city} ({booking.pincode})
                          </span>
                          <p className="text-[11px] text-slate-600 leading-tight line-clamp-2">
                            {booking.address}
                          </p>
                          {booking.specialInstructions && (
                            <span className="text-[10px] text-amber-700 italic block mt-1">
                              Note: {booking.specialInstructions}
                            </span>
                          )}
                        </td>

                        {/* Status Selector */}
                        <td className="py-4 px-4 align-top">
                          <select
                            value={booking.status || 'Confirmed'}
                            onChange={(e) => updateBookingStatus(booking.id!, e.target.value)}
                            className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none cursor-pointer ${
                              booking.status === 'Completed'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : booking.status === 'In Progress'
                                ? 'bg-purple-50 text-purple-800 border-purple-300'
                                : booking.status === 'Technician Assigned'
                                ? 'bg-blue-50 text-blue-800 border-blue-300'
                                : booking.status === 'Cancelled'
                                ? 'bg-red-50 text-red-800 border-red-300'
                                : 'bg-amber-50 text-amber-800 border-amber-300'
                            }`}
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Technician Assigned">Technician Assigned</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                        {/* Tech & OTP */}
                        <td className="py-4 px-4 align-top">
                          <span className="text-[11px] text-slate-800 font-bold block">
                            {booking.technicianName || 'Unassigned'}
                          </span>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-[10px] text-slate-400">Security OTP:</span>
                            <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded text-[11px] border border-emerald-200">
                              {booking.otp}
                            </span>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4 align-top text-right space-x-1 whitespace-nowrap">
                          <button
                            onClick={() => setViewingReceipt(booking)}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                            title="View Job Card / Print Receipt"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBooking(booking.id!)}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                            title="Delete Booking"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </main>

      {/* --- CREATE MANUAL PHONE BOOKING MODAL --- */}
      {newBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0B1E3D] flex items-center justify-center font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#0B1E3D]">Manual Helpline / Offline Booking</h3>
                  <span className="text-xs text-slate-500">Add phone reservation directly to the live queue</span>
                </div>
              </div>
              <button
                onClick={() => setNewBookingModal(false)}
                className="text-slate-400 hover:text-slate-700 text-xl font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateManualBooking} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Customer Full Name *</label>
                  <input
                    type="text"
                    required
                    value={manualForm.fullName}
                    onChange={(e) => setManualForm({ ...manualForm, fullName: e.target.value })}
                    placeholder="e.g. Rajesh Singhal"
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={manualForm.phone}
                    onChange={(e) => setManualForm({ ...manualForm, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Service Category</label>
                  <select
                    value={manualForm.service}
                    onChange={(e) => setManualForm({ ...manualForm, service: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="sofa">🛋️ Sofa Cleaning</option>
                    <option value="curtain">🪟 Curtain Steam Clean</option>
                    <option value="mattress">🛏️ Mattress Sanitization</option>
                    <option value="carpet">🧶 Carpet & Rug Spa</option>
                    <option value="custom">✨ Whole Home Bundle</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Package Tier</label>
                  <select
                    value={manualForm.packageType}
                    onChange={(e) => setManualForm({ ...manualForm, packageType: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="basic">Basic Fresh Clean</option>
                    <option value="standard">Standard Deep Spa</option>
                    <option value="premium">Royal Shield & UV-C</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Service City</label>
                  <select
                    value={manualForm.city}
                    onChange={(e) => setManualForm({ ...manualForm, city: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  >
                    {CITIES_SERVICED.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Pincode</label>
                  <input
                    type="text"
                    value={manualForm.pincode}
                    onChange={(e) => setManualForm({ ...manualForm, pincode: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Complete Address *</label>
                <textarea
                  required
                  rows={2}
                  value={manualForm.address}
                  onChange={(e) => setManualForm({ ...manualForm, address: e.target.value })}
                  placeholder="Flat, building, landmark..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Date</label>
                  <input
                    type="date"
                    value={manualForm.preferredDate}
                    onChange={(e) => setManualForm({ ...manualForm, preferredDate: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Slot</label>
                  <select
                    value={manualForm.preferredTimeSlot}
                    onChange={(e) => setManualForm({ ...manualForm, preferredTimeSlot: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="09:00 AM - 12:00 PM">09:00 AM - 12:00 PM</option>
                    <option value="12:00 PM - 03:00 PM">12:00 PM - 03:00 PM</option>
                    <option value="03:00 PM - 06:00 PM">03:00 PM - 06:00 PM</option>
                    <option value="Express Slot (under 2 hrs)">Express Dispatch</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Estimated Amount (₹)</label>
                  <input
                    type="number"
                    value={manualForm.estimatedAmount}
                    onChange={(e) => setManualForm({ ...manualForm, estimatedAmount: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Assign Master Tech</label>
                  <input
                    type="text"
                    value={manualForm.technicianName}
                    onChange={(e) => setManualForm({ ...manualForm, technicianName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setNewBookingModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0B1E3D] text-white font-bold hover:bg-[#152e5a]"
                >
                  Save & Dispatch Booking
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* --- VIEW JOB CARD / RECEIPT MODAL --- */}
      {viewingReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            
            <button
              onClick={() => setViewingReceipt(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-xl font-bold"
            >
              ✕
            </button>

            <div className="text-center pb-4 border-b border-slate-200 space-y-1">
              <div className="inline-block p-2 rounded-xl bg-[#0B1E3D] text-amber-400 mb-2 font-black text-xl">
                Safaaira.in
              </div>
              <h3 className="text-xl font-black text-slate-900">Official Job Slip & Service Card</h3>
              <p className="text-xs text-slate-500">Booking Reference: <strong className="font-mono text-[#0B1E3D]">{viewingReceipt.id}</strong></p>
            </div>

            <div className="my-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-500">Customer:</span>
                <strong className="text-slate-900">{viewingReceipt.fullName} ({viewingReceipt.phone})</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service:</span>
                <strong className="text-slate-900 capitalize">{viewingReceipt.service} - {viewingReceipt.packageType}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Slot:</span>
                <span className="text-slate-900">{viewingReceipt.preferredDate} ({viewingReceipt.preferredTimeSlot})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service OTP:</span>
                <strong className="font-mono text-emerald-700 text-sm">{viewingReceipt.otp}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Assigned Tech:</span>
                <span className="text-slate-900">{viewingReceipt.technicianName}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-700 font-bold">Total Payable Amount:</span>
                <strong className="text-base font-black text-[#0B1E3D]">₹{viewingReceipt.estimatedAmount}</strong>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-xl bg-[#0B1E3D] text-white text-xs font-bold hover:bg-[#152e5a] flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Print Job Card</span>
              </button>
              <button
                onClick={() => setViewingReceipt(null)}
                className="px-4 py-3 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
