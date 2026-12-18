import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export default function AuthLayout({ eyebrow, title, italic, children, image = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85' }) {
  return (
    <section className="auth-page">
      <div className="auth-shell">
        <div className="auth-visual">
          <div className="auth-visual-bg"><img src={image} alt="Fernonchass private banking lounge" /></div>
          <div className="auth-visual-shade" />
          <div className="auth-visual-orb orb-a" aria-hidden="true" />
          <div className="auth-visual-orb orb-b" aria-hidden="true" />
          <div className="auth-visual-inner">
            <Link to="/" className="brand auth-brand">
              <span className="brand-mark"><span>F</span></span>
              <span className="brand-name">Fernonchass<small>Private Bank</small></span>
            </Link>
            <div className="auth-visual-copy">
              <span className="eyebrow">{eyebrow}</span>
              <h2>{title}<br /><em>{italic}</em></h2>
              <p>A private banking relationship begins with trust. Sign in to manage your accounts, documents and conversations — securely, wherever you are.</p>
              <div className="auth-visual-stats">
                <div><strong>24/7</strong><span>Secure Access</span></div>
                <div><strong>36</strong><span>Global Offices</span></div>
                <div><strong>1884</strong><span>Since</span></div>
              </div>
            </div>
            <p className="auth-visual-foot">© 2026 Fernonchass Bank SA · Regulated by FINMA</p>
          </div>
        </div>

        <div className="auth-form-side">
          <Reveal className="auth-card">
            <div className="auth-mobile-brand">
              <Link to="/" className="brand">
                <span className="brand-mark"><span>F</span></span>
                <span className="brand-name">Fernonchass<small>Private Bank</small></span>
              </Link>
            </div>
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
