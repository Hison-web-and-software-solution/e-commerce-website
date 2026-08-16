import RatingStars from './RatingStars.jsx';

export default function TestimonialCard({ name, text }) {
  return (
    <article className="testimonial">
      <RatingStars rating={5} />
      <p>"{text}"</p>
      <b>{name}</b>
    </article>
  );
}
