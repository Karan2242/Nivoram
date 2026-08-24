import './globals.css';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { Providers } from './providers';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { WhatsAppFloat } from '@/components/site/WhatsAppFloat';
import { SITE } from '@/lib/data/site';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display', display: 'swap' });
const sans = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-sans', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Nivoram \u2014 Premium Silver Gifts & Home D\u00e9cor | India & UAE',
    template: '%s | Nivoram',
  },
  description: SITE.description,
  keywords: ['premium silver gifts', 'silver gifting', 'silver d\u00e9cor', 'wedding gifts', 'anniversary gifts', 'baby gifts', 'housewarming gifts', 'festival gifts', 'corporate gifts', 'India', 'UAE'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Nivoram \u2014 Premium Silver Gifts & Home D\u00e9cor',
    description: SITE.description,
    url: SITE.url,
    siteName: 'Nivoram',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title: 'Nivoram \u2014 Premium Silver Gifts & Home D\u00e9cor', description: SITE.description },
  robots: { index: true, follow: true },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nivoram',
  url: SITE.url,
  description: SITE.description,
  areaServed: ['IN', 'AE'],
  contactPoint: { '@type': 'ContactPoint', telephone: '+91' + SITE.whatsappNumber, contactType: 'customer service', availableLanguage: ['en'] },
  sameAs: [SITE.instagram],
};
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Nivoram',
  url: SITE.url,
  potentialAction: { '@type': 'SearchAction', target: SITE.url + '/shop?search={search_term_string}', 'query-input': 'required name=search_term_string' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
