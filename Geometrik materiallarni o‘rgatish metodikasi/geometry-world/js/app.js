/**
 * Geometrik olam — Asosiy ilova orkestratori
 */

import { getState, setState, subscribe, updateSettings, initProgressStore, createInitialProgress, persistProgress } from './state.js';
import { registerRoute, navigate } from './router.js';
import { renderGameplayView } from './game-engine.js';
import { applyMotionPreference, openModal, showToast } from './accessibility.js';
import { playClick } from './audio.js';
import { clearAllDatabase } from './database.js';
import { resetSettings } from './storage.js';

import * as gShapeMatching from '../games/shape-matching.js';
import * as gTangram from '../games/tangram.js';
import * as gShapeDrawing from '../games/shape-drawing.js';
import * as gShapeSorting from '../games/shape-sorting.js';
import * as gAngleHunter from '../games/angle-hunter.js';
import * as gRulerMaster from '../games/ruler-master.js';
import * as gPerimeterArea from '../games/perimeter-area.js';
import * as g3dConstructor from '../games/3d-constructor.js';
import * as gGeometryMaze from '../games/geometry-maze.js';
import * as gGeometryRace from '../games/geometry-race.js';

export const MINI_GAMES = [
  { id: 'shape-matching', title: 'Shakllarni juftlashtir', desc: 'Shakl va uning nomini tezkor moslashtiring.', icon: 'fa-clone', color: '#4361EE', mod: gShapeMatching },
  { id: 'tangram', title: 'Tangram ustasi', desc: 'Geometrik qismlarni aylantirib yangi shakl yig‘ing.', icon: 'fa-puzzle-piece', color: '#7950D8', mod: gTangram },
  { id: 'shape-drawing', title: 'Shakl chizuvchi', desc: 'Katakli maydonda shartga mos shakl chizing.', icon: 'fa-pen-ruler', color: '#22C55E', mod: gShapeDrawing },
  { id: 'shape-sorting', title: 'Shakllarni saralash', desc: 'Shakllarni tomonlari soniga qarab guruhlang.', icon: 'fa-layer-group', color: '#F59E0B', mod: gShapeSorting },
  { id: 'angle-hunter', title: 'Burchak ovchisi', desc: 'O‘tkir, to‘g‘ri va o‘tmas burchaklarni aniqlang.', icon: 'fa-compass-drafting', color: '#EF476F', mod: gAngleHunter },
  { id: 'ruler-master', title: 'O‘lchov ustasi', desc: 'Chizg‘ich bilan kesmalarning uzunligini o‘lchang.', icon: 'fa-ruler', color: '#EC4899', mod: gRulerMaster },
  { id: 'perimeter-area', title: 'Perimetr va yuza siri', desc: 'Berilgan P va S qiymatlariga mos shakl quring.', icon: 'fa-calculator', color: '#10B981', mod: gPerimeterArea },
  { id: '3d-constructor', title: '3D konstruktor', desc: 'Yoq, qirra va uchlarga ko‘ra fazoviy shakl yig‘ing.', icon: 'fa-cubes', color: '#0EA5E9', mod: g3dConstructor },
  { id: 'geometry-maze', title: 'Geometrik labirint', desc: 'Geometrik savollarni yechib chiqishga yeting.', icon: 'fa-route', color: '#8B5CF6', mod: gGeometryMaze },
  { id: 'geometry-race', title: 'Geometriya poygasi', desc: 'Tezkor savollar bilan marra chizig‘iga shoshiling!', icon: 'fa-flag-checkered', color: '#F59E0B', mod: gGeometryRace },
];

