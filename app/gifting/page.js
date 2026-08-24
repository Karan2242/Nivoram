import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { OCCASIONS, IMAGES, SITE } from '@/lib/data/site';
import { byOccasion } from '@/lib/data/catalog';
import { ProductGrid } from '@/components/site/ProductGrid';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Reveal } from '@/components/site/Reveal';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = {
  title: 'Gifting — Premium Silver Gifts for Every Occasion',
  description: 'Discover premium silver gifts for weddings, anniversaries, birthdays, babies, housewarmings, festivals, religious occasions and corporate gifting. Beautifully packaged by Nivoram.',
  alternates: { canonical: '/gifting' },
};

const INTROS = {
  wedding: 'Bless a new union with a gift as timeless as the promise it celebrates — refined pieces designed to be treasured for years.',
  anniversary: 'Mark the milestones of a shared life with something lasting and meaningful, chosen with love.',
  birthday: 'Celebrate them with considered luxury — premium gifts that feel personal and special.',
  baby: 'Welcome the tiniest arrivals with keepsakes made to be cherished long after the first year.',
  housewarming: 'Grace a new home with warmth and elegance — gifts that feel like a blessing.',
  festival: 'Gifting worthy of the celebration — auspicious, elegant and full of meaning.',
  religious: 'Sacred, symbolic gifts for auspicious moments and devotional gifting.',
  corporate: 'Refined corporate gestures that reflect your standards and say thank you, beautifully.',
};

const GIFT_FAQS = [
  { q: 'What are the best premium gifts for a wedding?', a: 'Timeless keepsakes, auspicious idols and premium décor pieces make ideal wedding gifts — pieces the couple can treasure in their new home. Explore our Celebration and Auspicious edits for curated options.' },
  { q: 'What is a good gift for a newborn baby?', a: 'Silver keepsakes such as a first rattle, a little cup or a newborn keepsake set are meaningful, lasting gifts that families cherish for years.' },
  { q: 'What should I gift for a housewarming?', a: 'Premium décor accents, serving pieces and auspicious items make thoughtful housewarming gifts that add warmth and elegance to a new home.' },
  { q: 'Do you offer corporate and bulk gifting?', a: 'Yes. Nivoram offers premium corporate and bulk gifting. Contact us on WhatsApp to discuss quantities, personalisation and timelines.' },
];

export default function GiftingPage() {
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: GIFT_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className="bg-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Breadcrumbs items={[{ label: 'Gifting' }]} />
      <section className="relative overflow-hidden border-b border-border">
        <img src={IMAGES.giftingBanner} alt="Premium gift arrangement by Nivoram" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="eager" />
        <div className="absolute inset-0 bg-ivory/60" />
        <div className="container relative py-20 text-center">
          <span className="eyebrow">The Gifting Edit</span>
          <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-charcoal md:text-5xl">Gifts as meaningful as the moment</h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">Beautifully packaged premium silver gifts, curated for every occasion that matters.</p>
        </div>
      </section>

      {OCCASIONS.map((o, idx) => {
        const items = byOccasion(o.key).slice(0, 4);
        return (
          <section key={o.key} className={`py-16 ${idx % 2 === 1 ? 'bg-ivory-200/40' : ''}`}>
            <div className="container">
              <Reveal className="mb-8 flex items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl text-charcoal">{o.label} Gifts</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{INTROS[o.key]}</p>
                </div>
                <Link href={`/shop?occasion=${o.key}`} className="hidden shrink-0 items-center gap-1.5 text-[12px] uppercase tracking-wideish text-olive hover:text-olive-dark sm:inline-flex">View all <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
              <ProductGrid products={items} cols={4} ratio="portrait" />
            </div>
          </section>
        );
      })}

      <section className="container py-20">
        <SectionHeading eyebrow="Gifting Questions" title="Gifting, answered" description="Thoughtful answers to help you choose the perfect gift." />
        <div className="mx-auto mt-8 max-w-3xl">
          <Accordion type="single" collapsible>
            {GIFT_FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="text-left font-display text-lg">{f.q}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/collections" className="border border-charcoal/25 px-6 py-3 text-[12px] uppercase tracking-wideish text-charcoal hover:border-olive hover:text-olive">View Collections</Link>
          <Link href="/home-decor" className="border border-charcoal/25 px-6 py-3 text-[12px] uppercase tracking-wideish text-charcoal hover:border-olive hover:text-olive">Explore Home Décor</Link>
        </div>
      </section>
    </div>
  );
}
