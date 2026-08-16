import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="quantity" aria-label="Quantity selector">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity"><Minus size={15} /></button>
      <span>{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase quantity"><Plus size={15} /></button>
    </div>
  );
}
