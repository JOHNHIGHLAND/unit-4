/* 04-toast-notify.js — Sleek Floating Toast Notifications */
window.showToast = function(msg) {
  let box = document.getElementById('toast-container');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toast-container';
    document.body.appendChild(box);
  }
  const pill = document.createElement('div');
  pill.className = 'toast-pill';
  pill.textContent = msg;
  box.appendChild(pill);
  setTimeout(() => {
    pill.style.opacity = '0';
    pill.style.transform = 'translateX(20px)';
    pill.style.transition = 'all 0.3s ease';
    setTimeout(() => pill.remove(), 320);
  }, 2400);
};
