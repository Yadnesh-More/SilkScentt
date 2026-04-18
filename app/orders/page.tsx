'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

type SessionUser = {
  userId: string;
  name: string;
  email: string;
  mobile: string;
  age: number;
  address: string;
};

type OrderLineItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  type: string;
  image: string;
};

type OrderRow = {
  id: string;
  items: OrderLineItem[];
  shipping: {
    fullName: string;
    email: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  totalAmount: number;
  status: string;
  createdAt: string;
};

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function OrdersPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const sessionRes = await fetch('/api/auth/session', { cache: 'no-store' });
        const sessionData = await sessionRes.json();
        if (cancelled) return;
        setUser(sessionData.user ?? null);
        if (!sessionData.user) {
          setLoading(false);
          return;
        }

        const ordersRes = await fetch('/api/orders', { cache: 'no-store' });
        const ordersData = await ordersRes.json();
        if (!ordersRes.ok) {
          setError(typeof ordersData.error === 'string' ? ordersData.error : 'Failed to load orders.');
          setOrders([]);
        } else {
          setOrders(ordersData.orders ?? []);
        }
      } catch {
        setError('Something went wrong.');
        setOrders([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (user === undefined) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent('/orders')}`);
    }
  }, [user, router]);

  if (user === undefined || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pt-28 pb-16 px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Placed orders</h1>
        <p className="text-muted-foreground text-sm mb-10">
          Orders you have placed with SilkScent appear here.
        </p>

        {error && (
          <p className="text-sm text-destructive mb-6" role="alert">
            {error}
          </p>
        )}

        {!error && orders.length === 0 && (
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <Package className="h-12 w-12 mx-auto text-muted-foreground/40 mb-4" />
            <p className="font-serif text-lg text-foreground mb-2">No orders yet</p>
            <p className="text-sm text-muted-foreground mb-6">When you check out, your orders will show up here.</p>
            <Button asChild variant="outline">
              <Link href="/shop">Browse the shop</Link>
            </Button>
          </div>
        )}

        {orders.length > 0 && (
          <ul className="space-y-8">
            {orders.map(order => (
              <li
                key={order.id}
                className="rounded-lg border border-border bg-card overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3 bg-secondary/30">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Order</p>
                    <p className="font-mono text-sm text-foreground">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Placed</p>
                    <p className="text-sm text-foreground">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right sm:ml-auto">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Total</p>
                    <p className="font-serif text-lg text-primary">
                      {'\u20B9'}
                      {order.totalAmount}
                    </p>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-sm text-foreground">
                    <span className="text-muted-foreground">Payment: </span>
                    <span className="capitalize">
                      {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
                    </span>
                    {' · '}
                    <span className="text-muted-foreground">Status: </span>
                    <span className="capitalize">{order.status}</span>
                  </p>

                  <div className="text-sm space-y-1 border border-border rounded-md p-4 bg-secondary/20">
                    <p className="font-medium text-foreground">{order.shipping.fullName}</p>
                    <p className="text-muted-foreground">{order.shipping.phone}</p>
                    <p className="text-muted-foreground">{order.shipping.email}</p>
                    <p className="text-muted-foreground pt-1">
                      {order.shipping.addressLine}, {order.shipping.city}, {order.shipping.state}{' '}
                      {order.shipping.pincode}
                    </p>
                  </div>

                  <ul className="divide-y divide-border">
                    {order.items.map(line => (
                      <li key={`${order.id}-${line.productId}`} className="flex gap-3 py-3 first:pt-0">
                        <div className="relative h-14 w-14 flex-shrink-0 rounded-md overflow-hidden bg-secondary">
                          <Image src={line.image} alt={line.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-sm text-foreground">{line.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{line.type}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Qty {line.quantity} × {'\u20B9'}
                            {line.price}
                          </p>
                        </div>
                        <p className="text-sm font-serif text-primary">
                          {'\u20B9'}
                          {line.price * line.quantity}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
