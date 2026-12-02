/* 12-subslides-tabs.js — Sub-Slide Tab Switcher */
window.currentSubSlide = 0;
window.initSubSlides = function() {
  const slides = document.querySelectorAll('.slide-card[data-slide]');
  const tabs = document.querySelectorAll('.slide-tab-btn[data-target]');
  if (slides.length <= 1) return;

  window.switchSubSlide = function(target) {
    SFX.click();
    tabs.forEach(t => t.classList.toggle('active', t.dataset.target === target));
    if (target === 'all') {
      slides.forEach(s => s.classList.remove('hidden-slide'));
      window.currentSubSlide = -1;
    } else {
      const idx = Number(target);
      window.currentSubSlide = idx;
      slides.forEach((s, i) => s.classList.toggle('hidden-slide', i !== idx));
    }
  };
};
