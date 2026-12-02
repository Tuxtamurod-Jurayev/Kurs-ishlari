import { state } from './state.js';
import { db } from './database.js';
import { router } from './router.js';
import { audio } from './audio.js';
import { showToast } from './notifications.js';
import { escapeHtml, formatTime } from './utils/helpers.js';
import { shuffle } from './utils/random.js';
import { calculateTaskScore, calculateStars, getDetectiveRank } from './scoring.js';
import { recordTaskResult, completeWorldSession } from './progress.js';
import { getHelpForStage } from './help-system.js';
import { generateDynamicProblem } from './question-generator.js';
import { SessionTimer } from './timer.js';

// World Modules
import { renderProblemAnalysis } from './modules/problem-analysis.js';
import { renderDataSelection } from './modules/data-selection.js';
import { renderTableMethod } from './modules/table-method.js';
import { renderEquationMethod } from './modules/equation-method.js';
import { renderSolutionMethod } from './modules/solution-method.js';
import { renderAnswerCheck } from './modules/answer-check.js';

// 8 Mini-Games
import { runMysteryNumbers } from './games/mystery-numbers.js';
import { runTableBuilderGame } from './games/table-builder.js';
import { runEquationBuilderGame } from './games/equation-builder.js';
import { runMathMaze } from './games/math-maze.js';
import { runMatchingCards } from './games/matching-cards.js';
import { runFindErrorGame } from './games/find-error.js';
import { runMathRace } from './games/math-race.js';
import { runMysteryTreasure } from './games/mystery-treasure.js';

const screenEl = () => document.getElementById('screen-container');
const modalRoot = () => document.getElementById('modal-root');

const AVATARS = [
  { id: 'detective', label: 'Detektiv', icon: 'fa-user-secret' },
  { id: 'astronaut', label: 'Kosmonavt', icon: 'fa-user-astronaut' },
  { id: 'wizard', label: 'Sehrgar', icon: 'fa-wand-magic-sparkles' },
  { id: 'hero', label: 'Qahramon', icon: 'fa-user' }
];

function getAvatarIcon(id) {
  return AVATARS.find((a) => a.id === id)?.icon || 'fa-user-secret';
}

function getDetectiveSvg() {
  return `
    <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" class="anim-bob">
      <circle cx="130" cy="135" r="105" fill="#EEF2FF"/>
      <!-- Coat -->
      <path d="M68 232 C68 175, 192 175, 192 232 Z" fill="#4361EE"/>
      <path d="M112 182 L130 220 L148 182 Z" fill="#FFFFFF"/>
      <!-- Head -->
      <circle cx="130" cy="122" r="52" fill="#FDE68A"/>
      <!-- Eyes -->
      <circle cx="112" cy="118" r="6" fill="#1F2937"/>
      <circle cx="148" cy="118" r="6" fill="#1F2937"/>
      <circle cx="114" cy="116" r="2" fill="#FFFFFF"/>
      <circle cx="150" cy="116" r="2" fill="#FFFFFF"/>
      <!-- Smile -->
      <path d="M114 140 Q130 154 146 140" fill="none" stroke="#1F2937" stroke-width="4" stroke-linecap="round"/>
      <!-- Detective Hat -->
      <ellipse cx="130" cy="80" rx="68" ry="14" fill="#7950D8"/>
      <path d="M84 78 C86 38, 174 38, 176 78 Z" fill="#5E36B8"/>
      <rect x="86" y="68" width="88" height="8" rx="4" fill="#FFC857"/>
      <!-- Magnifying Glass -->
      <circle cx="192" cy="158" r="26" fill="#DBEAFE" stroke="#FFC857" stroke-width="7"/>
      <line x1="210" y1="176" x2="232" y2="202" stroke="#1F2937" stroke-width="10" stroke-linecap="round"/>
      <text x="192" y="166" font-family="Poppins, sans-serif" font-size="22" font-weight="800" fill="#4361EE" text-anchor="middle">x</text>
    </svg>
  `;
}

export function initBackgroundSymbols() {
  const container = document.getElementById('bg-particles');
  if (!container) return;
  const syms = ['+', '−', '×', '÷', '=', 'x', '?', '12', '20'];
  container.innerHTML = syms.map((s, i) => `
    <span class="bg-symbol" style="left:${(i * 11 + 4) % 92}%;top:${(i * 17 + 8) % 88}%;font-size:${24 + (i % 4) * 12}px;animation-delay:${i * 0.9}s;">${s}</span>
  `).join('');
}

