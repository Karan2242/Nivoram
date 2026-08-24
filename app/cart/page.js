import { CartClient } from '@/components/site/CartClient';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
export const metadata = { title: 'Cart', description: 'Review your Nivoram cart.', alternates: { canonical: '/cart' } };
export default function CartPage() {
  return (<div className="bg-ivory"><Breadcrumbs items={[{ label: 'Cart' }]} /><CartClient /></div>);
}
