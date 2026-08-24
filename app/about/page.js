import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '@/lib/data/site';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Reveal } from '@/components/site/Reveal';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata = {
  title: 'About Nivoram — Premium Gifting & Décor',
  description: 'Nivoram is a newly launched premium gifting and home décor brand serving India and the UAE, built on thoughtful gifting, quality and beautiful presentation.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'About' }]} />
      <section className="container grid items-center gap-12 py-16 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">Our Story</span>
          <h1 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">Gifting, made meaningful</h1>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">Nivoram was created for those who believe a gift should feel as considered as the moment it marks. We are an online-first premium gifting and home décor brand, thoughtfully designed for meaningful occasions across India and the UAE.</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">As a newly launching brand, our focus is simple: premium quality, beautiful presentation and a modern approach to timeless, traditional gifting.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <img src={IMAGES.aboutStory} alt="The Nivoram philosophy — premium gifting" className="aspect-[4/5] w-full object-cover" loading="eager" />
        </Reveal>
      </section>

      <section className="bg-ivory-200/40 py-20">
        <div className="container">
          <SectionHeading eyebrow="What We Believe" title="Our philosophy" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ['Thoughtful Gifting', 'A gift should carry meaning. We design pieces that feel personal, considered and worthy of the occasion.'],
              ['Quality First', 'We are committed to premium quality and a refined finish in everything we create.'],
              ['Beautiful Presentation', 'Presentation matters. Every order is prepared to feel gift-ready from the very first glimpse.'],
              ['Modern & Meaningful', 'We bring a contemporary sensibility to traditional gifting — elegant, relevant and timeless.'],
              ['India & UAE Vision', 'We are building Nivoram to serve customers thoughtfully across both India and the UAE.'],
              ['Made to be Treasured', 'We create pieces designed to be kept, cherished and remembered for years to come.'],
            ].map(([t, d]) => (
              <Reveal key={t}>
                <div className="border border-border bg-ivory p-7">
                  <h3 className="font-display text-xl text-charcoal">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-olive text-ivory">
        <div className="container flex flex-col items-center gap-5 py-20 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Begin with a meaningful gift</h2>
          <p className="max-w-lg text-[15px] leading-relaxed text-ivory/70">Explore the Nivoram collection and find something worth remembering.</p>
          <Link href="/shop" className="mt-2 inline-flex items-center gap-2 bg-ivory px-8 py-3.5 text-[12px] uppercase tracking-wideish text-charcoal hover:bg-ivory-200">Explore the Collection <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
