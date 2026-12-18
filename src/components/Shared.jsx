import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export function Eyebrow({ children, center = false }) {
  return <span className={`eyebrow ${center ? 'center' : ''}`}>{children}</span>;
}

export function SectionHead({ eyebrow, title, italic, text, center = false }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      <Reveal>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2>{title}{italic && <><br /><em className="accent italic">{italic}</em></>}</h2>
      </Reveal>
      {text && <Reveal delay={120}><p className="section-note">{text}</p></Reveal>}
    </div>
  );
}

export function PageHero({ eyebrow, title, italic, text, image }) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg"><img src={image} alt="" /></div>
      <div className="container page-hero-inner">
        <Reveal><div className="breadcrumb"><Link to="/">Home</Link> / {eyebrow}</div></Reveal>
        <Reveal delay={80}><h1>{title}<br /><em className="accent italic">{italic}</em></h1></Reveal>
        <Reveal delay={160}><p>{text}</p></Reveal>
      </div>
    </section>
  );
}

export function CTA({ eyebrow = 'Begin a Conversation', title = 'The best relationships', italic = 'start with introduction.', text = 'Tell us a little about what matters to you. A private client advisor will respond personally, within one business day.', button = 'Speak With An Advisor', to = '/contact' }) {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <Reveal><Eyebrow center>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={80}><h2>{title}<br /><em className="accent italic">{italic}</em></h2></Reveal>
        <Reveal delay={140}><p>{text}</p></Reveal>
        <Reveal delay={200}><Link to={to} className="btn">{button}</Link></Reveal>
        <div className="cta-orb orb-one" aria-hidden="true" />
        <div className="cta-orb orb-two" aria-hidden="true" />
      </div>
    </section>
  );
}
