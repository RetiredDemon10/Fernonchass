import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Accordion from '../components/Accordion.jsx';
import { PageHero, CTA, SectionHead } from '../components/Shared.jsx';
import { services } from '../data.js';

const allocations = [
  ['Global Equities', '45%', '45%'],
  ['Fixed Income', '30%', '30%'],
  ['Real Assets', '15%', '15%'],
  ['Alternatives', '10%', '10%'],
];

const wealthFaqs = [
  { q: 'What is the minimum for a wealth mandate?', a: 'Our private wealth mandates typically begin at CHF 1 million of investable assets. Each relationship is assessed individually, and we occasionally accept exceptional clients below this threshold.' },
  { q: 'How often will I hear from my advisor?', a: 'Every client receives a quarterly written review and at least one personal meeting or call each quarter. Your advisor is also available directly whenever something important arises.' },
  { q: 'Can I see all fees upfront?', a: 'Yes. Complete transparency is a core principle. You receive a clear fee schedule before any mandate begins, with no hidden charges or undisclosed commissions.' },
  { q: 'Do you manage cross-border families?', a: 'Cross-border complexity is our specialty. With 36 offices and specialists in 22 jurisdictions, we coordinate legal, tax and investment considerations across your entire footprint.' },
  { q: 'How do you protect my privacy?', a: 'Swiss banking secrecy law, strict internal controls and a need-to-know information policy govern everything we do. We never share client information without explicit consent or legal requirement.' },
];

function PerformanceCard() {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setAnimate(true); io.disconnect(); }
    }, { threshold: 0.3 });
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <TiltCard className="chart-card" strength={5}>
      <div ref={ref} className="chart-inner">
        <div className="chart-head">
          <div><span className="chart-label">Fernonchass Balanced Mandate</span><strong>+8.42%</strong></div>
          <div className="chart-change">↑ +2.14% vs benchmark<small>12-month performance</small></div>
        </div>
        <div className={`chart ${animate ? 'animate' : ''}`}>
          <svg viewBox="0 0 600 230" preserveAspectRatio="none" aria-label="Portfolio performance chart">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1f6fd0" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#1f6fd0" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[40, 100, 160, 225].map(y => <line key={y} className="gridline" x1="0" y1={y} x2="600" y2={y} />)}
            <path className="area" d="M0,200 L50,190 L100,172 L150,180 L200,150 L250,140 L300,118 L350,128 L400,92 L450,70 L500,78 L550,42 L600,28 L600,230 L0,230 Z" />
            <path className="line-path" d="M0,200 L50,190 L100,172 L150,180 L200,150 L250,140 L300,118 L350,128 L400,92 L450,70 L500,78 L550,42 L600,28" />
          </svg>
        </div>
        <div className="chart-labels"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
        <div className="alloc-list">
          {allocations.map(([name, pct, width]) => (
            <div className={`alloc ${animate ? 'animate' : ''}`} key={name}>
              <div className="alloc-row"><span>{name}</span><span>{pct}</span></div>
              <div className="alloc-bar"><i style={{ '--w': width }} /></div>
            </div>
          ))}
        </div>
        <p className="chart-note">Illustrative data. Past performance is not a reliable indicator of future results.</p>
      </div>
    </TiltCard>
  );
}

export default function Wealth() {
  return (
    <>
      <PageHero eyebrow="Wealth Management" title="Wealth, with" italic="a purpose." text="We do not chase markets. We build durable portfolios around what matters to you — preserving capital, growing opportunity and passing both on with intention." image="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=2000&q=85" />

      <section className="section">
        <div className="container wealth-grid">
          <Reveal variant="left">
            <span className="eyebrow">Our Approach</span>
            <h2>Discipline meets<br /><em className="accent italic">imagination.</em></h2>
            <p className="lead">Every portfolio begins with a conversation about your goals, your time horizon and the risks you are truly comfortable carrying.</p>
            <p>From there, our investment committee constructs a strategy that is globally diversified, tax-aware and reviewed continuously against a changing world. You see everything. You approve everything.</p>
            <ul className="feature-list compact"><li>Independent research, free of product bias</li><li>Global macro overlay from 22 centres</li><li>Transparent, consolidated reporting</li></ul>
            <Link to="/contact" className="btn">Speak With An Advisor</Link>
          </Reveal>
          <Reveal variant="right" delay={120}><PerformanceCard /></Reveal>
        </div>
      </section>

      <section className="section tinted-section">
        <div className="container">
          <SectionHead eyebrow="Capabilities" title="Every dimension" italic="of your wealth." text="One coordinated team, covering everything your financial life requires — today and for generations to come." />
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <TiltCard className="service-card" strength={8}>
                  <span className="service-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link to="/contact" className="text-link">Learn more <span>→</span></Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-split reverse">
        <div className="feature-visual"><img className="parallax-img" src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1400&q=85" alt="Investment committee at work" /><div className="visual-label"><span>01 / Access Few Have</span></div></div>
        <div className="feature-content">
          <Reveal><span className="eyebrow">Access Few Have</span></Reveal>
          <Reveal delay={80}><h2>The rare<br /><em className="accent italic">opportunities.</em></h2></Reveal>
          <Reveal delay={140}><p>Our scale and standing open doors. Careful diligence ensures that only opportunities meeting our exacting standards ever reach your desk.</p></Reveal>
          <Reveal delay={200}><ul className="feature-list"><li>Curated private equity co-investments</li><li>Direct access to family-owned enterprises</li><li>Structured real asset partnerships</li><li>Art, collectibles and passion assets</li></ul></Reveal>
          <Reveal delay={260}><Link to="/contact" className="btn btn-outline-blue">Enquire About Access</Link></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container faq-grid">
          <Reveal variant="left">
            <span className="eyebrow">Good to Know</span>
            <h2>Questions,<br /><em className="accent italic">answered.</em></h2>
            <p className="section-note">Still curious? Your advisor is always a conversation away.</p>
            <Link to="/contact" className="btn btn-outline-blue">Ask Us Directly</Link>
          </Reveal>
          <Reveal variant="right" delay={120}><Accordion items={wealthFaqs} /></Reveal>
        </div>
      </section>

      <CTA eyebrow="Your Next Chapter" title="Let's build something" italic="that lasts." text="A confidential conversation with a senior advisor is the first step toward clarity." button="Arrange a Consultation" />
    </>
  );
}
