import { db } from './database.js';
import { state } from './state.js';
import { router } from './router.js';
import { audio } from './audio.js';
import {
  initBackgroundSymbols,
  renderMainMenu,
  renderWorldMap,
  renderWorldGameplay,
  renderFreePractice,
  renderMiniGame,
  renderAchievements,
  renderSettings
} from './game-engine.js';

async function bootstrap() {
  initBackgroundSymbols();
  await state.init();
  audio.initSettings(state.settings);
  await db.loadAll();

  router.register('menu', renderMainMenu);
  router.register('map', renderWorldMap);
  router.register('world', renderWorldGameplay);
  router.register('practice', renderFreePractice);
  router.register('minigame', renderMiniGame);
  router.register('achievements', renderAchievements);
  router.register('settings', renderSettings);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }

  router.navigate('menu');
}

bootstrap().catch((err) => {
  console.error('Ilovani yuklashda xatolik:', err);
  const sc = document.getElementById('screen-container');
  if (sc) {
    sc.innerHTML = `<div class="card" style="margin:40px auto;max-width:480px;text-align:center;">
      <h2>Yuklashda xatolik yuz berdi</h2>
      <p style="margin-top:8px;color:#64748B;">Iltimos, sahifani qayta yuklang.</p>
    </div>`;
  }
});
