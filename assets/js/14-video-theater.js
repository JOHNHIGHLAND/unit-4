/* 14-video-theater.js — Video Theater & Cinema Dim-Lights Mode */
window.toggleCinemaDim = function() {
  const on = document.body.classList.toggle('cinema-dim');
  SFX.click();
  showToast(on ? '🎬 Đã bật chế độ rạp chiếu phim' : '💡 Đã bật lại đèn lớp học');
};
