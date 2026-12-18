import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Accordion from '../components/Accordion.jsx';
import { PageHero, CTA } from '../components/Shared.jsx';
import { faqs } from '../data.js';

const offices = [
  ['Geneva — Headquarters', 'Rue du Rhône 42, 1204 Genève, Switzerland', '+41 22 555 18 84 · geneva@fernonchass.com'],
  ['London', '12 Pall Mall, London SW1Y 4LU, United Kingdom', '+44 20 7946 1884 · london@fernonchass.com'],
  ['Dubai', 'Gate Village, DIFC, Dubai, United Arab Emirates', '+971 4 555 1884 · dubai@fernonchass.com'],
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 7000);
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's begin" italic="the conversation." text="A private bank is only as good as the conversations it starts. Reach us in whichever way suits you — we answer personally, always." image="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2000&q=85" />

      <section className="section">
        <div className="container contact-grid">
          <Reveal variant="left">
            <span className="eyebrow">Private Enquiry</span>
            <h2 style={{ marginBottom: 14 }}>Tell us what<br /><em className="accent italic">matters to you.</em></h2>
            <p className="section-note" style={{ marginBottom: 32 }}>Your message goes directly to a senior advisor. We respond within one business day, in complete confidence.</p>
            <form className="contact-form" onSubmit={submit}>
              <div className="form-row">
                <div className="field"><label htmlFor="first">First Name</label><input id="first" placeholder="Alexandre" required /></div>
                <div className="field"><label htmlFor="last">Last Name</label><input id="last" placeholder="Moreau" required /></div>
              </div>
              <div className="form-row">
                <div className="field"><label htmlFor="email">Email Address</label><input id="email" type="email" placeholder="you@example.com" required /></div>
                <div className="field"><label htmlFor="phone">Telephone</label><input id="phone" type="tel" placeholder="+41 22 000 00 00" /></div>
              </div>
              <div className="field"><label htmlFor="interest">I am interested in</label><select id="interest"><option>Private Banking</option><option>Wealth Management</option><option>Trust &amp; Fiduciary Services</option><option>Lending &amp; Financing</option><option>Philanthropy</option></select></div>
              <div className="field"><label htmlFor="message">Your Message</label><textarea id="message" placeholder="A little about what you're looking for..." required /></div>
              <button type="submit" className="btn">Send Enquiry</button>
              {sent && <p className="form-msg">Thank you. Your enquiry has been received — a private client advisor will be in touch shortly.</p>}
            </form>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <TiltCard className="image-card office-image" strength={6}>
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85" alt="Our headquarters" />
            </TiltCard>
            {offices.map(([title, address, contact]) => (
              <div className="loc-block" key={title}>
                <h3>{title}</h3>
                <p>{address}<br />{contact}</p>
                <a href="#">View office details →</a>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-sm tinted-section">
        <div className="container service-strip">
          <div><strong>24/7</strong><span>Client Concierge</span></div>
          <div><strong>1 Day</strong><span>Response Guarantee</span></div>
          <div><strong>36</strong><span>Offices Worldwide</span></div>
          <div><strong>9 Lang.</strong><span>Spoken fluently</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-grid">
          <Reveal variant="left">
            <span className="eyebrow">Before You Reach Out</span>
            <h2>Common<br /><em className="accent italic">questions.</em></h2>
            <p className="section-note">A few things clients often ask before their first conversation.</p>
          </Reveal>
          <Reveal variant="right" delay={120}><Accordion items={faqs} /></Reveal>
        </div>
      </section>

      <CTA eyebrow="Always Available" title="Prefer to speak" italic="directly?" text="Call our Geneva desk on +41 22 555 18 84. A real person answers, every time." button="Explore Accounts" to="/accounts" />
    </>
  );
}
