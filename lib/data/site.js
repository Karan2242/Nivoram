// Central site configuration: brand, navigation, contact, images, taxonomy.

export const SITE = {
  name: 'Nivoram',
  tagline: 'Premium gifting & d\u00e9cor for meaningful moments',
  description:
    'Nivoram creates beautifully packaged premium silver gifts and home d\u00e9cor, designed for life\u2019s most meaningful occasions. Serving India & the UAE.',
  url: 'https://silver-moments-3.preview.emergentagent.com',
  whatsappNumber: '7760511222',
  whatsappIntl: '917760511222',
  emailPlaceholder: 'hello@nivoram.com',
  instagram: 'https://instagram.com',
  markets: ['India', 'UAE'],
};

export function waLink(message) {
  const text = encodeURIComponent(message || 'Hi Nivoram, I would like to know more about your gifts.');
  return `https://wa.me/${SITE.whatsappIntl}?text=${text}`;
}

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Gifting', href: '/gifting' },
  { label: 'Home D\u00e9cor', href: '/home-decor' },
  { label: 'Collections', href: '/collections' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Curated editorial imagery (lifestyle only \u2014 product cards use branded placeholders)
export const IMAGES = {
  hero: 'https://images.pexels.com/photos/4207780/pexels-photo-4207780.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1400',
  brand: 'https://images.unsplash.com/photo-1615194787278-25ca9b7c5a16?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
  packaging: 'https://images.unsplash.com/photo-1780744871777-fec13139d281?auto=format&fit=crop&w=1400&q=80',
  giftingBanner: 'https://images.unsplash.com/photo-1592840054664-6bc0f6fbc3d6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
  decorBanner: 'https://images.unsplash.com/photo-1612620535624-f6695d4864bb?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
  newsletter: 'https://images.unsplash.com/photo-1590156351885-f73330202730?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
  collectionsHero: 'https://images.unsplash.com/photo-1754574741164-a41418029cfb?auto=format&fit=crop&w=1600&q=80',
  occasionA: 'https://images.pexels.com/photos/6707631/pexels-photo-6707631.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1200',
  journal1: 'https://images.unsplash.com/photo-1679097316266-e760624ee5e0?auto=format&fit=crop&w=1000&q=80',
  journal2: 'https://images.pexels.com/photos/6962857/pexels-photo-6962857.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1000',
  journal3: 'https://images.unsplash.com/photo-1667312939978-64cf31718a6e?auto=format&fit=crop&w=1000&q=80',
  aboutStory: 'https://images.unsplash.com/photo-1720686615374-ea04dac6a66e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
};

// Occasions used across Shop filters, Gift Finder and the Gifting hub.
export const OCCASIONS = [
  { key: 'wedding', label: 'Weddings', blurb: 'Timeless gifts to bless a new union.' },
  { key: 'anniversary', label: 'Anniversaries', blurb: 'Mark the years with something lasting.' },
  { key: 'birthday', label: 'Birthdays', blurb: 'Celebrate them with considered luxury.' },
  { key: 'baby', label: 'Baby & New Beginnings', blurb: 'Keepsakes for the tiniest arrivals.' },
  { key: 'housewarming', label: 'Housewarming', blurb: 'Grace a new home with warmth.' },
  { key: 'festival', label: 'Festivals', blurb: 'Gifting worthy of the celebration.' },
  { key: 'religious', label: 'Religious & Auspicious', blurb: 'Sacred gifts for auspicious moments.' },
  { key: 'corporate', label: 'Corporate Gifting', blurb: 'Refined gestures that say thank you.' },
];

export const RECIPIENTS = [
  { key: 'partner', label: 'Partner' },
  { key: 'parent', label: 'Parent' },
  { key: 'friend', label: 'Friend' },
  { key: 'baby', label: 'Baby' },
  { key: 'couple', label: 'Couple' },
  { key: 'colleague', label: 'Colleague' },
  { key: 'client', label: 'Client' },
];

export const BUDGETS = [
  { key: 'under-1000', label: 'Under \u20B91,000' },
  { key: '1000-2500', label: '\u20B91,000 \u2013 \u20B92,500' },
  { key: '2500-5000', label: '\u20B92,500 \u2013 \u20B95,000' },
  { key: '5000-plus', label: '\u20B95,000+' },
];

export const COLLECTIONS = [
  { key: 'celebration', slug: 'celebration-edit', name: 'Celebration Edit', tagline: 'For moments worth remembering', blurb: 'Our most joyful pieces \u2014 curated for weddings, birthdays and every reason to celebrate.' },
  { key: 'auspicious', slug: 'auspicious-edit', name: 'Auspicious Edit', tagline: 'Blessings, beautifully cast', blurb: 'Sacred and symbolic gifts thoughtfully designed for festivals and auspicious beginnings.' },
  { key: 'gifting', slug: 'gifting-edit', name: 'Gifting Edit', tagline: 'Considered gifts, ready to give', blurb: 'Versatile, universally loved pieces that make gifting effortless and elegant.' },
  { key: 'decor', slug: 'decor-edit', name: 'D\u00e9cor Edit', tagline: 'Objects of quiet luxury', blurb: 'Premium decorative pieces that bring understated sophistication to any space.' },
  { key: 'signature', slug: 'signature-collection', name: 'Signature Collection', tagline: 'The essence of Nivoram', blurb: 'Our defining designs \u2014 the pieces that best express the Nivoram aesthetic.' },
];

export const CATEGORIES = {
  gifting: [
    { key: 'idols', label: 'Idols & Figurines' },
    { key: 'pooja', label: 'Pooja & Auspicious' },
    { key: 'frames', label: 'Frames & Keepsakes' },
    { key: 'coins', label: 'Coins & Bars' },
    { key: 'baby-gifts', label: 'Baby Gifts' },
    { key: 'corporate', label: 'Corporate Gifts' },
  ],
  decor: [
    { key: 'table-decor', label: 'Table D\u00e9cor' },
    { key: 'wall-decor', label: 'Wall D\u00e9cor' },
    { key: 'decor-accents', label: 'D\u00e9cor Accents' },
    { key: 'festive-decor', label: 'Festive D\u00e9cor' },
    { key: 'luxury-decor', label: 'Luxury D\u00e9cor' },
  ],
};

export const DECOR_HUB = [
  'Religious D\u00e9cor', 'Traditional D\u00e9cor', 'Modern D\u00e9cor', 'Table D\u00e9cor',
  'Pooja D\u00e9cor', 'Festive D\u00e9cor', 'Wall D\u00e9cor', 'Office D\u00e9cor', 'Luxury D\u00e9cor',
];

export const TRUST = [
  { title: 'Premium Craftsmanship', desc: 'Considered design, refined finish.' },
  { title: 'Thoughtful Packaging', desc: 'Gift-ready presentation on every order.' },
  { title: 'India & UAE Delivery', desc: 'Serving customers across two markets.' },
  { title: 'Secure Online Shopping', desc: 'A safe, seamless checkout experience.' },
];

export const POLICIES = [
  { slug: 'shipping-policy', title: 'Shipping Policy' },
  { slug: 'returns-refunds', title: 'Returns & Refunds' },
  { slug: 'cancellation-policy', title: 'Cancellation Policy' },
  { slug: 'privacy-policy', title: 'Privacy Policy' },
  { slug: 'terms-conditions', title: 'Terms & Conditions' },
  { slug: 'cookie-policy', title: 'Cookie Policy' },
];
