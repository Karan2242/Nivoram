'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Minus, Plus, MessageCircle, Truck, ShieldCheck, Gift, Star } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';
import { waLink } from '@/lib/data/site';
import { Placeholder } from './Placeholder';
import { ProductGrid } from './ProductGrid';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { toast } from 'sonner';

export function ProductDetailClient({ product, related, fbt }) {
  const { currency, addToCart, toggleWishlist, isWished, addRecentlyViewed } = useStore();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const wished = isWished(product.slug);

  useEffect(() => { addRecentlyViewed(product.slug); }, [product.slug, addRecentlyViewed]);

  const buyNow = () => { addToCart(product, qty); router.push('/checkout'); };

  return (
    <div className="container py-8">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <Placeholder ratio="square" label={product.name} />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <button key={i} onClick={() => setActive(i)} className={`border ${active === i ? 'border-olive' : 'border-transparent'}`}>
                <Placeholder ratio="square" label="" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <span className="eyebrow">{product.categoryGroup === 'decor' ? 'Home Décor' : 'Gifting'}</span>
          <h1 className="mt-2 font-display text-3xl leading-tight text-charcoal md:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <span className="font-display text-2xl text-charcoal">{formatPrice(product.priceINR, currency)}</span>
            <span className="flex items-center gap-1 text-xs text-silver-dark">
              {[0,1,2,3,4].map((i) => <Star key={i} className="h-3.5 w-3.5" />)}
              <span className="ml-1">No reviews yet</span>
            </span>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-6 flex items-center gap-2 text-sm text-olive">
            <span className="inline-block h-2 w-2 rounded-full bg-olive" /> {product.stock}
            <span className="ml-3 text-muted-foreground">SKU: {product.sku}</span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center border border-charcoal/20">
              <button className="px-3 py-3" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button className="px-3 py-3" onClick={() => setQty(qty + 1)} aria-label="Increase"><Plus className="h-4 w-4" /></button>
            </div>
            <Button onClick={() => { addToCart(product, qty); toast.success(`${product.name} added to cart`); }} className="h-12 flex-1 rounded-none bg-charcoal text-ivory hover:bg-olive">Add to Cart</Button>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Button onClick={buyNow} className="h-12 flex-1 rounded-none bg-olive text-ivory hover:bg-olive-dark">Buy Now</Button>
            <button onClick={() => { toggleWishlist(product.slug); toast(wished ? 'Removed from wishlist' : 'Added to wishlist'); }} className="flex h-12 w-12 items-center justify-center border border-charcoal/20 hover:border-olive" aria-label="Wishlist">
              <Heart className={`h-5 w-5 ${wished ? 'fill-olive text-olive' : 'text-charcoal'}`} />
            </button>
          </div>
          <a href={waLink(`Hi Nivoram, I’d like to ask about "${product.name}" (${product.sku}).`)} target="_blank" rel="noopener noreferrer" className="mt-3 flex h-12 w-full items-center justify-center gap-2 border border-[#25D366] text-[#128C4A] hover:bg-[#25D366]/5">
            <MessageCircle className="h-5 w-5" /> Ask on WhatsApp
          </a>

          <div className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-5 text-center">
            {[[Gift, 'Gift-ready packaging'], [Truck, 'India & UAE delivery'], [ShieldCheck, 'Secure checkout']].map(([Icon, label], i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <Icon className="h-5 w-5 text-olive" />
                <span className="text-[11px] text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>

          <Accordion type="single" collapsible defaultValue="details" className="mt-2">
            <AccordionItem value="details">
              <AccordionTrigger className="text-sm uppercase tracking-wideish">Product Details</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{product.description} Presented as a premium, gift-ready piece from Nivoram.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="dimensions">
              <AccordionTrigger className="text-sm uppercase tracking-wideish">Dimensions &amp; Weight</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">Dimensions: {product.dimensions}. Weight: {product.weight}. Exact specifications will be confirmed for each piece.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="packaging">
              <AccordionTrigger className="text-sm uppercase tracking-wideish">Packaging</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{product.packaging}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="care">
              <AccordionTrigger className="text-sm uppercase tracking-wideish">Care Information</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{product.care}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {/* Reviews empty state */}
      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-display text-2xl text-charcoal">Reviews</h2>
        <div className="mt-4 flex flex-col items-start gap-2 border border-dashed border-border bg-ivory-200/40 p-8">
          <div className="flex gap-1 text-silver">{[0,1,2,3,4].map((i) => <Star key={i} className="h-4 w-4" />)}</div>
          <p className="font-display text-lg text-charcoal">No reviews yet</p>
          <p className="text-sm text-muted-foreground">Be the first to review this piece once you’ve received it.</p>
        </div>
      </section>

      {/* Frequently bought together */}
      {fbt?.length ? (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl text-charcoal">Frequently Bought Together</h2>
          <ProductGrid products={fbt} cols={4} ratio="portrait" />
        </section>
      ) : null}

      {/* Related */}
      {related?.length ? (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl text-charcoal">You May Also Like</h2>
          <ProductGrid products={related} cols={4} ratio="portrait" />
        </section>
      ) : null}
    </div>
  );
}