function renderShell({ activeNav, title, bodyHtml, onReady }) {
  const p = state.progress;
  const s = state.settings;
  const totalWorlds = db.worlds.length || 7;
  const unlockedCount = p.unlockedWorlds.length;
  const progressPct = Math.round((unlockedCount / totalWorlds) * 100);

  screenEl().innerHTML = `
    <div class="page-wrapper">
      <header class="top-hud">
        <div class="hud-left">
          <button type="button" class="btn btn-ghost btn-icon" id="hud-back-btn" aria-label="Orqaga">
            <i class="fa-solid fa-arrow-left"></i>
          </button>
          <div class="avatar-chip">
            <div class="avatar-circle"><i class="fa-solid ${getAvatarIcon(s.avatar)}"></i></div>
            <div>
              <div style="font-weight:800;font-size:0.9rem;line-height:1.1;">${escapeHtml(s.nickname)}</div>
              <div style="font-size:0.75rem;color:var(--color-text-muted);font-weight:700;">${getDetectiveRank(p.totalStars)}</div>
            </div>
          </div>
        </div>

        <div class="hud-center">
          <div style="font-weight:800;font-size:0.9rem;">${escapeHtml(title)}</div>
          <div class="progress-track" style="max-width:260px;">
            <div class="progress-fill" style="width:${progressPct}%;"></div>
          </div>
        </div>

        <div class="hud-right">
          <div class="star-counter" title="Yig'ilgan yulduzlar">
            <i class="fa-solid fa-star"></i>
            <span>${p.totalStars}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-icon" id="hud-sound-btn" aria-label="Ovoz">
            <i class="fa-solid ${s.soundEnabled ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>
          </button>
        </div>
      </header>

      <section id="shell-body" style="flex:1;"></section>
    </div>

    <nav class="bottom-nav" aria-label="Asosiy navigatsiya">
      <button type="button" class="bottom-nav-item ${activeNav === 'menu' ? 'active' : ''}" data-nav="menu">
        <i class="fa-solid fa-house"></i><span>Bosh sahifa</span>
      </button>
      <button type="button" class="bottom-nav-item ${activeNav === 'map' ? 'active' : ''}" data-nav="map">
        <i class="fa-solid fa-map"></i><span>Xarita</span>
      </button>
      <button type="button" class="bottom-nav-item ${activeNav === 'practice' ? 'active' : ''}" data-nav="practice">
        <i class="fa-solid fa-puzzle-piece"></i><span>Mashq</span>
      </button>
      <button type="button" class="bottom-nav-item ${activeNav === 'achievements' ? 'active' : ''}" data-nav="achievements">
        <i class="fa-solid fa-trophy"></i><span>Yutuqlar</span>
      </button>
      <button type="button" class="bottom-nav-item ${activeNav === 'settings' ? 'active' : ''}" data-nav="settings">
        <i class="fa-solid fa-gear"></i><span>Sozlamalar</span>
      </button>
    </nav>
  `;

  document.getElementById('shell-body').innerHTML = bodyHtml;

  document.getElementById('hud-back-btn').addEventListener('click', () => {
    audio.playClick();
    router.navigate(activeNav === 'map' ? 'menu' : 'map');
  });

  document.getElementById('hud-sound-btn').addEventListener('click', () => {
    const next = !state.settings.soundEnabled;
    state.updateSettings({ soundEnabled: next });
    audio.soundEnabled = next;
    if (next) audio.playClick();
    document.querySelector('#hud-sound-btn i').className = `fa-solid ${next ? 'fa-volume-high' : 'fa-volume-xmark'}`;
  });

  document.querySelectorAll('.bottom-nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      router.navigate(btn.dataset.nav);
    });
  });

  if (onReady) onReady();
}

