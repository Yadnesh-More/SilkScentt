import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getSessionUser } from '@/lib/auth-session';
import { getMongoClient } from '@/lib/mongodb';
import { getProductById } from '@/lib/products';

const DB_NAME = process.env.MONGODB_DB_NAME || 'silkscent';
const ORDERS_COLLECTION = 'orders';

export type OrderLineItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  type: string;
  image: string;
};

export type ShippingPayload = {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
};

type CreateOrderBody = {
  items: { productId: string; quantity: number }[];
  shipping: ShippingPayload;
  paymentMethod: string;
};

function isValidShipping(s: ShippingPayload) {
  return (
    s.fullName.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim()) &&
    /^\d{10}$/.test(s.phone) &&
    s.addressLine.trim().length > 0 &&
    s.city.trim().length > 0 &&
    s.state.trim().length > 0 &&
    /^\d{6}$/.test(s.pincode)
  );
}

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const orders = db.collection(ORDERS_COLLECTION);

    await orders.createIndex({ userId: 1, createdAt: -1 });

    const docs = await orders
      .find({ userId: user.userId })
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();

    const list = docs.map(doc => ({
      id: doc._id instanceof ObjectId ? doc._id.toHexString() : String(doc._id),
      userId: doc.userId as string,
      items: doc.items as OrderLineItem[],
      shipping: doc.shipping as ShippingPayload,
      paymentMethod: doc.paymentMethod as string,
      totalAmount: doc.totalAmount as number,
      status: doc.status as string,
      createdAt:
        doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(doc.createdAt),
    }));

    return NextResponse.json({ orders: list }, { status: 200 });
  } catch (error) {
    console.error('Failed to list orders:', error);
    return NextResponse.json({ error: 'Failed to load orders.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Please sign in to place an order.' }, { status: 401 });
    }

    const body = (await req.json()) as CreateOrderBody;
    const { items, shipping, paymentMethod } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
    }

    if (paymentMethod !== 'cod') {
      return NextResponse.json(
        { error: 'Only Cash on Delivery is available at the moment.' },
        { status: 400 }
      );
    }

    const ship: ShippingPayload = {
      fullName: String(shipping?.fullName ?? '').trim(),
      email: String(shipping?.email ?? '').trim().toLowerCase(),
      phone: String(shipping?.phone ?? '').replace(/\D/g, '').slice(0, 10),
      addressLine: String(shipping?.addressLine ?? '').trim(),
      city: String(shipping?.city ?? '').trim(),
      state: String(shipping?.state ?? '').trim(),
      pincode: String(shipping?.pincode ?? '').replace(/\D/g, '').slice(0, 6),
    };

    if (!isValidShipping(ship)) {
      return NextResponse.json(
        { error: 'Please fill in valid delivery details (6-digit PIN, 10-digit phone).' },
        { status: 400 }
      );
    }

    const lineItems: OrderLineItem[] = [];
    let totalAmount = 0;

    for (const row of items) {
      const qty = Number(row.quantity);
      if (!row.productId || !Number.isFinite(qty) || qty < 1 || qty > 99) {
        return NextResponse.json({ error: 'Invalid cart line.' }, { status: 400 });
      }

      const product = getProductById(row.productId);
      if (!product) {
        return NextResponse.json({ error: 'Unknown product in cart.' }, { status: 400 });
      }

      const lineTotal = product.price * qty;
      totalAmount += lineTotal;

      lineItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: qty,
        type: product.type,
        image: product.image,
      });
    }

    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const orders = db.collection(ORDERS_COLLECTION);

    await orders.createIndex({ userId: 1, createdAt: -1 });

    const insert = await orders.insertOne({
      userId: user.userId,
      items: lineItems,
      shipping: ship,
      paymentMethod: 'cod',
      totalAmount,
      status: 'placed',
      createdAt: new Date(),
    });

    const orderId =
      insert.insertedId instanceof ObjectId
        ? insert.insertedId.toHexString()
        : String(insert.insertedId);

    return NextResponse.json(
      {
        success: true,
        orderId,
        totalAmount,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to create order:', error);
    return NextResponse.json({ error: 'Failed to place order. Please try again.' }, { status: 500 });
  }
}
