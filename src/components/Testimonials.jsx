import { useEffect, useState } from 'react';
import { testimonials } from '../data.js';
import Reveal from './Reveal.jsx';
import { Eyebrow } from './Shared.jsx';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="text-center" style={{ marginBottom: 46 }}>
          <Reveal><Eyebrow center>In Their Words</Eyebrow></Reveal>
          <Reveal delay={80}><h2>Trust, <em className="accent italic">earned quietly.</em></h2></Reveal>
        </div>
        <Reveal delay={120}>
          <div className="slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={`slide ${index === i ? 'active' : ''}`}>
                <span className="quote-mark">“</span>
                <blockquote>{t.quote}</blockquote>
                <div className="author">{t.name}<small>{t.role}</small></div>
              </div>
            ))}
            <div className="slider-dots">
              {testimonials.map((t, i) => (
                <button key={t.name} className={index === i ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Testimonial ${i + 1}`} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
