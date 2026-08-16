import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import EmptyState from './EmptyState.jsx';
import QuantitySelector from './QuantitySelector.jsx';

export default function CartDrawer() {
  const { ui, setUi, cart, products, dispatch, totals } = useStore();
  return (
    <AnimatePresence>
      {ui.cartDrawer && (
        <motion.div className="drawer-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}>
            <button className="icon-button close" onClick={() => setUi((x) => ({ ...x, cartDrawer: false }))} aria-label="Close cart"><X /></button>
            <h2>Your cart</h2>
            {cart.length === 0 ? <EmptyState icon={ShoppingBag} title="Your cart is empty" text="Discover polished essentials and add a few favorites." /> : (
              <>
                <div className="drawer-items">
                  {cart.map((item) => {
                    const p = products.find((x) => x.id === item.id);
                    return p && (
                      <div className="mini-cart" key={item.key}>
                        <img src={p.images[0]} alt={p.name} />
                        <div>
                          <b>{p.name}</b>
                          <small>{item.color} · {item.size}</small>
                          <QuantitySelector value={item.quantity} onChange={(quantity) => dispatch({ type: 'UPDATE_QTY', key: item.key, quantity })} />
                        </div>
                        <button className="icon-button" onClick={() => dispatch({ type: 'REMOVE_CART', key: item.key })} aria-label="Remove item"><Trash2 size={17} /></button>
                      </div>
                    );
                  })}
                </div>
                <div className="summary-line total"><span>Total</span><b>${totals.total.toFixed(2)}</b></div>
                <Link className="btn primary full" to="/checkout" onClick={() => setUi((x) => ({ ...x, cartDrawer: false }))}>Checkout</Link>
                <Link className="btn ghost full" to="/cart" onClick={() => setUi((x) => ({ ...x, cartDrawer: false }))}>View cart</Link>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
