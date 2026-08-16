import { Compass } from 'lucide-react';
import EmptyState from '../components/EmptyState.jsx';

export default function NotFound() {
  return <section className="page"><EmptyState icon={Compass} title="Page not found" text="That Veloura page does not exist, but the shop is ready." action="Back to shop" /></section>;
}
