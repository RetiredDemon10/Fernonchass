import { useState } from 'react';

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div className={`accordion-item ${open === i ? 'open' : ''}`} key={item.q}>
          <button className="accordion-head" onClick={() => setOpen(open === i ? -1 : i)}>
            {item.q}<span className="plus">+</span>
          </button>
          <div className="accordion-body"><p>{item.a}</p></div>
        </div>
      ))}
    </div>
  );
}
