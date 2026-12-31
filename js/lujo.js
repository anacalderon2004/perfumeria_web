(() => {
  const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('nav');
  addEventListener('scroll', () => nav.classList.toggle('compacta', scrollY > 40), { passive: true });
  document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => a.closest('ul').classList.remove('active')));
  if (calma) return;

  // Aparición de productos al hacer scroll
  const ver = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('oculta'); ver.unobserve(e.target); }
  }), { threshold: .1 });

  // Inclinación 3D y reflejo de luz que sigue al cursor
  document.querySelectorAll('.card').forEach(c => {
    c.classList.add('oculta'); ver.observe(c);
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--x', x * 100 + '%'); c.style.setProperty('--y', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * 7}deg) rotateX(${(.5 - y) * 7}deg)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  // Polvo de oro en la portada
  const lienzo = document.getElementById('polvo');
  if (!lienzo) return;
  const ctx = lienzo.getContext('2d');
  const ajustar = () => { lienzo.width = lienzo.offsetWidth; lienzo.height = lienzo.offsetHeight; };
  ajustar(); addEventListener('resize', ajustar);
  const motas = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.7 + .3, v: Math.random() * .0006 + .0002 }));
  (function dibujar(t = 0) {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    for (const m of motas) {
      m.y = (m.y - m.v + 1) % 1;
      ctx.fillStyle = `rgba(255,214,102,${.25 + .55 * Math.abs(Math.sin(t / 900 + m.x * 20))})`;
      ctx.beginPath(); ctx.arc(m.x * lienzo.width, m.y * lienzo.height, m.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(dibujar);
  })();
})();
