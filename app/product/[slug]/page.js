import { notFound } from 'next/navigation';
import { getProduct, getRelated, products } from '@/lib/data/catalog';
import { SITE } from '@/lib/data/site';
import { ProductDetailClient } from '@/components/site/ProductDetailClient';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Product not found' };
  return {
    title: product.name,
    description: `${product.description} Premium silver gifting from Nivoram — delivering across India & UAE.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description: product.description, type: 'website' },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelated(product, 4);
  const fbt = getRelated(product, 8).slice(4, 8);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    category: product.categoryKey,
    description: product.description,
    brand: { '@type': 'Brand', name: 'Nivoram' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.priceINR,
      availability: 'https://schema.org/InStock',
      url: `${SITE.url}/product/${product.slug}`,
    },
  };

  return (
    <div className="bg-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <Breadcrumbs items={[{ label: 'Shop', href: '/shop' }, { label: product.name }]} />
      <ProductDetailClient product={product} related={related} fbt={fbt} />
    </div>
  );
}
