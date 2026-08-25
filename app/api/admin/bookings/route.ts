import { NextRequest, NextResponse } from 'next/server';
import { validateAdminSessionToken } from '@/lib/adminAuth';
import { BookingSubmission } from '@/lib/types';
import { generateBookingId, generateServiceOTP } from '@/lib/security';

export const dynamic = 'force-dynamic';

declare global {
  var __saf_bookings_db: Map<string, BookingSubmission> | undefined;
}

if (!global.__saf_bookings_db) {
  global.__saf_bookings_db = new Map<string, BookingSubmission>();
}

const bookingsDb = global.__saf_bookings_db;

// Helper to seed rich realistic bookings if DB is low on entries
function ensureSeedBookings() {
  if (bookingsDb.size >= 5) return;

  const initialSeeds: BookingSubmission[] = [
    {
      id: 'SAF-78291',
      fullName: 'Ananya Sharma',
      phone: '+91 98765 43210',
      email: 'ananya.s@example.com',
      service: 'sofa',
      serviceDetails: '5-Seater L-Shape Velvet Sofa Deep Shampooing',
      address: 'Flat 402, Lotus Grandeur, Linking Road, Bandra West',
      pincode: '400050',
      city: 'Mumbai',
      preferredDate: '2026-08-26',
      preferredTimeSlot: '10:00 AM - 01:00 PM',
      packageType: 'standard',
      estimatedAmount: 1299,
      status: 'Technician Assigned',
      technicianName: 'Suresh Kumar (Senior Fabric Specialist)',
      technicianPhone: '+91 98123 45678',
      otp: '4829',
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    },
    {
      id: 'SAF-91042',
      fullName: 'Rohan Deshmukh',
      phone: '+91 99234 56789',
      email: 'rohan.deshmukh@gmail.com',
      service: 'curtain',
      serviceDetails: '8 Hanging Pleated Linen Curtains High-Pressure Steam Spa',
      address: 'Villa 14, Palm Meadows, Whitefield',
      pincode: '560066',
      city: 'Bengaluru',
      preferredDate: '2026-08-26',
      preferredTimeSlot: '02:00 PM - 05:00 PM',
      packageType: 'premium',
      estimatedAmount: 2499,
      status: 'In Progress',
      technicianName: 'Karthik Rao (Curtain & Steam Lead)',
      technicianPhone: '+91 99876 54321',
      otp: '7193',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    },
    {
      id: 'SAF-44512',
      fullName: 'Priya Mehra',
      phone: '+91 98112 34567',
      email: 'priya.mehra@corporate.in',
      service: 'mattress',
      serviceDetails: 'King Size Memory Foam Mattress UV-C Anti-Mite Sanitization',
      address: 'Tower 3, Apt 1102, DLF Phase 5, Golf Course Road',
      pincode: '122002',
      city: 'Delhi NCR',
      preferredDate: '2026-08-27',
      preferredTimeSlot: '09:00 AM - 12:00 PM',
      packageType: 'premium',
      estimatedAmount: 1899,
      status: 'Confirmed',
      technicianName: 'Mohammed Irfan (Certified UV-C Tech)',
      technicianPhone: '+91 98765 88990',
      otp: '6241',
      timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    },
    {
      id: 'SAF-83190',
      fullName: 'Vikramaditya Singhania',
      phone: '+91 97654 32109',
      email: 'vikram.singh@outlook.com',
      service: 'carpet',
      serviceDetails: 'Hand-Knotted Kashmiri Silk Rug Bio-Enzyme Deep Bath',
      address: 'Row House 7, Amanora Park Town, Hadapsar',
      pincode: '411028',
      city: 'Pune',
      preferredDate: '2026-08-25',
      preferredTimeSlot: '11:00 AM - 02:00 PM',
      packageType: 'premium',
      estimatedAmount: 3200,
      status: 'Completed',
      technicianName: 'Santosh Gaikwad (Rug Restoration Master)',
      technicianPhone: '+91 98675 11223',
      otp: '9034',
      timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    },
    {
      id: 'SAF-55201',
      fullName: 'Dr. Kavita Reddy',
      phone: '+91 98490 12345',
      email: 'kavita.reddy@apollo.org',
      service: 'custom',
      serviceDetails: 'Full 3BHK Fabric Deep Clean (Sofa + 6 Curtains + 2 Mattresses)',
      address: 'Road No. 36, Jubilee Hills, Near Metro Station',
      pincode: '500033',
      city: 'Hyderabad',
      preferredDate: '2026-08-28',
      preferredTimeSlot: '10:00 AM - 02:00 PM',
      packageType: 'custom',
      estimatedAmount: 4899,
      status: 'Confirmed',
      technicianName: 'Venkatesh Babu (Team Lead Dispatch)',
      technicianPhone: '+91 98480 99887',
      otp: '3812',
      timestamp: new Date(Date.now() - 1000 * 60 * 420).toISOString(),
    },
  ];

  initialSeeds.forEach((b) => {
    if (!bookingsDb.has(b.id!)) {
      bookingsDb.set(b.id!, b);
    }
  });
}

