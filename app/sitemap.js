import { SITE, NAV, COLLECTIONS, POLICIES } from '@/lib/data/site';
import { products, JOURNAL } from '@/lib/data/catalog';

export default function sitemap() {
  const base = SITE.url;
  const now = new Date();
  const staticRoutes = ['', '/shop', '/gifting', '/home-decor', '/collections', '/journal', '/about', '/contact', '/faq', '/wishlist', '/cart'];
  const entries = [];
  staticRoutes.forEach((r) => entries.push({ url: `${base}${r}`, lastModified: now, changeFrequency: 'weekly', priority: r === '' ? 1 : 0.8 }));
  products.forEach((p) => entries.push({ url: `${base}/product/${p.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 }));
  COLLECTIONS.forEach((c) => entries.push({ url: `${base}/collections/${c.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 }));
  JOURNAL.forEach((a) => entries.push({ url: `${base}/journal/${a.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 }));
  POLICIES.forEach((p) => entries.push({ url: `${base}/policies/${p.slug}`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 }));
  return entries;
}
