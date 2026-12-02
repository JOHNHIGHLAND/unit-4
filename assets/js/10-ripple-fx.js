/* 10-ripple-fx.js — Tactile Ripple Wave Effect on Buttons */
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn, .tool-btn, .option-btn');
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const circle = document.createElement('span');
  const d = Math.max(rect.width, rect.height);
  circle.style.width = circle.style.height = d + 'px';
  circle.style.left = e.clientX - rect.left - d / 2 + 'px';
  circle.style.top = e.clientY - rect.top - d / 2 + 'px';
  circle.className = 'ripple-wave';
  btn.appendChild(circle);
  setTimeout(() => circle.remove(), 620);
});
