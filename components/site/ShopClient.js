'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/lib/data/catalog';
import { CATEGORIES, OCCASIONS, COLLECTIONS } from '@/lib/data/site';
import { formatPrice, inBudget } from '@/lib/format';
import { useStore } from '@/lib/store';
import { ProductGrid } from './ProductGrid';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { SlidersHorizontal, X } from 'lucide-react';

const ALL_CATEGORIES = [...CATEGORIES.gifting, ...CATEGORIES.decor];
const MAX_PRICE = 13000;

function toggle(arr, v) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

function FilterGroup({ title, children }) {
  return (
    <div className="border-b border-border py-5">
      <h4 className="mb-3 text-[11px] uppercase tracking-luxe text-charcoal">{title}</h4>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function Filters({ cats, setCats, occs, setOccs, cols, setCols, maxPrice, setMaxPrice, currency, reset }) {
  return (
    <div>
      <div className="flex items-center justify-between pb-2">
        <span className="text-sm text-muted-foreground">Refine</span>
        <button onClick={reset} className="text-xs text-olive hover:underline">Clear all</button>
      </div>
      <FilterGroup title="Category">
        {ALL_CATEGORIES.map((c) => (
          <label key={c.key} className="flex cursor-pointer items-center gap-2.5 text-sm text-charcoal">
            <Checkbox checked={cats.includes(c.key)} onCheckedChange={() => setCats(toggle(cats, c.key))} /> {c.label}
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Occasion">
        {OCCASIONS.map((o) => (
          <label key={o.key} className="flex cursor-pointer items-center gap-2.5 text-sm text-charcoal">
            <Checkbox checked={occs.includes(o.key)} onCheckedChange={() => setOccs(toggle(occs, o.key))} /> {o.label}
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Collection">
        {COLLECTIONS.map((c) => (
          <label key={c.key} className="flex cursor-pointer items-center gap-2.5 text-sm text-charcoal">
            <Checkbox checked={cols.includes(c.key)} onCheckedChange={() => setCols(toggle(cols, c.key))} /> {c.name}
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        <Slider value={[maxPrice]} min={500} max={MAX_PRICE} step={500} onValueChange={(v) => setMaxPrice(v[0])} />
        <p className="pt-1 text-sm text-muted-foreground">Up to {formatPrice(maxPrice, currency)}</p>
      </FilterGroup>
    </div>
  );
}

export function ShopClient() {
  const params = useSearchParams();
  const { currency } = useStore();
  const [search, setSearch] = useState('');
  const [cats, setCats] = useState([]);
  const [occs, setOccs] = useState([]);
  const [cols, setCols] = useState([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const s = params.get('search'); if (s) setSearch(s);
    const o = params.get('occasion'); if (o) setOccs([o]);
    const c = params.get('collection'); if (c) setCols([c]);
    const cat = params.get('category'); if (cat) setCats([cat]);
    const group = params.get('group');
    if (group && CATEGORIES[group]) setCats(CATEGORIES[group].map((x) => x.key));
  }, [params]);

  const results = useMemo(() => {
    let list = products.filter((p) => {
      if (search) {
        const q = search.toLowerCase();
        const hay = `${p.name} ${p.categoryKey} ${p.occasions.join(' ')} ${p.collections.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (cats.length && !cats.includes(p.categoryKey)) return false;
      if (occs.length && !occs.some((o) => p.occasions.includes(o))) return false;
      if (cols.length && !cols.some((c) => p.collections.includes(c))) return false;
      if (p.priceINR > maxPrice) return false;
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.priceINR - b.priceINR);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.priceINR - a.priceINR);
    else if (sort === 'newest') list = [...list].sort((a, b) => b.newness - a.newness);
    else list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return list;
  }, [search, cats, occs, cols, maxPrice, sort]);

  const reset = () => { setSearch(''); setCats([]); setOccs([]); setCols([]); setMaxPrice(MAX_PRICE); };
  const filterProps = { cats, setCats, occs, setOccs, cols, setCols, maxPrice, setMaxPrice, currency, reset };

  return (
    <div className="container py-10">
      <div className="mb-8">
        <span className="eyebrow">The Nivoram Shop</span>
        <h1 className="mt-2 font-display text-4xl text-charcoal md:text-5xl">All Gifts &amp; Décor</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">Explore our full collection of premium silver gifts and home décor, thoughtfully designed for every occasion.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <Filters {...filterProps} />
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products…" className="h-10 max-w-xs rounded-none border-charcoal/20" />
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-10 gap-2 rounded-none"><SlidersHorizontal className="h-4 w-4" /> Filters</Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full overflow-y-auto bg-ivory sm:max-w-sm">
                  <SheetHeader><SheetTitle className="font-display text-2xl">Filters</SheetTitle></SheetHeader>
                  <div className="mt-4"><Filters {...filterProps} /></div>
                </SheetContent>
              </Sheet>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className="text-sm text-muted-foreground">{results.length} items</span>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-10 w-[170px] rounded-none border-charcoal/20"><SelectValue placeholder="Sort" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <ProductGrid products={results} cols={4} ratio="portrait" />
        </div>
      </div>
    </div>
  );
}
