'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';
import { waLink } from '@/lib/data/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function CheckoutClient() {
  const { cart, currency, setCurrency, cartTotalINR, clearCart, hydrated } = useStore();
  const [region, setRegion] = useState('India');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '', city: '', region: '', postal: '' });
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const chooseRegion = (r) => { setRegion(r); setCurrency(r === 'UAE' ? 'AED' : 'INR'); };

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!form.firstName || !form.email || !form.phone || !form.address) { toast.error('Please complete your contact and address details.'); return; }
    setPlacing(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, customer: { ...form, region }, currency, totalINR: cartTotalINR }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setOrderId(data.orderId);
      clearCart();
    } catch {
      toast.error('Could not place your order. Please try again or chat with us.');
    } finally { setPlacing(false); }
  };

  if (orderId) {
    return (
      <div className="container flex flex-col items-center gap-4 py-24 text-center">
        <CheckCircle2 className="h-14 w-14 text-olive" />
        <h1 className="font-display text-4xl text-charcoal">Thank you for your order</h1>
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">Your order request has been received. Our team will confirm the details and payment options with you shortly.</p>
        <p className="text-sm text-muted-foreground">Order reference: <span className="font-medium text-charcoal">{orderId.slice(0, 8).toUpperCase()}</span></p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a href={waLink(`Hi Nivoram, I just placed order ${orderId.slice(0,8).toUpperCase()} and would like to confirm.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] px-6 py-3 text-[12px] uppercase tracking-wideish text-white"><MessageCircle className="h-4 w-4" /> Confirm on WhatsApp</a>
          <Link href="/shop" className="border border-charcoal/25 px-6 py-3 text-[12px] uppercase tracking-wideish text-charcoal hover:border-olive hover:text-olive">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (hydrated && cart.length === 0) {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-display text-3xl text-charcoal">Your cart is empty</h1>
        <Link href="/shop"><Button className="mt-6 rounded-none bg-olive text-ivory hover:bg-olive-dark">Start Shopping</Button></Link>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="font-display text-4xl text-charcoal md:text-5xl">Checkout</h1>
      <p className="mt-2 text-sm text-muted-foreground">Guest checkout — no account required.</p>
      <form onSubmit={placeOrder} className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <h2 className="mb-3 font-display text-xl text-charcoal">Delivery Region</h2>
            <div className="flex gap-3">
              {['India', 'UAE'].map((r) => (
                <button type="button" key={r} onClick={() => chooseRegion(r)} className={`border px-6 py-3 text-sm transition-colors ${region === r ? 'border-olive bg-olive/5 text-olive' : 'border-border text-charcoal hover:border-olive'}`}>{r}</button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl text-charcoal">Contact & Shipping</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" v={form.firstName} on={set('firstName')} />
              <Field label="Last name" v={form.lastName} on={set('lastName')} />
              <Field label="Email" type="email" v={form.email} on={set('email')} />
              <Field label="Phone" v={form.phone} on={set('phone')} />
              <div className="sm:col-span-2"><Field label="Address" v={form.address} on={set('address')} /></div>
              <Field label="City" v={form.city} on={set('city')} />
              <Field label={region === 'UAE' ? 'Emirate' : 'State'} v={form.region} on={set('region')} />
              <Field label={region === 'UAE' ? 'Area / PO Box' : 'PIN code'} v={form.postal} on={set('postal')} />
            </div>
          </div>
          <div className="border border-dashed border-border bg-ivory-200/40 p-5 text-sm text-muted-foreground">
            Secure online payment for India and the UAE is being finalised. Place your order request now and our team will confirm payment options with you — or complete your order directly on WhatsApp.
          </div>
        </div>

        <aside className="h-fit border border-border bg-ivory-200/30 p-6">
          <h2 className="font-display text-2xl text-charcoal">Order Summary</h2>
          <div className="mt-5 space-y-3 border-b border-border pb-5 text-sm">
            {cart.map((item) => (
              <div key={item.slug} className="flex justify-between gap-2 text-muted-foreground">
                <span className="flex-1">{item.name} × {item.qty}</span>
                <span className="text-charcoal">{formatPrice(item.priceINR * item.qty, currency)}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between py-5"><span className="text-sm uppercase tracking-wideish text-muted-foreground">Total</span><span className="font-display text-2xl text-charcoal">{formatPrice(cartTotalINR, currency)}</span></div>
          <Button type="submit" disabled={placing} className="w-full rounded-none bg-olive text-ivory hover:bg-olive-dark">{placing ? 'Placing order…' : 'Place Order'}</Button>
          <a href={waLink('Hi Nivoram, I need help completing my checkout.')} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-olive"><MessageCircle className="h-3.5 w-3.5" /> Need help? Chat with us</a>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, v, on, type = 'text' }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-wideish text-muted-foreground">{label}</Label>
      <Input type={type} value={v} onChange={on} className="rounded-none border-charcoal/20" />
    </div>
  );
}
