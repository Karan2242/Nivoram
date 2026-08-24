import { MessageCircle, Phone, Mail, Instagram, MapPin } from 'lucide-react';
import { SITE, waLink } from '@/lib/data/site';
import { ContactForm } from '@/components/site/ContactForm';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata = {
  title: 'Contact Nivoram — We’re Here to Help',
  description: 'Get in touch with Nivoram via WhatsApp, phone or our contact form. Serving customers across India and the UAE (Dubai, Abu Dhabi, Sharjah).',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <section className="container grid gap-12 py-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Get in Touch</span>
          <h1 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">We’d love to hear from you</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">Whether you’re choosing a gift, planning a corporate order, or simply have a question — our team is here to help.</p>

          <div className="mt-8 space-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-border bg-ivory p-4 hover:border-olive">
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              <div><p className="font-display text-lg text-charcoal">WhatsApp</p><p className="text-sm text-muted-foreground">+91 {SITE.whatsappNumber} — fastest response</p></div>
            </a>
            <a href={`tel:${SITE.whatsappNumber}`} className="flex items-center gap-4 border border-border bg-ivory p-4 hover:border-olive">
              <Phone className="h-5 w-5 text-olive" />
              <div><p className="font-display text-lg text-charcoal">Phone</p><p className="text-sm text-muted-foreground">{SITE.whatsappNumber}</p></div>
            </a>
            <div className="flex items-center gap-4 border border-border bg-ivory p-4">
              <Mail className="h-5 w-5 text-olive" />
              <div><p className="font-display text-lg text-charcoal">Email</p><p className="text-sm text-muted-foreground">Coming soon</p></div>
            </div>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-border bg-ivory p-4 hover:border-olive">
              <Instagram className="h-5 w-5 text-olive" />
              <div><p className="font-display text-lg text-charcoal">Instagram</p><p className="text-sm text-muted-foreground">Follow @nivoram</p></div>
            </a>
            <div className="flex items-center gap-4 border border-border bg-ivory p-4">
              <MapPin className="h-5 w-5 text-olive" />
              <div><p className="font-display text-lg text-charcoal">Service Areas</p><p className="text-sm text-muted-foreground">India (nationwide) & UAE — Dubai, Abu Dhabi, Sharjah</p></div>
            </div>
          </div>
        </div>

        <div className="border border-border bg-ivory-200/30 p-8">
          <h2 className="font-display text-2xl text-charcoal">Send us a message</h2>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">We’ll get back to you as soon as we can.</p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
