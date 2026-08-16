import { motion } from 'framer-motion';
import { Eye, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import DiscountBadge from './DiscountBadge.jsx';
import PriceDisplay from './PriceDisplay.jsx';
import RatingStars from './RatingStars.jsx';
import WishlistButton from './WishlistButton.jsx';

export default function ProductCard({ product, view = 'grid' }) {
  const { addToCart, setUi } = useStore();

  return (
    <motion.article className={`product-card ${view}`} layout whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
      <Link className="product-media" to={`/shop/${product.slug}`}>
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        <DiscountBadge discount={product.discount} />
        <span className={`stock ${product.stock > 10 ? 'in' : product.stock > 0 ? 'low' : 'out'}`}>
          {product.stock > 10 ? 'In stock' : product.stock > 0 ? 'Low stock' : 'Sold out'}
        </span>
      </Link>
      <div className="product-info">
        <div className="product-topline">
          <span>{product.category}</span>
          <WishlistButton product={product} />
        </div>
        <Link to={`/shop/${product.slug}`} className="product-title">{product.name}</Link>
        <RatingStars rating={product.rating} count={product.reviews} />
        <PriceDisplay product={product} />
        <div className="product-actions">
          <button className="btn ghost" onClick={() => setUi((x) => ({ ...x, quickView: product.id }))}><Eye size={17} /> Quick view</button>
          <button className="btn primary" disabled={!product.stock} onClick={() => addToCart(product)}><ShoppingBag size={17} /> Add</button>
        </div>
      </div>
    </motion.article>
  );
}
