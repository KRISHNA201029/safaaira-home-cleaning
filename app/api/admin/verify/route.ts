import { NextRequest, NextResponse } from 'next/server';
import { validateAdminSessionToken, revokeAdminSessionToken } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const isValid = validateAdminSessionToken(authHeader);

  if (!isValid) {
    return NextResponse.json(
      { success: false, authenticated: false, error: 'Unauthorized or expired session.' },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    authenticated: true,
    user: {
      role: 'Master Admin',
      accessLevel: 'Full Operations Control',
    },
  });
}

export async function POST(req: NextRequest) {
  // Logout
  const authHeader = req.headers.get('authorization');
  if (authHeader) {
    revokeAdminSessionToken(authHeader);
  }

  return NextResponse.json({
    success: true,
    message: 'Logged out successfully.',
  });
}
