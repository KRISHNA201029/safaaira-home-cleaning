import { NextRequest, NextResponse } from 'next/server';
import { sanitizeInput, checkRateLimit } from '@/lib/security';
import { BookingSubmission } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'anon';
    const rateCheck = checkRateLimit(`track_${ip}`);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many search requests. Please wait a moment.' },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(req.url);
    const query = sanitizeInput(searchParams.get('query') || '').toUpperCase().trim();

    if (!query) {
      return NextResponse.json(
        { success: false, error: 'Please enter a Booking ID (e.g., SAF-78291) or 10-digit Phone Number.' },
        { status: 400 }
      );
    }

    const db: Map<string, BookingSubmission> = global.__saf_bookings_db || new Map();
    let foundBooking: BookingSubmission | null = null;

    // Search by ID
    if (db.has(query)) {
      foundBooking = db.get(query) || null;
    } else {
      // Search by phone digits
      const digitsOnly = query.replace(/\D/g, '');
      for (const booking of db.values()) {
        const bookingPhoneDigits = booking.phone.replace(/\D/g, '');
        if (bookingPhoneDigits.includes(digitsOnly) && digitsOnly.length >= 6) {
          foundBooking = booking;
          break;
        }
      }
    }

    if (!foundBooking) {
      return NextResponse.json({
        success: false,
        error: `No active booking found matching "${query}". Try searching with demo ID: SAF-78291`,
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      booking: foundBooking,
    });
  } catch (err) {
    console.error('Error tracking booking:', err);
    return NextResponse.json(
      { success: false, error: 'Unable to track booking at this time.' },
      { status: 500 }
    );
  }
}
