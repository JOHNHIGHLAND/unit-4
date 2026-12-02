/* 17-whiteboard-pen.js — Live Classroom Screen Annotation Pen */
window.penColor = '#e11d48';
window.initWhiteboard = function() {
  const canvas = document.createElement('canvas');
  canvas.id = 'whiteboard-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  let drawing = false;
  canvas.addEventListener('mousedown', e => {
    if (!document.body.classList.contains('pen-active')) return;
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.clientX, e.clientY);
  });
  canvas.addEventListener('mousemove', e => {
    if (!drawing) return;
    ctx.strokeStyle = window.penColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineTo(e.clientX, e.clientY);
    ctx.stroke();
  });
  window.addEventListener('mouseup', () => { drawing = false; });

  window.clearWhiteboard = function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    SFX.click();
  };
};

window.toggleWhiteboardPen = function() {
  const active = document.body.classList.toggle('pen-active');
  document.getElementById('btn-pen')?.classList.toggle('active', active);
  showToast(active ? '✏️ Đã bật bút viết bảng trực tiếp trên slide' : '✏️ Đã tắt bút viết bảng');
};

window.setPenColor = function(color) {
  window.penColor = color;
  SFX.click();
};
