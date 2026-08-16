import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import MegaMenu from './MegaMenu.jsx';

export default function Navbar() {
  const { cart, wishlist, setUi } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = [
    ['Home', '/'],
    ['Shop', '/shop'],
    ['Categories', '/categories'],
    ['New Arrivals', '/shop?sort=Newest'],
    ['Deals', '/shop?deals=true'],
    ['About', '/about'],
    ['Contact', '/contact']
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="brand"><span>V</span> Veloura & Co.</Link>
      <nav className="desktop-nav">
        {nav.map(([label, to]) => (
          <NavLink key={label} to={to}>{label}</NavLink>
        ))}
        <MegaMenu />
      </nav>
      <div className="nav-actions">
        <button className="icon-button" aria-label="Search" onClick={() => setUi((x) => ({ ...x, search: true }))}><Search size={20} /></button>
        <Link className="icon-button" aria-label="Account" to="/account"><User size={20} /></Link>
        <Link className="icon-button badge-wrap" aria-label="Wishlist" to="/wishlist"><Heart size={20} /><small>{wishlist.length}</small></Link>
        <button className="icon-button badge-wrap" aria-label="Cart" onClick={() => setUi((x) => ({ ...x, cartDrawer: true }))}><ShoppingBag size={20} /><small>{cart.reduce((s, i) => s + i.quantity, 0)}</small></button>
        <button className="icon-button mobile-toggle" aria-label="Open menu" onClick={() => setMobile(true)}><Menu size={22} /></button>
      </div>
      <AnimatePresence>
        {mobile && (
          <motion.div className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}>
            <button className="icon-button close" onClick={() => setMobile(false)} aria-label="Close menu"><X /></button>
            {nav.map(([label, to]) => <Link key={label} to={to} onClick={() => setMobile(false)}>{label}</Link>)}
            <Link to="/login" onClick={() => setMobile(false)}>Login</Link>
            <Link to="/track-order" onClick={() => setMobile(false)}>Track order</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
