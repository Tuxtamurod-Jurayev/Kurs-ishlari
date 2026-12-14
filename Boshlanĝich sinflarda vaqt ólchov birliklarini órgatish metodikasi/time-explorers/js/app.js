/**
 * Vaqt sayohatchilari — Asosiy ilova moduli (Entry Point)
 */
import { state, initState, subscribe, updateSettings, createInitialProgress, persistProgress } from './state.js';
import { registerRoute, initRouter, navigateTo } from './router.js';
import { runSession } from './game-engine.js';
import { playClick } from './audio.js';
import { clearAllDB } from './database.js';

import * as clockMaster from '../games/clock-master.js';
import * as stopwatchRace from '../games/stopwatch-race.js';
import * as dayNightGame from '../games/day-night.js';
import * as calendarDetective from '../games/calendar-detective.js';
import * as monthsCaravan from '../games/months-caravan.js';
import * as timeConverter from '../games/time-converter.js';
import * as timelineGame from '../games/timeline.js';
import * as dailySchedule from '../games/daily-schedule.js';
import * as timeIntervalGame from '../games/time-interval.js';
import * as timeMachineGame from '../games/time-machine.js';

const MINI_GAMES = [
  clockMaster,
  stopwatchRace,
  dayNightGame,
  calendarDetective,
  monthsCaravan,
  timeConverter,
  timelineGame,
  dailySchedule,
  timeIntervalGame,
  timeMachineGame
];

const AVATARS = [
  { id: 'astronaut', icon: 'fa-user-astronaut', label: 'Fazogir' },
  { id: 'robot', icon: 'fa-robot', label: 'Vaqt roboti' },
  { id: 'wizard', icon: 'fa-hat-wizard', label: 'Bilimdon' },
  { id: 'explorer', icon: 'fa-compass', label: 'Sayohatchi' }
];

const viewContainer = document.getElementById('view-container');
const contextTitleEl = document.getElementById('context-title');
const contextBadgeEl = document.getElementById('context-badge');
const hudScoreEl = document.getElementById('hud-score');
const hudCrystalsEl = document.getElementById('hud-crystals');
const btnSoundToggle = document.getElementById('btn-sound-toggle');
const btnBack = document.getElementById('btn-back');
const btnHomeNav = document.getElementById('btn-home-nav');

function updateHUD() {
  hudScoreEl.textContent = state.progress.score;
  hudCrystalsEl.textContent = state.progress.crystals;
  const icon = btnSoundToggle.querySelector('i');
  icon.className = state.settings.soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
}

function setContext(title, badge = '') {
  contextTitleEl.textContent = title;
  if (badge) {
    contextBadgeEl.textContent = badge;
    contextBadgeEl.classList.remove('hidden');
  } else {
    contextBadgeEl.classList.add('hidden');
  }
}

