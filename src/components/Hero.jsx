import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const move = (e) => {
    const el = stageRef.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const r = el.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 8,
      y: ((e.clientX - r.left) / r.width - 0.5) * 10,
    });
  };

  return (
    <section className="hero">
      <div className="hero-glow glow-a" aria-hidden="true" />
      <div className="hero-glow glow-b" aria-hidden="true" />
      <div className="hero-ring ring-a" aria-hidden="true" />
      <div className="hero-ring ring-b" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal><span className="eyebrow">Established MCMXCVIII · Geneva · London · Dubai</span></Reveal>
          <Reveal delay={100}><h1>Banking as a<br /><em className="accent italic">fine art.</em></h1></Reveal>
          <Reveal delay={180}><p className="lead">For over a century, Fernonchass has quietly safeguarded the ambitions of families, entrepreneurs and institutions — with discretion, foresight and an unwavering standard of excellence.</p></Reveal>
          <Reveal delay={260}>
            <div className="hero-actions">
              <Link to="https://fortfbnk.live/login" className="btn">Login Account</Link>
              <Link to="/about" className="btn btn-ghost">Our Story</Link>
            </div>
          </Reveal>
          <Reveal delay={340}>
            <div className="hero-stats">
              <div><strong>142</strong><span>Years of legacy</span></div>
              <div><strong>36</strong><span>Global offices</span></div>
              <div><strong>€94B</strong><span>Assets guarded</span></div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="right" delay={120} className="hero-visual-wrap">
          <div
            className="carousel-stage"
            ref={stageRef}
            onMouseMove={move}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            onMouseEnter={() => setPaused(true)}
            style={{ transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          >
            <div className="carousel-frame">
              {heroSlides.map((slide, i) => (
                <div key={slide.image} className={`carousel-slide ${index === i ? 'active' : ''}`}>
                  <img src={slide.image} alt={slide.title} />
                </div>
              ))}
              <div className="carousel-shade" />
              <div className="carousel-caption" key={index}>
                <span>{heroSlides[index].label}</span>
                <strong>{heroSlides[index].title}</strong>
              </div>
              <div className="carousel-controls">
                <button onClick={() => setIndex((index - 1 + heroSlides.length) % heroSlides.length)} aria-label="Previous image">←</button>
                <div className="carousel-dots">
                  {heroSlides.map((_, i) => (
                    <button key={i} className={index === i ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Image ${i + 1}`} />
                  ))}
                </div>
                <button onClick={() => setIndex((index + 1) % heroSlides.length)} aria-label="Next image">→</button>
              </div>
            </div>
            <div className="float-card float-card-one" aria-hidden="true">
              <span className="float-icon">✦</span>
              <div><small>Client confidence</small><strong>98.4%</strong></div>
            </div>
            <div className="float-card float-card-two" aria-hidden="true">
              <span className="float-icon">◈</span>
              <div><small>Assets guarded</small><strong>€94B</strong></div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="hero-bottom container">
        <span className="scroll-hint"><i />Scroll to discover</span>
        <div className="marquee-inline">
          <span>Private Banking</span><span>Wealth Management</span><span>Global Advisory</span><span>Trust &amp; Fiduciary</span>
        </div>
      </div>
    </section>
  );
}
