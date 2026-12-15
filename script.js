(() => {
  const d = document, r = d.documentElement, q = s => d.querySelector(s), qa = s => [...d.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Animated big name: split into letters
  qa('.split').forEach(el => {
    const t = el.textContent; el.setAttribute('aria-label', t); el.textContent = '';
    [...t].forEach((c, i) => { const s = d.createElement('span'); s.textContent = c; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i', i); el.appendChild(s); });
  });

  // Mobile menu
  const b = q('.burger'), m = q('#menu');
  const setMenu = o => { m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
  b.addEventListener('click', () => setMenu(!m.classList.contains('open')));
  m.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  qa('.reveal').forEach(el => io.observe(el));

  // Highlight current section in nav
  const links = qa('#menu a');
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  qa('main section').forEach(s => so.observe(s));

  // Parallax: pointer movement + scroll
  if (!calm) {
    const c = q('.canvas');
    c.addEventListener('pointermove', e => {
      const k = c.getBoundingClientRect();
      c.style.setProperty('--mx', ((e.clientX - k.left) / k.width - .5) * 2);
      c.style.setProperty('--my', ((e.clientY - k.top) / k.height - .5) * 2);
    });
    let t = 0;
    addEventListener('scroll', () => { if (!t) t = requestAnimationFrame(() => { r.style.setProperty('--sy', scrollY); t = 0; }); }, { passive: true });
  }
  // Grid plus markers
  const g = q('.gridlines');
  [0, 1, 2, 3].forEach(x => [0, 32, 64].forEach(y => {
    if (x % 3 === 0 || y === 0) { const i = d.createElement('i'); i.style.left = x * 33.333 + '%'; i.style.top = y + '%'; g.appendChild(i); }
  }));
  // Nav gets a background after scrolling
  const nv = q('.nav'), sc = () => nv.classList.toggle('scrolled', scrollY > 60);
  addEventListener('scroll', sc, { passive: true }); sc();
  q('#yr').textContent = new Date().getFullYear();
})();
