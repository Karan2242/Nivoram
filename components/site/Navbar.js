'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, Search, Heart, ShoppingBag, MessageCircle, Plus, Minus, X } from 'lucide-react';
import { NAV, SITE, waLink } from '@/lib/data/site';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';
import { Placeholder } from './Placeholder';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

function CurrencyToggle() {
  const { currency, setCurrency } = useStore();
  return (
    <div className="flex items-center rounded-full border border-border text-[11px]">
      {['INR', 'AED'].map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          className={`rounded-full px-2.5 py-1 transition-colors ${currency === c ? 'bg-olive text-ivory' : 'text-muted-foreground hover:text-olive'}`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

function CartSheet() {
  const { cart, currency, updateQty, removeFromCart, cartCount, cartTotalINR } = useStore();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="relative p-1.5 text-charcoal hover:text-olive transition-colors" aria-label="Open cart">
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 ? (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-olive px-1 text-[10px] font-medium text-ivory">{cartCount}</span>
          ) : null}
        </button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md bg-ivory">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Your Cart</SheetTitle>
        </SheetHeader>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <ShoppingBag className="h-10 w-10 text-silver" />
            <p className="text-sm text-muted-foreground">Your cart is empty.</p>
            <Link href="/shop"><Button variant="outline" className="rounded-none">Explore Gifts</Button></Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto no-scrollbar py-4">
              {cart.map((item) => (
                <div key={item.slug} className="flex gap-3 border-b border-border py-4">
                  <div className="w-16 shrink-0"><Placeholder ratio="square" label="" /></div>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/product/${item.slug}`} className="font-display text-base leading-tight text-charcoal hover:text-olive">{item.name}</Link>
                    <span className="mt-0.5 text-sm text-muted-foreground">{formatPrice(item.priceINR, currency)}</span>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex items-center border border-border">
                        <button className="px-2 py-1" onClick={() => updateQty(item.slug, item.qty - 1)} aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-xs">{item.qty}</span>
                        <button className="px-2 py-1" onClick={() => updateQty(item.slug, item.qty + 1)} aria-label="Increase"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button className="text-xs text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.slug)}>Remove</button>
                    </div>
                  </div>
                  <span className="text-sm text-charcoal">{formatPrice(item.priceINR * item.qty, currency)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm uppercase tracking-wideish text-muted-foreground">Subtotal</span>
                <span className="font-display text-xl text-charcoal">{formatPrice(cartTotalINR, currency)}</span>
              </div>
              <Link href="/checkout"><Button className="mb-2 w-full rounded-none bg-olive text-ivory hover:bg-olive-dark">Checkout</Button></Link>
              <Link href="/cart"><Button variant="outline" className="w-full rounded-none">View Cart</Button></Link>
              <a href={waLink('Hi Nivoram, I need help with my order.')} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-olive">
                <MessageCircle className="h-3.5 w-3.5" /> Need help? Chat with us
              </a>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function SearchDialog() {
  const [q, setQ] = useState('');
  const router = useRouter();
  const submit = (e) => {
    e.preventDefault();
    router.push(`/shop?search=${encodeURIComponent(q)}`);
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="p-1.5 text-charcoal hover:text-olive transition-colors" aria-label="Search"><Search className="h-5 w-5" /></button>
      </DialogTrigger>
      <DialogContent className="top-24 translate-y-0 bg-ivory sm:max-w-xl">
        <DialogTitle className="font-display text-2xl">Search Nivoram</DialogTitle>
        <form onSubmit={submit} className="mt-2 flex gap-2">
          <Input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search gifts, décor, occasions…" className="rounded-none border-charcoal/20" />
          <Button type="submit" className="rounded-none bg-olive text-ivory hover:bg-olive-dark">Search</Button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Wedding', 'Anniversary', 'Baby', 'Pooja', 'Corporate', 'D\u00e9cor'].map((t) => (
            <Link key={t} href={`/shop?search=${t}`} className="border border-border px-3 py-1 text-xs text-muted-foreground hover:border-olive hover:text-olive">{t}</Link>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Navbar() {
  const { wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-ivory/90 backdrop-blur">
      <div className="bg-charcoal text-ivory">
        <div className="container flex h-9 items-center justify-center overflow-hidden">
          <p className="text-[11px] tracking-wideish text-ivory/80">Complimentary gift-ready packaging on every order · India &amp; UAE</p>
        </div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button className="p-1.5 text-charcoal" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full bg-ivory sm:max-w-sm">
              <SheetHeader>
                <SheetTitle className="text-left font-display text-2xl tracking-luxe">NIVORAM</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} onClick={() => setMobileOpen(false)} className="border-b border-border py-3.5 font-display text-lg text-charcoal hover:text-olive">{n.label}</Link>
                ))}
              </nav>
              <div className="mt-6 flex items-center justify-between">
                <CurrencyToggle />
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[#25D366]"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <Link href="/" className="flex-1 text-center lg:flex-none lg:text-left">
          <span className="font-display text-2xl tracking-luxe text-charcoal">NIVORAM</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[13px] uppercase tracking-wideish text-charcoal/80 transition-colors hover:text-olive">{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block"><CurrencyToggle /></div>
          <SearchDialog />
          <Link href="/wishlist" className="relative p-1.5 text-charcoal hover:text-olive transition-colors" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-olive px-1 text-[10px] font-medium text-ivory">{wishlist.length}</span>
            ) : null}
          </Link>
          <CartSheet />
        </div>
      </div>
    </header>
  );
}
