import { Link } from 'react-router-dom';
import { categories } from '../data/products.js';

export default function MegaMenu() {
  return (
    <div className="mega-menu">
      <div className="mega-copy">
        <span>Curated departments</span>
        <h3>Premium picks for every part of your day.</h3>
        <Link to="/categories">Browse categories</Link>
      </div>
      <div className="mega-grid">
        {categories.map((cat) => (
          <Link key={cat.name} to={`/shop?category=${encodeURIComponent(cat.name)}`}>
            <img src={cat.image} alt="" loading="lazy" />
            <span>{cat.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
