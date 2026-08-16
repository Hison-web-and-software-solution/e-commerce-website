import { Heart, Trash2 } from 'lucide-react';
import EmptyState from '../components/EmptyState.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function Wishlist() {
  const { wishlistProducts, dispatch, addToCart } = useStore();
  if (!wishlistProducts.length) return <section className="page"><EmptyState icon={Heart} title="No saved favorites yet" text="Tap the heart on any product to build a polished shortlist." /></section>;
  return (
    <section className="page">
      <SectionHeader eyebrow="Wishlist" title="Saved products" />
      <button className="btn ghost" onClick={() => dispatch({ type: 'CLEAR_WISHLIST' })}>Clear all</button>
      <div className="wishlist-grid">
        {wishlistProducts.map((p) => (
          <article className="wishlist-card" key={p.id}>
            <img src={p.images[0]} alt={p.name} />
            <div><h3>{p.name}</h3><p>${p.price.toFixed(2)} · {p.stock ? 'Available' : 'Sold out'}</p></div>
            <button className="btn primary" onClick={() => addToCart(p)}>Add to cart</button>
            <button className="icon-button" onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: p.id })} aria-label="Remove from wishlist"><Trash2 /></button>
          </article>
        ))}
      </div>
    </section>
  );
}
