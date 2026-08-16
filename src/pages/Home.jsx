import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, CreditCard, RotateCcw, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard.jsx';
import CountdownTimer from '../components/CountdownTimer.jsx';
import NewsletterForm from '../components/NewsletterForm.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import { categories, products } from '../data/products.js';

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const newest = products.filter((p) => p.newArrival).slice(0, 4);
  const trending = products.filter((p) => p.bestSeller).slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>Premium launch edit</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>Veloura & Co.</motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}>Modern essentials across fashion, tech, beauty and living, chosen for texture, utility and quiet confidence.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Link className="btn primary" to="/shop">Shop Now <ArrowRight size={18} /></Link>
            <Link className="btn glass" to="/categories">Explore Collection</Link>
          </motion.div>
        </div>
        <motion.div className="hero-image" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85" alt="Premium styled fashion and accessories" />
          <div className="hero-float"><b>38%</b><span>select styles</span></div>
        </motion.div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="Departments" title="Featured categories" text="A polished mix of wardrobe, home, beauty, wellness and tech essentials." />
        <div className="category-grid">{categories.slice(0, 8).map((c) => <CategoryCard key={c.name} category={c} />)}</div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="Customer favorites" title="Best-selling products" />
        <ProductGrid products={featured} />
      </section>

      <section className="offer-band">
        <div>
          <span>Limited-time offer</span>
          <h2>Up to 30% off the tactile living edit.</h2>
          <p>Layer in rich textures, smarter tech and travel-ready accessories before the timer ends.</p>
          <Link className="btn primary" to="/shop?deals=true">View Deals</Link>
        </div>
        <CountdownTimer />
      </section>

      <section className="section">
        <SectionHeader eyebrow="Fresh arrivals" title="New in this week" />
        <ProductGrid products={newest} />
      </section>

      <section className="benefits">
        {[['Complimentary delivery', Truck], ['Secure demo payments', CreditCard], ['Easy 30 day returns', RotateCcw], ['Quality checked', BadgeCheck]].map(([text, Icon]) => <div key={text}><Icon /><b>{text}</b><span>Designed for a confident storefront experience.</span></div>)}
      </section>

      <section className="promo-grid">
        <div><h2>Desk upgrades with sculptural detail.</h2><Link className="btn glass" to="/shop?category=Home%20and%20Living">Browse Categories</Link></div>
        <div><h2>Creator tools with expressive control.</h2><Link className="btn glass" to="/shop?category=Gaming">Explore Collection</Link></div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="Trending now" title="Seen everywhere" />
        <ProductGrid products={trending} />
      </section>

      <section className="section split-section">
        <div>
          <SectionHeader eyebrow="Loved by customers" title="A storefront with boutique energy." />
          <div className="testimonials">
            <TestimonialCard name="Maya C." text="Everything feels considered. The cart, filters and checkout flow are smooth and premium." />
            <TestimonialCard name="Jordan P." text="The product pages make it easy to compare details without feeling cluttered." />
            <TestimonialCard name="Nina R." text="Beautiful on mobile, fast to browse, and the wishlist is dangerously useful." />
          </div>
        </div>
      </section>

      <section className="logos">
        {['Auralux', 'Vela', 'Forma', 'BitForge', 'Casa Lune', 'Eden Rae'].map((logo) => <b key={logo}>{logo}</b>)}
      </section>

      <section className="newsletter-band">
        <div><span>Veloura letters</span><h2>Private edits, early deals, refined finds.</h2></div>
        <NewsletterForm />
      </section>

      <section className="insta-gallery">
        {products.slice(0, 8).map((p) => <img key={p.id} src={p.images[0]} alt={`${p.name} social preview`} loading="lazy" />)}
      </section>
    </>
  );
}
