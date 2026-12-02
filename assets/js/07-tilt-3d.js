/* 07-tilt-3d.js — Interactive 3D Perspective Tilt on Media & Focus Cards */
window.init3DTilt = function() {
  document.querySelectorAll('.media-frame, .focus-card, .rma-hero-crest').forEach(card => {
    card.classList.add('tilt-3d');
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.015)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
};
