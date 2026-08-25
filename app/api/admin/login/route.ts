import { NextRequest, NextResponse } from 'next/server';
import {
  verifyAdminPassword,
  generateAdminSessionToken,
  recordFailedAdminLogin,
  resetFailedAdminLogin,
  checkAdminBruteForce,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'admin-client';
    
    // Check brute force protection
    const bruteForceStatus = checkAdminBruteForce(ip);
    if (!bruteForceStatus.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many failed login attempts. Account temporarily locked. Please try again in ${bruteForceStatus.remainingLockoutSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { password } = body;

    if (!password) {
      return NextResponse.json(
        { success: false, error: 'Password is required to access Safaaira Admin Portal.' },
        { status: 400 }
      );
    }

    const isValid = verifyAdminPassword(password);

    if (!isValid) {
      recordFailedAdminLogin(ip);
      return NextResponse.json(
        { success: false, error: 'Invalid admin password. Access denied.' },
        { status: 401 }
      );
    }

    // Success: reset attempts & generate session token
    resetFailedAdminLogin(ip);
    const token = generateAdminSessionToken();

    return NextResponse.json({
      success: true,
      token,
      message: 'Admin access granted. Welcome to Safaaira Command Hub.',
      role: 'SuperAdmin',
      expiresIn: '24 Hours',
    });
  } catch (err) {
    console.error('Admin login error:', err);
    return NextResponse.json(
      { success: false, error: 'Internal server error during authentication.' },
      { status: 500 }
    );
  }
}
