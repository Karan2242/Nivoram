import { CheckoutClient } from '@/components/site/CheckoutClient';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
export const metadata = { title: 'Checkout', description: 'Secure guest checkout at Nivoram.', alternates: { canonical: '/checkout' }, robots: { index: false } };
export default function CheckoutPage() {
  return (<div className="bg-ivory"><Breadcrumbs items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} /><CheckoutClient /></div>);
}
