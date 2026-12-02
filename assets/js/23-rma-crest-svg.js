/* 23-rma-crest-svg.js — Royal RMA Emblem Vector Renderer */
window.getRMALogoHTML = function(size = 46) {
  return `<img src="assets/images/rma-logo.svg" alt="RMA Logo" style="width:${size}px;height:${Math.round(size * 1.13)}px;object-fit:contain;display:block;">`;
};
