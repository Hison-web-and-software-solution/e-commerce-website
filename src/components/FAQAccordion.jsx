import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion() {
  const faqs = [
    ['How fast is delivery?', 'Standard delivery arrives in 3-5 business days, with express options in most cities.'],
    ['Can I return an item?', 'Yes. Unused products can be returned within 30 days with original packaging.'],
    ['Are payments real?', 'No. This demo storefront does not process real payments or store card details.'],
    ['Do you ship internationally?', 'The demo checkout includes global address fields for visual and validation testing.']
  ];
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {faqs.map(([q, a], i) => (
        <div className="faq-item" key={q}>
          <button onClick={() => setOpen(open === i ? -1 : i)}>{q}<ChevronDown size={18} /></button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  );
}
