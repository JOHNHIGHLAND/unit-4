/* 21-keyboard-nav.js — Keyboard Shortcuts for Classroom Presentation */
window.initKeyboardNav = function(prev, next) {
  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'Escape') closeModals();
    if (e.key === 'ArrowRight') {
      const slides = document.querySelectorAll('.slide-card[data-slide]');
      if (slides.length > 1 && window.currentSubSlide === 0 && window.switchSubSlide) {
        window.switchSubSlide('1');
      } else if (next) {
        window.location.href = next.file;
      }
    }
    if (e.key === 'ArrowLeft') {
      const slides = document.querySelectorAll('.slide-card[data-slide]');
      if (slides.length > 1 && window.currentSubSlide === 1 && window.switchSubSlide) {
        window.switchSubSlide('0');
      } else if (prev) {
        window.location.href = prev.file;
      }
    }
    if (e.key.toLowerCase() === 'l') toggleLaser();
    if (e.key.toLowerCase() === 'b') toggleWhiteboardPen();
    if (e.key.toLowerCase() === 'f') toggleFullscreen();
  });
};
