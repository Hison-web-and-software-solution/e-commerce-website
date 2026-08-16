import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import QuantitySelector from '../components/QuantitySelector.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function Cart() {
  const { cart, products, dispatch } = useStore();
  if (!cart.length) return <section className="page"><EmptyState icon={ShoppingBag} title="Your cart is beautifully empty" text="Start with best sellers, new arrivals or a department you love." /></section>;
  return (
    <section className="page">
      <SectionHeader eyebrow="Cart" title="Review your selections" />
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => {
            const p = products.find((x) => x.id === item.id);
            return p && (
              <article className="cart-row" key={item.key}>
                <img src={p.images[0]} alt={p.name} />
                <div><h3>{p.name}</h3><p>{item.color} · {item.size}</p><button onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: p.id })}><Heart size={16} /> Move to wishlist</button></div>
                <b>${p.price.toFixed(2)}</b>
                <QuantitySelector value={item.quantity} onChange={(quantity) => dispatch({ type: 'UPDATE_QTY', key: item.key, quantity })} />
                <b>${(p.price * item.quantity).toFixed(2)}</b>
                <button className="icon-button" onClick={() => dispatch({ type: 'REMOVE_CART', key: item.key })} aria-label="Remove item"><Trash2 /></button>
              </article>
            );
          })}
          <Link className="btn ghost" to="/shop">Continue shopping</Link>
        </div>
        <OrderSummary />
      </div>
    </section>
  );
}
