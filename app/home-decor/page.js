import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IMAGES, DECOR_HUB, CATEGORIES } from '@/lib/data/site';
import { byGroup, products } from '@/lib/data/catalog';
import { ProductGrid } from '@/components/site/ProductGrid';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Reveal } from '@/components/site/Reveal';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata = {
  title: 'Home Décor — Premium Silver Décor & Lifestyle Objects',
  description: 'Explore premium silver home décor by Nivoram — table décor, wall accents, festive and luxury pieces designed as sophisticated lifestyle objects. Delivering across India & UAE.',
  alternates: { canonical: '/home-decor' },
};

export default function HomeDecorPage() {
  const decorItems = byGroup('decor');
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'Home Décor' }]} />
      <section className="relative overflow-hidden border-b border-border">
        <img src={IMAGES.decorBanner} alt="Premium silver home décor in a warm minimal interior" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="eager" />
        <div className="absolute inset-0 bg-ivory/60" />
        <div className="container relative py-20 text-center">
          <span className="eyebrow">The Décor Edit</span>
          <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-charcoal md:text-5xl">Objects of quiet luxury</h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">Premium décor designed to feel like considered lifestyle objects — refined, restrained and beautifully made.</p>
        </div>
      </section>

      <section className="border-b border-border bg-ivory-200/40 py-8">
        <div className="container flex flex-wrap justify-center gap-3">
          {DECOR_HUB.map((d) => (
            <span key={d} className="border border-border bg-ivory px-4 py-2 text-xs uppercase tracking-wideish text-charcoal/70">{d}</span>
          ))}
        </div>
      </section>

      {CATEGORIES.decor.map((cat, idx) => {
        const items = products.filter((p) => p.categoryKey === cat.key).slice(0, 4);
        if (!items.length) return null;
        return (
          <section key={cat.key} className={`py-16 ${idx % 2 === 1 ? 'bg-ivory-200/40' : ''}`}>
            <div className="container">
              <Reveal className="mb-8 flex items-end justify-between gap-4">
                <h2 className="font-display text-3xl text-charcoal">{cat.label}</h2>
                <Link href={`/shop?category=${cat.key}`} className="hidden shrink-0 items-center gap-1.5 text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark sm:inline-flex">View all <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
              <ProductGrid products={items} cols={4} ratio="portrait" />
            </div>
          </section>
        );
      })}

      <section className="container py-16 text-center">
        <SectionHeading title="Bring home the collection" description="Discover the full range of Nivoram home décor." />
        <Link href="/shop?group=decor" className="mt-8 inline-flex items-center gap-2 bg-olive px-8 py-3.5 text-[12px] uppercase tracking-wideish text-ivory hover:bg-olive-dark">Shop All Décor <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </div>
  );
}
