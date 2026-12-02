/* 20-scoreboard-timer.js — Persistent 4-Group Scoreboard & Activity Timer */
window.getScores = function() {
  try { return JSON.parse(localStorage.getItem('asean_u4_scores')) || [0, 0, 0, 0]; }
  catch { return [0, 0, 0, 0]; }
};
window.saveScores = function(arr) {
  try { localStorage.setItem('asean_u4_scores', JSON.stringify(arr)); } catch {}
};
window.renderScoreboard = function() {
  const wrap = document.getElementById('team-scoreboard-grid');
  if (!wrap) return;
  const scores = getScores();
  const maxScore = Math.max(...scores);
  const names = ['Group 1 🇻🇳', 'Group 2 🇸🇬', 'Group 3 🇹🇭', 'Group 4 🇮🇩'];
  wrap.innerHTML = scores.map((sc, i) => `
    <div class="team-card ${sc > 0 && sc === maxScore ? 'leader' : ''}">
      <div style="font-weight:900;font-size:17px;">${sc > 0 && sc === maxScore ? '👑 ' : ''}${names[i]}</div>
      <div class="team-score">${sc}</div>
      <div style="display:flex;justify-content:center;gap:8px;">
        <button class="btn btn-teal" style="padding:7px 13px;font-size:13px;" onclick="updateTeamScore(${i}, 10)">+10</button>
        <button class="btn btn-primary" style="padding:7px 13px;font-size:13px;" onclick="updateTeamScore(${i}, 5)">+5</button>
        <button class="btn btn-outline" style="padding:7px 11px;font-size:13px;" onclick="updateTeamScore(${i}, -5)">-5</button>
      </div>
    </div>
  `).join('');
};
window.updateTeamScore = function(idx, delta) {
  const scores = getScores();
  scores[idx] = Math.max(0, scores[idx] + delta);
  saveScores(scores);
  if (delta > 0) { SFX.correct(); launchConfetti(); } else SFX.click();
  renderScoreboard();
};
window.resetAllScores = function() {
  saveScores([0, 0, 0, 0]);
  SFX.click();
  renderScoreboard();
};

let timerInterval = null;
let timerSeconds = 60;
window.setTimer = function(sec) {
  clearInterval(timerInterval); timerInterval = null;
  timerSeconds = sec;
  const el = document.getElementById('timer-display');
  if (el) { el.textContent = ASEAN_RMA.formatSec(timerSeconds); el.classList.remove('warning'); }
  SFX.click();
};
window.startTimer = function() {
  if (timerInterval) return;
  SFX.click();
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      const el = document.getElementById('timer-display');
      if (el) {
        el.textContent = ASEAN_RMA.formatSec(timerSeconds);
        if (timerSeconds <= 10) { el.classList.add('warning'); SFX.tick(); }
      }
      if (timerSeconds === 0) {
        clearInterval(timerInterval); timerInterval = null;
        SFX.bell();
        launchConfetti('burst');
      }
    }
  }, 1000);
};
window.pauseTimer = function() { clearInterval(timerInterval); timerInterval = null; SFX.click(); };