function renderHome(container, state) {
  const { progress, worlds } = state;
  const totalStars = Object.values(progress.worldStats || {}).reduce((acc, w) => acc + (w.stars || 0), 0);
  const unlockedCount = (progress.unlockedWorlds || ['world_1']).length;

  container.innerHTML = `
    <section class="hero-card anim-fade-in">
      <div class="hero-content">
        <span class="badge badge-yellow" style="margin-bottom:10px">1–4-sinf interaktiv geometriya</span>
        <h1>Geometrik olamga sayohat qiling!</h1>
        <p>Shakllarni chizing, o‘lchang, aylantiring va 9 ta hudud hamda 10 ta qiziqarli mini-o‘yin orqali haqiqiy Geometriya chempioniga aylaning.</p>
        <div class="hero-actions">
          <button type="button" class="btn btn-warning" id="home-start-btn">
            <i class="fa-solid fa-play" aria-hidden="true"></i> O‘yinni boshlash
          </button>
          <button type="button" class="btn btn-secondary" data-route="world-map">
            <i class="fa-solid fa-map" aria-hidden="true"></i> O‘yin xaritasi
          </button>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-mascot" aria-hidden="true">
          <svg viewBox="0 0 120 120" width="108" height="108">
            <polygon points="60,12 104,96 16,96" fill="#FFC857" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="48" cy="64" r="6" fill="#1F2937"/>
            <circle cx="72" cy="64" r="6" fill="#1F2937"/>
            <path d="M 48 78 Q 60 88 72 78" fill="none" stroke="#1F2937" stroke-width="4" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="badge badge-blue">Qahramon: Bilimdon Uchburchak</span>
      </div>
    </section>

    <section class="hero-stats">
      <div class="hero-stat-card">
        <div class="hero-stat-icon" style="background:var(--color-yellow-soft);color:var(--color-orange)">
          <i class="fa-solid fa-star" aria-hidden="true"></i>
        </div>
        <div>
          <div class="hero-stat-value">${progress.totalScore}</div>
          <div class="hero-stat-label">Umumiy ball</div>
        </div>
      </div>
      <div class="hero-stat-card">
        <div class="hero-stat-icon" style="background:var(--color-blue-soft);color:var(--color-blue)">
          <i class="fa-solid fa-map" aria-hidden="true"></i>
        </div>
        <div>
          <div class="hero-stat-value">${unlockedCount} / ${worlds.length || 9}</div>
          <div class="hero-stat-label">Ochilgan hudud</div>
        </div>
      </div>
      <div class="hero-stat-card">
        <div class="hero-stat-icon" style="background:var(--color-green-soft);color:var(--color-green)">
          <i class="fa-solid fa-trophy" aria-hidden="true"></i>
        </div>
        <div>
          <div class="hero-stat-value">${totalStars}</div>
          <div class="hero-stat-label">Olingan yulduz</div>
        </div>
      </div>
    </section>

    <section class="quick-menu-grid">
      <button type="button" class="quick-card" data-route="mini-games">
        <span class="quick-card-icon" style="background:var(--color-purple)">
          <i class="fa-solid fa-shapes" aria-hidden="true"></i>
        </span>
        <div>
          <h3>Mini-o‘yinlar (10 ta)</h3>
          <p>Tangram, labirint, poyga, chizg‘ich va boshqa o‘yinlar</p>
        </div>
      </button>
      <button type="button" class="quick-card" data-route="achievements">
        <span class="quick-card-icon" style="background:var(--color-orange)">
          <i class="fa-solid fa-medal" aria-hidden="true"></i>
        </span>
        <div>
          <h3>Mening yutuqlarim</h3>
          <p>Ballar, medallar va qayta ishlash kerak bo‘lgan mavzular</p>
        </div>
      </button>
    </section>
  `;

  container.querySelector('#home-start-btn')?.addEventListener('click', () => {
    playClick();
    navigate('gameplay', { worldId: state.settings.lastWorldId || 'world_1' });
  });
}

