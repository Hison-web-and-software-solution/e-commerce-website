import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products.js';

export default function CategoryCard({ category }) {
  const count = products.filter((p) => p.category === category.name).length;
  return (
    <motion.article className="category-card" whileHover={{ y: -8 }}>
      <img src={category.image} alt={`${category.name} category`} loading="lazy" />
      <div>
        <span>{count} products</span>
        <h3>{category.name}</h3>
        <Link to={`/shop?category=${encodeURIComponent(category.name)}`}>Explore <ArrowRight size={16} /></Link>
      </div>
    </motion.article>
  );
}
