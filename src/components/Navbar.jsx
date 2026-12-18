import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { navLinks } from '../data.js';

const AUTH_URL = 'https://fortfbnk.live/login';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><span>F</span></span>
          <span className="brand-name">Fernonchass<small>Private Bank</small></span>
        </Link>

        <nav className={`main-nav ${open ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <a href={AUTH_URL} className="btn btn-outline mobile-only" onClick={() => setOpen(false)}>Client Access</a>
          <a href={AUTH_URL} className="mobile-only auth-nav-link" onClick={() => setOpen(false)}>Create an account</a>
        </nav>

        <div className="nav-actions">
          <a href={AUTH_URL} className="nav-register">Register</a>
          <a href={AUTH_URL} className="btn btn-outline nav-cta">Client Access</a>
          <button className={`menu-toggle ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
