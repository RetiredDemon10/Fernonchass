import { useEffect, useRef, useState } from 'react';

export default function Counter({ value, suffix = '', prefix = '', duration = 1800, className = '' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        setDisplay(`${prefix}${Number.isInteger(value) ? Math.round(value * eased).toLocaleString() : (value * eased).toFixed(1)}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { run(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, suffix, prefix, duration]);

  return <span ref={ref} className={className}>{display}</span>;
}
