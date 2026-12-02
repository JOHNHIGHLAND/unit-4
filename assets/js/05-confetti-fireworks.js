/* 05-confetti-fireworks.js — Royal Gold Starburst & Confetti Celebration */
window.launchConfetti = function(mode = 'confetti') {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#0b2d6b', '#f59e0b', '#fde047', '#10b981', '#e11d48', '#38bdf8'];
  const cx = canvas.width / 2;
  const cy = canvas.height * 0.38;

  const pieces = Array.from({ length: 130 }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / 130 + Math.random() * 0.2;
    const speed = 4 + Math.random() * 9;
    return mode === 'burst' ? {
      x: cx, y: cy, w: 8, h: 8,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      rot: Math.random() * 360, vrot: (Math.random() - 0.5) * 14,
      color: colors[idx % colors.length]
    } : {
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 6, h: 10 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 4.5,
      rot: Math.random() * 360, vrot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  });

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vrot; p.vy += 0.08;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (++frame < 135) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
};
