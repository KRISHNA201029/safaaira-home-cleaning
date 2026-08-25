import { NextRequest, NextResponse } from 'next/server';
import {
  sanitizeInput,
  validatePhone,
  validatePincode,
  validateEmail,
  checkRateLimit,
  generateBookingId,
  generateServiceOTP,
} from '@/lib/security';
import { BookingSubmission } from '@/lib/types';
import { MANAGER_CONTACT } from '@/lib/data';

export const dynamic = 'force-dynamic';

// In-memory persistent database for bookings (server-side)
// Shared across the applet lifecycle for live tracking and lookup
declare global {
  var __saf_bookings_db: Map<string, BookingSubmission> | undefined;
}

if (!global.__saf_bookings_db) {
  global.__saf_bookings_db = new Map<string, BookingSubmission>();
  
  // Seed a demo booking so users can test tracking immediately
  const demoBooking: BookingSubmission = {
    id: 'SAF-78291',
    fullName: 'Ananya Sharma',
    phone: '+91 98765 43210',
    email: 'ananya.s@example.com',
    service: 'sofa',
    serviceDetails: '5-Seater L-Shape Sofa Deep Shampooing',
    address: 'Flat 402, Lotus Grandeur, Linking Road, Bandra West',
    pincode: '400050',
    city: 'Mumbai',
    preferredDate: '2026-08-26',
    preferredTimeSlot: '11:00 AM - 01:00 PM',
    packageType: 'standard',
    estimatedAmount: 899,
    status: 'Technician Assigned',
    technicianName: 'Suresh Kumar (Verified Master Tech)',
    technicianPhone: '+91 98123 45678',
    otp: '4829',
    timestamp: new Date().toISOString(),
  };
  global.__saf_bookings_db.set(demoBooking.id!, demoBooking);
}

const bookingsDb = global.__saf_bookings_db;

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'anonymous-client';
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many requests. Please wait a minute before submitting again.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil(rateCheck.retryAfterMs / 1000)),
          },
        }
      );
    }

    const body = await req.json();

    // 2. Honeypot Bot Trap Check
    // If hidden 'honeypot' or 'bot_catch' is filled, it's an automated bot
    if (body.honeypot || body.bot_catch || body.website_url) {
      // Return deceptive 200 to confuse malicious bots without recording
      return NextResponse.json({
        success: true,
        bookingId: generateBookingId(),
        message: 'Booking processed successfully.',
      });
    }

    // 3. Strict Input Sanitization
    const fullName = sanitizeInput(body.fullName);
    const rawPhone = String(body.phone || '');
    const email = sanitizeInput(body.email);
    const address = sanitizeInput(body.address);
    const pincode = sanitizeInput(body.pincode);
    const city = sanitizeInput(body.city || 'Mumbai');
    const service = sanitizeInput(body.service || 'sofa') as BookingSubmission['service'];
    const serviceDetails = sanitizeInput(body.serviceDetails || '');
    const preferredDate = sanitizeInput(body.preferredDate);
    const preferredTimeSlot = sanitizeInput(body.preferredTimeSlot || '10:00 AM - 01:00 PM');
    const specialInstructions = sanitizeInput(body.specialInstructions || '');
    const packageType = sanitizeInput(body.packageType || 'standard') as BookingSubmission['packageType'];
    const estimatedAmount = Number(body.estimatedAmount) || 899;

    // 4. Data Validation
    if (!fullName || fullName.length < 2 || fullName.length > 80) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid full name (2-80 characters).' },
        { status: 400 }
      );
    }

    const phoneValidation = validatePhone(rawPhone);
    if (!phoneValidation.isValid) {
      return NextResponse.json(
        { success: false, error: phoneValidation.error || 'Invalid mobile number.' },
        { status: 400 }
      );
    }

    const pincodeValidation = validatePincode(pincode);
    if (!pincodeValidation.isValid) {
      return NextResponse.json(
        { success: false, error: pincodeValidation.error || 'Invalid postal pincode.' },
        { status: 400 }
      );
    }

    if (email) {
      const emailValidation = validateEmail(email);
      if (!emailValidation.isValid) {
        return NextResponse.json(
          { success: false, error: emailValidation.error || 'Invalid email address.' },
          { status: 400 }
        );
      }
    }

    if (!address || address.length < 5) {
      return NextResponse.json(
        { success: false, error: 'Please provide a complete street address & flat/house number.' },
        { status: 400 }
      );
    }

    // 5. Generate Secure Booking Record & Assign Master Tech
    const bookingId = generateBookingId();
    const serviceOtp = generateServiceOTP();

    const techNames = [
      'Rajesh Sharma (Senior Fabric Specialist)',
      'Vikramaditya Rao (UV-C & Extraction Expert)',
      'Mohammed Irfan (Certified Master Tech)',
      'Sunil Gaikwad (Steam & Fabric Care Lead)',
    ];
    const assignedTech = techNames[Math.floor(Math.random() * techNames.length)];

    const newBooking: BookingSubmission = {
      id: bookingId,
      fullName,
      phone: phoneValidation.formatted,
      email: email || undefined,
      service,
      serviceDetails: serviceDetails || `${service.toUpperCase()} Deep Cleaning Package`,
      address,
      pincode,
      city,
      preferredDate: preferredDate || new Date().toISOString().split('T')[0],
      preferredTimeSlot,
      specialInstructions,
      packageType,
      estimatedAmount,
      status: 'Confirmed',
      technicianName: assignedTech,
      technicianPhone: '+91 98765 12340',
      otp: serviceOtp,
      timestamp: new Date().toISOString(),
    };

    // Store in database
    bookingsDb.set(bookingId, newBooking);

    // Build WhatsApp Confirmation Message URL for customer ease
    const displayPkg = (packageType || 'standard').toUpperCase();
    const waText = encodeURIComponent(
      `Hello Safaaira Manager! I just booked a fabric cleaning service on Safaaira.in.\n` +
      `📌 Booking ID: ${bookingId}\n` +
      `👤 Name: ${fullName}\n` +
      `🛋️ Service: ${service.toUpperCase()} (${displayPkg})\n` +
      `📅 Date & Slot: ${newBooking.preferredDate} (${preferredTimeSlot})\n` +
      `📍 City: ${city} (Pincode: ${pincode})\n` +
      `💰 Total: ₹${estimatedAmount}\n` +
      `Please confirm technician dispatch!`
    );
    const whatsappUrl = `https://wa.me/91${MANAGER_CONTACT.phone}?text=${waText}`;

    return NextResponse.json({
      success: true,
      booking: newBooking,
      whatsappUrl,
      message: 'Your cleaning slot has been secured with Safaaira Certified Techs!',
    });
  } catch (error) {
    console.error('Error handling booking request:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error while processing booking. Please try again.' },
      { status: 500 }
    );
  }
}
