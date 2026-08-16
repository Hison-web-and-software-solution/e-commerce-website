import { Bell, Heart, LogOut, MapPin, Package } from 'lucide-react';
import ProductGrid from '../components/ProductGrid.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function Account() {
  const { recentProducts, wishlistProducts, preferences, dispatch } = useStore();
  const orders = [['VL-104812', 'Delivered', '$384.20'], ['VL-104279', 'Processing', '$156.00'], ['VL-103906', 'Shipped', '$92.74']];
  return (
    <section className="page">
      <SectionHeader eyebrow="Account" title="Your Veloura dashboard" />
      <div className="account-grid">
        <article className="profile-card"><h3>Profile overview</h3><p><b>Avery Morgan</b><span>avery.morgan@example.com</span><span>+1 555 0147</span></p><button className="btn ghost"><LogOut /> Logout</button></article>
        <article className="profile-card"><h3>Edit profile</h3><div className="form-grid"><label><span>Name</span><input defaultValue="Avery Morgan" /></label><label><span>Email</span><input defaultValue="avery.morgan@example.com" /></label></div><button className="btn primary">Save changes</button></article>
        <article className="profile-card"><h3>Order history</h3>{orders.map((o) => <p key={o[0]}><Package size={17} /><b>{o[0]}</b><span>{o[1]}</span><span>{o[2]}</span></p>)}</article>
        <article className="profile-card"><h3>Saved addresses</h3><p><MapPin /> 214 Meridian Ave, New York, NY 10013</p><p><MapPin /> 8 Rue Demo, Paris 75002</p></article>
        <article className="profile-card"><h3>Preferences</h3><label className="check"><input type="checkbox" checked={preferences.notifications} onChange={(e) => dispatch({ type: 'PREFERENCES', preferences: { notifications: e.target.checked } })} /><Bell /> Order and drop notifications</label></article>
        <article className="profile-card"><h3>Wishlist shortcut</h3><p><Heart /> {wishlistProducts.length} saved products ready to revisit.</p></article>
      </div>
      {recentProducts.length > 0 && <section className="section"><SectionHeader eyebrow="Recently viewed" title="Pick up where you left off" /><ProductGrid products={recentProducts.slice(0, 4)} /></section>}
    </section>
  );
}
