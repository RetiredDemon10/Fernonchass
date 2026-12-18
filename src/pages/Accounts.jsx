import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import TiltCard from '../components/TiltCard.jsx';
import { PageHero, CTA } from '../components/Shared.jsx';
import { accounts } from '../data.js';

const comparison = [
  ['Dedicated relationship manager', 'Included', 'Senior Advisor', 'Included'],
  ['Supported currencies', '8', '15', '15'],
  ['Preferential deposit rates', '—', 'Included', 'On request'],
  ['International transfers', 'Standard', 'Priority & fee-free', 'Fee-free'],
  ['Investment advisory', 'On request', 'Included', 'On request'],
  ['24/7 concierge', 'Included', 'Included', 'Included'],
  ['Alternative investment access', '—', 'Included', '—'],
];

export default function Accounts() {
  return (
    <>
      <PageHero eyebrow="Accounts" title="Accounts built" italic="around your life." text="No standard packages. No hidden conditions. Just carefully structured banking that adapts to the way you live, work and move across the world." image="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=2000&q=85" />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">Private Accounts</span><h2>Choose with<br /><em className="accent italic">confidence.</em></h2></Reveal>
            <Reveal delay={120}><p className="section-note">Every account includes a dedicated advisor, global access and the full backing of the Fernonchass balance sheet.</p></Reveal>
          </div>
          <div className="account-grid">
            {accounts.map((a, i) => (
              <Reveal key={a.name} delay={i * 90}>
                <TiltCard className={`account-card ${a.featured ? 'featured' : ''}`} strength={7}>
                  {a.tag && <span className="account-tag">{a.tag}</span>}
                  <span className="account-type">{a.type}</span>
                  <h3>{a.name}</h3>
                  <div className="account-price">{a.price}<small> {a.unit}</small></div>
                  <ul>{a.features.map(f => <li key={f}>{f}</li>)}</ul>
                  <Link to="/contact" className={`btn ${a.featured ? '' : 'btn-outline-blue'}`}>{a.featured ? 'Request an Invitation' : 'Open an Account'}</Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section tinted-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal><span className="eyebrow center">Compare</span></Reveal>
            <Reveal delay={80}><h2>The details, <em className="accent italic">made clear.</em></h2></Reveal>
          </div>
          <Reveal>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Feature</th><th>Private Current</th><th>Private Wealth</th><th>Global Nomad</th></tr></thead>
                <tbody>
                  {comparison.map(row => (
                    <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="feature-split">
        <div className="feature-visual"><img className="parallax-img" src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85" alt="Private meeting room" /><div className="visual-label"><span>01 / Lombard &amp; Lending</span></div></div>
        <div className="feature-content">
          <Reveal><span className="eyebrow">Lombard &amp; Lending</span></Reveal>
          <Reveal delay={80}><h2>Liquidity without<br /><em className="accent italic">compromise.</em></h2></Reveal>
          <Reveal delay={140}><p>Access credit against your invested assets without disrupting your long-term strategy. Flexible terms, transparent pricing and decisions made locally.</p></Reveal>
          <Reveal delay={200}><ul className="feature-list"><li>Lombard loans from 1.85% p.a.</li><li>Mortgage advisory across key markets</li><li>Securities-backed financing</li><li>No hidden fees or early repayment penalties</li></ul></Reveal>
          <Reveal delay={260}><Link to="/contact" className="btn btn-outline-blue">Discuss Financing</Link></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <Reveal variant="left">
            <span className="eyebrow">Protection First</span>
            <h2>Security is<br /><em className="accent italic">our first language.</em></h2>
            <p>Your assets are held with the strength of a bank that has weathered every storm of the last 142 years. Swiss regulatory discipline, conservative capital ratios and multi-layered fraud protection come as standard.</p>
            <p>Our clients' deposits are protected up to CHF 100,000 by the Swiss deposit insurance scheme, with additional private coverage arranged for high-value relationships.</p>
            <div className="mini-stats">
              <div><strong>AAA</strong><span>Credit Rating</span></div>
              <div><strong>24/7</strong><span>Fraud Monitoring</span></div>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <TiltCard className="image-card" strength={7}>
              <img src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=85" alt="Private vault interior" />
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <CTA eyebrow="Open the Door" title="An account that" italic="fits you perfectly." text="A short conversation is all it takes to discover what Fernonchass can do for you." button="Get Started" />
    </>
  );
}