function showModal({ title, bodyHtml, footerHtml = '' }) {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-footer').innerHTML = footerHtml;
  overlay.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

function renderHome() {
  setContext('Bosh sahifa');
  const completedCount = Object.keys(state.progress.completedWorlds).length;
  const totalWorlds = state.data.worlds.length || 9;
  const avatarObj = AVATARS.find((a) => a.id === state.settings.avatar) || AVATARS[0];

  viewContainer.innerHTML = `
    <section class="home-hero anim-pop">
      <div>
        <div class="home-hero__badge">
          <i class="fa-solid ${avatarObj.icon}"></i>
          <span>1–4-sinf • Interaktiv matematik sarguzasht</span>
        </div>
        <h1 class="home-hero__title">Vaqt sayohatchilari</h1>
        <p class="home-hero__desc">
          Vaqt mashinasining mexanizmi buzildi! 9 ta vaqt hududiga sayohat qilib,
          soatni o‘qish, vaqtni hisoblash va kristallarni yig‘ish orqali Soat minorasini qayta ishga tushiring!
        </p>
        <div class="home-hero__actions">
          <button type="button" class="btn btn--warning btn--lg" id="home-start-btn">
            <i class="fa-solid fa-rocket"></i> Sayohatni boshlash
          </button>
          <button type="button" class="btn btn--secondary btn--lg" id="home-games-btn">
            <i class="fa-solid fa-gamepad"></i> Mini-o‘yinlar
          </button>
        </div>
      </div>
      <div class="home-hero__visual">
        <svg class="time-machine-svg" viewBox="0 0 240 240" aria-label="Vaqt mashinasi">
          <defs>
            <linearGradient id="tmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFC857"/>
              <stop offset="100%" stop-color="#F59E0B"/>
            </linearGradient>
          </defs>
          <circle cx="120" cy="120" r="102" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" stroke-width="4" stroke-dasharray="10 8"/>
          <circle cx="120" cy="120" r="76" fill="#FFFFFF" stroke="url(#tmGrad)" stroke-width="10"/>
          <circle cx="120" cy="120" r="7" fill="#1F2937"/>
          <line x1="120" y1="120" x2="120" y2="74" stroke="#4361EE" stroke-width="8" stroke-linecap="round"/>
          <line x1="120" y1="120" x2="154" y2="100" stroke="#EF476F" stroke-width="6" stroke-linecap="round"/>
          <path d="M196 34 L201 46 L213 51 L201 56 L196 68 L191 56 L179 51 L191 46 Z" fill="#FFC857"/>
          <path d="M40 180 L44 188 L52 192 L44 196 L40 204 L36 196 L28 192 L36 188 Z" fill="#22C55E"/>
        </svg>
      </div>
    </section>

    <section class="home-progress-strip">
      <div class="summary-stat-card">
        <div class="summary-stat-card__icon" style="background:var(--color-yellow-light);color:#B45309;">
          <i class="fa-solid fa-star"></i>
        </div>
        <div>
          <div class="summary-stat-card__val">${state.progress.score}</div>
          <div class="summary-stat-card__lbl">Umumiy ball</div>
        </div>
      </div>
      <div class="summary-stat-card">
        <div class="summary-stat-card__icon" style="background:var(--color-purple-light);color:var(--color-purple);">
          <i class="fa-solid fa-gem"></i>
        </div>
        <div>
          <div class="summary-stat-card__val">${state.progress.crystals} / ${totalWorlds}</div>
          <div class="summary-stat-card__lbl">Vaqt kristallari</div>
        </div>
      </div>
      <div class="summary-stat-card">
        <div class="summary-stat-card__icon" style="background:var(--color-green-light);color:var(--color-green-dark);">
          <i class="fa-solid fa-flag-checkered"></i>
        </div>
        <div>
          <div class="summary-stat-card__val">${completedCount} / ${totalWorlds}</div>
          <div class="summary-stat-card__lbl">Yakunlangan hududlar</div>
        </div>
      </div>
      <div class="summary-stat-card">
        <div class="summary-stat-card__icon" style="background:var(--color-primary-light);color:var(--color-primary);">
          <i class="fa-solid fa-medal"></i>
        </div>
        <div>
          <div class="summary-stat-card__val">${state.progress.badges.length} / 7</div>
          <div class="summary-stat-card__lbl">Qo‘lga kiritilgan medallar</div>
        </div>
      </div>
    </section>

    <section class="home-menu-grid">
      <button type="button" class="menu-tile" data-nav="map">
        <div class="menu-tile__icon" style="background:linear-gradient(135deg,#4361EE,#3B82F6);">
          <i class="fa-solid fa-map"></i>
        </div>
        <h3 class="menu-tile__title">Vaqt xaritasi</h3>
        <p class="menu-tile__desc">9 ta vaqt hududi bo‘ylab sarguzasht va bosqichma-bosqich o‘rganish.</p>
      </button>

      <button type="button" class="menu-tile" data-nav="mini-games">
        <div class="menu-tile__icon" style="background:linear-gradient(135deg,#EF476F,#F59E0B);">
          <i class="fa-solid fa-gamepad"></i>
        </div>
        <h3 class="menu-tile__title">Mini-o‘yinlar</h3>
        <p class="menu-tile__desc">Soat ustasi, Sekundomer poygasi, Kalendar detektivi va yana 7 ta o‘yin.</p>
      </button>

      <button type="button" class="menu-tile" data-nav="rewards">
        <div class="menu-tile__icon" style="background:linear-gradient(135deg,#22C55E,#16A34A);">
          <i class="fa-solid fa-trophy"></i>
        </div>
        <h3 class="menu-tile__title">Mening yutuqlarim</h3>
        <p class="menu-tile__desc">To‘plangan medallar, yulduzlar va vaqt kristallari kolleksiyasi.</p>
      </button>

      <button type="button" class="menu-tile" data-nav="settings">
        <div class="menu-tile__icon" style="background:linear-gradient(135deg,#7950D8,#6D28D9);">
          <i class="fa-solid fa-gear"></i>
        </div>
        <h3 class="menu-tile__title">Sozlamalar</h3>
        <p class="menu-tile__desc">Ovoz, qahramon tanlash va o‘yin progressini boshqarish.</p>
      </button>
    </section>
  `;

  viewContainer.querySelector('#home-start-btn').addEventListener('click', () => {
    playClick();
    navigateTo('map');
  });
  viewContainer.querySelector('#home-games-btn').addEventListener('click', () => {
    playClick();
    navigateTo('mini-games');
  });
  viewContainer.querySelectorAll('.menu-tile[data-nav]').forEach((tile) => {
    tile.addEventListener('click', () => {
      playClick();
      navigateTo(tile.dataset.nav);
    });
  });
}

function renderWorldMap() {
  setContext('Vaqt xaritasi', `${Object.keys(state.progress.completedWorlds).length}/9`);
  const worlds = state.data.worlds;

  viewContainer.innerHTML = `
    <div class="section-header">
      <div>
        <h1 class="section-title">Vaqt xaritasi — 9 ta hudud</h1>
        <p class="section-subtitle">Har bir hududni yakunlab, yangi vaqt kristaliga ega bo‘ling va keyingi hududni oching.</p>
      </div>
    </div>
    <div class="worlds-grid">
      ${worlds.map((w) => {
        const unlocked = w.id <= state.progress.unlockedWorld;
        const done = state.progress.completedWorlds[w.id];
        const stars = done ? done.stars : 0;
        const starsHtml = [1, 2, 3].map((s) =>
          `<i class="fa-solid fa-star" style="color:${s <= stars ? '#FFC857' : '#CBD5E1'}"></i>`
        ).join('');

        return `
          <article class="world-card ${unlocked ? '' : 'world-card--locked'}">
            <div class="world-card__banner" style="background:${w.gradient}">
              <div>
                <span class="world-card__num">${w.id}-hudud • ${w.grade}</span>
                <h2 class="world-card__title" style="color:#FFFFFF;margin-top:8px;">${w.name}</h2>
              </div>
              <i class="fa-solid ${unlocked ? w.icon : 'fa-lock'} world-card__icon"></i>
            </div>
            <div class="world-card__body">
              <p class="world-card__subtitle">${w.subtitle}</p>
              <div class="world-card__meta">
                <div class="world-card__stars">${starsHtml}</div>
                <span>${done ? `Eng yaxshi: ${done.bestPercent}%` : (unlocked ? 'Ochiq' : 'Yopiq')}</span>
              </div>
              <div class="world-card__actions">
                <button type="button" class="btn ${unlocked ? 'btn--primary' : 'btn--secondary'}" data-play-world="${w.id}" ${unlocked ? '' : 'disabled'}>
                  <i class="fa-solid ${unlocked ? 'fa-play' : 'fa-lock'}"></i>
                  ${done ? 'Qayta o‘ynash' : (unlocked ? 'Boshlash' : 'Oldingi hududni tugating')}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  viewContainer.querySelectorAll('button[data-play-world]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      navigateTo(`play/${btn.dataset.playWorld}`);
    });
  });
}

