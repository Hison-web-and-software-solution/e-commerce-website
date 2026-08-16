import { Link } from 'react-router-dom';

export default function EmptyState({ icon: Icon, title, text, action = 'Shop now', to = '/shop' }) {
  return (
    <div className="empty-state">
      {Icon && <Icon size={46} />}
      <h2>{title}</h2>
      <p>{text}</p>
      <Link className="btn primary" to={to}>{action}</Link>
    </div>
  );
}
