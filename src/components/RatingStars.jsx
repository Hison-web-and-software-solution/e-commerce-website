import { Star } from 'lucide-react';

export default function RatingStars({ rating = 0, count }) {
  return (
    <span className="rating" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={15} fill={n <= Math.round(rating) ? 'currentColor' : 'none'} />
      ))}
      <b>{rating}</b>
      {count !== undefined && <small>({count})</small>}
    </span>
  );
}
