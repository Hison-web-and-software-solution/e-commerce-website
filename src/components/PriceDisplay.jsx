export default function PriceDisplay({ product, large = false }) {
  return (
    <div className={large ? 'price large' : 'price'}>
      <strong>${product.price.toFixed(2)}</strong>
      <span>${product.originalPrice.toFixed(2)}</span>
    </div>
  );
}
