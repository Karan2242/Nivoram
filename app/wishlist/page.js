import { WishlistClient } from '@/components/site/WishlistClient';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
export const metadata = { title: 'Wishlist', description: 'Your saved Nivoram gifts and décor.', alternates: { canonical: '/wishlist' } };
export default function WishlistPage() {
  return (<div className="bg-ivory"><Breadcrumbs items={[{ label: 'Wishlist' }]} /><WishlistClient /></div>);
}
