/* Likha HQ section: slow parallax on the office shot, flow dots only while visible, CTA preselects the form */
(() => {
  const sec = document.getElementById('ai-team'); if (!sec) return;
  sec.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => {
    const sel = document.getElementById('cNeed'); if (!sel) return;
    const opt = [...sel.options].find(o => o.text === a.dataset.need); if (opt) sel.value = opt.value;
  }));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('still')) return;
  const how = sec.querySelector('.hq-how'), img = sec.querySelector('.hq-main-img');
  new IntersectionObserver(([e]) => how.classList.toggle('play', e.isIntersecting), { threshold: .2 }).observe(how);
  let ticking = false;
  const par = () => {
    const r = img.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.setProperty('--hq-par', (c * -28).toFixed(1) + 'px');
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
  par();
})();
