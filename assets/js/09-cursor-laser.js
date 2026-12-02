/* 09-cursor-laser.js — Red Laser Pointer & Golden Sparkle Trail */
window.sparkleTrailEnabled = false;

window.toggleLaser = function() {
  const active = document.body.classList.toggle('laser-active');
  const dot = document.getElementById('laser-dot');
  if (dot) dot.style.display = active ? 'block' : 'none';
  document.getElementById('btn-laser')?.classList.toggle('active', active);
  showToast(active ? '🔴 Đã bật bút Laser trình chiếu' : '⚪ Đã tắt bút Laser');
};

window.toggleSparkleTrail = function() {
  window.sparkleTrailEnabled = !window.sparkleTrailEnabled;
  document.getElementById('btn-sparkle')?.classList.toggle('active', window.sparkleTrailEnabled);
  showToast(window.sparkleTrailEnabled ? '✨ Đã bật hiệu ứng sao vàng theo chuột' : '✨ Đã tắt hiệu ứng sao vàng');
};

document.addEventListener('mousemove', e => {
  if (document.body.classList.contains('laser-active')) {
    const dot = document.getElementById('laser-dot');
    if (dot) { dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; }
  }
  if (window.sparkleTrailEnabled && Math.random() > 0.55) {
    const sp = document.createElement('span');
    sp.className = 'sparkle-particle';
    sp.style.left = e.clientX + 'px';
    sp.style.top = e.clientY + 'px';
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 650);
  }
});
