import { notFound } from 'next/navigation';
import Link from 'next/link';
import { IMAGES, SITE } from '@/lib/data/site';
import { getArticle, JOURNAL } from '@/lib/data/catalog';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export async function generateStaticParams() {
  return JOURNAL.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: 'Article not found' };
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/journal/${a.slug}` }, openGraph: { title: a.title, description: a.excerpt, type: 'article' } };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const more = JOURNAL.filter((x) => x.slug !== a.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: a.title, description: a.excerpt, articleSection: a.category,
    author: { '@type': 'Organization', name: 'Nivoram' },
    publisher: { '@type': 'Organization', name: 'Nivoram' },
  };

  return (
    <div className="bg-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={[{ label: 'Journal', href: '/journal' }, { label: a.title }]} />
      <article className="container max-w-3xl py-10">
        <span className="text-[10px] uppercase tracking-luxe text-olive">{a.category} · {a.readTime}</span>
        <h1 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">{a.title}</h1>
        <img src={IMAGES[a.image]} alt={a.title} className="mt-8 aspect-[16/9] w-full object-cover" loading="eager" />
        <div className="mt-8 space-y-5">
          {a.body.map((p, i) => (
            <p key={i} className="text-[16px] leading-relaxed text-charcoal/80">{p}</p>
          ))}
        </div>
        <div className="mt-10 border-t border-border pt-6">
          <Link href="/shop" className="text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark">Shop the collection →</Link>
        </div>
      </article>

      <section className="container max-w-5xl border-t border-border py-14">
        <h2 className="mb-6 font-display text-2xl text-charcoal">More from the Journal</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {more.map((m) => (
            <Link key={m.slug} href={`/journal/${m.slug}`} className="group block">
              <img src={IMAGES[m.image]} alt={m.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <h3 className="mt-3 font-display text-lg text-charcoal group-hover:text-olive">{m.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
