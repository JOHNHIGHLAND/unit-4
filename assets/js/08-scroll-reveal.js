/* 08-scroll-reveal.js — Staggered Entrance Animation for Grid Cards */
window.initStaggerReveal = function() {
  const items = document.querySelectorAll('.rubout-card, .focus-card, .option-btn, .word-slot');
  items.forEach((el, idx) => {
    el.style.animation = `staggerPop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) ${Math.min(idx * 0.05, 0.45)}s both`;
  });
};
