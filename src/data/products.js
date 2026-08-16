export const categories = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=900&q=80' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80' },
  { name: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80' },
  { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80' },
  { name: 'Home and Living', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1506629905607-d9f297d3636f?auto=format&fit=crop&w=900&q=80' },
  { name: 'Sports', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80' },
  { name: 'Gaming', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80' }
];

const specs = {
  material: 'Premium grade materials with refined finish',
  warranty: '24 month Veloura protection',
  origin: 'Responsibly sourced global atelier',
  care: 'Wipe clean with a soft dry cloth'
};

const base = [
  ['aurora-pro-headphones', 'Aurora Pro Headphones', 'Electronics', 'Auralux', 249, 329, 24, 4.9, 842, 34, true, true, true, 'Immersive wireless headphones with adaptive noise control and studio-tuned clarity.', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80'],
  ['nova-arc-smartwatch', 'Nova Arc Smartwatch', 'Electronics', 'LumaTech', 199, 259, 23, 4.7, 510, 22, true, true, false, 'A polished health and productivity watch with an edge-to-edge display.', 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=80'],
  ['solstice-linen-blazer', 'Solstice Linen Blazer', 'Fashion', 'Veloura Studio', 148, 220, 33, 4.8, 286, 18, true, false, true, 'Relaxed tailoring in breathable linen for sharp warm-weather dressing.', 'https://images.unsplash.com/photo-1506629905607-d9f297d3636f?auto=format&fit=crop&w=1000&q=80'],
  ['monaco-silk-shirt', 'Monaco Silk Shirt', 'Fashion', 'Atelier Nox', 119, 160, 26, 4.6, 164, 26, false, true, false, 'Fluid silk-blend shirt with a subtle sheen and effortless drape.', 'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=80'],
  ['stride-max-trainers', 'Stride Max Trainers', 'Footwear', 'Kinetic', 135, 180, 25, 4.9, 731, 41, true, false, true, 'Responsive knit trainers with sculpted cushioning for daily movement.', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'],
  ['haven-leather-loafers', 'Haven Leather Loafers', 'Footwear', 'Marlow', 172, 235, 27, 4.7, 203, 12, false, true, false, 'Hand-finished leather loafers with soft lining and durable soles.', 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1000&q=80'],
  ['glow-ritual-serum', 'Glow Ritual Serum', 'Beauty', 'Eden Rae', 58, 78, 26, 4.8, 448, 64, true, true, true, 'Radiance serum with hyaluronic hydration and vitamin-rich botanicals.', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80'],
  ['velvet-matte-set', 'Velvet Matte Lip Set', 'Beauty', 'Maison Belle', 44, 62, 29, 4.5, 187, 37, false, false, false, 'Three modern matte shades with a comfortable long-wear finish.', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=80'],
  ['calm-weave-throw', 'Calm Weave Throw', 'Home and Living', 'Northloom', 88, 120, 27, 4.9, 319, 29, true, false, true, 'Oversized textured throw woven from plush recycled cotton.', 'https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?auto=format&fit=crop&w=1000&q=80'],
  ['marble-desk-lamp', 'Marble Desk Lamp', 'Home and Living', 'Casa Lune', 156, 210, 26, 4.6, 98, 7, false, true, false, 'Sculptural lamp with marble base and warm dimmable glow.', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80'],
  ['orbit-crossbody-bag', 'Orbit Crossbody Bag', 'Accessories', 'Vela', 98, 145, 32, 4.8, 352, 20, true, true, true, 'Compact structured crossbody with brushed hardware and smart pockets.', 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1000&q=80'],
  ['aero-polarized-sunglasses', 'Aero Polarized Sunglasses', 'Accessories', 'Sol & Co', 84, 110, 24, 4.7, 244, 33, false, false, true, 'Featherlight polarized frames with crisp glare reduction.', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80'],
  ['pulse-yoga-mat', 'Pulse Yoga Mat', 'Sports', 'Forma', 72, 95, 24, 4.8, 276, 48, true, false, false, 'High-grip performance mat with supportive cushioning and alignment marks.', 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=1000&q=80'],
  ['tempo-training-duffel', 'Tempo Training Duffel', 'Sports', 'Kinetic', 96, 128, 25, 4.5, 126, 16, false, true, false, 'Water-resistant gym duffel with shoe garage and padded laptop sleeve.', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'],
  ['phantom-gaming-keyboard', 'Phantom Gaming Keyboard', 'Gaming', 'BitForge', 139, 190, 27, 4.9, 904, 25, true, true, true, 'Hot-swappable mechanical keyboard with dampened acoustics and RGB.', 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=1000&q=80'],
  ['nebula-rgb-mouse', 'Nebula RGB Mouse', 'Gaming', 'BitForge', 69, 95, 27, 4.6, 402, 40, false, false, true, 'Ultra-light precision mouse with low-latency wireless performance.', 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80'],
  ['cinema-pocket-projector', 'Cinema Pocket Projector', 'Electronics', 'LumaTech', 289, 379, 24, 4.7, 172, 9, false, true, false, 'Portable 1080p projector with vivid color and built-in streaming.', 'https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=1000&q=80'],
  ['cloud-knit-cardigan', 'Cloud Knit Cardigan', 'Fashion', 'Veloura Studio', 132, 178, 26, 4.8, 215, 24, true, false, false, 'Soft ribbed cardigan with a generous silhouette and polished buttons.', 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1000&q=80'],
  ['terra-hiking-sneaker', 'Terra Hiking Sneaker', 'Footwear', 'Ridgeway', 158, 220, 28, 4.6, 143, 19, false, true, false, 'Urban hiking sneaker with weather-ready panels and grippy tread.', 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80'],
  ['botanical-bath-oil', 'Botanical Bath Oil', 'Beauty', 'Eden Rae', 39, 54, 28, 4.7, 122, 50, false, true, false, 'Silky bath oil infused with calming botanicals and mineral-rich oils.', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=80'],
  ['arc-ceramic-vase', 'Arc Ceramic Vase', 'Home and Living', 'Casa Lune', 74, 96, 23, 4.6, 88, 14, false, false, false, 'Hand-glazed ceramic vase with sculptural curves and matte finish.', 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1000&q=80'],
  ['halo-gold-bracelet', 'Halo Gold Bracelet', 'Accessories', 'Vela', 126, 168, 25, 4.9, 311, 21, true, true, true, 'Minimal vermeil bracelet designed for stacking or solo shine.', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=80'],
  ['core-resistance-kit', 'Core Resistance Kit', 'Sports', 'Forma', 49, 70, 30, 4.5, 197, 58, false, false, false, 'Complete resistance band kit with handles, anchors and carry pouch.', 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=1000&q=80'],
  ['spectra-stream-deck', 'Spectra Stream Deck', 'Gaming', 'PixelHaus', 118, 160, 26, 4.8, 260, 15, true, true, false, 'Customizable creator console with tactile keys and profile automation.', 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1000&q=80']
];

export const products = base.map((p, index) => ({
  id: index + 1,
  slug: p[0],
  name: p[1],
  category: p[2],
  brand: p[3],
  price: p[4],
  originalPrice: p[5],
  discount: p[6],
  rating: p[7],
  reviews: p[8],
  stock: p[9],
  featured: p[10],
  newArrival: p[11],
  bestSeller: p[12],
  description: p[13],
  images: [
    p[14],
    `${p[14].split('?')[0]}?auto=format&fit=crop&w=900&q=75`,
    `${p[14].split('?')[0]}?auto=format&fit=crop&w=700&q=70`
  ],
  colors: ['Obsidian', 'Ivory', 'Sage', 'Copper'].slice(0, 2 + (index % 3)),
  sizes: p[2] === 'Beauty' || p[2] === 'Electronics' || p[2] === 'Home and Living' ? ['Standard', 'Gift Set'] : ['XS', 'S', 'M', 'L', 'XL'],
  specifications: { ...specs, weight: `${(0.4 + index / 10).toFixed(1)} kg` },
  features: ['Premium finish', 'Gift-ready packaging', '30 day returns', 'Quality checked by Veloura']
}));

export const brands = [...new Set(products.map((p) => p.brand))];
export const colors = [...new Set(products.flatMap((p) => p.colors))];
export const sizes = [...new Set(products.flatMap((p) => p.sizes))];
