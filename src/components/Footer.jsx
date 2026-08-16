import { Camera, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link to="/" className="brand"><span>V</span> Veloura & Co.</Link>
        <p>Premium everyday goods curated with crisp design, durable materials and a little ceremony.</p>
        <div className="social"><Camera /><MessageCircle /><Send /></div>
      </div>
      <div><h4>Shop</h4><Link to="/shop">All products</Link><Link to="/categories">Categories</Link><Link to="/wishlist">Wishlist</Link><Link to="/track-order">Track order</Link></div>
      <div><h4>Company</h4><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/account">Account</Link><Link to="/login">Login</Link></div>
      <div><h4>Support</h4><p><Mail size={16} /> hello@veloura.example</p><p><Phone size={16} /> +1 555 0184</p><p><MapPin size={16} /> 214 Meridian Ave, New York</p></div>
    </footer>
  );
}
