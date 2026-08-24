import { notFound } from 'next/navigation';
import Link from 'next/link';
import { COLLECTIONS, SITE } from '@/lib/data/site';
import { byCollection } from '@/lib/data/catalog';
import { ProductGrid } from '@/components/site/ProductGrid';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export async function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  if (!c) return { title: 'Collection not found' };
  return { title: `${c.name} — ${c.tagline}`, description: c.blurb, alternates: { canonical: `/collections/${c.slug}` } };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  if (!c) notFound();
  const items = byCollection(c.key);
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'Collections', href: '/collections' }, { label: c.name }]} />
      <section className="container py-14 text-center">
        <span className="eyebrow">Collection</span>
        <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-charcoal md:text-5xl">{c.name}</h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{c.blurb}</p>
      </section>
      <section className="container pb-20">
        <ProductGrid products={items} cols={4} ratio="portrait" />
        <div className="mt-12 text-center">
          <Link href="/collections" className="text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark">← All Collections</Link>
        </div>
      </section>
    </div>
  );
}
