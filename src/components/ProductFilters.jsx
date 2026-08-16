import { brands, categories, colors, sizes } from '../data/products.js';

export default function ProductFilters({ filters, setFilters }) {
  const update = (key, value) => setFilters((x) => ({ ...x, [key]: value }));
  const toggle = (key, value) => setFilters((x) => ({ ...x, [key]: x[key].includes(value) ? x[key].filter((v) => v !== value) : [...x[key], value] }));

  return (
    <aside className="filters">
      <div className="filter-head">
        <h3>Filters</h3>
        <button onClick={() => setFilters({ q: '', categories: [], brands: [], maxPrice: 400, rating: 0, availability: 'all', colors: [], sizes: [] })}>Reset</button>
      </div>
      <label className="search-field"><span>Search</span><input value={filters.q} onChange={(e) => update('q', e.target.value)} placeholder="Search products" /></label>
      <FilterGroup title="Category" items={categories.map((c) => c.name)} selected={filters.categories} onToggle={(v) => toggle('categories', v)} />
      <FilterGroup title="Brand" items={brands} selected={filters.brands} onToggle={(v) => toggle('brands', v)} />
      <label className="range"><span>Max price: ${filters.maxPrice}</span><input type="range" min="30" max="400" value={filters.maxPrice} onChange={(e) => update('maxPrice', Number(e.target.value))} /></label>
      <label className="select-label full"><span>Minimum rating</span><select value={filters.rating} onChange={(e) => update('rating', Number(e.target.value))}><option value="0">Any rating</option><option value="4.5">4.5+</option><option value="4.7">4.7+</option><option value="4.9">4.9</option></select></label>
      <label className="select-label full"><span>Availability</span><select value={filters.availability} onChange={(e) => update('availability', e.target.value)}><option value="all">All</option><option value="in">In stock</option><option value="low">Low stock</option></select></label>
      <FilterGroup title="Colour" items={colors} selected={filters.colors} onToggle={(v) => toggle('colors', v)} compact />
      <FilterGroup title="Size" items={sizes} selected={filters.sizes} onToggle={(v) => toggle('sizes', v)} compact />
    </aside>
  );
}

function FilterGroup({ title, items, selected, onToggle, compact }) {
  return (
    <fieldset className={compact ? 'chips' : ''}>
      <legend>{title}</legend>
      {items.map((item) => (
        <label key={item}>
          <input type="checkbox" checked={selected.includes(item)} onChange={() => onToggle(item)} />
          <span>{item}</span>
        </label>
      ))}
    </fieldset>
  );
}
