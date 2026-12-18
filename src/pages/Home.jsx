import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Reveal from '../components/Reveal.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Counter from '../components/Counter.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { SectionHead, CTA } from '../components/Shared.jsx';
import { services } from '../data.js';

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section intro-section">
        <div className="container intro-grid">
          <Reveal variant="left">
            <span className="eyebrow">A Different Kind of Institution</span>
            <h2>Quiet confidence,<br /><em className="accent italic">exceptional outcomes.</em></h2>
            <p>We believe true wealth is measured in peace of mind. That is why every relationship at Fernonchass begins with listening — and ends with a strategy as individual as the person behind it.</p>
            <p>Our clients are founders, custodians and visionaries. They expect discretion without distance, sophistication without complexity, and a partner who anticipates rather than reacts.</p>
            <p className="signature">— The Fernonchass Standard</p>
            <Link to="/about" className="btn btn-ghost">Discover Our Heritage</Link>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <TiltCard className="image-card" strength={7}>
              <img className="parallax-img" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" alt="Elegant private banking interior" />
              <div className="image-badge"><strong>98<span>%</span></strong><small>Client Retention</small></div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <Reveal><div className="stat"><strong><Counter value={94} suffix="B" prefix="€" /></strong><span>Assets Under Management</span></div></Reveal>
          <Reveal delay={90}><div className="stat"><strong><Counter value={36} /></strong><span>Global Private Offices</span></div></Reveal>
          <Reveal delay={180}><div className="stat"><strong><Counter value={142} /></strong><span>Years of Heritage</span></div></Reveal>
          <Reveal delay={270}><div className="stat"><strong><Counter value={98} suffix="%" /></strong><span>Client Confidence</span></div></Reveal>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHead eyebrow="What We Do" title="Capability," italic="carefully curated." text="A complete ecosystem of financial services — designed around you, not around a product." />
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <TiltCard className="service-card" strength={8}>
                  <span className="service-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link to={i % 3 === 0 ? '/accounts' : i % 3 === 1 ? '/wealth' : '/contact'} className="text-link">Discover more <span>→</span></Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-split">
        <div className="feature-visual">
          <img className="parallax-img" src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85" alt="Financial documents and analysis" />
          <div className="visual-label"><span>01 / The Personal Equation</span></div>
        </div>
        <div className="feature-content">
          <Reveal><span className="eyebrow">The Personal Equation</span></Reveal>
          <Reveal delay={80}><h2>A relationship, not<br /><em className="accent italic">an account number.</em></h2></Reveal>
          <Reveal delay={140}><p>You will work with one dedicated advisor who knows your goals, your family and your preferences — and who remains with you as circumstances evolve.</p></Reveal>
          <Reveal delay={200}>
            <ul className="feature-list">
              <li>A single, consistent point of contact</li>
              <li>Direct access by phone, video or in person</li>
              <li>Quarterly reviews with transparent reporting</li>
              <li>Decisions made with you, never for you</li>
            </ul>
          </Reveal>
          <Reveal delay={260}><Link to="/contact" className="btn btn-outline-blue">Meet Your Advisor</Link></Reveal>
        </div>
      </section>

      <section className="feature-split reverse">
        <div className="feature-visual">
          <img className="parallax-img" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Private client meeting" />
          <div className="visual-label"><span>02 / Global by Design</span></div>
        </div>
        <div className="feature-content">
          <Reveal><span className="eyebrow">Global by Design</span></Reveal>
          <Reveal delay={80}><h2>Your world,<br /><em className="accent italic">fully connected.</em></h2></Reveal>
          <Reveal delay={140}><p>From Geneva to Singapore, our advisers collaborate across borders and disciplines to bring the full force of the bank to your doorstep.</p></Reveal>
          <Reveal delay={200}>
            <ul className="feature-list">
              <li>36 offices across 22 financial centres</li>
              <li>Multi-currency accounts and seamless transfers</li>
              <li>24/7 concierge for private clients</li>
              <li>One relationship, wherever life takes you</li>
            </ul>
          </Reveal>
          <Reveal delay={260}><Link to="/about" className="btn btn-outline-blue">Our Global Presence</Link></Reveal>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}
