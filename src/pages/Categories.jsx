import CategoryCard from '../components/CategoryCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { categories } from '../data/products.js';

export default function Categories() {
  return (
    <section className="page">
      <SectionHeader eyebrow="Departments" title="Shop by category" text="Eight curated worlds, each with its own product photography and refined hover motion." />
      <div className="category-grid roomy">{categories.map((c) => <CategoryCard key={c.name} category={c} />)}</div>
    </section>
  );
}
