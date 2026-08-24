import Link from 'next/link';
import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { SITE, NAV, waLink, POLICIES } from '@/lib/data/site';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-charcoal text-ivory">
      <div className="container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <span className="font-display text-2xl tracking-luxe">NIVORAM</span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">{SITE.tagline}. Beautifully packaged premium silver gifts for meaningful occasions, across India &amp; the UAE.</p>
          <div className="mt-5 flex items-center gap-4">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-ivory/70 hover:text-ivory"><Instagram className="h-5 w-5" /></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-ivory/70 hover:text-ivory"><MessageCircle className="h-5 w-5" /></a>
            <a href={`tel:${SITE.whatsappNumber}`} aria-label="Phone" className="text-ivory/70 hover:text-ivory"><Phone className="h-5 w-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-luxe text-ivory/50">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/70">
            {NAV.slice(1).map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-ivory">{n.label}</Link></li>
            ))}
            <li><Link href="/faq" className="hover:text-ivory">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-luxe text-ivory/50">Policies</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/70">
            {POLICIES.map((p) => (
              <li key={p.slug}><Link href={`/policies/${p.slug}`} className="hover:text-ivory">{p.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-luxe text-ivory/50">Contact</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/70">
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">WhatsApp: +91 {SITE.whatsappNumber}</a></li>
            <li><a href={`tel:${SITE.whatsappNumber}`} className="hover:text-ivory">Call: {SITE.whatsappNumber}</a></li>
            <li>Email: coming soon</li>
            <li className="pt-1 text-ivory/50">Serving India &amp; UAE</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Nivoram. All rights reserved.</p>
          <p>Premium gifting &amp; décor for meaningful moments.</p>
        </div>
      </div>
    </footer>
  );
}
