// Intersection-based entrance animations
(function inview() {
  const els = document.querySelectorAll('.animate-in');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  els.forEach(el => io.observe(el));
})();

// 3D tilt hover
(function tilt() {
  const TILT_SELECTOR = '.tilt';
  const els = document.querySelectorAll(TILT_SELECTOR);
  const MAX = 12; // degrees
  const GLOW = true;

  function onMove(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const rx = (+dy * MAX).toFixed(2);
    const ry = (-dx * MAX).toFixed(2);
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    if (GLOW) {
      const glowX = (dx * 30).toFixed(0);
      const glowY = (dy * 30).toFixed(0);
      el.style.boxShadow = `0 ${glowY}px 32px rgba(0,0,0,.12), ${glowX}px ${glowY}px 24px rgba(0,123,255,.28)`;
      el.style.borderColor = 'rgba(0,123,255,.5)';
    }
  }
  function onLeave(e) {
    const el = e.currentTarget;
    el.style.transform = '';
    el.style.boxShadow = '';
    el.style.borderColor = '';
  }

  els.forEach(el => {
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
  });
})();