/* ============================================================
   FERNONCHASS BANK — Interactions & Scroll Effects
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Scroll progress + header state + back to top ---- */
  const header = document.getElementById('site-header');
  const progress = document.getElementById('progress');
  const toTop = document.getElementById('toTop');

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('scrolled', y > 60);
    if (toTop) toTop.classList.toggle('show', y > 500);
    parallax();
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Mobile menu ---- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      nav.classList.remove('open');
    }));
  }

  /* ---- Active nav link ---- */
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  /* ---- Reveal on scroll ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || 0, 10);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---- Parallax ---- */
  const parallaxEls = document.querySelectorAll('.parallax-img, [data-parallax]');
  onScroll(); // initial header / progress state, now safe to run
  function parallax() {
    if (window.innerWidth < 820) return;
    const y = window.scrollY;
    parallaxEls.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const speed = parseFloat(el.dataset.parallax || 0.12);
        const offset = (y + rect.top - window.innerHeight / 2) * -speed;
        el.style.transform = `translateY(${offset}px) scale(1.14)`;
      }
    });
  }

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll('[data-count]');
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const dur = 1800;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        const val = target * eased;
        el.textContent = prefix + (Number.isInteger(target) ? Math.round(val).toLocaleString() : val.toFixed(1)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => countIO.observe(el));

  /* ---- Testimonial slider ---- */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dots button');
  let idx = 0, timer;
  const showSlide = (n) => {
    idx = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  };
  if (slides.length) {
    showSlide(0);
    const start = () => { timer = setInterval(() => showSlide(idx + 1), 6000); };
    const stop = () => clearInterval(timer);
    start();
    const slider = document.querySelector('.slider');
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    dots.forEach((d, i) => d.addEventListener('click', () => { stop(); showSlide(i); start(); }));
  }

  /* ---- Chart + allocation animation ---- */
  const chart = document.querySelector('.chart');
  const allocs = document.querySelectorAll('.alloc');
  if (chart || allocs.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          if (chart) chart.classList.add('animate');
          allocs.forEach(a => a.classList.add('animate'));
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    if (chart) io.observe(chart);
    else if (allocs.length) io.observe(allocs[0]);
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.accordion-head').forEach(head => {
    head.addEventListener('click', () => {
      const open = head.classList.contains('open');
      document.querySelectorAll('.accordion-head').forEach(h => {
        h.classList.remove('open');
        h.nextElementSibling.style.maxHeight = '0px';
      });
      if (!open) {
        head.classList.add('open');
        const body = head.nextElementSibling;
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---- Contact form ---- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      msg.style.display = 'block';
      msg.textContent = 'Thank you. Your enquiry has been received — a private client advisor will be in touch shortly.';
      form.reset();
      setTimeout(() => { msg.style.display = 'none'; }, 7000);
    });
  }

  /* ---- Subtle magnetic buttons ---- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.12;
      const y = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

});
