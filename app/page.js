import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { IMAGES, OCCASIONS, COLLECTIONS, TRUST, SITE, waLink } from '@/lib/data/site';
import { getFeatured, JOURNAL } from '@/lib/data/catalog';
import { ProductGrid } from '@/components/site/ProductGrid';
import { GiftFinder } from '@/components/site/GiftFinder';
import { Newsletter } from '@/components/site/Newsletter';
import { Reveal } from '@/components/site/Reveal';
import { SectionHeading } from '@/components/site/SectionHeading';

export const metadata = {
  title: 'Nivoram — Premium Silver Gifts & Home Décor | India & UAE',
  description:
    'Celebrate meaningful moments with Nivoram — beautifully packaged premium silver gifts and home décor for weddings, anniversaries, festivals and more. Delivering across India & UAE.',
  alternates: { canonical: '/' },
};

const featured = getFeatured(8);

export default function HomePage() {
  return (
    <div className="bg-ivory">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <Reveal className="order-2 lg:order-1">
            <span className="eyebrow">Premium Gifting & Décor · India & UAE</span>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] text-charcoal md:text-6xl">
              Celebrate Meaningful Moments with Nivoram
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              Beautifully packaged premium silver gifts and home décor, thoughtfully designed for
              life’s most memorable occasions — from weddings and anniversaries to festivals and new beginnings.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/gifting" className="group inline-flex items-center gap-2 bg-olive px-7 py-3.5 text-[12px] uppercase tracking-wideish text-ivory transition-colors hover:bg-olive-dark">
                Shop Gifts <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/home-decor" className="group inline-flex items-center gap-2 border border-charcoal/25 px-7 py-3.5 text-[12px] uppercase tracking-wideish text-charcoal transition-colors hover:border-olive hover:text-olive">
                Explore Décor <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-3 -z-10 bg-olive/5" />
              <img src={IMAGES.hero} alt="Premium silver gift styled on a soft neutral background — Nivoram" className="aspect-[4/5] w-full object-cover" loading="eager" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-ivory-200/50">
        <div className="container grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {TRUST.map((t) => (
            <div key={t.title} className="text-center">
              <p className="font-display text-lg text-charcoal">{t.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SHOP BY OCCASION */}
      <section className="container py-20">
        <Reveal><SectionHeading eyebrow="Gifting Made Effortless" title="Shop by Occasion" description="However you celebrate, find a gift as meaningful as the moment." /></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {OCCASIONS.map((o, i) => (
            <Reveal key={o.key} delay={i * 0.04}>
              <Link href={`/shop?occasion=${o.key}`} className="group flex h-full flex-col justify-between border border-border bg-ivory p-6 transition-colors hover:border-olive hover:bg-olive/[0.03]">
                <span className="font-display text-xl text-charcoal transition-colors group-hover:text-olive">{o.label}</span>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{o.blurb}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-silver-dark transition-all group-hover:translate-x-0.5 group-hover:text-olive" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="bg-ivory-200/40 py-20">
        <div className="container">
          <Reveal><SectionHeading eyebrow="Curated Edits" title="Featured Collections" description="Thoughtfully curated collections for every kind of celebration." /></Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {COLLECTIONS.map((c, i) => (
              <Reveal key={c.key} delay={i * 0.05}>
                <Link href={`/collections/${c.slug}`} className="group flex h-full flex-col justify-between border border-olive/20 bg-olive p-6 text-ivory transition-all hover:bg-olive-dark">
                  <div>
                    <span className="text-[10px] uppercase tracking-luxe text-ivory/50">Edit</span>
                    <h3 className="mt-2 font-display text-2xl leading-tight">{c.name}</h3>
                  </div>
                  <p className="mt-6 text-xs leading-relaxed text-ivory/70">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] uppercase tracking-wideish text-ivory/90">Discover <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container py-20">
        <Reveal className="mb-12 flex items-end justify-between gap-4">
          <SectionHeading align="left" eyebrow="Just Launched" title="Featured Pieces" description="A first look at the Nivoram collection." />
          <Link href="/shop" className="hidden shrink-0 items-center gap-1.5 text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark sm:inline-flex">View all <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <ProductGrid products={featured} cols={4} ratio="portrait" />
        <div className="mt-10 text-center sm:hidden">
          <Link href="/shop" className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wideish text-olive">View all <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* GIFT FINDER */}
      <section className="bg-ivory-200/40 py-20">
        <div className="container">
          <Reveal><GiftFinder /></Reveal>
        </div>
      </section>

      {/* WHY NIVORAM */}
      <section className="container grid items-center gap-12 py-24 lg:grid-cols-2">
        <Reveal>
          <img src={IMAGES.brand} alt="Refined premium home décor object — the Nivoram philosophy" className="aspect-[5/4] w-full object-cover" loading="lazy" />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="eyebrow">Why Nivoram</span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-charcoal md:text-4xl">Gifting, elevated to an art form</h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Nivoram was created for those who believe a gift should feel as meaningful as the moment it marks.
            We bring together premium quality, considered design and thoughtful presentation — so that every piece
            feels special from the very first glimpse.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6">
            {[
              ['Thoughtful Gifting', 'Every piece chosen with intention.'],
              ['Premium Quality', 'Refined finish, lasting beauty.'],
              ['Gift-Ready Presentation', 'Packaging that feels like a gift.'],
              ['Modern & Meaningful', 'Tradition, reimagined for today.'],
            ].map(([t, d]) => (
              <div key={t}>
                <h4 className="font-display text-lg text-charcoal">{t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <Link href="/about" className="mt-8 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark">Our story <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      {/* PREMIUM PACKAGING */}
      <section className="relative bg-charcoal text-ivory">
        <div className="container grid items-center gap-12 py-20 lg:grid-cols-2">
          <Reveal>
            <span className="text-[11px] uppercase tracking-luxe text-ivory/50">The Nivoram Unboxing</span>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">Premium packaging, on every order</h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ivory/70">
              A Nivoram gift begins the moment it arrives. Presentation varies by product and may include a
              rigid gift box, protective lining and a finishing touch — each order prepared to feel gift-ready
              and worthy of the occasion.
            </p>
            <Link href="/gifting" className="mt-8 inline-flex items-center gap-2 border border-ivory/30 px-7 py-3.5 text-[12px] uppercase tracking-wideish text-ivory hover:border-ivory">Explore Gifting <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal delay={0.1}>
            <img src={IMAGES.packaging} alt="Premium gift packaging with ribbon — Nivoram" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* REVIEWS (empty state) */}
      <section className="container py-24 text-center">
        <Reveal>
          <SectionHeading eyebrow="Customer Love" title="Reviews from our community" description="As a newly launched brand, we’re just getting started. Genuine reviews from real customers will appear here soon." />
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 border border-dashed border-border bg-ivory-200/40 px-8 py-12">
            <div className="flex gap-1 text-silver">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-5 w-5" />)}
            </div>
            <p className="font-display text-xl text-charcoal">No reviews yet — be among the first</p>
            <p className="text-sm text-muted-foreground">Purchased a Nivoram gift? We’d love to hear about your experience.</p>
            <a href={waLink('Hi Nivoram, I’d like to share my experience.')} target="_blank" rel="noopener noreferrer" className="mt-2 text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark">Share your experience</a>
          </div>
        </Reveal>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="bg-ivory-200/40 py-20">
        <div className="container">
          <Reveal className="mb-12 flex items-end justify-between gap-4">
            <SectionHeading align="left" eyebrow="The Nivoram Journal" title="Stories & Gift Guides" description="Inspiration for thoughtful gifting and beautiful living." />
            <Link href="/journal" className="hidden shrink-0 items-center gap-1.5 text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark sm:inline-flex">All articles <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {JOURNAL.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.05}>
                <Link href={`/journal/${a.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <img src={IMAGES[a.image]} alt={a.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <span className="mt-4 block text-[10px] uppercase tracking-luxe text-olive">{a.category}</span>
                  <h3 className="mt-2 font-display text-xl leading-snug text-charcoal transition-colors group-hover:text-olive">{a.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{a.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative overflow-hidden">
        <img src={IMAGES.newsletter} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
        <div className="absolute inset-0 bg-ivory/70" />
        <div className="container relative py-24 text-center">
          <Reveal>
            <span className="eyebrow">Join the List</span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl leading-tight text-charcoal md:text-4xl">Be the first to know</h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">Sign up for early access to new collections, gifting inspiration and thoughtful ideas for every occasion.</p>
            <div className="mt-8"><Newsletter /></div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-olive text-ivory">
        <div className="container flex flex-col items-center gap-6 py-20 text-center">
          <Reveal>
            <h2 className="font-display text-3xl leading-tight md:text-5xl">Find a gift worth remembering</h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-ivory/70">Explore Nivoram’s premium gifts and décor, thoughtfully designed for meaningful moments.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="bg-ivory px-8 py-3.5 text-[12px] uppercase tracking-wideish text-charcoal transition-colors hover:bg-ivory-200">Shop All</Link>
              <Link href="/collections" className="border border-ivory/40 px-8 py-3.5 text-[12px] uppercase tracking-wideish text-ivory hover:border-ivory">View Collections</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
