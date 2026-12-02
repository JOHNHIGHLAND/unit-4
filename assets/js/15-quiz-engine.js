/* 15-quiz-engine.js — Interactive Quiz Engine with Streak Combo & Transcript */
window.selectOption = function(btn, isCorrect, feedbackId) {
  const group = btn.closest('.options-stack');
  group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('wrong', 'correct'));
  const fb = feedbackId ? document.getElementById(feedbackId) : null;
  if (isCorrect) {
    btn.classList.add('correct');
    ASEAN_RMA.streak++;
    SFX.correct();
    launchConfetti(ASEAN_RMA.streak >= 2 ? 'burst' : 'confetti');
    const comboText = ASEAN_RMA.streak >= 2 ? ` 🔥 Combo x${ASEAN_RMA.streak}!` : '';
    if (fb) fb.innerHTML = `🎉 <strong>Chính xác!${comboText}</strong> Cô có thể cộng điểm cho nhóm trả lời đúng!`;
    showToast(`🎉 Đáp án chính xác!${comboText}`);
  } else {
    btn.classList.add('wrong');
    ASEAN_RMA.streak = 0;
    SFX.wrong();
    if (fb) fb.innerHTML = '💡 <strong>Chưa chính xác!</strong> Hãy nghe kỹ lại từ khóa và thử chọn lại nhé.';
  }
};

window.toggleTranscript = function(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.toggle('show'); SFX.flip(); }
};
