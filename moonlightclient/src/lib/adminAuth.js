import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { NextResponse } from 'next/server';
import { ADMIN_SESSION_TTL_SECONDS, sessionOptions } from '@/lib/session';

const ADMIN_SESSION_TTL_MS = ADMIN_SESSION_TTL_SECONDS * 1000;

export async function getAdminSession() {
  return await getIronSession(await cookies(), sessionOptions);
}

export function isAdminSessionValid(session, now = Date.now()) {
  if (session?.isAuthenticated !== true) {
    return false;
  }

  const loginAt = session.loginAt;
  return (
    typeof loginAt === 'number' &&
    Number.isFinite(loginAt) &&
    loginAt <= now &&
    now - loginAt < ADMIN_SESSION_TTL_MS
  );
}

export async function verifyAdminSession() {
  const session = await getAdminSession();
  return isAdminSessionValid(session);
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!isAdminSessionValid(session)) {
    return null;
  }
  return session;
}

export function unauthorizedJson() {
  return NextResponse.json({ success: false, error: 'Unauthorized access' }, { status: 401 });
}
