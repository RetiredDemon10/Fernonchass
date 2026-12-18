import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Accounts from './pages/Accounts.jsx';
import Wealth from './pages/Wealth.jsx';
import Contact from './pages/Contact.jsx';

const pageTitles = {
  '/': 'Fernonchass Bank — The Art of Private Banking',
  '/about': 'Our Heritage — Fernonchass Bank',
  '/accounts': 'Accounts — Fernonchass Bank',
  '/wealth': 'Wealth Management — Fernonchass Bank',
  '/contact': 'Contact — Fernonchass Bank',
  '/login': 'Client Access — Fernonchass Bank',
  '/register': 'Open an Account — Fernonchass Bank',
};

const AUTH_URL = 'https://fortfbnk.live/login';

function ExternalRedirect() {
  useEffect(() => { window.location.replace(AUTH_URL); }, []);
  return null;
}

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = pageTitles[pathname] || pageTitles['/'];
  }, [pathname]);
  return null;
}

function ScrollExtras() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      setShowTop(window.scrollY > 500);

      if (window.innerWidth > 900) {
        document.querySelectorAll('.parallax-img').forEach((el) => {
          const rect = el.parentElement.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const offset = (rect.top - window.innerHeight / 2) * -0.07;
            el.style.transform = `translate3d(0, ${offset}px, 0) scale(1.14)`;
          }
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <button
        className={`to-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >↑</button>
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <ScrollExtras />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/wealth" element={<Wealth />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<ExternalRedirect />} />
          <Route path="/register" element={<ExternalRedirect />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
