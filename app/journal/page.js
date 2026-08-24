import Link from 'next/link';
import { IMAGES } from '@/lib/data/site';
import { JOURNAL, JOURNAL_CATEGORIES } from '@/lib/data/catalog';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Reveal } from '@/components/site/Reveal';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata = {
  title: 'The Nivoram Journal — Gift Guides & Inspiration',
  description: 'Gift guides, occasion inspiration, home décor styling, festive and corporate gifting ideas, buying guides and care tips from The Nivoram Journal.',
  alternates: { canonical: '/journal' },
};

export default function JournalPage() {
  const [lead, ...rest] = JOURNAL;
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'Journal' }]} />
      <section className="container py-12 text-center">
        <SectionHeading eyebrow="The Nivoram Journal" title="Stories, guides & inspiration" description="Thoughtful ideas for gifting beautifully and living well." />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {JOURNAL_CATEGORIES.map((c) => (
            <span key={c} className="border border-border px-3.5 py-1.5 text-[11px] uppercase tracking-wideish text-muted-foreground">{c}</span>
          ))}
        </div>
      </section>

      <section className="container pb-8">
        <Reveal>
          <Link href={`/journal/${lead.slug}`} className="group grid overflow-hidden border border-border md:grid-cols-2">
            <div className="overflow-hidden">
              <img src={IMAGES[lead.image]} alt={lead.title} className="h-full min-h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="eager" />
            </div>
            <div className="flex flex-col justify-center bg-ivory-200/40 p-8 md:p-12">
              <span className="text-[10px] uppercase tracking-luxe text-olive">{lead.category} · Featured</span>
              <h2 className="mt-3 font-display text-3xl leading-tight text-charcoal group-hover:text-olive md:text-4xl">{lead.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{lead.excerpt}</p>
              <span className="mt-4 text-xs text-muted-foreground">{lead.readTime}</span>
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="container pb-20">
        <div className="grid gap-8 md:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.05}>
              <Link href={`/journal/${a.slug}`} className="group block">
                <div className="overflow-hidden">
                  <img src={IMAGES[a.image]} alt={a.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <span className="mt-4 block text-[10px] uppercase tracking-luxe text-olive">{a.category}</span>
                <h3 className="mt-2 font-display text-xl leading-snug text-charcoal group-hover:text-olive">{a.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{a.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
