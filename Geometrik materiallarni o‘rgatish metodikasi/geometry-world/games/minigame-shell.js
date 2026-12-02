/**
 * Mini-o‘yinlar uchun umumiy HUD, taymer, qoidalar va yakuniy natija qobig‘i (TZ 4)
 */

import { openModal, showToast } from '../js/accessibility.js';
import { playCorrect, playWrong, playLevelUp, playClick } from '../js/audio.js';
import { saveMiniGameBest } from '../js/database.js';
import { getState, persistProgress } from '../js/state.js';
import { SCORE_RULES } from '../js/scoring.js';
import { navigate } from '../js/router.js';

export function mountMiniGameShell(container, config) {
  const { id, title, icon, color, rules, durationSec = 60, onMountArena } = config;
  let score = 0;
  let timeLeft = durationSec;
  let timerId = null;
  let finished = false;

  container.innerHTML = `
    <div class="gameplay-shell anim-fade-in">
      <div class="minigame-hud">
        <div style="display:flex;align-items:center;gap:10px">
          <button type="button" class="btn btn-secondary btn-sm" id="mg-back">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Orqaga
          </button>
          <span class="badge badge-purple" style="background:${color};color:#fff">
            <i class="fa-solid ${icon}" aria-hidden="true"></i> ${title}
          </span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="stat-pill"><i class="fa-solid fa-star" aria-hidden="true"></i> Ball: <strong id="mg-score">0</strong></span>
          <span class="stat-pill"><i class="fa-solid fa-clock" aria-hidden="true"></i> <strong id="mg-time">${timeLeft}s</strong></span>
          <button type="button" class="btn btn-warning btn-sm" id="mg-rules">
            <i class="fa-solid fa-circle-question" aria-hidden="true"></i> Qoidalar
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="mg-restart">
            <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Qayta
          </button>
        </div>
      </div>
      <div class="minigame-arena" id="mg-arena"></div>
    </div>
  `;

  const arena = container.querySelector('#mg-arena');
  const scoreEl = container.querySelector('#mg-score');
  const timeEl = container.querySelector('#mg-time');

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  async function finishGame(bonus = SCORE_RULES.miniGameFinish) {
    if (finished) return;
    finished = true;
    stopTimer();
    const totalEarned = score + (score > 0 ? bonus : 0);
    playLevelUp();

    await saveMiniGameBest(id, totalEarned);
    const st = getState();
    const nextProgress = {
      ...st.progress,
      totalScore: (st.progress.totalScore || 0) + totalEarned,
      xp: (st.progress.xp || 0) + totalEarned * 2,
      miniGameScores: {
        ...(st.progress.miniGameScores || {}),
        [id]: Math.max(st.progress.miniGameScores?.[id] || 0, totalEarned),
      },
    };
    await persistProgress(nextProgress);

    openModal({
      title: `${title} — Natija`,
      icon: 'fa-trophy',
      bodyHtml: `
        <p><strong>Yig‘ilgan ball:</strong> ${score}</p>
        <p><strong>Yakunlash bonusi:</strong> +${score > 0 ? bonus : 0}</p>
        <p><strong>Jami qo‘shildi:</strong> ${totalEarned} ball</p>
      `,
      buttons: [
        { label: 'Qayta o‘ynash', icon: 'fa-rotate-right', variant: 'btn-primary', onClick: () => mountMiniGameShell(container, config) },
        { label: 'Mini-o‘yinlar', icon: 'fa-shapes', variant: 'btn-secondary', onClick: () => navigate('mini-games') },
      ],
    });
  }

  const api = {
    addScore(pts) {
      score += pts;
      scoreEl.textContent = score;
      playCorrect();
    },
    wrongFeedback(msg) {
      playWrong();
      arena.classList.remove('anim-shake');
      void arena.offsetWidth;
      arena.classList.add('anim-shake');
      if (msg) showToast(msg);
    },
    finish: finishGame,
    isFinished: () => finished,
  };

  timerId = setInterval(() => {
    if (finished) return;
    timeLeft -= 1;
    timeEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      finishGame();
    }
  }, 1000);

  container.querySelector('#mg-back').addEventListener('click', () => {
    stopTimer();
    navigate('mini-games');
  });

  container.querySelector('#mg-restart').addEventListener('click', () => {
    playClick();
    stopTimer();
    mountMiniGameShell(container, config);
  });

  container.querySelector('#mg-rules').addEventListener('click', () => {
    openModal({
      title: `${title} — Qoidalar`,
      icon: 'fa-circle-question',
      bodyHtml: `<p>${rules}</p>`,
      buttons: [{ label: 'Tushunarli', icon: 'fa-circle-check', variant: 'btn-primary' }],
    });
  });

  onMountArena(arena, api);
}
