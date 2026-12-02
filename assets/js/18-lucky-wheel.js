/* 18-lucky-wheel.js — Random Group / Student Picker Wheel */
window.wheelDeg = 0;
window.wheelMode = 'groups';

window.drawLuckyWheel = function() {
  const canvas = document.getElementById('lucky-wheel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const items = window.wheelMode === 'groups'
    ? ['Group 1 🇻🇳', 'Group 2 🇸🇬', 'Group 3 🇹🇭', 'Group 4 🇮🇩', 'Bonus +10 ⭐', 'Lucky Star 🏆']
    : ['Số 1–8', 'Số 9–16', 'Số 17–24', 'Số 25–32', 'Số 33–40', 'Xung phong!'];
  const colors = ['#0b2d6b', '#0d9488', '#d97706', '#2563eb', '#e11d48', '#7c3aed'];
  const n = items.length;
  const arc = (Math.PI * 2) / n;

  ctx.clearRect(0, 0, 280, 280);
  for (let i = 0; i < n; i++) {
    const start = i * arc;
    ctx.beginPath();
    ctx.moveTo(140, 140);
    ctx.arc(140, 140, 134, start, start + arc);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(140, 140);
    ctx.rotate(start + arc / 2);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(items[i], 118, 5);
    ctx.restore();
  }
};

window.spinLuckyWheel = function() {
  const canvas = document.getElementById('lucky-wheel-canvas');
  if (!canvas) return;
  const extra = 1440 + Math.floor(Math.random() * 720);
  window.wheelDeg += extra;
  canvas.style.transform = `rotate(${window.wheelDeg}deg)`;
  SFX.flip();
  setTimeout(() => {
    SFX.fanfare();
    launchConfetti('burst');
    const pick = window.wheelMode === 'groups'
      ? `Group ${Math.floor(Math.random() * 4) + 1}`
      : `Học sinh số ${Math.floor(Math.random() * 42) + 1}`;
    const res = document.getElementById('wheel-result');
    if (res) res.innerHTML = `🎯 Kết quả gọi tên: <strong>${pick}</strong>`;
  }, 4250);
};
