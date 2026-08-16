import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function WishlistButton({ product }) {
  const { wishlist, dispatch, toast } = useStore();
  const active = wishlist.includes(product.id);

  return (
    <motion.button
      className={`icon-button ${active ? 'active-heart' : ''}`}
      whileTap={{ scale: 0.82 }}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      onClick={() => {
        dispatch({ type: 'TOGGLE_WISHLIST', id: product.id });
        toast(active ? 'Removed from wishlist' : 'Saved to wishlist');
      }}
    >
      <Heart size={18} fill={active ? 'currentColor' : 'none'} />
    </motion.button>
  );
}
