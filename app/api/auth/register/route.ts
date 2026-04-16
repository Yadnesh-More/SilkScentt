import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth-session';
import { getMongoClient } from '@/lib/mongodb';

const DB_NAME = process.env.MONGODB_DB_NAME || 'silkscent';
const COLLECTION_NAME = 'users';

type RegisterPayload = {
  name: string;
  email: string;
  mobile: string;
  dob: string;
  age: number;
  address: string;
  password: string;
  otpVerified: boolean;
};

function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function isValidPayload(payload: RegisterPayload) {
  return (
    payload.name.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) &&
    /^\d{10}$/.test(payload.mobile) &&
    typeof payload.age === 'number' &&
    payload.age >= 0 &&
    payload.address.trim().length > 0 &&
    payload.password.trim().length >= 6 &&
    payload.otpVerified
  );
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as RegisterPayload;

    if (!isValidPayload(payload)) {
      return NextResponse.json(
        { error: 'Please complete the authentication form correctly.' },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const users = db.collection(COLLECTION_NAME);

    await users.createIndex({ mobile: 1 }, { unique: true });
    await users.createIndex({ email: 1 }, { unique: true });

    const existingUser = await users.findOne({ mobile: payload.mobile });
    const existingEmail = await users.findOne({ email: payload.email.trim().toLowerCase() });

    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this mobile number already exists.' },
        { status: 409 }
      );
    }

    if (existingEmail) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const result = await users.insertOne({
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      mobile: payload.mobile,
      dob: payload.dob,
      age: payload.age,
      address: payload.address.trim(),
      passwordHash: hashPassword(payload.password),
      createdAt: new Date(),
    });

    const userId =
      result.insertedId instanceof ObjectId
        ? result.insertedId.toHexString()
        : String(result.insertedId);

    const response = NextResponse.json(
      {
        success: true,
        user: {
          userId,
          name: payload.name.trim(),
          email: payload.email.trim().toLowerCase(),
          mobile: payload.mobile,
          age: payload.age,
          address: payload.address.trim(),
        },
      },
      { status: 201 }
    );

    response.cookies.set(SESSION_COOKIE_NAME, createSessionToken({
      userId,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      mobile: payload.mobile,
      age: payload.age,
      address: payload.address.trim(),
    }), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Failed to register user:', error);

    return NextResponse.json(
      { error: 'Failed to create account. Please try again.' },
      { status: 500 }
    );
  }
}
