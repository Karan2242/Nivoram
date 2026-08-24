// Product catalogue + content architecture.
// All prices are in INR (base). Product imagery is intentionally empty at launch
// (branded placeholders are rendered); fields are structured for later population.

const CARE =
  'To preserve the finish, store in a dry place away from moisture and perfumes. Wipe gently with a soft, dry cloth. Avoid harsh chemicals and abrasive materials. Detailed care guidance is included with your order.';
const PACKAGING =
  'Every Nivoram piece arrives gift-ready in premium protective packaging. Presentation varies by product and may include a rigid gift box, protective lining and a finishing touch \u2014 crafted to feel special from the very first moment.';

function desc(name) {
  return `${name} is a premium piece from Nivoram, thoughtfully designed to make a meaningful, gift-worthy impression. Finished to a refined standard and presented in elegant packaging, it is ideal for gifting or as a considered addition to a beautiful space.`;
}

// raw: [slug, name, group, categoryKey, priceINR, occasions[], collections[], recipients[], featured]
const raw = [
  ['ganesha-idol-blessing', 'Blessing Ganesha Idol', 'gifting', 'idols', 4500, ['religious','festival','housewarming','wedding'], ['auspicious','signature'], ['parent','couple','client'], true],
  ['lakshmi-idol-prosperity', 'Prosperity Lakshmi Idol', 'gifting', 'idols', 4800, ['religious','festival','housewarming'], ['auspicious'], ['parent','couple'], true],
  ['krishna-figurine-serene', 'Serene Krishna Figurine', 'gifting', 'idols', 5200, ['religious','festival'], ['auspicious','signature'], ['parent','friend'], false],
  ['nataraja-figurine', 'Nataraja Figurine', 'gifting', 'idols', 6900, ['religious','housewarming'], ['signature','decor'], ['parent','client'], false],
  ['diya-pair-eternal', 'Eternal Diya Pair', 'gifting', 'pooja', 2400, ['festival','religious','housewarming','wedding'], ['auspicious','celebration'], ['parent','couple','friend'], true],
  ['pooja-thali-heritage', 'Heritage Pooja Thali', 'gifting', 'pooja', 3800, ['festival','religious','wedding'], ['auspicious'], ['parent','couple'], false],
  ['kumkum-box-adorn', 'Adorn Kumkum Box', 'gifting', 'pooja', 1500, ['festival','religious','wedding'], ['auspicious','gifting'], ['parent','friend'], false],
  ['incense-holder-calm', 'Calm Incense Holder', 'gifting', 'pooja', 1200, ['festival','housewarming','religious'], ['auspicious','decor'], ['friend','parent'], false],
  ['photo-frame-cherish-4x6', 'Cherish Photo Frame', 'gifting', 'frames', 2200, ['wedding','anniversary','birthday','baby'], ['gifting','celebration'], ['partner','couple','friend'], true],
  ['memory-frame-duo', 'Memory Duo Frame', 'gifting', 'frames', 3400, ['anniversary','wedding','baby'], ['gifting','celebration'], ['couple','partner'], false],
  ['keepsake-box-treasure', 'Treasure Keepsake Box', 'gifting', 'frames', 2900, ['anniversary','birthday','wedding'], ['gifting','signature'], ['partner','friend'], false],
  ['nameplate-keepsake', 'Personalised Keepsake Plate', 'gifting', 'frames', 2600, ['baby','housewarming','wedding'], ['gifting','celebration'], ['baby','couple'], false],
  ['coin-lakshmi-ganesha', 'Lakshmi Ganesha Coin', 'gifting', 'coins', 900, ['festival','religious','wedding'], ['auspicious','gifting'], ['parent','client','friend'], true],
  ['coin-blessing-10g', 'Blessing Coin', 'gifting', 'coins', 1800, ['festival','religious','anniversary'], ['auspicious','gifting'], ['parent','client'], false],
  ['bar-signature-20g', 'Signature Bar', 'gifting', 'coins', 4200, ['festival','corporate','anniversary'], ['gifting','signature'], ['client','colleague'], false],
  ['coin-gift-set-trio', 'Coin Gift Set (Trio)', 'gifting', 'coins', 3200, ['festival','corporate'], ['gifting'], ['client','colleague','friend'], false],
  ['baby-rattle-first', 'First Rattle', 'gifting', 'baby-gifts', 2800, ['baby'], ['celebration','gifting'], ['baby'], true],
  ['baby-cup-little-one', 'Little One Cup', 'gifting', 'baby-gifts', 3600, ['baby'], ['gifting','celebration'], ['baby'], false],
  ['baby-keepsake-set', 'Newborn Keepsake Set', 'gifting', 'baby-gifts', 5400, ['baby'], ['gifting','signature'], ['baby','couple'], false],
  ['baby-anklet-pair', 'Tiny Steps Anklet Pair', 'gifting', 'baby-gifts', 3100, ['baby'], ['gifting'], ['baby'], false],
  ['corporate-desk-piece', 'Executive Desk Piece', 'gifting', 'corporate', 5600, ['corporate'], ['gifting','signature'], ['client','colleague'], true],
  ['corporate-card-holder', 'Boardroom Card Holder', 'gifting', 'corporate', 3200, ['corporate'], ['gifting'], ['colleague','client'], false],
  ['corporate-gift-set', 'Corporate Appreciation Set', 'gifting', 'corporate', 7800, ['corporate'], ['gifting','signature'], ['client'], false],
  ['corporate-pen-stand', 'Meridian Pen Stand', 'gifting', 'corporate', 4100, ['corporate'], ['gifting','decor'], ['colleague','client'], false],
  ['bowl-set-dine', 'Dine Bowl Set', 'decor', 'table-decor', 4600, ['wedding','housewarming','anniversary'], ['decor','celebration'], ['couple','parent'], true],
  ['tray-serve-elegance', 'Elegance Serving Tray', 'decor', 'table-decor', 5200, ['housewarming','wedding','festival'], ['decor','signature'], ['couple','client'], false],
  ['candle-stand-pair', 'Aura Candle Stand Pair', 'decor', 'table-decor', 3900, ['housewarming','anniversary','festival'], ['decor','celebration'], ['couple','friend'], false],
  ['napkin-ring-set', 'Table Napkin Ring Set', 'decor', 'table-decor', 2600, ['housewarming','festival'], ['decor'], ['couple','friend'], false],
  ['wall-art-lotus', 'Lotus Wall Accent', 'decor', 'wall-decor', 6400, ['housewarming','festival','religious'], ['decor','signature'], ['couple','parent'], true],
  ['wall-mirror-halo', 'Halo Accent Mirror', 'decor', 'wall-decor', 8200, ['housewarming','anniversary'], ['decor','luxury'], ['couple'], false],
  ['vase-bloom', 'Bloom Bud Vase', 'decor', 'decor-accents', 3300, ['housewarming','anniversary','birthday'], ['decor'], ['friend','couple'], false],
  ['bowl-decor-petal', 'Petal Decorative Bowl', 'decor', 'decor-accents', 2900, ['housewarming','festival'], ['decor'], ['friend','parent'], false],
  ['diya-festive-grand', 'Grand Festive Diya', 'decor', 'festive-decor', 3600, ['festival','religious','housewarming'], ['auspicious','decor'], ['parent','couple'], true],
  ['rangoli-accent-set', 'Rangoli Accent Set', 'decor', 'festive-decor', 2100, ['festival','housewarming'], ['decor','celebration'], ['friend','parent'], false],
  ['sculpture-signature-tree', 'Signature Tree of Life', 'decor', 'luxury-decor', 12500, ['housewarming','anniversary','corporate'], ['signature','luxury','decor'], ['couple','client'], true],
  ['sculpture-peacock', 'Peacock Sculpture', 'decor', 'luxury-decor', 9800, ['housewarming','wedding'], ['signature','decor'], ['couple','client'], false],
];