function renderWorldPlay(worldIdStr) {
  const worldId = Number(worldIdStr) || 1;
  const world = state.data.worlds.find((w) => w.id === worldId);
  if (!world) {
    navigateTo('map');
    return;
  }

  updateSettings({ lastWorldId: worldId });
  setContext(`${world.id}-hudud: ${world.name}`);

  const worldTasks = state.data.questions.filter((q) => q.worldId === worldId);
  // World 9 runs all 30 championship tasks; other worlds run a curated 10-task (or all if <=10) adaptive set
  const tasks = worldId === 9 ? worldTasks : worldTasks.slice(0, 12);

  runSession(viewContainer, {
    title: world.name,
    world,
    tasks,
    showLessonFirst: true,
    onExit: () => navigateTo('map'),
    onRestart: () => renderWorldPlay(worldIdStr)
  });
}

function renderMiniGames() {
  setContext('Mini-o‘yinlar', '10 ta o‘yin');
  viewContainer.innerHTML = `
    <div class="section-header">
      <div>
        <h1 class="section-title">Interaktiv mini-o‘yinlar</h1>
        <p class="section-subtitle">Istalgan mini-o‘yinni tanlab, amaliy ko‘nikmalaringizni mustahkamlang!</p>
      </div>
    </div>
    <div class="mini-games-grid">
      ${MINI_GAMES.map((g, idx) => {
        const stat = state.progress.completedMiniGames[g.meta.id];
        return `
          <article class="mini-game-card">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div class="mini-game-card__icon" style="background:${g.meta.color}">
                <i class="fa-solid ${g.meta.icon}"></i>
              </div>
              <span class="badge badge--primary">${idx + 1}-o‘yin</span>
            </div>
            <h2 class="mini-game-card__title">${g.meta.title}</h2>
            <p class="mini-game-card__desc">${g.meta.description}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.85rem;color:var(--color-text-muted);">
              <span>${stat ? `Eng yaxshi: ${stat.bestScore} ball` : 'Hali o‘ynalmagan'}</span>
              <span>${stat ? '⭐'.repeat(stat.stars) : ''}</span>
            </div>
            <button type="button" class="btn btn--primary" data-game-id="${g.meta.id}">
              <i class="fa-solid fa-play"></i> O‘ynash
            </button>
          </article>
        `;
      }).join('')}
    </div>
  `;

  viewContainer.querySelectorAll('button[data-game-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      navigateTo(`mini-game/${btn.dataset.gameId}`);
    });
  });
}

