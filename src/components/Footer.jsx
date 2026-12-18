import { Link } from 'react-router-dom';

const AUTH_URL = 'https://fortfbnk.live/login';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark"><span>F</span></span>
              <span className="brand-name">Fernonchass<small>Private Bank</small></span>
            </Link>
            <p>Guardians of wealth, stewards of ambition. Private banking with an uncommon standard of care since 1884.</p>
            <div className="footer-social">
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="X">𝕏</a>
              <a href="#" aria-label="Instagram">◎</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>The Bank</h4>
            <Link to="/about">Our Heritage</Link><Link to="/about">Leadership</Link>
            <Link to="/about">Careers</Link><Link to="/contact">Newsroom</Link>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <Link to="/accounts">Accounts</Link><Link to="/wealth">Wealth Management</Link>
            <Link to="/wealth">Trust &amp; Fiduciary</Link><a href={AUTH_URL}>Lending</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <Link to="/contact">Private Clients</Link><a href={AUTH_URL}>Client Access</a>
            <a href={AUTH_URL}>Register</a><Link to="/contact">Geneva</Link>
            <Link to="/contact">London</Link><Link to="/contact">Dubai</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fernonchass Bank SA. All rights reserved.</span>
          <span>Regulated by FINMA · Member of the Swiss Bankers Association</span>
          <span>Privacy · Terms · Disclosures</span>
        </div>
      </div>
    </footer>
  );
}
