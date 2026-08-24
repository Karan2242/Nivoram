'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/lib/store';
import { products } from '@/lib/data/catalog';
import { ProductGrid } from './ProductGrid';
import { Button } from '@/components/ui/button';

export function WishlistClient() {
  const { wishlist, hydrated } = useStore();
  const items = products.filter((p) => wishlist.includes(p.slug));
  return (
    <div className="container py-12">
      <span className="eyebrow">Saved for Later</span>
      <h1 className="mt-2 font-display text-4xl text-charcoal md:text-5xl">Your Wishlist</h1>
      <div className="mt-8">
        {!hydrated ? null : items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 border border-dashed border-border bg-ivory-200/40 py-20 text-center">
            <Heart className="h-10 w-10 text-silver" />
            <p className="font-display text-xl text-charcoal">Your wishlist is empty</p>
            <p className="text-sm text-muted-foreground">Tap the heart on any product to save it here.</p>
            <Link href="/shop"><Button className="mt-2 rounded-none bg-olive text-ivory hover:bg-olive-dark">Explore the Collection</Button></Link>
          </div>
        ) : (
          <ProductGrid products={items} cols={4} ratio="portrait" />
        )}
      </div>
    </div>
  );
}