export function renderMainMenu() {
  const s = state.settings;
  screenEl().innerHTML = `
    <div class="menu-screen anim-pop">
      <div class="menu-topbar">
        <button type="button" class="btn btn-ghost" id="btn-profile-open">
          <i class="fa-solid ${getAvatarIcon(s.avatar)}"></i>
          <span>${escapeHtml(s.nickname)} (${s.grade}-sinf)</span>
        </button>
        <div style="display:flex;gap:10px;">
          <div class="star-counter"><i class="fa-solid fa-star"></i><span>${state.progress.totalStars}</span></div>
          <button type="button" class="btn btn-ghost btn-icon" id="menu-sound-btn" aria-label="Ovoz">
            <i class="fa-solid ${s.soundEnabled ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>
          </button>
        </div>
      </div>

      <div class="menu-hero">
        <div class="menu-brand-card">
          <div class="menu-logo-badge"><i class="fa-solid fa-magnifying-glass"></i> 1–4-SINF MATEMATIK O‘YINI</div>
          <h1 class="menu-title">MASALALAR DETEKTIVI</h1>
          <p class="menu-subtitle">
            «Matematik shahar»dagi sirli masalalarni jadval va tenglama tuzib yeching!
          </p>

          <div class="menu-buttons-grid">
            <button type="button" class="btn btn-primary btn-play-main anim-pulse" id="btn-start">
              <i class="fa-solid fa-play"></i> O‘yinni boshlash
            </button>
            <button type="button" class="btn btn-secondary" id="btn-continue">
              <i class="fa-solid fa-rotate-right"></i> Davom ettirish
            </button>
            <button type="button" class="btn btn-ghost" id="btn-map">
              <i class="fa-solid fa-map"></i> Mavzular xaritasi
            </button>
            <button type="button" class="btn btn-ghost" id="btn-practice">
              <i class="fa-solid fa-puzzle-piece"></i> Erkin mashq
            </button>
            <button type="button" class="btn btn-ghost" id="btn-achievements">
              <i class="fa-solid fa-trophy"></i> Mening yutuqlarim
            </button>
            <button type="button" class="btn btn-ghost" id="btn-settings" style="grid-column:1 / -1;">
              <i class="fa-solid fa-gear"></i> Sozlamalar
            </button>
          </div>
        </div>

        <div class="menu-character-stage">
          <div class="detective-bubble">
            Salom, <strong>${escapeHtml(s.nickname)}</strong>! Men bilan birga jadval va tenglamalar sirini ochishga tayyormisiz?
          </div>
          <div class="detective-svg-wrap">${getDetectiveSvg()}</div>
        </div>
      </div>

      <div class="menu-footer-note">
        <i class="fa-solid fa-shield-halved"></i> Offline rejimda ham to‘liq ishlaydi • 180+ tekshirilgan masala
      </div>
    </div>
  `;

  document.getElementById('btn-start').addEventListener('click', () => { audio.playClick(); router.navigate('map'); });
  document.getElementById('btn-continue').addEventListener('click', () => {
    audio.playClick();
    router.navigate('world', { worldId: state.settings.lastWorld || 'world-1' });
  });
  document.getElementById('btn-map').addEventListener('click', () => { audio.playClick(); router.navigate('map'); });
  document.getElementById('btn-practice').addEventListener('click', () => { audio.playClick(); router.navigate('practice'); });
  document.getElementById('btn-achievements').addEventListener('click', () => { audio.playClick(); router.navigate('achievements'); });
  document.getElementById('btn-settings').addEventListener('click', () => { audio.playClick(); router.navigate('settings'); });
  document.getElementById('btn-profile-open').addEventListener('click', () => { audio.playClick(); openProfileModal(); });
  document.getElementById('menu-sound-btn').addEventListener('click', () => {
    const next = !state.settings.soundEnabled;
    state.updateSettings({ soundEnabled: next });
    audio.soundEnabled = next;
    renderMainMenu();
  });
}

