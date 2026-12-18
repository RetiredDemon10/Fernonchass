import { useRef, useState } from 'react';

export default function TiltCard({ children, className = '', strength = 9, ...rest }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const move = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(1100px) rotateX(${-y * strength}deg) rotateY(${x * strength}deg) translateY(-8px)`,
      '--glare-x': `${(x + 0.5) * 100}%`,
      '--glare-y': `${(y + 0.5) * 100}%`,
    });
  };

  const leave = () => setStyle({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0)',
  });

  return (
    <div ref={ref} className={`tilt-card ${className}`} style={style} onMouseMove={move} onMouseLeave={leave} {...rest}>
      <span className="tilt-glare" aria-hidden="true" />
      <div className="tilt-content">{children}</div>
    </div>
  );
}
