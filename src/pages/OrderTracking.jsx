import { Check, PackageSearch } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';

export default function OrderTracking() {
  const [tracked, setTracked] = useState(false);
  const steps = ['Order confirmed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered'];
  return (
    <section className="page tracking-page">
      <SectionHeader eyebrow="Tracking" title="Track your demo order" text="Enter any order number and email to see the mock delivery timeline." />
      <form className="tracking-form" onSubmit={(e) => { e.preventDefault(); setTracked(true); }}>
        <label><span>Order number</span><input required placeholder="VL-104812" /></label>
        <label><span>Email</span><input required type="email" placeholder="you@example.com" /></label>
        <button className="btn primary"><PackageSearch /> Track order</button>
      </form>
      {tracked && <div className="timeline">{steps.map((step, i) => <div key={step} className={i < 4 ? 'done' : ''}><span>{i < 4 ? <Check /> : i + 1}</span><b>{step}</b><p>{i < 4 ? 'Completed' : 'Expected tomorrow'}</p></div>)}</div>}
    </section>
  );
}
