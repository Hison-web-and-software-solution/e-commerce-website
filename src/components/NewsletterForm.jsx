import { useState } from 'react';

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  return (
    <form className="newsletter" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input type="email" required placeholder="Email address" />
      <button className="btn primary">Subscribe</button>
      {done && <span>Welcome to the list.</span>}
    </form>
  );
}
