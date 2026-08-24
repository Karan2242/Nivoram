import { Suspense } from 'react';
import { ShopClient } from '@/components/site/ShopClient';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata = {
  title: 'Shop Premium Silver Gifts & Home Décor',
  description: 'Browse the complete Nivoram collection of premium silver gifts and home décor. Filter by occasion, collection, category and price. Delivering across India & UAE.',
  alternates: { canonical: '/shop' },
};

export default function ShopPage() {
  return (
    <div className="bg-ivory">
      <Breadcrumbs items={[{ label: 'Shop' }]} />
      <Suspense fallback={<div className="container py-20 text-center text-muted-foreground">Loading…</div>}>
        <ShopClient />
      </Suspense>
    </div>
  );
}
