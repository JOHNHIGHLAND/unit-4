/* 13-audio-studio.js — Classroom Audio Studio with Equalizer & Speed Control */
window.initAudioStudios = function() {
  document.querySelectorAll('.audio-studio').forEach(studio => {
    const audio = studio.querySelector('audio');
    const playBtn = studio.querySelector('.audio-play-btn');
    const seek = studio.querySelector('.audio-seek');
    const timeEl = studio.querySelector('.audio-time');
    if (!audio || !playBtn) return;

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        document.querySelectorAll('audio').forEach(a => { if (a !== audio) a.pause(); });
        audio.play();
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('play', () => { studio.classList.add('playing'); playBtn.textContent = '⏸'; });
    audio.addEventListener('pause', () => { studio.classList.remove('playing'); playBtn.textContent = '▶'; });
    audio.addEventListener('ended', () => { studio.classList.remove('playing'); playBtn.textContent = '▶'; });
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        seek.value = (audio.currentTime / audio.duration) * 100;
        timeEl.textContent = `${ASEAN_RMA.formatSec(Math.floor(audio.currentTime))} / ${ASEAN_RMA.formatSec(Math.floor(audio.duration))}`;
      }
    });
    seek.addEventListener('input', () => {
      if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
    });
    studio.querySelectorAll('[data-skip]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.currentTime = Math.max(0, audio.currentTime + Number(btn.dataset.skip));
      });
    });
    studio.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playbackRate = Number(btn.dataset.rate);
        studio.querySelectorAll('[data-rate]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        showToast(`🎚️ Tốc độ nghe: ${btn.dataset.rate}x`);
      });
    });
  });
};