function renderWorldMap(container, state) {
  const unlocked = new Set(state.progress.unlockedWorlds || ['world_1']);
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">O‘yin xaritasi — 9 ta hudud</h1>
        <p class="page-subtitle">Har bir hududni kamida 1 yulduz bilan yakunlab, keyingi hududni oching.</p>
      </div>
    </div>
    <div class="world-map-grid">
      ${state.worlds.map((w) => {
        const isOpen = unlocked.has(w.id);
        const stat = state.progress.worldStats?.[w.id] || { stars: 0, bestPercent: 0 };
        return `
          <article class="world-card ${isOpen ? '' : 'is-locked'}" style="--zone-accent:${w.color}">
            <div class="world-card-top">
              <div style="display:flex;gap:12px;align-items:center">
                <div class="world-icon"><i class="fa-solid ${w.icon}" aria-hidden="true"></i></div>
                <div>
                  <div class="world-number">${w.number}-hudud • ${w.gradeRange[0]}–${w.gradeRange[1]}-sinf</div>
                  <h3>${w.title}</h3>
                </div>
              </div>
              ${!isOpen ? '<span class="badge badge-red"><i class="fa-solid fa-lock"></i> Yopiq</span>' : ''}
            </div>
            <p class="world-desc">${w.description}</p>
            <div class="progress-track"><div class="progress-fill" style="width:${stat.bestPercent}%"></div></div>
            <div class="world-footer">
              <div class="world-stars" aria-label="Yulduzlar: ${stat.stars} / 3">
                ${[1, 2, 3].map((i) => `<i class="fa-${i <= stat.stars ? 'solid' : 'regular'} fa-star"></i>`).join('')}
              </div>
              <button type="button" class="btn ${isOpen ? 'btn-primary' : 'btn-secondary'} btn-sm" data-play-world="${w.id}" ${isOpen ? '' : 'disabled'}>
                <i class="fa-solid fa-play" aria-hidden="true"></i> ${stat.attempts > 0 ? 'Davom etish' : 'Boshlash'}
              </button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-play-world]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      updateSettings({ lastWorldId: btn.dataset.playWorld });
      navigate('gameplay', { worldId: btn.dataset.playWorld });
    });
  });
}

function renderMiniGamesList(container, state) {
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Mini-o‘yinlar tizimi (10 ta)</h1>
        <p class="page-subtitle">Har bir o‘yinda qoidalar, taymer, ball va qayta o‘ynash imkoniyati mavjud.</p>
      </div>
    </div>
    <div class="minigames-grid">
      ${MINI_GAMES.map((g) => {
        const best = state.progress.miniGameScores?.[g.id] || 0;
        return `
          <article class="minigame-card">
            <div class="minigame-head">
              <div class="minigame-icon" style="background:${g.color}">
                <i class="fa-solid ${g.icon}" aria-hidden="true"></i>
              </div>
              <div>
                <h3>${g.title}</h3>
                <span class="badge badge-yellow">Rekord: ${best} ball</span>
              </div>
            </div>
            <p class="world-desc">${g.desc}</p>
            <button type="button" class="btn btn-primary btn-sm" data-start-mg="${g.id}">
              <i class="fa-solid fa-play" aria-hidden="true"></i> O‘ynash
            </button>
          </article>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-start-mg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      navigate('play-minigame', { miniGameId: btn.dataset.startMg });
    });
  });
}

function renderMiniGameRunner(container, state) {
  const game = MINI_GAMES.find((g) => g.id === state.activeMiniGameId) || MINI_GAMES[0];
  game.mod.startMiniGame(container);
}

