/* 19-theme-switcher.js — Classroom Visual Theme Switcher */
window.THEMES = ['', 'theme-emerald', 'theme-royal-dark'];
window.THEME_NAMES = ['👑 Royal RMA Blue', '🌿 Emerald ASEAN', '🌌 Royal Night Theater'];

window.applySavedTheme = function() {
  const idx = Number(localStorage.getItem('asean_rma_theme') || 0);
  document.body.classList.remove('theme-emerald', 'theme-royal-dark');
  if (window.THEMES[idx]) document.body.classList.add(window.THEMES[idx]);
};

window.cycleTheme = function() {
  let idx = Number(localStorage.getItem('asean_rma_theme') || 0);
  idx = (idx + 1) % window.THEMES.length;
  localStorage.setItem('asean_rma_theme', String(idx));
  window.applySavedTheme();
  SFX.click();
  showToast(`🎨 Giao diện: ${window.THEME_NAMES[idx]}`);
};