function openProfileModal() {
  const root = modalRoot();
  let chosenAvatar = state.settings.avatar;
  root.classList.add('open');
  root.setAttribute('aria-hidden', 'false');
  root.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3><i class="fa-solid fa-user"></i> Detektiv profili (ixtiyoriy)</h3>
        <button type="button" class="btn btn-ghost btn-icon" id="modal-close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <label style="font-weight:800;display:block;margin-bottom:6px;">Taxallus:</label>
      <input id="prof-nick" type="text" class="answer-input-lg" style="max-width:100%;font-size:1.1rem;text-align:left;margin-bottom:14px;" value="${escapeHtml(state.settings.nickname)}" maxlength="24">
      <label style="font-weight:800;display:block;margin-bottom:6px;">Sinfingiz:</label>
      <div class="choice-grid" style="margin-bottom:14px;" id="prof-grade-grid">
        ${[1, 2, 3, 4].map((g) => `<button type="button" class="choice-btn ${state.settings.grade === g ? 'selected' : ''}" data-g="${g}">${g}-sinf</button>`).join('')}
      </div>
      <label style="font-weight:800;display:block;">Avatar:</label>
      <div class="avatar-picker-grid">
        ${AVATARS.map((a) => `
          <button type="button" class="avatar-option ${a.id === chosenAvatar ? 'selected' : ''}" data-av="${a.id}">
            <i class="fa-solid ${a.icon}" style="font-size:1.5rem;"></i>
            <span>${a.label}</span>
          </button>
        `).join('')}
      </div>
      <button type="button" id="prof-save" class="btn btn-primary" style="width:100%;">
        <i class="fa-solid fa-check"></i> Saqlash
      </button>
    </div>
  `;

  let chosenGrade = state.settings.grade;
  root.querySelector('#modal-close').addEventListener('click', () => root.classList.remove('open'));
  root.querySelectorAll('#prof-grade-grid .choice-btn').forEach((b) => {
    b.addEventListener('click', () => {
      root.querySelectorAll('#prof-grade-grid .choice-btn').forEach((x) => x.classList.remove('selected'));
      b.classList.add('selected');
      chosenGrade = Number(b.dataset.g);
    });
  });
  root.querySelectorAll('.avatar-option').forEach((b) => {
    b.addEventListener('click', () => {
      root.querySelectorAll('.avatar-option').forEach((x) => x.classList.remove('selected'));
      b.classList.add('selected');
      chosenAvatar = b.dataset.av;
    });
  });
  root.querySelector('#prof-save').addEventListener('click', () => {
    const nick = root.querySelector('#prof-nick').value.trim() || 'Yosh Detektiv';
    state.updateSettings({ nickname: nick, avatar: chosenAvatar, grade: chosenGrade });
    root.classList.remove('open');
    showToast('Profil yangilandi!', 'success');
    renderMainMenu();
  });
}

export function renderWorldMap() {
  const p = state.progress;
  const html = `
    <div class="world-map-header">
      <div>
        <h2><i class="fa-solid fa-map"></i> Matematik shahar xaritasi</h2>
        <p style="color:var(--color-text-muted);font-weight:600;">Har bir hududni ochib, Bosh Detektiv unvoniga erishing!</p>
      </div>
      <span class="badge badge-primary"><i class="fa-solid fa-graduation-cap"></i> Tanlangan sinf: ${state.settings.grade}-sinf</span>
    </div>

    <div class="world-grid">
      ${db.worlds.map((w) => {
        const unlocked = p.unlockedWorlds.includes(w.id);
        const st = p.worldStats[w.id] || { stars: 0, completed: 0 };
        return `
          <article class="world-card ${unlocked ? 'anim-pop' : 'locked'}">
            <div class="world-card-banner" style="background:${w.gradient};">
              <span class="world-number">${w.order}-HUDUD</span>
              <i class="${w.icon} world-building-icon"></i>
            </div>
            <h3 class="world-card-title">${escapeHtml(w.name)}</h3>
            <p class="world-card-desc">${escapeHtml(w.description)}</p>
            <div class="world-card-stats">
              <span class="world-stars">
                ${[1, 2, 3].map((n) => `<i class="fa-${n <= st.stars ? 'solid' : 'regular'} fa-star"></i>`).join('')}
              </span>
              <span>${w.taskCount} ta topshiriq</span>
            </div>
            <button type="button" class="btn ${unlocked ? 'btn-primary' : 'btn-ghost'} world-enter-btn" data-wid="${w.id}" ${unlocked ? '' : 'disabled'}>
              <i class="fa-solid ${unlocked ? 'fa-play' : 'fa-lock'}"></i>
              <span>${unlocked ? 'Hududga kirish' : 'Oldingi hududni tugating'}</span>
            </button>
          </article>
        `;
      }).join('')}
    </div>
  `;

  renderShell({
    activeNav: 'map',
    title: 'Matematik shahar xaritasi',
    bodyHtml: html,
    onReady: () => {
      document.querySelectorAll('.world-enter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          audio.playClick();
          router.navigate('world', { worldId: btn.dataset.wid });
        });
      });
    }
  });
}

export function renderWorldGameplay({ worldId }) {
  const world = db.worlds.find((w) => w.id === worldId) || db.worlds[0];
  state.updateSettings({ lastWorld: world.id });

  const gradeProblems = db.getProblemsByFilter({ grade: state.settings.grade });
  const pool = shuffle(gradeProblems.length ? gradeProblems : db.problems);
  const totalTasks = world.taskCount;
  const tasks = Array.from({ length: totalTasks }, (_, i) => pool[i % pool.length]);

  let currentIdx = 0;
  let attempts = 0;
  let helpStage = 0;
  let correctCount = 0;
  let sessionScore = 0;
  let taskSolved = false;
  const timer = new SessionTimer((sec) => {
    const tEl = document.getElementById('gp-timer');
    if (tEl) tEl.textContent = formatTime(sec);
  });
  timer.start();

  const html = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="badge badge-primary" style="background:${world.color};color:#fff;">
          <i class="${world.icon}"></i> ${escapeHtml(world.name)}
        </span>
        <span class="badge badge-warning" id="gp-step-badge">1 / ${totalTasks}</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="badge badge-primary"><i class="fa-solid fa-clock"></i> <span id="gp-timer">00:00</span></span>
        <span class="badge badge-success"><i class="fa-solid fa-star"></i> Ball: <span id="gp-score">0</span></span>
      </div>
    </div>

    <div id="gp-help-area" style="margin-bottom:14px;"></div>
    <div id="gp-stage-container"></div>

    <div class="gameplay-controls">
      <div class="controls-group">
        <button type="button" class="btn btn-warning" id="gp-help-btn">
          <i class="fa-solid fa-lightbulb"></i> Yordam (1/3)
        </button>
      </div>
      <div class="controls-group">
        <button type="button" class="btn btn-primary" id="gp-next-btn" disabled>
          <span>Keyingi bosqich</span> <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `;

  renderShell({
    activeNav: 'map',
    title: world.name,
    bodyHtml: html,
    onReady: () => {
      const stageContainer = document.getElementById('gp-stage-container');
      const helpArea = document.getElementById('gp-help-area');
      const helpBtn = document.getElementById('gp-help-btn');
      const nextBtn = document.getElementById('gp-next-btn');

      function renderCurrentTask() {
        attempts = 0;
        helpStage = 0;
        taskSolved = false;
        helpArea.innerHTML = '';
        helpBtn.innerHTML = `<i class="fa-solid fa-lightbulb"></i> Yordam (1/3)`;
        helpBtn.disabled = false;
        nextBtn.disabled = true;
        document.getElementById('gp-step-badge').textContent = `${currentIdx + 1} / ${totalTasks}`;

        const prob = tasks[currentIdx];
        let mod = world.module;
        if (mod === 'final-exam') {
          const examMods = ['problem-analysis', 'data-selection', 'table-method', 'equation-method', 'solution-method', 'answer-check'];
          mod = examMods[currentIdx % examMods.length];
        }

        const onSolved = async ({ method }) => {
          if (taskSolved) return;
          taskSolved = true;
          audio.playCorrect();
          correctCount++;
          const earned = calculateTaskScore(true, attempts + 1, 100);
          sessionScore += earned;
          document.getElementById('gp-score').textContent = String(sessionScore);
          nextBtn.disabled = false;
          await recordTaskResult({ worldId: world.id, topic: prob.topic, method, isCorrect: true, scoreEarned: earned });
        };

        const onWrong = async () => {
          attempts++;
          audio.playWrong();
          await recordTaskResult({ worldId: world.id, topic: prob.topic, method: mod, isCorrect: false, scoreEarned: 0 });
        };

        if (mod === 'problem-analysis') {
          renderProblemAnalysis({ problem: prob, container: stageContainer, onSolved, onWrong });
        } else if (mod === 'data-selection') {
          renderDataSelection({ problem: prob, container: stageContainer, onSolved, onWrong });
        } else if (mod === 'table-method') {
          renderTableMethod({ problem: prob, tablesData: db.tables, container: stageContainer, onSolved, onWrong });
        } else if (mod === 'equation-method') {
          renderEquationMethod({ problem: prob, container: stageContainer, onSolved, onWrong });
        } else if (mod === 'solution-method') {
          renderSolutionMethod({ problem: prob, tablesData: db.tables, container: stageContainer, onSolved, onWrong });
        } else if (mod === 'answer-check') {
          const errList = db.equations.errorCases || [];
          const errCase = errList[currentIdx % errList.length];
          renderAnswerCheck({ errorCase: errCase, container: stageContainer, onSolved, onWrong });
        }
      }

      helpBtn.addEventListener('click', () => {
        audio.playClick();
        if (helpStage < 3) helpStage++;
        const prob = tasks[currentIdx];
        const info = getHelpForStage(prob, helpStage, db.hints);
        helpArea.innerHTML = `
          <div class="help-box anim-pop">
            <div class="help-stage-label"><i class="fa-solid fa-lightbulb"></i> ${escapeHtml(info.title)}</div>
            <div style="font-weight:700;">${escapeHtml(info.text)}</div>
          </div>
        `;
        helpBtn.innerHTML = helpStage < 3
          ? `<i class="fa-solid fa-lightbulb"></i> Yordam (${helpStage + 1}/3)`
          : `<i class="fa-solid fa-lightbulb"></i> Barcha yordam ko‘rsatildi`;
        if (helpStage >= 3) helpBtn.disabled = true;
      });

      nextBtn.addEventListener('click', async () => {
        audio.playClick();
        currentIdx++;
        if (currentIdx < totalTasks) {
          renderCurrentTask();
        } else {
          timer.stop();
          const summary = await completeWorldSession(world.id, {
            correctCount,
            totalCount: totalTasks,
            scoreEarned: sessionScore,
            elapsedSeconds: timer.getElapsed()
          });
          renderWorldResults({ world, correctCount, totalTasks, sessionScore, elapsed: timer.getElapsed(), summary });
        }
      });

      renderCurrentTask();
    }
  });
}