function renderAchievements(container, state) {
  const p = state.progress;
  const totalStars = Object.values(p.worldStats || {}).reduce((acc, w) => acc + (w.stars || 0), 0);
  const weakList = Object.entries(p.weakTopics || {});

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Mening yutuqlarim</h1>
        <p class="page-subtitle">Natijalar faqat shu qurilmada saqlanadi (ro‘yxatdan o‘tish talab qilinmaydi).</p>
      </div>
    </div>
    <div class="summary-stats-grid">
      <div class="summary-box"><strong>${p.totalScore}</strong><span>Jami ball</span></div>
      <div class="summary-box"><strong>${p.completedTasks}</strong><span>Bajarilgan topshiriq</span></div>
      <div class="summary-box"><strong>${p.correctAnswers} / ${p.wrongAnswers}</strong><span>To‘g‘ri / Xato</span></div>
      <div class="summary-box"><strong>${totalStars}</strong><span>Yulduzlar</span></div>
    </div>

    <h2 style="margin-bottom:12px">Mukofotlar</h2>
    <div class="rewards-grid" style="margin-bottom:24px">
      ${state.rewards.map((r) => {
        const unlocked = (p.unlockedRewards || []).includes(r.id);
        return `
          <div class="reward-card ${unlocked ? 'is-unlocked' : 'is-locked'}">
            <div class="reward-medal"><i class="fa-solid ${r.icon}" aria-hidden="true"></i></div>
            <div>
              <h3>${r.title}</h3>
              <p class="page-subtitle">${r.description}</p>
              <span class="badge ${unlocked ? 'badge-green' : 'badge-blue'}" style="margin-top:6px">
                ${unlocked ? 'Ochilgan' : 'Qulflangan'}
              </span>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="card">
      <h3 style="margin-bottom:8px">Qayta ishlash tavsiya etiladigan mavzular</h3>
      ${weakList.length ? `
        <div class="chip-group">
          ${weakList.map(([topic, count]) => `<span class="badge badge-red">${topic} (${count} xato)</span>`).join('')}
        </div>
      ` : '<p class="page-subtitle">Hozircha muammoli mavzular yo‘q — ajoyib natija!</p>'}
    </div>
  `;
}

function renderSettings(container, state) {
  const s = state.settings;
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Sozlamalar</h1>
        <p class="page-subtitle">Ovoz, sinf darajasi va animatsiya sozlamalari avtomatik saqlanadi.</p>
      </div>
    </div>
    <div class="card" style="display:flex;flex-direction:column;gap:20px;max-width:620px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><strong>Ovoz effektlari</strong><p class="page-subtitle">Tugma va javob tovushlari</p></div>
        <button type="button" class="btn ${s.soundEnabled ? 'btn-success' : 'btn-secondary'} btn-sm" id="set-sound">
          ${s.soundEnabled ? 'Yoqilgan' : 'O‘chirilgan'}
        </button>
      </div>

      <div>
        <strong>Sinf darajasi filtri</strong>
        <p class="page-subtitle" style="margin-bottom:8px">Topshiriqlar bazasi (246 ta topshiriq) sinf bo‘yicha</p>
        <div class="chip-group">
          ${['all', '1', '2', '3', '4'].map((g) => `
            <button type="button" class="chip-btn ${String(s.gradeFilter) === g ? 'is-active' : ''}" data-grade="${g}">
              ${g === 'all' ? 'Barcha sinflar' : `${g}-sinf`}
            </button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><strong>Animatsiyalarni kamaytirish</strong><p class="page-subtitle">Kam quvvatli qurilmalar uchun</p></div>
        <button type="button" class="btn ${s.reducedMotion ? 'btn-primary' : 'btn-secondary'} btn-sm" id="set-motion">
          ${s.reducedMotion ? 'Yoqilgan' : 'O‘chirilgan'}
        </button>
      </div>

      <div style="border-top:2px solid var(--color-border);padding-top:16px">
        <button type="button" class="btn btn-danger btn-sm" id="set-reset">
          <i class="fa-solid fa-trash" aria-hidden="true"></i> Barcha progressni tozalash
        </button>
      </div>
    </div>
  `;

  container.querySelector('#set-sound').addEventListener('click', () => {
    updateSettings({ soundEnabled: !getState().settings.soundEnabled });
    renderSettings(container, getState());
  });

  container.querySelectorAll('[data-grade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateSettings({ gradeFilter: btn.dataset.grade });
      showToast('Sinf filtri saqlandi!');
      renderSettings(container, getState());
    });
  });

  container.querySelector('#set-motion').addEventListener('click', () => {
    const next = !getState().settings.reducedMotion;
    updateSettings({ reducedMotion: next });
    applyMotionPreference(next);
    renderSettings(container, getState());
  });

  container.querySelector('#set-reset').addEventListener('click', () => {
    openModal({
      title: 'Progressni tozalash',
      icon: 'fa-triangle-exclamation',
      bodyHtml: '<p>Barcha ballar, yulduzlar va yutuqlar o‘chiriladi. Davom etasizmi?</p>',
      buttons: [
        { label: 'Bekor qilish', variant: 'btn-secondary' },
        {
          label: 'Ha, tozalash',
          variant: 'btn-danger',
          onClick: async () => {
            await clearAllDatabase();
            resetSettings();
            await persistProgress(createInitialProgress());
            showToast('Barcha ma’lumotlar tozalandi.');
            navigate('home');
          },
        },
      ],
    });
  });
}

function syncHeaderUI(state) {
  const scoreEl = document.getElementById('header-score');
  if (scoreEl) scoreEl.textContent = state.progress.totalScore || 0;

  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    const on = state.settings.soundEnabled;
    soundBtn.setAttribute('aria-pressed', String(on));
    const icon = soundBtn.querySelector('i');
    if (icon) icon.className = on ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
  }
}

async function loadJson(path, fallback) {
  try {
    const res = await fetch(path);
    if (!res.ok) return fallback;
    return await res.json();
  } catch {
    return fallback;
  }
}

export async function initApp() {
  registerRoute('home', renderHome);
  registerRoute('world-map', renderWorldMap);
  registerRoute('gameplay', renderGameplayView);
  registerRoute('mini-games', renderMiniGamesList);
  registerRoute('play-minigame', renderMiniGameRunner);
  registerRoute('achievements', renderAchievements);
  registerRoute('settings', renderSettings);

  const [worlds, shapes, rewards, questions] = await Promise.all([
    loadJson('data/worlds.json', []),
    loadJson('data/shapes.json', []),
    loadJson('data/rewards.json', []),
    loadJson('data/questions.json', []),
  ]);

  setState({ worlds, shapes, rewards, questions });
  await initProgressStore();
  applyMotionPreference(getState().settings.reducedMotion);

  subscribe(syncHeaderUI);
  syncHeaderUI(getState());

  document.addEventListener('click', (event) => {
    const routeBtn = event.target.closest('[data-route]');
    if (routeBtn) {
      playClick();
      navigate(routeBtn.dataset.route);
      return;
    }
    if (event.target.closest('#sound-toggle-btn')) {
      updateSettings({ soundEnabled: !getState().settings.soundEnabled });
    }
  });

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  }

  navigate('home');
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}
