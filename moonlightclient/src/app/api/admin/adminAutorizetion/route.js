import { NextResponse } from 'next/server';
import { getAdminSession, isAdminSessionValid } from '@/lib/adminAuth';

export async function GET() {
  const session = await getAdminSession();
  const isAuthenticated = isAdminSessionValid(session);
  return NextResponse.json({
    isAuthenticated,
    username: isAuthenticated ? session.username || null : null,
  });
}
