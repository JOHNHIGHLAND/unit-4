/* 24-shell-renderer.js — Renders Top Navbar (with RMA Logo), Dock & Modals */
window.openModal = function(id) { document.getElementById(id)?.classList.add('open'); SFX.click(); };
window.closeModals = function() { document.querySelectorAll('.drawer-overlay').forEach(m => m.classList.remove('open')); };

window.renderClassroomShell = function() {
  const pageIdx = Number(document.body.dataset.pageIndex || 0);
  const current = LESSON_PAGES[pageIdx] || LESSON_PAGES[0];
  const prev = pageIdx > 0 ? LESSON_PAGES[pageIdx - 1] : null;
  const next = pageIdx < LESSON_PAGES.length - 1 ? LESSON_PAGES[pageIdx + 1] : null;
  const pct = Math.round(((pageIdx + 1) / LESSON_PAGES.length) * 100);

  const topNav = document.createElement('header');
  topNav.className = 'top-nav';
  topNav.innerHTML = `
    <a class="nav-brand" href="index.html" title="RMA Royal Academy — Unit 4 Listening">
      <div class="rma-crest-badge">${getRMALogoHTML(44)}</div>
      <div>
        <span class="brand-title">RMA • UNIT 4: ASEAN & VIET NAM</span>
        <span class="brand-sub">Lesson 5: Listening • ${current.slides}</span>
      </div>
    </a>
    <div class="teacher-pill"><span class="dot"></span> GV: Lê Thị Diễm Trang</div>
    <div class="nav-tools">
      <button class="tool-btn" onclick="openModal('modal-map')">📚 <span>Mục lục</span></button>
      <button class="tool-btn" onclick="openModal('modal-wheel');drawLuckyWheel()">🎡 <span>Vòng quay</span></button>
      <button class="tool-btn" onclick="openModal('modal-timer')">⏱️ <span>Đồng hồ</span></button>
      <button class="tool-btn" onclick="openModal('modal-score');renderScoreboard()">🏆 <span>Điểm</span></button>
      <button class="tool-btn" id="btn-pen" onclick="toggleWhiteboardPen()" title="Bút viết bảng (Phím B)">✏️</button>
      <button class="tool-btn" id="btn-sparkle" onclick="toggleSparkleTrail()" title="Sao vàng theo chuột">✨</button>
      <button class="tool-btn" id="btn-laser" onclick="toggleLaser()" title="Laser trình chiếu (Phím L)">🔴</button>
      <button class="tool-btn" onclick="cycleTheme()" title="Đổi giao diện màu">🎨</button>
      <button class="tool-btn" id="btn-sfx" onclick="toggleSFX()" title="Bật/tắt âm thanh">🔊</button>
      <button class="tool-btn" onclick="toggleFullscreen()" title="Toàn màn hình (Phím F)">⛶</button>
    </div>
  `;
  document.body.prepend(topNav);

  const track = document.createElement('div');
  track.className = 'lesson-progress-track';
  track.innerHTML = `<div class="lesson-progress-fill" style="width:${pct}%"></div>`;
  document.body.prepend(track);

  const dock = document.createElement('footer');
  dock.className = 'bottom-dock';
  dock.innerHTML = `
    <div>${prev ? `<a class="btn btn-outline" href="${prev.file}">← Trang trước</a>` : `<span style="color:#94a3b8;font-weight:700;">Trang đầu tiên</span>`}</div>
    <div style="display:flex;align-items:center;gap:12px;">
      <div style="width:32px;height:36px;">${getRMALogoHTML(32)}</div>
      <div style="text-align:left;">
        <div style="font-size:13.5px;font-weight:900;color:var(--primary);">Trang ${pageIdx + 1}/${LESSON_PAGES.length} • ${current.stage} (${current.slides})</div>
        <div style="font-size:12px;color:var(--text-muted);">GV: Lê Thị Diễm Trang • Phím ←/→ chuyển slide • L: Laser • B: Bút</div>
      </div>
    </div>
    <div>${next ? `<a class="btn btn-primary" href="${next.file}">Trang tiếp theo →</a>` : `<a class="btn btn-gold" href="index.html">🎉 Về Trang Chủ</a>`}</div>
  `;
  document.body.appendChild(dock);

  const extras = document.createElement('div');
  extras.innerHTML = `
    <canvas id="confetti-canvas"></canvas>
    <div id="laser-dot"></div>
    <div id="cinema-backdrop" onclick="toggleCinemaDim()"></div>
    <div id="pen-palette-bar">
      <span style="font-size:12px;font-weight:800;">✏️ Bút bảng:</span>
      <button class="pen-swatch" style="background:#e11d48;" onclick="setPenColor('#e11d48')"></button>
      <button class="pen-swatch" style="background:#f59e0b;" onclick="setPenColor('#f59e0b')"></button>
      <button class="pen-swatch" style="background:#2563eb;" onclick="setPenColor('#2563eb')"></button>
      <button class="pen-swatch" style="background:#10b981;" onclick="setPenColor('#10b981')"></button>
      <button class="mini-ctrl-btn" onclick="clearWhiteboard()">🗑️ Xóa nét</button>
      <button class="mini-ctrl-btn" onclick="toggleWhiteboardPen()">✕ Thoát</button>
    </div>

    <div class="drawer-overlay" id="modal-map" onclick="if(event.target===this)closeModals()">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${getRMALogoHTML(36)}
            <h3 style="color:var(--primary);font-size:20px;">Bản đồ bài giảng (22 Slides / 13 File HTML)</h3>
          </div>
          <button class="btn btn-outline" style="padding:6px 12px;" onclick="closeModals()">✕</button>
        </div>
        <div class="grid-2-equal">
          ${LESSON_PAGES.map((p, i) => `
            <a href="${p.file}" style="display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;text-decoration:none;border:1.5px solid var(--border);background:${i===pageIdx?'var(--primary)':'#fff'};color:${i===pageIdx?'#fff':'var(--text-main)'};">
              <strong style="min-width:28px;">${String(i+1).padStart(2,'0')}</strong>
              <div><div style="font-weight:800;font-size:14px;">${p.title}</div><div style="font-size:12px;opacity:.8;">${p.slides}</div></div>
            </a>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="drawer-overlay" id="modal-wheel" onclick="if(event.target===this)closeModals()">
      <div class="modal-box" style="max-width:460px;text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="color:var(--primary);">🎡 Vòng quay gọi nhóm / học sinh</h3>
          <button class="btn btn-outline" style="padding:6px 12px;" onclick="closeModals()">✕</button>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;margin-bottom:8px;">
          <button class="btn btn-outline" style="padding:6px 12px;font-size:13px;" onclick="wheelMode='groups';drawLuckyWheel()">Chế độ Nhóm (1–4)</button>
          <button class="btn btn-outline" style="padding:6px 12px;font-size:13px;" onclick="wheelMode='students';drawLuckyWheel()">Chế độ Số thứ tự</button>
        </div>
        <div class="wheel-stage">
          <div class="wheel-pointer"></div>
          <canvas id="lucky-wheel-canvas" width="280" height="280"></canvas>
        </div>
        <div id="wheel-result" style="font-size:18px;color:var(--primary);margin-bottom:12px;min-height:26px;"></div>
        <button class="btn btn-gold" onclick="spinLuckyWheel()">🎲 Quay ngay!</button>
      </div>
    </div>

    <div class="drawer-overlay" id="modal-timer" onclick="if(event.target===this)closeModals()">
      <div class="modal-box" style="max-width:460px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="color:var(--primary);">⏱️ Đồng hồ hoạt động lớp học</h3>
          <button class="btn btn-outline" style="padding:6px 12px;" onclick="closeModals()">✕</button>
        </div>
        <div class="timer-display" id="timer-display">01:00</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:16px;">
          <button class="btn btn-outline" style="padding:7px 12px;" onclick="setTimer(30)">30s</button>
          <button class="btn btn-outline" style="padding:7px 12px;" onclick="setTimer(60)">1 phút</button>
          <button class="btn btn-outline" style="padding:7px 12px;" onclick="setTimer(120)">2 phút</button>
          <button class="btn btn-outline" style="padding:7px 12px;" onclick="setTimer(180)">3 phút</button>
          <button class="btn btn-outline" style="padding:7px 12px;" onclick="setTimer(300)">5 phút</button>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-teal" onclick="startTimer()">▶ Bắt đầu</button>
          <button class="btn btn-gold" onclick="pauseTimer()">⏸ Tạm dừng</button>
        </div>
      </div>
    </div>

    <div class="drawer-overlay" id="modal-score" onclick="if(event.target===this)closeModals()">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h3 style="color:var(--primary);">🏆 Bảng điểm thi đua nhóm (Lưu tự động)</h3>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline" style="padding:6px 12px;" onclick="resetAllScores()">↺ Reset</button>
            <button class="btn btn-outline" style="padding:6px 12px;" onclick="closeModals()">✕</button>
          </div>
        </div>
        <div class="team-grid" id="team-scoreboard-grid"></div>
      </div>
    </div>

    <div class="drawer-overlay" id="img-lightbox" onclick="closeModals()">
      <img id="lightbox-img" src="" alt="Preview" style="max-width:92vw;max-height:88vh;border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,0.5);">
    </div>
  `;
  document.body.appendChild(extras);
  initKeyboardNav(prev, next);
};