export const products = raw.map((r, i) => {
  const [slug, name, categoryGroup, categoryKey, priceINR, occasions, collections, recipients, featured] = r;
  return {
    id: slug,
    slug,
    name,
    categoryGroup,
    categoryKey,
    priceINR,
    occasions,
    collections,
    recipients,
    featured: !!featured,
    rating: null,
    reviewCount: 0,
    images: [],
    sku: 'NV-' + String(1001 + i),
    stock: 'In Stock',
    dimensions: 'Shared on request',
    weight: 'Shared on request',
    material: 'Premium 999 silver-quality finish',
    care: CARE,
    packaging: PACKAGING,
    description: desc(name),
    newness: raw.length - i,
  };
});

export function getProduct(slug) {
  return products.find((p) => p.slug === slug) || null;
}
export function getRelated(product, count = 4) {
  if (!product) return [];
  return products
    .filter((p) => p.slug !== product.slug)
    .map((p) => {
      let score = 0;
      if (p.categoryKey === product.categoryKey) score += 3;
      score += p.occasions.filter((o) => product.occasions.includes(o)).length;
      score += p.collections.filter((c) => product.collections.includes(c)).length;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.p);
}
export function getFeatured(count = 8) {
  const f = products.filter((p) => p.featured);
  return f.slice(0, count);
}
export function byCollection(key) {
  return products.filter((p) => p.collections.includes(key));
}
export function byOccasion(key) {
  return products.filter((p) => p.occasions.includes(key));
}
export function byGroup(group) {
  return products.filter((p) => p.categoryGroup === group);
}

export const JOURNAL = [
  {
    slug: 'premium-wedding-gift-guide',
    title: 'The Premium Wedding Gift Guide',
    category: 'Gift Guides',
    excerpt: 'How to choose a wedding gift that feels considered, lasting and quietly luxurious.',
    image: 'journal1',
    readTime: '5 min read',
    body: [
      'A wedding gift should feel as considered as the occasion it celebrates. The most memorable gifts are rarely the most expensive \u2014 they are the ones chosen with intention.',
      'Look for pieces that carry meaning: a keepsake that can hold memories, a decorative object that will live in the couple\u2019s first home, or an auspicious piece that blesses a new beginning.',
      'At Nivoram, our Celebration and Auspicious edits are designed exactly for these moments \u2014 premium, gift-ready and made to be treasured.',
    ],
  },
  {
    slug: 'festive-gifting-inspiration',
    title: 'Festive Gifting, Reimagined',
    category: 'Festive Gifting',
    excerpt: 'Move beyond the expected with elegant, meaningful gifts for the festival season.',
    image: 'journal2',
    readTime: '4 min read',
    body: [
      'Festivals are a time of abundance, light and togetherness \u2014 and gifting is at the heart of it all. This season, consider gifts that feel personal rather than perfunctory.',
      'Auspicious coins, diya pairs and pooja essentials make thoughtful gestures that honour tradition while feeling refined and contemporary.',
      'Explore the Auspicious Edit for pieces that celebrate the season beautifully.',
    ],
  },
  {
    slug: 'styling-premium-home-decor',
    title: 'Styling Premium Home D\u00e9cor',
    category: 'Home D\u00e9cor',
    excerpt: 'A few simple principles for letting a beautiful object do the talking.',
    image: 'journal3',
    readTime: '6 min read',
    body: [
      'Premium d\u00e9cor is about restraint. One considered object, given room to breathe, will always feel more luxurious than a crowded shelf.',
      'Think in terms of moments: a serving tray on a console, a sculptural piece catching the light, a pair of candle stands framing a dining table.',
      'Our D\u00e9cor Edit is curated to bring this quiet luxury to any space.',
    ],
  },
  {
    slug: 'elegant-gifts-for-parents',
    title: 'Elegant Gifts for Parents',
    category: 'Occasion Inspiration',
    excerpt: 'Thoughtful ways to say thank you to the people who gave you everything.',
    image: 'brand',
    readTime: '4 min read',
    body: [
      'Gifting parents can feel daunting \u2014 they rarely ask for anything. The answer is a gift that is meaningful and useful in equal measure.',
      'Auspicious idols, premium pooja essentials and refined d\u00e9cor pieces are gifts that parents genuinely cherish.',
    ],
  },
  {
    slug: 'corporate-gifting-that-lasts',
    title: 'Corporate Gifting That Lasts',
    category: 'Corporate Gifting',
    excerpt: 'Make a lasting impression with gifts that reflect your brand\u2019s standards.',
    image: 'giftingBanner',
    readTime: '5 min read',
    body: [
      'The best corporate gifts are understated, premium and universally appreciated. They say thank you without shouting.',
      'Nivoram\u2019s corporate range is designed for scale and sophistication \u2014 speak to us on WhatsApp for bespoke corporate orders.',
    ],
  },
  {
    slug: 'caring-for-your-silver',
    title: 'Caring for Your Silver',
    category: 'Care & Maintenance',
    excerpt: 'Simple habits to keep your pieces looking beautiful for years.',
    image: 'packaging',
    readTime: '3 min read',
    body: [
      'A little care goes a long way. Store pieces away from moisture, keep them dust-free, and wipe gently with a soft dry cloth.',
      'Avoid contact with perfumes and harsh chemicals. Detailed care guidance is included with every Nivoram order.',
    ],
  },
];

export const JOURNAL_CATEGORIES = [
  'Gift Guides', 'Occasion Inspiration', 'Home D\u00e9cor', 'Festive Gifting', 'Corporate Gifting', 'Buying Guides', 'Care & Maintenance',
];

export function getArticle(slug) {
  return JOURNAL.find((a) => a.slug === slug) || null;
}

export const FAQS = [
  { q: 'What makes Nivoram gifts premium?', a: 'Every Nivoram piece is thoughtfully designed, finished to a refined standard and presented in premium, gift-ready packaging \u2014 so it feels special from the moment it arrives.' },
  { q: 'Do you deliver to both India and the UAE?', a: 'Yes. Nivoram serves customers across India and the UAE (Dubai, Abu Dhabi and Sharjah). Delivery details will be confirmed at checkout as we finalise our logistics partners.' },
  { q: 'How are Nivoram gifts packaged?', a: 'Presentation varies by product and may include a rigid gift box, protective lining and a finishing touch. Every order is prepared to feel gift-ready.' },
  { q: 'Can I buy without creating an account?', a: 'Absolutely. Guest checkout is fully supported \u2014 you can shop and purchase without creating an account. Optional accounts will be available in future.' },
  { q: 'Which payment methods do you accept?', a: 'Secure online payment options for India and the UAE are being finalised. Full details will be shown at checkout, and our team is available on WhatsApp to assist.' },
  { q: 'What is your returns and exchange policy?', a: 'Our returns, refunds and exchange policies are being finalised ahead of launch. Please refer to our policy pages, which will be updated with full details soon.' },
  { q: 'How can I track my order?', a: 'Order tracking details will be shared with you after purchase. For any assistance, you can reach us directly on WhatsApp.' },
  { q: 'Can I get help choosing a gift?', a: 'Yes \u2014 try our Gift Finder, or message us on WhatsApp and our team will help you choose the perfect gift for any occasion.' },
  { q: 'Do you offer corporate and bulk gifting?', a: 'Yes. We offer corporate and bulk gifting. Please contact us on WhatsApp to discuss quantities, customisation and timelines.' },
];