function renderWorldResults({ world, correctCount, totalTasks, sessionScore, elapsed, summary }) {
  const { percent, stars } = summary;
  const html = `
    <div class="results-hero anim-pop">
      <h2><i class="fa-solid fa-flag-checkered"></i> ${escapeHtml(world.name)} yakunlandi!</h2>
      <div class="stars-showcase">
        ${[1, 2, 3].map((n) => `<i class="fa-solid fa-star ${n <= stars ? 'star-earned anim-star' : 'star-empty'}"></i>`).join('')}
      </div>
      <p style="font-weight:700;font-size:1.1rem;">
        ${percent >= 50 ? 'Tabriklaymiz! Keyingi hudud ochildi.' : '50% dan yuqori natija uchun qayta mashq qilib ko‘ring!'}
      </p>
    </div>

    <div class="stats-grid">
      <div class="stat-card"><span class="stat-value">${correctCount}/${totalTasks}</span><span class="stat-label">To‘g‘ri javoblar</span></div>
      <div class="stat-card"><span class="stat-value">${percent}%</span><span class="stat-label">Aniqlik</span></div>
      <div class="stat-card"><span class="stat-value">${sessionScore}</span><span class="stat-label">Yig‘ilgan ball</span></div>
      <div class="stat-card"><span class="stat-value">${formatTime(elapsed)}</span><span class="stat-label">Sarflangan vaqt</span></div>
    </div>

    <div class="controls-group" style="justify-content:center;">
      <button type="button" class="btn btn-ghost" id="res-retry"><i class="fa-solid fa-rotate-right"></i> Qayta o‘ynash</button>
      <button type="button" class="btn btn-primary" id="res-map"><i class="fa-solid fa-map"></i> Xaritaga qaytish</button>
    </div>
  `;

  renderShell({
    activeNav: 'map',
    title: 'Natijalar',
    bodyHtml: html,
    onReady: () => {
      document.getElementById('res-retry').addEventListener('click', () => router.navigate('world', { worldId: world.id }));
      document.getElementById('res-map').addEventListener('click', () => router.navigate('map'));
    }
  });
}

