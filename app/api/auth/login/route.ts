import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, createSessionToken, SessionUser } from '@/lib/auth-session';
import { getMongoClient } from '@/lib/mongodb';

const DB_NAME = process.env.MONGODB_DB_NAME || 'silkscent';
const COLLECTION_NAME = 'users';

type LoginPayload = {
  mobile: string;
  password: string;
};

function verifyPassword(password: string, storedHash: string) {
  const [salt, hash] = storedHash.split(':');
  if (!salt || !hash) return false;

  const derived = crypto.scryptSync(password, salt, 64).toString('hex');

  const derivedBuf = Buffer.from(derived, 'hex');
  const hashBuf = Buffer.from(hash, 'hex');

  return (
    derivedBuf.length === hashBuf.length &&
    crypto.timingSafeEqual(derivedBuf, hashBuf)
  );
}

export async function POST(req: Request) {
  try {
    const { mobile, password } = (await req.json()) as LoginPayload;

    if (!/^\d{10}$/.test(mobile) || !password?.trim()) {
      return NextResponse.json(
        { error: 'Invalid mobile or password.' },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const users = db.collection(COLLECTION_NAME);

    const user = await users.findOne<{ 
      _id: unknown;
      name: string;
      email: string;
      mobile: string;
      age: number;
      address: string;
      passwordHash: string;
    }>({ mobile });

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: 'Invalid mobile number or password.' },
        { status: 401 }
      );
    }

    const isValid = verifyPassword(password, user.passwordHash);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid mobile number or password.' },
        { status: 401 }
      );
    }

    const sessionUser: SessionUser = {
      userId: String(user._id),
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      age: user.age,
      address: user.address,
    };

    const response = NextResponse.json(
      { success: true, user: sessionUser },
      { status: 200 }
    );

    response.cookies.set(SESSION_COOKIE_NAME, createSessionToken(sessionUser), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Failed to log in:', error);

    return NextResponse.json(
      { error: 'Failed to log in. Please try again.' },
      { status: 500 }
    );
  }
}

