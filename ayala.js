/* Ayala section motion: count-up ring, flow loop only while visible, photo parallax */
(() => {
  const sec = document.getElementById('ayala'); if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const num = sec.querySelector('[data-ay-count]'), flow = sec.querySelector('.ay-flow'), photo = sec.querySelector('.ay-photo');
  const end = +num.dataset.ayCount;
  if (reduce) { num.textContent = end; return; }
  let counted = false;
  const count = () => {
    if (counted) return; counted = true;
    const t0 = performance.now(), dur = 2200;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); num.textContent = Math.round(end * e); if (p < 1) requestAnimationFrame(step); };
    setTimeout(() => requestAnimationFrame(step), 300);
  };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) count(); }, { threshold: .4 }).observe(sec.querySelector('.ay-card'));
  new IntersectionObserver(([e]) => flow.classList.toggle('play', e.isIntersecting), { threshold: .2 }).observe(flow);
  // gentle parallax on the photo
  let ticking = false;
  const par = () => { const r = photo.getBoundingClientRect(), c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; photo.style.setProperty('--ay-par', (c * -26).toFixed(1) + 'px'); ticking = false; };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
  par();
})();
