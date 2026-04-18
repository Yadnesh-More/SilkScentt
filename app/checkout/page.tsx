'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type SessionUser = {
  userId: string;
  name: string;
  email: string;
  mobile: string;
  age: number;
  address: string;
};

const PAYMENT_COD = 'cod';

function paymentLabelWrap(
  children: ReactNode,
  disabled: boolean,
  htmlFor: string,
  item: ReactNode
) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 transition-colors',
        disabled && 'cursor-not-allowed opacity-60'
      )}
    >
      {item}
      <div className="flex-1 space-y-0.5">
        {children}
        {disabled && (
          <p className="text-xs text-muted-foreground pt-1">Currently unavailable</p>
        )}
      </div>
    </label>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [thankYouOpen, setThankYouOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        const data = await res.json();
        if (cancelled) return;
        setUser(data.user ?? null);
      } catch {
        if (!cancelled) setUser(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (user === undefined) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent('/checkout')}`);
      return;
    }
    setFullName(user.name);
    setEmail(user.email);
    setPhone(user.mobile);
    setAddressLine(user.address);
  }, [user, router]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!user) return;

    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
          shipping: {
            fullName,
            email,
            phone: phone.replace(/\D/g, '').slice(0, 10),
            addressLine,
            city,
            state: stateVal,
            pincode: pincode.replace(/\D/g, '').slice(0, 6),
          },
          paymentMethod: PAYMENT_COD,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(typeof data.error === 'string' ? data.error : 'Could not place order.');
        return;
      }

      clearCart();
      setThankYouOpen(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (user === undefined) {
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
    <>
      <div className="min-h-screen bg-background pt-28 pb-16 px-6">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Checkout</h1>
          <p className="text-muted-foreground text-sm mb-10">
            Review your order and enter delivery details. Payment is Cash on Delivery only.
          </p>

          {items.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-10 text-center">
              <p className="font-serif text-lg text-foreground mb-2">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mb-6">Add products before checking out.</p>
              <Button asChild variant="outline">
                <Link href="/shop">Continue shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
              <form onSubmit={handlePlaceOrder} className="space-y-10">
                <section className="rounded-lg border border-border bg-card p-6 space-y-4">
                  <h2 className="font-serif text-xl text-foreground">Delivery details</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="fullName">Full name</Label>
                      <Input
                        id="fullName"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Mobile (10 digits)</Label>
                      <Input
                        id="phone"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        required
                        autoComplete="tel"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="addressLine">Address</Label>
                      <Textarea
                        id="addressLine"
                        value={addressLine}
                        onChange={e => setAddressLine(e.target.value)}
                        required
                        rows={3}
                        autoComplete="street-address"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        required
                        autoComplete="address-level2"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={stateVal}
                        onChange={e => setStateVal(e.target.value)}
                        required
                        autoComplete="address-level1"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="pincode">PIN code (6 digits)</Label>
                      <Input
                        id="pincode"
                        inputMode="numeric"
                        maxLength={6}
                        value={pincode}
                        onChange={e => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        required
                        autoComplete="postal-code"
                      />
                    </div>
                  </div>
                </section>

                <section className="rounded-lg border border-border bg-card p-6 space-y-4">
                  <h2 className="font-serif text-xl text-foreground">Payment</h2>
                  <p className="text-sm text-muted-foreground">
                    Choose how you would like to pay. Only Cash on Delivery is enabled for now.
                  </p>
                  <RadioGroup value={PAYMENT_COD} className="gap-3">
                    {paymentLabelWrap(
                      <>
                        <p className="text-sm font-medium text-foreground">Debit / Credit card</p>
                        <p className="text-xs text-muted-foreground">Visa, Mastercard, RuPay</p>
                      </>,
                      true,
                      'pay-card',
                      <RadioGroupItem value="card" id="pay-card" disabled className="mt-0.5" />
                    )}
                    {paymentLabelWrap(
                      <>
                        <p className="text-sm font-medium text-foreground">UPI</p>
                        <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm, etc.</p>
                      </>,
                      true,
                      'pay-upi',
                      <RadioGroupItem value="upi" id="pay-upi" disabled className="mt-0.5" />
                    )}
                    {paymentLabelWrap(
                      <>
                        <p className="text-sm font-medium text-foreground">Cash on Delivery (COD)</p>
                        <p className="text-xs text-muted-foreground">Pay with cash when your order arrives</p>
                      </>,
                      false,
                      'pay-cod',
                      <RadioGroupItem value={PAYMENT_COD} id="pay-cod" className="mt-0.5" />
                    )}
                  </RadioGroup>
                </section>

                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-10 text-sm tracking-wider uppercase"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Placing order
                    </>
                  ) : (
                    'Place order'
                  )}
                </Button>
              </form>

              <aside className="rounded-lg border border-border bg-card p-6 h-fit lg:sticky lg:top-28">
                <h2 className="font-serif text-lg text-foreground mb-4">Order summary</h2>
                <ul className="space-y-4 mb-6 max-h-72 overflow-y-auto pr-1">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-3">
                      <div className="relative h-16 w-16 flex-shrink-0 rounded-md overflow-hidden bg-secondary">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-sm text-foreground truncate">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {'\u20B9'}
                          {product.price} × {quantity}
                        </p>
                      </div>
                      <p className="text-sm font-serif text-primary">
                        {'\u20B9'}
                        {product.price * quantity}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4 flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Total</span>
                  <span className="font-serif text-xl text-primary">
                    {'\u20B9'}
                    {totalPrice}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Taxes and shipping may be confirmed when your order is processed.
                </p>
              </aside>
            </div>
          )}
        </div>
      </div>

      <Dialog open={thankYouOpen} onOpenChange={setThankYouOpen}>
        <DialogContent showCloseButton={false} className="sm:max-w-md text-center">
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="font-serif text-2xl">Thank you for shopping with us</DialogTitle>
            <DialogDescription className="text-base pt-2">
              Your order has been placed successfully. We will contact you if we need anything else.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button
              className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => {
                setThankYouOpen(false);
                router.push('/');
              }}
            >
              Keep shopping
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
