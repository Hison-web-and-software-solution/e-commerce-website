import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, view }) {
  return (
    <motion.div className={`product-grid ${view === 'list' ? 'list-view' : ''}`} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.045 } } }}>
      <AnimatePresence>
        {products.map((product) => (
          <motion.div key={product.id} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} layout>
            <ProductCard product={product} view={view} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
