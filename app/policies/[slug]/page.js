import { notFound } from 'next/navigation';
import { POLICIES } from '@/lib/data/site';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export async function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = POLICIES.find((x) => x.slug === slug);
  if (!p) return { title: 'Policy not found' };
  return { title: p.title, description: `${p.title} for Nivoram — premium gifting and décor across India & UAE.`, alternates: { canonical: `/policies/${p.slug}` } };
}

const INTRO = {
  'shipping-policy': 'We are finalising our shipping and logistics partners for India and the UAE. Full delivery timelines, charges and coverage will be published here ahead of launch.',
  'returns-refunds': 'Our returns and refunds process is being finalised. This page will detail eligibility, timelines and how to request a return or refund.',
  'cancellation-policy': 'Our order cancellation terms are being finalised and will be published here, including cancellation windows and how to request a cancellation.',
  'privacy-policy': 'Your privacy matters to us. This policy will explain what information we collect, how it is used, and the choices available to you.',
  'terms-conditions': 'These terms will govern your use of the Nivoram website and the purchase of our products. Full terms will be published ahead of launch.',
  'cookie-policy': 'This policy will explain how Nivoram uses cookies and similar technologies to improve your browsing and shopping experience.',
};

const SECTIONS = ['Overview', 'Scope', 'Details', 'Your Options', 'Contact Us'];

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  const p = POLICIES.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: p.title }]} />
      <article className="container max-w-3xl py-10">
        <h1 className="font-display text-4xl leading-tight text-charcoal md:text-5xl">{p.title}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{INTRO[slug]}</p>
        <div className="mt-8 rounded-none border border-dashed border-border bg-ivory-200/40 p-5 text-sm text-muted-foreground">
          This page currently contains placeholder content. Final policy details will be published as Nivoram completes its launch preparations.
        </div>
        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s}>
              <h2 className="font-display text-2xl text-charcoal">{s}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Content for this section will be provided soon. For any questions in the meantime, please contact our team on WhatsApp at +91 7760511222 and we will be glad to help.</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
