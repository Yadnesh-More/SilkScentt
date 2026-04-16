import { NextResponse } from 'next/server';
import { getMongoClient } from '@/lib/mongodb';

const DB_NAME = process.env.MONGODB_DB_NAME || 'silkscent';
const COLLECTION_NAME = 'contact_messages';

type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
};

function isValidPayload(payload: ContactPayload) {
  return (
    payload.firstName.trim().length > 0 &&
    payload.lastName.trim().length > 0 &&
    payload.email.trim().length > 0 &&
    payload.subject.trim().length > 0 &&
    payload.message.trim().length > 0
  );
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as ContactPayload;

    if (!isValidPayload(payload)) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const db = client.db(DB_NAME);

    await db.collection(COLLECTION_NAME).insertOne({
      ...payload,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('Failed to save contact message:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
