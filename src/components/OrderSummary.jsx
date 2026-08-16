import { useStore } from '../context/StoreContext.jsx';

export default function OrderSummary({ compact = false }) {
  const { cart, products, totals, coupon, dispatch, toast } = useStore();
  const apply = (e) => {
    e.preventDefault();
    const code = new FormData(e.currentTarget).get('coupon').toUpperCase();
    if (['SAVE10', 'WELCOME15', 'FREESHIP'].includes(code)) {
      dispatch({ type: 'COUPON', coupon: code });
      toast(`${code} applied`);
    } else {
      toast('Coupon not recognized');
    }
  };
  return (
    <aside className="order-summary">
      <h3>Order summary</h3>
      {!compact && cart.map((item) => {
        const p = products.find((x) => x.id === item.id);
        return p && <div className="summary-product" key={item.key}><span>{p.name} x {item.quantity}</span><b>${(p.price * item.quantity).toFixed(2)}</b></div>;
      })}
      <form className="coupon" onSubmit={apply}><input name="coupon" placeholder="SAVE10, WELCOME15, FREESHIP" /><button>Apply</button></form>
      {coupon && <p className="coupon-note">Active coupon: {coupon}</p>}
      <div className="summary-line"><span>Subtotal</span><b>${totals.subtotal.toFixed(2)}</b></div>
      <div className="summary-line"><span>Delivery</span><b>{totals.delivery ? `$${totals.delivery.toFixed(2)}` : 'Free'}</b></div>
      <div className="summary-line"><span>Discount</span><b>-${totals.discount.toFixed(2)}</b></div>
      <div className="summary-line"><span>Tax</span><b>${totals.tax.toFixed(2)}</b></div>
      <div className="summary-line total"><span>Total</span><b>${totals.total.toFixed(2)}</b></div>
    </aside>
  );
}
