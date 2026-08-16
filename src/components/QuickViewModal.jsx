import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import PriceDisplay from './PriceDisplay.jsx';
import QuantitySelector from './QuantitySelector.jsx';
import RatingStars from './RatingStars.jsx';

export default function QuickViewModal() {
  const { ui, setUi, products, addToCart } = useStore();
  const product = products.find((p) => p.id === ui.quickView);
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="quick-modal" initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}>
          <button className="icon-button close" onClick={() => setUi((x) => ({ ...x, quickView: null }))} aria-label="Close quick view"><X /></button>
          <img src={product.images[0]} alt={product.name} />
          <div>
            <span className="eyebrow">{product.brand}</span>
            <h2>{product.name}</h2>
            <RatingStars rating={product.rating} count={product.reviews} />
            <PriceDisplay product={product} large />
            <p>{product.description}</p>
            <Option label="Colour" items={product.colors} value={color} setValue={setColor} />
            <Option label="Size" items={product.sizes} value={size} setValue={setSize} />
            <QuantitySelector value={qty} onChange={setQty} max={product.stock} />
            <div className="modal-actions">
              <button className="btn primary" disabled={!color || !size} onClick={() => addToCart(product, { color, size, quantity: qty })}>Add to cart</button>
              <Link className="btn ghost" to={`/shop/${product.slug}`} onClick={() => setUi((x) => ({ ...x, quickView: null }))}>Full details</Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Option({ label, items, value, setValue }) {
  return (
    <div className="option-row">
      <b>{label}</b>
      <div>{items.map((item) => <button className={value === item ? 'selected' : ''} key={item} onClick={() => setValue(item)}>{item}</button>)}</div>
    </div>
  );
}