export function renderFreePractice() {
  const miniGames = [
    { id: 'mystery-numbers', title: 'Sirli raqamlar', desc: 'Masaladagi haqiqiy sonlarni ajrating', icon: 'fa-hashtag', color: '#4361EE' },
    { id: 'table-builder', title: 'Jadvalni to‘ldir', desc: 'Jadval kataklarini tezkor to‘ldiring', icon: 'fa-table-cells-large', color: '#10B981' },
    { id: 'equation-builder', title: 'Tenglama quruvchi', desc: 'Bloklardan to‘g‘ri tenglama tuzing', icon: 'fa-equals', color: '#7950D8' },
    { id: 'math-maze', title: 'Masalalar labirinti', desc: 'To‘g‘ri javoblar bilan chiqish yo‘lini toping', icon: 'fa-route', color: '#0EA5E9' },
    { id: 'matching-cards', title: 'Juftini top', desc: 'Masala va tenglamani o‘zaro moslang', icon: 'fa-clone', color: '#F59E0B' },
    { id: 'find-error', title: 'Xatoni aniqlang', desc: 'Yechimdagi yashirin xatoni toping', icon: 'fa-bug', color: '#EF476F' },
    { id: 'math-race', title: 'Matematik poyga', desc: 'Aniq javoblar bilan marraga yeting', icon: 'fa-car-side', color: '#6366F1' },
    { id: 'mystery-treasure', title: 'Sirli xazina', desc: '4 ta qulfni ochib xazinaga ega bo‘ling', icon: 'fa-gem', color: '#EAB308' }
  ];

  const html = `
    <div style="margin-bottom:18px;">
      <h2><i class="fa-solid fa-puzzle-piece"></i> Erkin mashq va Mini-o‘yinlar</h2>
      <p style="color:var(--color-text-muted);font-weight:600;">Sinf bo‘yicha dinamik masalalar yoki 8 ta interaktiv mini-o‘yindan birini tanlang.</p>
    </div>

    <div class="card" style="margin-bottom:20px;">
      <h3 style="margin-bottom:10px;"><i class="fa-solid fa-wand-magic-sparkles"></i> Dinamik masala generatori (${state.settings.grade}-sinf)</h3>
      <div class="controls-group">
        <button type="button" class="btn btn-primary" id="gen-table-btn"><i class="fa-solid fa-table-cells-large"></i> Jadval bilan mashq</button>
        <button type="button" class="btn btn-secondary" id="gen-eq-btn"><i class="fa-solid fa-equals"></i> Tenglama bilan mashq</button>
      </div>
      <div id="gen-play-area" style="margin-top:16px;"></div>
    </div>

    <h3 style="margin-bottom:12px;"><i class="fa-solid fa-gamepad"></i> 8 ta mini-o‘yin</h3>
    <div class="minigame-grid">
      ${miniGames.map((g) => `
        <article class="minigame-card">
          <div class="minigame-icon" style="background:${g.color};"><i class="fa-solid ${g.icon}"></i></div>
          <h4>${escapeHtml(g.title)}</h4>
          <p style="font-size:0.9rem;color:var(--color-text-muted);flex:1;">${escapeHtml(g.desc)}</p>
          <button type="button" class="btn btn-primary mg-launch-btn" data-mg="${g.id}">
            <i class="fa-solid fa-play"></i> O‘ynash
          </button>
        </article>
      `).join('')}
    </div>
  `;

  renderShell({
    activeNav: 'practice',
    title: 'Erkin mashq',
    bodyHtml: html,
    onReady: () => {
      const genArea = document.getElementById('gen-play-area');
      document.getElementById('gen-table-btn').addEventListener('click', () => {
        const prob = generateDynamicProblem(state.settings.grade);
        renderTableMethod({
          problem: prob,
          tablesData: db.tables,
          container: genArea,
          onSolved: () => audio.playCorrect(),
          onWrong: () => audio.playWrong()
        });
      });
      document.getElementById('gen-eq-btn').addEventListener('click', () => {
        const prob = generateDynamicProblem(state.settings.grade);
        renderEquationMethod({
          problem: prob,
          container: genArea,
          onSolved: () => audio.playCorrect(),
          onWrong: () => audio.playWrong()
        });
      });
      document.querySelectorAll('.mg-launch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          audio.playClick();
          router.navigate('minigame', { gameId: btn.dataset.mg });
        });
      });
    }
  });
}

