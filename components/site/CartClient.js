'use client';

import Link from 'next/link';
import { Minus, Plus, X, ShoppingBag, MessageCircle } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';
import { waLink } from '@/lib/data/site';
import { Placeholder } from './Placeholder';
import { Button } from '@/components/ui/button';

export function CartClient() {
  const { cart, currency, updateQty, removeFromCart, cartTotalINR, hydrated } = useStore();
  if (hydrated && cart.length === 0) {
    return (
      <div className="container py-12">
        <h1 className="font-display text-4xl text-charcoal md:text-5xl">Your Cart</h1>
        <div className="mt-8 flex flex-col items-center gap-3 border border-dashed border-border bg-ivory-200/40 py-20 text-center">
          <ShoppingBag className="h-10 w-10 text-silver" />
          <p className="font-display text-xl text-charcoal">Your cart is empty</p>
          <Link href="/shop"><Button className="mt-2 rounded-none bg-olive text-ivory hover:bg-olive-dark">Start Shopping</Button></Link>
        </div>
      </div>
    );
  }
  return (
    <div className="container py-12">
      <h1 className="font-display text-4xl text-charcoal md:text-5xl">Your Cart</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          {cart.map((item) => (
            <div key={item.slug} className="flex gap-4 border-b border-border py-5">
              <div className="w-24 shrink-0"><Placeholder ratio="square" label="" /></div>
              <div className="flex flex-1 flex-col">
                <Link href={`/product/${item.slug}`} className="font-display text-lg text-charcoal hover:text-olive">{item.name}</Link>
                <span className="mt-1 text-sm text-muted-foreground">{formatPrice(item.priceINR, currency)}</span>
                <div className="mt-auto flex items-center gap-4">
                  <div className="flex items-center border border-charcoal/20">
                    <button className="px-2.5 py-1.5" onClick={() => updateQty(item.slug, item.qty - 1)} aria-label="Decrease"><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button className="px-2.5 py-1.5" onClick={() => updateQty(item.slug, item.qty + 1)} aria-label="Increase"><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.slug)}><X className="h-3.5 w-3.5" /> Remove</button>
                </div>
              </div>
              <span className="font-display text-lg text-charcoal">{formatPrice(item.priceINR * item.qty, currency)}</span>
            </div>
          ))}
        </div>
        <aside className="h-fit border border-border bg-ivory-200/30 p-6">
          <h2 className="font-display text-2xl text-charcoal">Order Summary</h2>
          <div className="mt-5 space-y-3 border-b border-border pb-5 text-sm">
            <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="text-charcoal">{formatPrice(cartTotalINR, currency)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span>Calculated at checkout</span></div>
          </div>
          <div className="flex items-center justify-between py-5"><span className="text-sm uppercase tracking-wideish text-muted-foreground">Total</span><span className="font-display text-2xl text-charcoal">{formatPrice(cartTotalINR, currency)}</span></div>
          <Link href="/checkout"><Button className="w-full rounded-none bg-olive text-ivory hover:bg-olive-dark">Proceed to Checkout</Button></Link>
          <a href={waLink('Hi Nivoram, I need help with my order.')} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-olive"><MessageCircle className="h-3.5 w-3.5" /> Need help? Chat with us</a>
        </aside>
      </div>
    </div>
  );
}