function renderMiniGamePlay(gameId) {
  const game = MINI_GAMES.find((g) => g.meta.id === gameId);
  if (!game) {
    navigateTo('mini-games');
    return;
  }
  setContext(game.meta.title);
  game.start(viewContainer);
}

function renderRewards() {
  setContext('Mening yutuqlarim');
  const badges = state.data.rewards?.badges || [];
  const earnedSet = new Set(state.progress.badges || []);

  viewContainer.innerHTML = `
    <div class="section-header">
      <div>
        <h1 class="section-title">Mening yutuqlarim va medallar</h1>
        <p class="section-subtitle">Hududlar va mini-o‘yinlarni yakunlab barcha 7 ta medalni qo‘lga kiriting!</p>
      </div>
    </div>
    <div class="rewards-grid">
      ${badges.map((b) => {
        const earned = earnedSet.has(b.id);
        return `
          <article class="badge-card ${earned ? 'badge-card--earned' : 'badge-card--locked'}">
            <div class="badge-card__icon" style="background:${b.color}">
              <i class="fa-solid ${b.icon}"></i>
            </div>
            <h2 class="badge-card__title">${b.title}</h2>
            <p class="badge-card__desc">${b.description}</p>
            <span class="badge ${earned ? 'badge--success' : 'badge--warning'}">
              <i class="fa-solid ${earned ? 'fa-circle-check' : 'fa-lock'}"></i>
              ${earned ? 'Qo‘lga kiritilgan' : 'Yopiq'}
            </span>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function renderSettings() {
  setContext('Sozlamalar');
  viewContainer.innerHTML = `
    <div class="section-header">
      <div>
        <h1 class="section-title">Sozlamalar</h1>
        <p class="section-subtitle">O‘yin ovozi, qahramon va saqlangan ma’lumotlarni boshqaring.</p>
      </div>
    </div>
    <div class="settings-list">
      <div class="setting-row">
        <div>
          <h3>Ovoz effektlari</h3>
          <p style="font-size:0.88rem;color:var(--color-text-muted);">Tugma va javob tovushlarini yoqish/o‘chirish</p>
        </div>
        <button type="button" class="btn ${state.settings.soundEnabled ? 'btn--success' : 'btn--secondary'}" id="set-sound">
          ${state.settings.soundEnabled ? 'Yoqilgan' : 'O‘chirilgan'}
        </button>
      </div>

      <div class="setting-row" style="flex-direction:column;align-items:flex-start;">
        <div>
          <h3>Qahramonni tanlang</h3>
          <p style="font-size:0.88rem;color:var(--color-text-muted);">Vaqt sayohatidagi hamrohingiz</p>
        </div>
        <div class="avatar-picker">
          ${AVATARS.map((av) => `
            <button type="button" class="avatar-option ${state.settings.avatar === av.id ? 'selected' : ''}" data-avatar="${av.id}" title="${av.label}">
              <i class="fa-solid ${av.icon}"></i>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="setting-row">
        <div>
          <h3>Progressni tozalash</h3>
          <p style="font-size:0.88rem;color:var(--color-text-muted);">Barcha ballar, kristallar va medallar boshidan boshlanadi</p>
        </div>
        <button type="button" class="btn btn--danger" id="set-reset">
          <i class="fa-solid fa-trash"></i> Tozalash
        </button>
      </div>
    </div>
  `;

  viewContainer.querySelector('#set-sound').addEventListener('click', () => {
    updateSettings({ soundEnabled: !state.settings.soundEnabled });
    playClick();
    renderSettings();
  });

  viewContainer.querySelectorAll('.avatar-option[data-avatar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      updateSettings({ avatar: btn.dataset.avatar });
      renderSettings();
    });
  });

  viewContainer.querySelector('#set-reset').addEventListener('click', () => {
    showModal({
      title: 'Progressni tozalash',
      bodyHtml: '<p>Haqiqatan ham barcha ballar, yulduzlar va medallarni o‘chirib, o‘yinni boshidan boshlamoqchimisiz?</p>',
      footerHtml: `
        <button type="button" class="btn btn--secondary" id="modal-cancel">Bekor qilish</button>
        <button type="button" class="btn btn--danger" id="modal-confirm-reset">Ha, tozalash</button>
      `
    });
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-confirm-reset').addEventListener('click', async () => {
      await clearAllDB();
      state.progress = createInitialProgress();
      await persistProgress();
      closeModal();
      renderSettings();
    });
  });
}

async function loadAllData() {
  const [worlds, questions, calendar, rewards, curriculum] = await Promise.all([
    fetch('data/worlds.json').then((r) => r.json()),
    fetch('data/questions.json').then((r) => r.json()),
    fetch('data/calendar.json').then((r) => r.json()),
    fetch('data/rewards.json').then((r) => r.json()),
    fetch('data/curriculum.json').then((r) => r.json())
  ]);
  state.data = { worlds, questions, calendar, rewards, curriculum };
}

function setupGlobalEvents() {
  btnSoundToggle.addEventListener('click', () => {
    updateSettings({ soundEnabled: !state.settings.soundEnabled });
    playClick();
  });

  btnHomeNav.addEventListener('click', () => {
    playClick();
    navigateTo('home');
  });

  btnBack.addEventListener('click', () => {
    playClick();
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigateTo('home');
    }
  });

  document.querySelectorAll('.bottom-nav__item').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      navigateTo(btn.dataset.route);
    });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });

  // Offline status banner
  const offlineBanner = document.getElementById('offline-banner');
  const syncOnline = () => offlineBanner.classList.toggle('hidden', navigator.onLine);
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      // SW registration may be skipped in unsupported contexts
    });
  }
}

async function bootstrap() {
  subscribe(updateHUD);
  await initState();
  await loadAllData();

  registerRoute('home', renderHome);
  registerRoute('map', renderWorldMap);
  registerRoute('play', renderWorldPlay);
  registerRoute('mini-games', renderMiniGames);
  registerRoute('mini-game', renderMiniGamePlay);
  registerRoute('rewards', renderRewards);
  registerRoute('settings', renderSettings);

  setupGlobalEvents();
  updateHUD();
  initRouter();
  registerServiceWorker();
}

bootstrap().catch((err) => {
  console.error('Ilovani yuklashda xatolik:', err);
  viewContainer.innerHTML = `
    <div class="card" style="text-align:center;max-width:500px;margin:40px auto;">
      <h2>Ilovani yuklashda xatolik yuz berdi</h2>
      <p style="color:var(--color-text-muted);margin:12px 0;">Iltimos, sahifani qayta yuklang yoki lokal server orqali oching.</p>
      <button type="button" class="btn btn--primary" onclick="location.reload()">Qayta yuklash</button>
    </div>
  `;
});