export function renderMiniGame({ gameId }) {
  const gradePool = db.getProblemsByFilter({ grade: state.settings.grade });
  const probs = gradePool.length ? gradePool : db.problems;

  renderShell({
    activeNav: 'practice',
    title: 'Mini-o‘yin',
    bodyHtml: `<div id="mg-stage"></div>`,
    onReady: () => {
      const stage = document.getElementById('mg-stage');
      const onFinish = ({ title, score, maxScore }) => {
        audio.playReward();
        stage.innerHTML = `
          <div class="results-hero anim-pop">
            <h2><i class="fa-solid fa-trophy"></i> ${escapeHtml(title)} yakunlandi!</h2>
            <p style="font-size:1.4rem;font-weight:800;color:var(--color-primary);margin:12px 0;">
              Natija: ${score} / ${maxScore} ball
            </p>
            <div class="controls-group" style="justify-content:center;">
              <button type="button" class="btn btn-primary" id="mg-back"><i class="fa-solid fa-arrow-left"></i> Mini-o‘yinlarga qaytish</button>
            </div>
          </div>
        `;
        document.getElementById('mg-back').addEventListener('click', () => router.navigate('practice'));
      };

      const map = {
        'mystery-numbers': () => runMysteryNumbers({ problems: probs, container: stage, onFinish }),
        'table-builder': () => runTableBuilderGame({ problems: probs, tablesData: db.tables, container: stage, onFinish }),
        'equation-builder': () => runEquationBuilderGame({ problems: probs, container: stage, onFinish }),
        'math-maze': () => runMathMaze({ problems: probs, container: stage, onFinish }),
        'matching-cards': () => runMatchingCards({ problems: probs, container: stage, onFinish }),
        'find-error': () => runFindErrorGame({ errorCases: db.equations.errorCases || [], container: stage, onFinish }),
        'math-race': () => runMathRace({ problems: probs, container: stage, onFinish }),
        'mystery-treasure': () => runMysteryTreasure({ problems: probs, container: stage, onFinish })
      };
      (map[gameId] || map['mystery-numbers'])();
    }
  });
}

