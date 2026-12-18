import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import TiltCard from '../components/TiltCard.jsx';
import { PageHero, CTA } from '../components/Shared.jsx';
import { team } from '../data.js';

const timeline = [
  { year: '1884', title: 'The Rue du Rhône', text: 'Henri Fernonchass establishes a private banking house in Geneva, serving merchants and families across Switzerland.' },
  { year: '1929', title: 'A Steady Hand', text: 'Through the Great Depression, conservative stewardship preserves client capital when markets fail elsewhere.' },
  { year: '1962', title: 'Beyond Borders', text: 'Our first international office opens in London, beginning a network that now spans 22 financial centres.' },
  { year: '1998', title: 'The Private Client Mandate', text: 'A dedicated division is formed, bringing a single-advisor model to families worldwide.' },
  { year: '2011', title: 'Stewards of the Future', text: 'The Fernonchass Foundation is founded, channelling profits into education, conservation and the arts.' },
  { year: 'Today', title: 'Forward, With Care', text: '€94 billion under management, 36 offices and the same unwavering promise: your interests, always first.' },
];

const values = [
  ['01', 'Discretion', 'Privacy is not a feature of our service. It is the foundation of every relationship we build.'],
  ['02', 'Independence', 'No shareholder pressures, no product quotas. Our advice is shaped only by your interests.'],
  ['03', 'Foresight', 'We prepare for the decade ahead, not the quarter. Patience is a discipline we practise daily.'],
  ['04', 'Expertise', 'Specialists in law, tax, investments and succession, working as one around your table.'],
  ['05', 'Integrity', 'We say what we mean, disclose what matters and hold ourselves to the highest standard.'],
  ['06', 'Continuity', 'Relationships measured in decades, not transactions. We plan to be here for your children, too.'],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="Our Heritage" title="A legacy of" italic="quiet distinction." text="Founded in Geneva in 1884, Fernonchass was built on a simple conviction: that the finest service is personal, enduring and never loudly announced." image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85" />

      <section className="section">
        <div className="container intro-grid">
          <Reveal variant="right" delay={100}>
            <TiltCard className="image-card" strength={7}>
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=85" alt="Founders in consultation" />
              <div className="image-badge"><strong>1884</strong><small>Our Beginning</small></div>
            </TiltCard>
          </Reveal>
          <Reveal variant="left">
            <span className="eyebrow">Our Beginning</span>
            <h2>Built on trust.<br /><em className="accent italic">Kept for generations.</em></h2>
            <p>Henri Fernonchass opened a small counting house on the Rue du Rhône with a single guiding principle: a client's confidence is the only asset that can never be restored once lost.</p>
            <p>That principle still governs every decision we make. Through two world wars, financial upheavals and the digital transformation of banking, the bank has remained independent, private and resolutely client-first.</p>
            <p>Today, six generations later, our name is held in trust by families across the world — and we remain, at heart, the same institution: careful, considered and profoundly personal.</p>
            <p className="signature">— Independent since MCCLXXXIV</p>
          </Reveal>
        </div>
      </section>

      <section className="section tinted-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 54 }}>
            <Reveal><span className="eyebrow center">The Journey</span></Reveal>
            <Reveal delay={80}><h2>Milestones that<br /><em className="accent italic">defined us.</em></h2></Reveal>
          </div>
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={(i % 2) * 80}>
                <div className="timeline-item">
                  <span className="year">{t.year}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 54 }}>
            <Reveal><span className="eyebrow center">What Guides Us</span></Reveal>
            <Reveal delay={80}><h2>Principles that <em className="accent italic">never change.</em></h2></Reveal>
          </div>
          <div className="values-grid">
            {values.map(([n, title, text], i) => (
              <Reveal key={n} delay={(i % 3) * 80}>
                <TiltCard className="value-card" strength={6}>
                  <span className="value-n">{n}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section tinted-section">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">The People</span><h2>Leadership with<br /><em className="accent italic">a long view.</em></h2></Reveal>
            <Reveal delay={120}><p className="section-note">Six generations of stewardship, guided today by a board that still thinks like founders.</p></Reveal>
          </div>
          <div className="team-grid">
            {team.map((person, i) => (
              <Reveal key={person.name} delay={i * 70}>
                <TiltCard className="team-card" strength={7}>
                  <div className="team-img"><img src={person.image} alt={person.name} /></div>
                  <div className="team-info"><h3>{person.name}</h3><span>{person.role}</span></div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA eyebrow="Join a Tradition" title="Become part of" italic="the story." text="We accept a limited number of new private client relationships each year, ensuring every client receives the attention they deserve." button="Request an Introduction" />
    </>
  );
}
