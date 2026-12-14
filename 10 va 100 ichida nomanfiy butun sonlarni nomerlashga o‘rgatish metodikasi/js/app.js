/* ==========================================================================
   SONLAR SHAHRI — ASOSIY ILOVA BOSHQARUVCHISI (Router, Xarita, O'qituvchi rejimi)
   ========================================================================== */

(function (global) {
  const ZONES_META = [
    {
      id: 1,
      code: 'II.a bo‘lim',
      title: '1-Zona: Sanoq bog‘i',
      range: '0 dan 10 gacha',
      desc: 'Nomanfiy sonlar (0–10), miqdoriy va tartib sanoq, bo‘sh savat (0) hamda raqam-miqdor mosligi.',
      art: () => Icons.object('apple'),
      module: () => global.Zone1,
      subs: [
        { id: '1.1', label: '1.1 Bosib sana' },
        { id: '1.2', label: '1.2 Tartib sanoq' },
        { id: '1.3', label: '1.3 Juftlash' }
      ]
    },
    {
      id: 2,
      code: 'II.b bo‘lim',
      title: '2-Zona: Sonlar uychasi va Tarozi',
      range: '0 dan 10 gacha',
      desc: 'Natural ketma-ketlik, qo‘shni sonlar (poyezd), sonlar tarkibi (uycha) va taqqoslash (<, >, =).',
      art: () => Icons.crocSign('>'),
      module: () => global.Zone2,
      subs: [
        { id: '2.1', label: '2.1 Poyezd' },
        { id: '2.2', label: '2.2 Son uychasi' },
        { id: '2.3', label: '2.3 Timsoh/Tarozi' }
      ]
    },
    {
      id: 3,
      code: 'II.c bo‘lim',
      title: '3-Zona: O‘nliklar fabrikasi',
      range: '10 dan 100 gacha',
      desc: 'Base-10 bloklar, interaktiv Sehrli Cho‘t (Abakus), 100 lik jadval va Tezkor Do‘kon o‘yini.',
      art: () => Icons.tenRod(54),
      module: () => global.Zone3,
      subs: [
        { id: '3.1', label: '3.1 Base-10' },
        { id: '3.2', label: '3.2 Sehrli Cho‘t' },
        { id: '3.3', label: '3.3 100 lik jadval' },
        { id: '3.4', label: '3.4 Do‘kon' }
      ]
    },
    {
      id: 4,
      code: 'III. Xulosa',
      title: '4-Zona: Chempionlar maydoni',
      range: '0–100 yakuniy sinov',
      desc: 'Barcha mavzular bo‘yicha 10 savollik vizual test, o‘zlashtirish shkalasi va chop etiladigan Diplom.',
      art: () => Icons.trophy(),
      module: () => global.Zone4,
      subs: [{ id: '4.1', label: 'Yakuniy sinov va Diplom' }]
    }
  ];

  const App = {
    currentView: 'onboarding',
    currentZone: null,
    currentSub: null,
    hintFn: null,
    feedbackTimer: null,

    init() {
      AppState.load();
      this.mountHeaderIcons();
      this.bindHeaderEvents();
      this.renderTeacherBar();

      if (AppState.data.onboarded) {
        this.showMap();
      } else {
        this.showOnboarding();
      }
    },

    escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    },

    mountHeaderIcons() {
      document.getElementById('icon-home-slot').innerHTML = Icons.home();
      document.getElementById('icon-star-slot').innerHTML = Icons.star(true);
      document.getElementById('icon-hint-slot').innerHTML = Icons.hint();
      document.getElementById('icon-restart-slot').innerHTML = Icons.restart();
      document.getElementById('icon-teacher-slot').innerHTML = Icons.teacher();
      this.updateSoundIcon();
    },

    updateSoundIcon() {
      document.getElementById('icon-sound-slot').innerHTML = Icons.sound(!AppState.data.muted);
    },

    bindHeaderEvents() {
      document.getElementById('btn-home').addEventListener('click', () => {
        AudioEngine.click();
        this.showMap();
      });

      document.getElementById('btn-sound').addEventListener('click', () => {
        AppState.toggleMute();
        this.updateSoundIcon();
        if (!AppState.data.muted) AudioEngine.click();
      });

      document.getElementById('btn-hint').addEventListener('click', () => {
        AudioEngine.hint();
        this.resetHintPulse();
        if (this.hintFn) {
          this.hintFn();
        }
      });

      document.getElementById('btn-restart').addEventListener('click', () => {
        AudioEngine.click();
        if (this.currentZone && this.currentSub) {
          this.openZone(this.currentZone, this.currentSub);
        }
      });

      document.getElementById('btn-teacher').addEventListener('click', () => {
        const active = AppState.toggleTeacherMode();
        AudioEngine.click();
        this.updateHeader();
        this.renderTeacherBar();
        if (active) {
          this.showFeedback('O‘qituvchi rejimi yoqildi: barcha zonalar va bosqichlar ochildi!', 'success');
        } else {
          this.showFeedback('O‘qituvchi rejimi o‘chirildi.', 'info');
        }
        if (this.currentView === 'map') {
          this.showMap();
        }
      });
    },

    updateHeader() {
      const header = document.getElementById('app-header');
      const isOnboarding = this.currentView === 'onboarding';
      header.classList.toggle('hidden', isOnboarding);

      document.getElementById('header-avatar').innerHTML = Icons.avatar(AppState.data.avatar);
      document.getElementById('header-name').textContent = AppState.data.name || 'O‘quvchi';
      document.getElementById('header-stars').textContent = AppState.getTotalStars();

      const inGame = this.currentView === 'zone';
      document.getElementById('btn-hint').classList.toggle('hidden', !inGame);
      document.getElementById('btn-restart').classList.toggle('hidden', !inGame);

      const teacherBtn = document.getElementById('btn-teacher');
      teacherBtn.classList.toggle('active', AppState.data.teacherMode);

      const titleEl = document.getElementById('header-zone-title');
      if (this.currentView === 'map') {
        titleEl.textContent = 'Sonlar Shahri — Sarguzasht xaritasi';
      } else if (this.currentZone) {
        const meta = ZONES_META.find((z) => z.id === this.currentZone);
        titleEl.textContent = meta ? meta.title : 'Sonlar Shahri';
      }
    },

    renderTeacherBar() {
      const bar = document.getElementById('teacher-bar');
      const links = document.getElementById('teacher-quick-links');
      const show = AppState.data.teacherMode && this.currentView !== 'onboarding';
      bar.classList.toggle('hidden', !show);
      if (!show) return;

      const items = [
        { z: 1, s: '1.1', label: '1.1 Bosib sana' },
        { z: 1, s: '1.2', label: '1.2 Tartib' },
        { z: 1, s: '1.3', label: '1.3 Juftlash' },
        { z: 2, s: '2.1', label: '2.1 Poyezd' },
        { z: 2, s: '2.2', label: '2.2 Uycha' },
        { z: 2, s: '2.3', label: '2.3 Tarozi' },
        { z: 3, s: '3.1', label: '3.1 Base-10' },
        { z: 3, s: '3.2', label: '3.2 Cho‘t' },
        { z: 3, s: '3.3', label: '3.3 100-jadval' },
        { z: 3, s: '3.4', label: '3.4 Do‘kon' },
        { z: 4, s: '4.1', label: '4.1 Sinov/Diplom' }
      ];

      links.innerHTML = items.map((it) => `
        <button class="teacher-chip ${this.currentSub === it.s ? 'active' : ''}" data-tz="${it.z}" data-ts="${it.s}" type="button">${it.label}</button>
      `).join('');

      links.querySelectorAll('.teacher-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          AudioEngine.click();
          this.openZone(Number(btn.dataset.tz), btn.dataset.ts);
        });
      });
    },

    /* ----------------------------------------------------------------------
       0-QADAM: KIRISH EKRANI (ONBOARDING)
       ---------------------------------------------------------------------- */
    showOnboarding() {
      this.currentView = 'onboarding';
      this.currentZone = null;
      this.currentSub = null;
      this.updateHeader();
      this.renderTeacherBar();

      let selectedAvatar = AppState.data.avatar || 'robot';
      const stage = document.getElementById('main-stage');

      stage.innerHTML = `
        <div class="onboarding-wrap">
          <div class="onboarding-hero">
            <div class="hero-robot">${Icons.robot('celebrate')}</div>
            <h1 class="hero-title">Sonlar Shahri: 0 dan 100 gacha</h1>
            <p class="hero-subtitle">Salom! Men Hisobchi Robotman. Kel, birga 0 dan 100 gacha sonlar olamiga sayohat qilamiz!</p>

            <form class="onboarding-form" id="onboarding-form">
              <input
                type="text"
                id="student-name-input"
                class="name-input"
                placeholder="Ismingni yoz (masalan: Ali)"
                maxlength="24"
                value="${this.escapeHtml(AppState.data.name)}"
                autocomplete="off"
              >

              <div>
                <div style="font-weight:800;color:#475569;margin-bottom:10px;">O‘zingga qahramon (avatar) tanla:</div>
                <div class="avatar-grid" id="avatar-grid">
                  <button type="button" class="btn avatar-option ${selectedAvatar === 'robot' ? 'selected' : ''}" data-avatar="robot">
                    ${Icons.avatar('robot')}
                    <span>Robotcha</span>
                  </button>
                  <button type="button" class="btn avatar-option ${selectedAvatar === 'bear' ? 'selected' : ''}" data-avatar="bear">
                    ${Icons.avatar('bear')}
                    <span>Ayiqcha</span>
                  </button>
                  <button type="button" class="btn avatar-option ${selectedAvatar === 'cat' ? 'selected' : ''}" data-avatar="cat">
                    ${Icons.avatar('cat')}
                    <span>Mushukcha</span>
                  </button>
                </div>
              </div>

              <button type="submit" class="btn btn-primary" style="font-size:1.25rem;padding:14px 38px;">
                🚀 Boshlash
              </button>
            </form>
          </div>
        </div>
      `;

      stage.querySelectorAll('.avatar-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          AudioEngine.click();
          selectedAvatar = btn.dataset.avatar;
          stage.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      stage.querySelector('#onboarding-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = stage.querySelector('#student-name-input').value;
        AppState.setPlayer(nameInput, selectedAvatar);
        AudioEngine.welcome();
        this.showMap();
        this.showFeedback(`Xush kelibsan, ${AppState.data.name}! 1-Zonadan sayohatni boshla!`, 'success');
      });
    },

    /* ----------------------------------------------------------------------
       SARGUZASHT XARITASI (4 ZONA)
       ---------------------------------------------------------------------- */
    showMap() {
      this.currentView = 'map';
      this.currentZone = null;
      this.currentSub = null;
      this.hintFn = null;
      this.resetHintPulse();
      this.updateHeader();
      this.renderTeacherBar();

      const stage = document.getElementById('main-stage');

      stage.innerHTML = `
        <div class="map-header-banner">
          <div class="map-greeting">
            <div style="width:60px;height:60px;">${Icons.robot('happy')}</div>
            <div>
              <h2>Salom, ${this.escapeHtml(AppState.data.name)}!</h2>
              <p>Qaysi zonaga sayohat qilamiz? Har bir bosqichda 3 tagacha oltin yulduz to‘pla!</p>
            </div>
          </div>
          <button class="btn btn-secondary" id="btn-change-profile" type="button">✏️ Ism / Avatarni o‘zgartirish</button>
        </div>

        <div class="map-grid">
          ${ZONES_META.map((z) => {
            const unlocked = AppState.isZoneUnlocked(z.id);
            const completed = AppState.isZoneCompleted(z.id);
            const zStars = AppState.getZoneStars(z.id);
            const displayStars = Math.round((zStars.earned / zStars.max) * 3);

            return `
              <button
                type="button"
                class="zone-card zone-${z.id} ${unlocked ? '' : 'state-locked'} ${completed ? 'state-completed' : ''}"
                data-zone-id="${z.id}"
              >
                ${unlocked ? '' : `<div class="lock-overlay" title="Qulflangan">${Icons.lock()}</div>`}
                <div class="zone-card-top">
                  <div>
                    <span class="zone-badge">${z.code} • ${z.range}</span>
                    <h3 class="zone-title">${z.title}</h3>
                    <p class="zone-desc">${z.desc}</p>
                  </div>
                  <div class="zone-art">${z.art()}</div>
                </div>

                <div class="zone-sublevels">
                  ${z.subs.map((s) => {
                    const done = (AppState.data.stars[s.id] || 0) > 0;
                    return `<span class="sub-pill ${done ? 'done' : ''}">${done ? '✅ ' : ''}${s.label}</span>`;
                  }).join('')}
                </div>

                <div class="zone-footer">
                  <div class="zone-stars" title="To‘plangan yulduzlar: ${zStars.earned}/${zStars.max}">
                    ${Icons.star(displayStars >= 1)}
                    ${Icons.star(displayStars >= 2)}
                    ${Icons.star(displayStars >= 3)}
                    <span style="margin-left:6px;font-weight:800;color:#64748B;font-size:0.9rem;">${zStars.earned}/${zStars.max}</span>
                  </div>
                  <span style="font-weight:900;color:${unlocked ? '#1D4ED8' : '#64748B'};">
                    ${unlocked ? (completed ? 'Qayta o‘ynash ➡️' : 'Kirish ➡️') : 'Qulflangan 🔒'}
                  </span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;

      stage.querySelector('#btn-change-profile').addEventListener('click', () => {
        AudioEngine.click();
        this.showOnboarding();
      });

      stage.querySelectorAll('.zone-card').forEach((card) => {
        card.addEventListener('click', () => {
          const zId = Number(card.dataset.zoneId);
          if (!AppState.isZoneUnlocked(zId)) {
            AudioEngine.wrong();
            card.classList.add('wiggle');
            setTimeout(() => card.classList.remove('wiggle'), 400);
            this.showFeedback('Avval oldingi bosqichni tugat! (Yoki O‘qituvchi rejimini yoqing)', 'error');
            return;
          }
          AudioEngine.click();
          const meta = ZONES_META.find((m) => m.id === zId);
          const firstUnfinished = meta.subs.find((s) => !(AppState.data.stars[s.id] > 0)) || meta.subs[0];
          this.openZone(zId, firstUnfinished.id);
        });
      });
    },

    openZone(zoneId, subId) {
      const meta = ZONES_META.find((m) => m.id === zoneId);
      if (!meta) return;
      const mod = meta.module();
      if (!mod) return;

      this.currentView = 'zone';
      this.currentZone = zoneId;
      this.currentSub = subId || meta.subs[0].id;
      this.hintFn = null;
      this.resetHintPulse();
      this.updateHeader();
      this.renderTeacherBar();

      const stage = document.getElementById('main-stage');
      mod.render(stage, this.currentSub, this);
    },

    /* ----------------------------------------------------------------------
       ZONA ICHKI HEADER VA TABLAR
       ---------------------------------------------------------------------- */
    renderZoneHeader(zoneObj, activeSubId, roundIdx, totalRounds) {
      const dots = Array.from({ length: totalRounds }, (_, i) => {
        const cls = i < roundIdx ? 'done' : i === roundIdx ? 'current' : '';
        return `<span class="progress-dot ${cls}"></span>`;
      }).join('');

      return `
        <div class="level-top-bar">
          <div class="level-tabs">
            ${zoneObj.sublevels.map((s) => {
              const done = (AppState.data.stars[s.id] || 0) > 0;
              return `<button type="button" class="level-tab ${s.id === activeSubId ? 'active' : ''} ${done ? 'done' : ''}" data-sub-tab="${s.id}">
                ${done ? '✅' : ''} ${s.title}
              </button>`;
            }).join('')}
          </div>
          <div class="round-progress">
            <span>${roundIdx + 1}/${totalRounds}</span>
            <div class="progress-dots">${dots}</div>
          </div>
        </div>
      `;
    },

    bindZoneTabs(zoneObj, activeSubId) {
      document.querySelectorAll('[data-sub-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetSub = btn.dataset.subTab;
          if (targetSub !== activeSubId) {
            AudioEngine.click();
            this.openZone(zoneObj.id, targetSub);
          }
        });
      });
    },

    /* ----------------------------------------------------------------------
       YORDAM (HINT) VA TESKARI ALOQA (FEEDBACK)
       ---------------------------------------------------------------------- */
    registerHint(fn) {
      this.hintFn = fn;
    },

    pulseHint() {
      const btn = document.getElementById('btn-hint');
      if (btn) btn.classList.add('hint-pulse');
    },

    resetHintPulse() {
      const btn = document.getElementById('btn-hint');
      if (btn) btn.classList.remove('hint-pulse');
    },

    showFeedback(text, type = 'info') {
      const banner = document.getElementById('feedback-banner');
      const robotEl = document.getElementById('feedback-robot');
      const textEl = document.getElementById('feedback-text');

      banner.className = 'feedback-banner ' + type;
      const mood = type === 'success' ? 'celebrate' : type === 'error' ? 'oops' : 'happy';
      robotEl.innerHTML = Icons.robot(mood);
      textEl.textContent = text;
      banner.classList.remove('hidden');

      if (this.feedbackTimer) clearTimeout(this.feedbackTimer);
      this.feedbackTimer = setTimeout(() => {
        banner.classList.add('hidden');
      }, 3400);
    },

    /* ----------------------------------------------------------------------
       BOSQICH YAKUNLASH MODALI + KONFETTI
       ---------------------------------------------------------------------- */
    completeSublevel(subId, stars, nextSubId, currentZoneId, nextZoneId) {
      AppState.setStars(subId, stars);
      this.updateHeader();
      AudioEngine.fanfare();
      this.launchConfetti();

      const overlay = document.getElementById('modal-overlay');
      const card = document.getElementById('modal-card');

      const nextActionLabel = nextSubId
        ? 'Keyingi bosqich ➡️'
        : nextZoneId
          ? `${nextZoneId}-Zonaga o‘tish 🚀`
          : 'Xaritaga qaytish 🏠';

      card.innerHTML = `
        <div style="width:80px;height:80px;margin:0 auto 4px;">${Icons.robot('celebrate')}</div>
        <h2 style="margin:4px 0;color:#15803D;font-size:1.65rem;">Barakalla, ${this.escapeHtml(AppState.data.name)}!</h2>
        <p style="margin:4px 0 8px;font-weight:700;color:#64748B;">${subId}-bosqichni a’lo darajada bajarding!</p>
        <div class="modal-stars">
          ${Icons.star(stars >= 1)}
          ${Icons.star(stars >= 2)}
          ${Icons.star(stars >= 3)}
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" id="modal-replay" type="button">🔄 Qayta</button>
          <button class="btn btn-success" id="modal-next" type="button">${nextActionLabel}</button>
        </div>
      `;

      overlay.classList.remove('hidden');

      card.querySelector('#modal-replay').addEventListener('click', () => {
        overlay.classList.add('hidden');
        this.openZone(currentZoneId, subId);
      });

      card.querySelector('#modal-next').addEventListener('click', () => {
        overlay.classList.add('hidden');
        if (nextSubId) {
          this.openZone(currentZoneId, nextSubId);
        } else if (nextZoneId) {
          const meta = ZONES_META.find((m) => m.id === nextZoneId);
          this.openZone(nextZoneId, meta ? meta.subs[0].id : null);
        } else {
          this.showMap();
        }
      });
    },

    launchConfetti() {
      const canvas = document.getElementById('confetti-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ['#F59E0B', '#22C55E', '#3B82F6', '#EF4444', '#A855F7', '#EC4899'];
      const pieces = Array.from({ length: 85 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 8 + Math.random() * 6,
        h: 6 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 4,
        vy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));

      let frames = 0;
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });
        frames++;
        if (frames < 110) {
          requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      };
      requestAnimationFrame(tick);
    }
  };

  global.App = App;

  document.addEventListener('DOMContentLoaded', () => {
    App.init();
  });
})(window);
