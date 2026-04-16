import { NextResponse } from 'next/server';
import { getSessionUser, SESSION_COOKIE_NAME } from '@/lib/auth-session';

export async function GET() {
  const user = await getSessionUser();

  if (!user) {
    const response = NextResponse.json({ user: null }, { status: 200 });
    response.cookies.set(SESSION_COOKIE_NAME, '', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 0,
    });
    return response;
  }

  return NextResponse.json({ user }, { status: 200 });
}
