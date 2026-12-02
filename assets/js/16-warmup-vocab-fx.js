/* 16-warmup-vocab-fx.js — Warm-up Reveal, Rub-Out & Summary Flip Helpers */
window.revealWarmup = function(slotId, word, bigId) {
  const slot = document.getElementById(slotId);
  if (slot) {
    slot.classList.add('revealed');
    slot.querySelector('.slot-word').textContent = word;
  }
  const big = document.getElementById(bigId);
  if (big) big.style.display = 'block';
  SFX.fanfare();
  launchConfetti('burst');
  speakEnglish(word);
};

window.toggleRub = function(card) {
  card.classList.toggle('rubbed');
  SFX.flip();
};

window.rubAll = function(state) {
  document.querySelectorAll('.rubout-card').forEach(c => c.classList.toggle('rubbed', state));
  SFX.flip();
};

window.toggleSummary = function(el) {
  el.classList.toggle('rubbed');
  SFX.flip();
};

window.revealAllSummary = function() {
  document.querySelectorAll('.rubout-card').forEach(c => c.classList.remove('rubbed'));
  SFX.fanfare();
  launchConfetti('burst');
};
