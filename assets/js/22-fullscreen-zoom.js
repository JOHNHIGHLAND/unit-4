/* 22-fullscreen-zoom.js — Fullscreen Mode & Image Lightbox Zoom */
window.toggleFullscreen = function() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
};

window.initImageLightbox = function() {
  document.querySelectorAll('.media-frame img').forEach(img => {
    img.addEventListener('click', () => {
      const lb = document.getElementById('lightbox-img');
      if (lb) lb.src = img.src;
      openModal('img-lightbox');
    });
  });
};
