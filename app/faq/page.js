import Link from 'next/link';
import { FAQS } from '@/lib/data/catalog';
import { waLink } from '@/lib/data/site';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = {
  title: 'FAQ — Gifting, Delivery, Packaging & More',
  description: 'Answers to frequently asked questions about Nivoram gifts, product quality, packaging, delivery across India & UAE, payments, returns, order tracking and WhatsApp assistance.',
  alternates: { canonical: '/faq' },
};

export default function FAQPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className="bg-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={[{ label: 'FAQ' }]} />
      <section className="container py-12 text-center">
        <SectionHeading eyebrow="Help Centre" title="Frequently Asked Questions" description="Everything you need to know about shopping with Nivoram. Can’t find an answer? We’re on WhatsApp." />
      </section>
      <section className="container max-w-3xl pb-16">
        <Accordion type="single" collapsible>
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`f${i}`}>
              <AccordionTrigger className="text-left font-display text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 flex flex-col items-center gap-3 border border-border bg-ivory-200/40 p-8 text-center">
          <p className="font-display text-xl text-charcoal">Still have a question?</p>
          <p className="text-sm text-muted-foreground">Our team is happy to help you choose the perfect gift.</p>
          <a href={waLink('Hi Nivoram, I have a question.')} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-2 bg-[#25D366] px-6 py-3 text-[12px] uppercase tracking-wideish text-white">Chat with Nivoram</a>
        </div>
      </section>
    </div>
  );
}
