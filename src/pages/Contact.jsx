import { Camera, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import FAQAccordion from '../components/FAQAccordion.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

export default function Contact() {
  return (
    <section className="page contact-page">
      <SectionHeader eyebrow="Contact" title="Veloura customer care" text="Send a message, scan support details or browse common questions." />
      <div className="contact-layout">
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); alert('Demo message sent.'); }}>
          <label><span>Name</span><input required /></label>
          <label><span>Email</span><input required type="email" /></label>
          <label><span>Message</span><textarea required rows="6" /></label>
          <button className="btn primary">Send message</button>
        </form>
        <aside className="support-cards">
          <p><Mail /> hello@veloura.example</p><p><Phone /> +1 555 0184</p><p><MapPin /> 214 Meridian Ave, New York</p><p><Clock /> Mon-Fri, 9:00-18:00</p>
          <div className="social"><Camera /><MessageCircle /><Send /></div>
        </aside>
      </div>
      <div className="map-placeholder">Map preview placeholder</div>
      <div className="support-grid"><article><h3>Orders</h3><p>Help with checkout, invoices and tracking.</p></article><article><h3>Returns</h3><p>Start a demo return or exchange request.</p></article><article><h3>Product care</h3><p>Guidance for materials, sizing and maintenance.</p></article></div>
      <SectionHeader eyebrow="FAQ" title="Common questions" />
      <FAQAccordion />
    </section>
  );
}
