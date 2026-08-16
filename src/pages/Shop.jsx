import { Grid2X2, List } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductFilters from '../components/ProductFilters.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SortDropdown from '../components/SortDropdown.jsx';
import { products } from '../data/products.js';

export default function Shop() {
  const [params] = useSearchParams();
  const [sort, setSort] = useState(params.get('sort') || 'Featured');
  const [view, setView] = useState('grid');
  const [filters, setFilters] = useState({
    q: '',
    categories: params.get('category') ? [params.get('category')] : [],
    brands: [],
    maxPrice: 400,
    rating: 0,
    availability: 'all',
    colors: [],
    sizes: []
  });

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const query = `${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(filters.q.toLowerCase());
      const category = !filters.categories.length || filters.categories.includes(p.category);
      const brand = !filters.brands.length || filters.brands.includes(p.brand);
      const price = p.price <= filters.maxPrice;
      const rating = p.rating >= filters.rating;
      const availability = filters.availability === 'all' || (filters.availability === 'in' ? p.stock > 10 : p.stock > 0 && p.stock <= 10);
      const color = !filters.colors.length || filters.colors.some((c) => p.colors.includes(c));
      const size = !filters.sizes.length || filters.sizes.some((s) => p.sizes.includes(s));
      const deals = !params.get('deals') || p.discount >= 25;
      return query && category && brand && price && rating && availability && color && size && deals;
    });
    if (sort === 'Newest') list = list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
    if (sort === 'Price: Low to High') list = list.sort((a, b) => a.price - b.price);
    if (sort === 'Price: High to Low') list = list.sort((a, b) => b.price - a.price);
    if (sort === 'Highest Rated') list = list.sort((a, b) => b.rating - a.rating);
    if (sort === 'Most Popular') list = list.sort((a, b) => b.reviews - a.reviews);
    if (sort === 'Featured') list = list.sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [filters, sort, params]);

  return (
    <section className="page shop-page">
      <SectionHeader eyebrow="Shop" title="Browse the Veloura catalog" text="Filter, sort, quick-view and save your favorite premium essentials." />
      <div className="shop-toolbar">
        <p>{filtered.length} products</p>
        <SortDropdown value={sort} onChange={setSort} />
        <div className="view-toggle">
          <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Grid view"><Grid2X2 /></button>
          <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="List view"><List /></button>
        </div>
      </div>
      <div className="shop-layout">
        <ProductFilters filters={filters} setFilters={setFilters} />
        <ProductGrid products={filtered} view={view} />
      </div>
    </section>
  );
}
