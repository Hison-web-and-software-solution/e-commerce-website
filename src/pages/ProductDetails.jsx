import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Truck, Zap } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PriceDisplay from '../components/PriceDisplay.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import QuantitySelector from '../components/QuantitySelector.jsx';
import RatingStars from '../components/RatingStars.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function ProductDetails() {
  const { slug } = useParams();
  const { products, addToCart, dispatch, wishlist, recentProducts } = useStore();
  const product = products.find((p) => p.slug === slug);
  const [image, setImage] = useState(0);
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const related = useMemo(() => products.filter((p) => p.category === product?.category && p.id !== product.id).slice(0, 4), [product, products]);

  useEffect(() => {
    if (product) dispatch({ type: 'RECENT', id: product.id });
  }, [product, dispatch]);

  if (!product) return <section className="page"><SectionHeader title="Product not found" /><Link className="btn primary" to="/shop">Back to shop</Link></section>;
  const ready = color && size;
  const wished = wishlist.includes(product.id);

  return (
    <section className="page">
      <div className="details-layout">
        <div className="gallery">
          <motion.img key={image} src={product.images[image]} alt={product.name} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} />
          <div>{product.images.map((src, i) => <button className={i === image ? 'active' : ''} key={src} onClick={() => setImage(i)}><img src={src} alt={`${product.name} thumbnail ${i + 1}`} /></button>)}</div>
        </div>
        <div className="details-copy">
          <span className="eyebrow">{product.brand}</span>
          <h1>{product.name}</h1>
          <RatingStars rating={product.rating} count={product.reviews} />
          <PriceDisplay product={product} large />
          <span className="discount detail">Save {product.discount}% today</span>
          <p>{product.description}</p>
          <Option label="Colour" items={product.colors} value={color} setValue={setColor} />
          <Option label="Size" items={product.sizes} value={size} setValue={setSize} />
          <QuantitySelector value={qty} onChange={setQty} max={product.stock} />
          <p className="stock-note">{product.stock} pieces available · Delivery in 3-5 business days</p>
          <div className="detail-actions">
            <button className="btn primary" disabled={!ready} onClick={() => addToCart(product, { color, size, quantity: qty })}><ShoppingBag /> Add to cart</button>
            <button className="btn dark" disabled={!ready} onClick={() => addToCart(product, { color, size, quantity: qty })}><Zap /> Buy now</button>
            <button className="btn ghost" onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: product.id })}><Heart fill={wished ? 'currentColor' : 'none'} /> Wishlist</button>
          </div>
          <div className="delivery-card"><Truck /><span>Free delivery over $250, secure demo checkout and 30 day returns.</span></div>
        </div>
      </div>
      <div className="tabs-content">
        <article><h3>Specifications</h3>{Object.entries(product.specifications).map(([k, v]) => <p key={k}><b>{k}</b><span>{v}</span></p>)}</article>
        <article><h3>Features</h3>{product.features.map((f) => <p key={f}>{f}</p>)}</article>
        <article><h3>Shipping and returns</h3><p>Orders ship from the nearest Veloura fulfillment studio. Returns are accepted within 30 days for unused items.</p></article>
      </div>
      <section className="reviews-block">
        <SectionHeader eyebrow="Customer reviews" title="Rating summary" />
        <div className="rating-summary"><b>{product.rating}</b><RatingStars rating={product.rating} count={product.reviews} /><p>Customers mention premium materials, careful packaging and a polished unboxing experience.</p></div>
      </section>
      <section className="section"><SectionHeader eyebrow="Related" title="Complete the edit" /><ProductGrid products={related} /></section>
      {recentProducts.length > 1 && <section className="section"><SectionHeader eyebrow="Recently viewed" title="Your browsing trail" /><ProductGrid products={recentProducts.filter((p) => p.id !== product.id).slice(0, 4)} /></section>}
    </section>
  );
}

function Option({ label, items, value, setValue }) {
  return <div className="option-row"><b>{label}</b><div>{items.map((item) => <button className={value === item ? 'selected' : ''} key={item} onClick={() => setValue(item)}>{item}</button>)}</div></div>;
}