// GET: Return all bookings & metrics (Protected)
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!validateAdminSessionToken(authHeader)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized. Admin password VKP0226 session required.' },
      { status: 401 }
    );
  }

  ensureSeedBookings();

  const allBookings = Array.from(bookingsDb.values()).sort(
    (a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime()
  );

  // Compute stats
  const totalBookings = allBookings.length;
  const totalRevenue = allBookings.reduce((sum, b) => sum + (b.estimatedAmount || 0), 0);
  const statusCounts = {
    Confirmed: allBookings.filter((b) => b.status === 'Confirmed').length,
    TechnicianAssigned: allBookings.filter((b) => b.status === 'Technician Assigned').length,
    InProgress: allBookings.filter((b) => b.status === 'In Progress').length,
    Completed: allBookings.filter((b) => b.status === 'Completed').length,
    Cancelled: allBookings.filter((b) => b.status === 'Cancelled').length,
  };

  return NextResponse.json({
    success: true,
    bookings: allBookings,
    stats: {
      totalBookings,
      totalRevenue,
      statusCounts,
    },
  });
}

// PATCH: Update booking status, technician, or OTP (Protected)
export async function PATCH(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!validateAdminSessionToken(authHeader)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized. Valid admin session token required.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { id, status, technicianName, technicianPhone, otp, estimatedAmount, specialInstructions } = body;

    if (!id || !bookingsDb.has(id)) {
      return NextResponse.json(
        { success: false, error: 'Booking ID not found in system.' },
        { status: 404 }
      );
    }

    const current = bookingsDb.get(id)!;
    const updated: BookingSubmission = {
      ...current,
      ...(status ? { status } : {}),
      ...(technicianName !== undefined ? { technicianName } : {}),
      ...(technicianPhone !== undefined ? { technicianPhone } : {}),
      ...(otp !== undefined ? { otp } : {}),
      ...(estimatedAmount !== undefined ? { estimatedAmount: Number(estimatedAmount) } : {}),
      ...(specialInstructions !== undefined ? { specialInstructions } : {}),
    };

    bookingsDb.set(id, updated);

    return NextResponse.json({
      success: true,
      message: `Booking ${id} updated successfully.`,
      booking: updated,
    });
  } catch (err) {
    console.error('Error updating booking:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to update booking.' },
      { status: 500 }
    );
  }
}

// DELETE: Remove booking (Protected)
export async function DELETE(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!validateAdminSessionToken(authHeader)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized.' },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id || !bookingsDb.has(id)) {
      return NextResponse.json(
        { success: false, error: 'Booking ID not found.' },
        { status: 404 }
      );
    }

    bookingsDb.delete(id);

    return NextResponse.json({
      success: true,
      message: `Booking ${id} deleted successfully.`,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete booking.' },
      { status: 500 }
    );
  }
}

// POST: Create manual offline / phone booking from Admin Dashboard
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!validateAdminSessionToken(authHeader)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const bookingId = generateBookingId();
    const serviceOtp = generateServiceOTP();

    const newBooking: BookingSubmission = {
      id: bookingId,
      fullName: body.fullName || 'Walk-in / Phone Customer',
      phone: body.phone || '+91 98000 00000',
      email: body.email || undefined,
      service: body.service || 'sofa',
      serviceDetails: body.serviceDetails || 'Direct Phone Reservation',
      address: body.address || 'Address provided via call',
      pincode: body.pincode || '400001',
      city: body.city || 'Mumbai',
      preferredDate: body.preferredDate || new Date().toISOString().split('T')[0],
      preferredTimeSlot: body.preferredTimeSlot || '10:00 AM - 01:00 PM',
      specialInstructions: body.specialInstructions || 'Direct Admin Entry',
      packageType: body.packageType || 'standard',
      estimatedAmount: Number(body.estimatedAmount) || 999,
      status: body.status || 'Confirmed',
      technicianName: body.technicianName || 'Rajesh Sharma (Senior Fabric Specialist)',
      technicianPhone: body.technicianPhone || '+91 98765 12340',
      otp: serviceOtp,
      timestamp: new Date().toISOString(),
    };

    bookingsDb.set(bookingId, newBooking);

    return NextResponse.json({
      success: true,
      booking: newBooking,
      message: 'Direct booking created successfully.',
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: 'Failed to create manual booking.' },
      { status: 500 }
    );
  }
}
