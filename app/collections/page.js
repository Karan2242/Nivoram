import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, IMAGES } from '@/lib/data/site';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Reveal } from '@/components/site/Reveal';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata = {
  title: 'Collections — Curated Silver Gift & Décor Edits',
  description: 'Explore Nivoram’s curated collections — the Celebration, Auspicious, Gifting, Décor and Signature edits of premium silver gifts and home décor.',
  alternates: { canonical: '/collections' },
};

export default function CollectionsPage() {
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'Collections' }]} />
      <section className="container py-14 text-center">
        <SectionHeading eyebrow="Curated Edits" title="The Nivoram Collections" description="Thoughtfully curated edits, each with its own character — designed to make gifting and styling effortless." />
      </section>
      <section className="container pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.key} delay={i * 0.05}>
              <Link href={`/collections/${c.slug}`} className="group relative flex min-h-[280px] flex-col justify-end overflow-hidden border border-olive/20 bg-olive p-8 text-ivory">
                <img src={i % 2 === 0 ? IMAGES.collectionsHero : IMAGES.brand} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="relative">
                  <span className="text-[10px] uppercase tracking-luxe text-ivory/60">Edit</span>
                  <h2 className="mt-2 font-display text-3xl">{c.name}</h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory/80">{c.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wideish">Explore edit <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
