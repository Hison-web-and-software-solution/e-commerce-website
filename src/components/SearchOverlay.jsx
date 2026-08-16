import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';

export default function SearchOverlay() {
  const { ui, setUi, products } = useStore();
  const [q, setQ] = useState('');
  const [recent, setRecent] = useState(() => JSON.parse(localStorage.getItem('veloura-searches') || '[]'));
  const results = useMemo(() => products.filter((p) => `${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(q.toLowerCase())).slice(0, 6), [q, products]);
  const close = () => setUi((x) => ({ ...x, search: false }));
  const save = (term) => {
    if (!term.trim()) return;
    const next = [term.trim(), ...recent.filter((x) => x !== term.trim())].slice(0, 5);
    setRecent(next);
    localStorage.setItem('veloura-searches', JSON.stringify(next));
  };

  return (
    <AnimatePresence>
      {ui.search && (
        <motion.div className="overlay search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="search-panel" initial={{ y: -35, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
            <button className="icon-button close" onClick={close} aria-label="Close search"><X /></button>
            <label className="big-search">
              <Search />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && save(q)} placeholder="Search Veloura products" />
              {q && <button onClick={() => setQ('')}>Clear</button>}
            </label>
            <div className="search-tags">
              {['headphones', 'linen', 'gaming', 'beauty', 'sneakers'].map((term) => <button key={term} onClick={() => setQ(term)}>{term}</button>)}
            </div>
            {recent.length > 0 && <p className="muted">Recent: {recent.map((term) => <button key={term} onClick={() => setQ(term)}>{term}</button>)}</p>}
            <div className="search-results">
              {(q ? results : products.slice(0, 4)).map((p) => (
                <Link key={p.id} to={`/shop/${p.slug}`} onClick={() => { save(q || p.name); close(); }}>
                  <img src={p.images[0]} alt={p.name} />
                  <span><b>{p.name}</b><small>{p.category} · ${p.price}</small></span>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
