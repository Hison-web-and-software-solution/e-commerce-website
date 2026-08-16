import { ArrowRight, Globe2, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';

export default function About() {
  return (
    <section className="page about-page">
      <SectionHeader eyebrow="Our story" title="A premium marketplace for modern rituals" text="Veloura & Co. is a fictional brand built around considered materials, useful design and calm digital commerce." />
      <div className="story-band"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="Veloura editorial brand story" /><div><h2>Designed to feel curated, never crowded.</h2><p>Our mission is to turn everyday shopping into an elegant, confident product discovery flow across personal style, living, wellness and technology.</p></div></div>
      <div className="stats"><div><b>24+</b><span>curated products</span></div><div><b>8</b><span>premium departments</span></div><div><b>98%</b><span>mock satisfaction</span></div><div><b>30</b><span>day returns</span></div></div>
      <div className="values">
        {[['Considered quality', ShieldCheck], ['Sustainable choices', Leaf], ['Global taste', Globe2], ['Customer care', Sparkles]].map(([v, Icon]) => <article key={v}><Icon /><h3>{v}</h3><p>Every detail supports a polished, credible storefront experience.</p></article>)}
      </div>
      <SectionHeader eyebrow="Team" title="The fictional studio" />
      <div className="team-grid">{['Noa Ellis', 'Mira Chen', 'Theo Grant'].map((name, i) => <article key={name}><img src={`https://images.unsplash.com/photo-${['1494790108377-be9c29b29330','1500648767791-00dcc994a43e','1534528741775-53994a69daeb'][i]}?auto=format&fit=crop&w=600&q=80`} alt={name} /><h3>{name}</h3><p>{['Creative Director', 'Commerce Lead', 'Sustainability Advisor'][i]}</p></article>)}</div>
      <div className="cta-band"><h2>Explore the full Veloura edit.</h2><Link className="btn primary" to="/shop">Shop now <ArrowRight /></Link></div>
    </section>
  );
}