export function renderAchievements() {
  const p = state.progress;
  const weakTopics = Object.entries(p.topicErrors).sort((a, b) => b[1] - a[1]);

  const html = `
    <h2 style="margin-bottom:14px;"><i class="fa-solid fa-trophy"></i> Mening yutuqlarim</h2>
    <div class="stats-grid">
      <div class="stat-card"><span class="stat-value">${p.solvedCount}</span><span class="stat-label">Yechilgan masalalar</span></div>
      <div class="stat-card"><span class="stat-value">${p.tablesSolved}</span><span class="stat-label">Tuzilgan jadvallar</span></div>
      <div class="stat-card"><span class="stat-value">${p.equationsSolved}</span><span class="stat-label">Yechilgan tenglamalar</span></div>
      <div class="stat-card"><span class="stat-value">${p.bestStreak}</span><span class="stat-label">Eng yaxshi seriya</span></div>
    </div>

    ${weakTopics.length ? `
      <div class="card" style="margin-bottom:18px;border-color:var(--color-warning);">
        <h3 style="margin-bottom:6px;"><i class="fa-solid fa-lightbulb"></i> Tavsiya etilgan mashq</h3>
        <p style="color:var(--color-text-muted);font-weight:600;margin-bottom:10px;">
          Oxirgi xatolar asosida «${escapeHtml(weakTopics[0][0])}» mavzusida qo‘shimcha mashq qilishni tavsiya qilamiz.
        </p>
        <button type="button" class="btn btn-warning" id="ach-practice-btn"><i class="fa-solid fa-play"></i> Mashq qilish</button>
      </div>
    ` : ''}

    <h3 style="margin-bottom:12px;">Maxsus mukofotlar</h3>
    <div class="badges-grid">
      ${db.rewards.map((r) => {
        const unlocked = p.unlockedBadges.includes(r.id);
        return `
          <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon"><i class="${r.icon}"></i></div>
            <div>
              <div style="font-weight:800;">${escapeHtml(r.title)}</div>
              <div style="font-size:0.85rem;color:var(--color-text-muted);">${escapeHtml(r.description)}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  renderShell({
    activeNav: 'achievements',
    title: 'Mening yutuqlarim',
    bodyHtml: html,
    onReady: () => {
      const btn = document.getElementById('ach-practice-btn');
      if (btn) btn.addEventListener('click', () => router.navigate('practice'));
    }
  });
}

export function renderSettings() {
  const s = state.settings;
  const html = `
    <h2 style="margin-bottom:16px;"><i class="fa-solid fa-gear"></i> Sozlamalar</h2>
    <div class="card" style="max-width:620px;display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div><strong>Ovoz effektlari</strong><div style="font-size:0.85rem;color:var(--color-text-muted);">Tugma va javob tovushlari</div></div>
        <button type="button" class="btn ${s.soundEnabled ? 'btn-success' : 'btn-ghost'}" id="set-sound">${s.soundEnabled ? 'Yoqilgan' : 'O‘chirilgan'}</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div><strong>Fon musiqasi</strong><div style="font-size:0.85rem;color:var(--color-text-muted);">Yengil o‘yin musiqasi</div></div>
        <button type="button" class="btn ${s.musicEnabled ? 'btn-success' : 'btn-ghost'}" id="set-music">${s.musicEnabled ? 'Yoqilgan' : 'O‘chirilgan'}</button>
      </div>
      <div>
        <strong style="display:block;margin-bottom:8px;">Sinf darajasi:</strong>
        <div class="choice-grid" id="set-grade-grid">
          ${[1, 2, 3, 4].map((g) => `<button type="button" class="choice-btn ${s.grade === g ? 'selected' : ''}" data-g="${g}">${g}-sinf</button>`).join('')}
        </div>
      </div>
      <hr style="border:none;border-top:1px solid var(--color-border);">
      <button type="button" class="btn btn-danger" id="set-reset"><i class="fa-solid fa-trash"></i> Progressni tozalash</button>
    </div>
  `;

  renderShell({
    activeNav: 'settings',
    title: 'Sozlamalar',
    bodyHtml: html,
    onReady: () => {
      document.getElementById('set-sound').addEventListener('click', () => {
        const next = !state.settings.soundEnabled;
        state.updateSettings({ soundEnabled: next });
        audio.soundEnabled = next;
        renderSettings();
      });
      document.getElementById('set-music').addEventListener('click', () => {
        const next = !state.settings.musicEnabled;
        state.updateSettings({ musicEnabled: next });
        audio.musicEnabled = next;
        if (next) audio.startMusic();
        else audio.stopMusic();
        renderSettings();
      });
      document.querySelectorAll('#set-grade-grid .choice-btn').forEach((b) => {
        b.addEventListener('click', () => {
          state.updateSettings({ grade: Number(b.dataset.g) });
          showToast(`${b.dataset.g}-sinf tanlandi`, 'success');
          renderSettings();
        });
      });
      document.getElementById('set-reset').addEventListener('click', async () => {
        await state.resetProgress();
        showToast('Barcha natijalar tozalandi.', 'info');
        renderSettings();
      });
    }
  });
}
