/* 06-particles-bg.js — Ambient Floating Gold & Royal Blue Dust Particles */
window.initAmbientParticles = function() {
  const canvas = document.createElement('canvas');
  canvas.id = 'ambient-particles';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.5 + Math.random() * 3.2,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -0.2 - Math.random() * 0.45,
    gold: Math.random() > 0.45
  }));

  function loop() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? 'rgba(245, 158, 11, 0.28)' : 'rgba(37, 99, 235, 0.2)';
      ctx.fill();
    });
    requestAnimationFrame(loop);
  }
  loop();
};
