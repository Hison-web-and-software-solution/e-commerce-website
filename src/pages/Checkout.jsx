import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, CreditCard, Landmark, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CheckoutSteps from '../components/CheckoutSteps.jsx';
import EmptyState from '../components/EmptyState.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useStore } from '../context/StoreContext.jsx';

const steps = ['Contact', 'Shipping', 'Delivery', 'Payment', 'Review'];

export default function Checkout() {
  const { cart, dispatch } = useStore();
  const [current, setCurrent] = useState(0);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', address: '', city: '', state: '', postal: '', delivery: 'Standard delivery', payment: 'Credit or debit card' });
  const [errors, setErrors] = useState({});
  if (!cart.length && !success) return <section className="page"><EmptyState icon={Truck} title="Checkout needs a cart" text="Add products first, then come back to complete the demo checkout." /></section>;

  const requiredByStep = [['name', 'email', 'phone'], ['country', 'address', 'city', 'state', 'postal'], [], [], []];
  const validate = () => {
    const next = {};
    requiredByStep[current].forEach((key) => { if (!form[key].trim()) next[key] = 'Required'; });
    if (current === 0 && form.email && !/\S+@\S+\.\S+/.test(form.email)) next.email = 'Enter a valid email';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const advance = () => {
    if (!validate()) return;
    if (current < steps.length - 1) setCurrent(current + 1);
    else {
      setSuccess(true);
      dispatch({ type: 'CLEAR_CART' });
    }
  };

  return (
    <section className="page">
      <SectionHeader eyebrow="Checkout" title="Secure demo checkout" text="No real payment is processed. The form validates only in the browser." />
      <CheckoutSteps steps={steps} current={current} />
      <div className="checkout-layout">
        <div className="checkout-panel">
          {current === 0 && <Fields fields={[['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone number']]} form={form} setForm={setForm} errors={errors} />}
          {current === 1 && <Fields fields={[['country', 'Country'], ['address', 'Address'], ['city', 'City'], ['state', 'Province or state'], ['postal', 'Postal code']]} form={form} setForm={setForm} errors={errors} />}
          {current === 2 && <Choices icon={Truck} name="delivery" options={['Standard delivery', 'Express delivery', 'Boutique pickup']} form={form} setForm={setForm} />}
          {current === 3 && <Choices name="payment" options={['Credit or debit card', 'Cash on delivery', 'Bank transfer']} icons={[CreditCard, Truck, Landmark]} form={form} setForm={setForm} />}
          {current === 4 && <div className="review-box"><h3>Order review</h3>{Object.entries(form).map(([k, v]) => <p key={k}><b>{k}</b><span>{v}</span></p>)}</div>}
          <div className="checkout-nav">
            <button className="btn ghost" disabled={current === 0} onClick={() => setCurrent(current - 1)}>Back</button>
            <button className="btn primary" onClick={advance}>{current === steps.length - 1 ? 'Confirm order' : 'Continue'}</button>
          </div>
        </div>
        <OrderSummary />
      </div>
      <AnimatePresence>
        {success && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="success-modal" initial={{ scale: 0.92 }} animate={{ scale: 1 }}>
              <CheckCircle size={54} />
              <h2>Order confirmed</h2>
              <p>Your demo order number is VL-{Math.floor(100000 + Math.random() * 899999)}.</p>
              <Link className="btn primary" to="/shop">Continue shopping</Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Fields({ fields, form, setForm, errors }) {
  return <div className="form-grid">{fields.map(([key, label]) => <label key={key}><span>{label}</span><input value={form[key]} onChange={(e) => setForm((x) => ({ ...x, [key]: e.target.value }))} />{errors[key] && <small>{errors[key]}</small>}</label>)}</div>;
}

function Choices({ name, options, icons = [], icon: DefaultIcon, form, setForm }) {
  return <div className="choice-grid">{options.map((option, i) => { const Icon = icons[i] || DefaultIcon; return <button key={option} className={form[name] === option ? 'selected' : ''} onClick={() => setForm((x) => ({ ...x, [name]: option }))}>{Icon && <Icon />}<b>{option}</b><span>Visual demo selection</span></button>; })}</div>;
}
