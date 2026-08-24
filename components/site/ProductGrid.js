import { ProductCard } from './ProductCard';

export function ProductGrid({ products = [], ratio = 'portrait', cols = 4 }) {
  const colCls =
    cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';
  if (!products.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
        <p className="font-display text-xl text-charcoal">No products found</p>
        <p className="text-sm text-muted-foreground">Try adjusting your filters or explore another category.</p>
      </div>
    );
  }
  return (
    <div className={`grid grid-cols-2 gap-x-5 gap-y-9 ${colCls}`}>
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} ratio={ratio} />
      ))}
    </div>
  );
}
