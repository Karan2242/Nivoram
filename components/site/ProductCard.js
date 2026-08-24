'use client';

import Link from 'next/link';
import { Heart, Plus, MessageCircle } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';
import { waLink } from '@/lib/data/site';
import { Placeholder } from './Placeholder';
import { toast } from 'sonner';

const CATEGORY_LABELS = {
  idols: 'Idols & Figurines', pooja: 'Pooja & Auspicious', frames: 'Frames & Keepsakes',
  coins: 'Coins & Bars', 'baby-gifts': 'Baby Gifts', corporate: 'Corporate Gifts',
  'table-decor': 'Table D\u00e9cor', 'wall-decor': 'Wall D\u00e9cor', 'decor-accents': 'D\u00e9cor Accents',
  'festive-decor': 'Festive D\u00e9cor', 'luxury-decor': 'Luxury D\u00e9cor',
};

export function ProductCard({ product, ratio = 'portrait' }) {
  const { currency, toggleWishlist, isWished, addToCart } = useStore();
  const wished = isWished(product.slug);

  return (
    <div className="group relative flex flex-col">
      <div className="relative overflow-hidden">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <Placeholder ratio={ratio} label={product.name} />
          </div>
        </Link>

        {product.featured ? (
          <span className="absolute left-3 top-3 bg-ivory/90 px-2.5 py-1 text-[9px] uppercase tracking-wideish text-olive">New</span>
        ) : null}

        <button
          type="button"
          onClick={() => {
            toggleWishlist(product.slug);
            toast(wished ? 'Removed from wishlist' : 'Added to wishlist');
          }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-sm backdrop-blur transition-colors hover:text-olive"
        >
          <Heart className={`h-4 w-4 ${wished ? 'fill-olive text-olive' : ''}`} />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => { addToCart(product); toast.success(`${product.name} added to cart`); }}
            className="flex flex-1 items-center justify-center gap-1.5 bg-charcoal/90 px-3 py-2.5 text-[11px] uppercase tracking-wideish text-ivory backdrop-blur transition-colors hover:bg-olive"
          >
            <Plus className="h-3.5 w-3.5" /> Quick Add
          </button>
          <a
            href={waLink(`Hi Nivoram, I\u2019d like to enquire about "${product.name}".`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ask on WhatsApp"
            className="flex h-[38px] w-[38px] items-center justify-center bg-ivory/90 text-[#25D366] backdrop-blur"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-3.5 flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-wideish text-muted-foreground">{CATEGORY_LABELS[product.categoryKey] || ''}</span>
        <Link href={`/product/${product.slug}`} className="font-display text-lg leading-snug text-charcoal transition-colors hover:text-olive">
          {product.name}
        </Link>
        <div className="mt-0.5 flex items-center justify-between">
          <span className="text-sm text-charcoal">{formatPrice(product.priceINR, currency)}</span>
          <span className="text-[10px] uppercase tracking-wideish text-silver-dark">No reviews yet</span>
        </div>
      </div>
    </div>
  );
}
