/**
 * Umumiy o‘yin dvigateli (TZ §3, §6, §8.5)
 * 9 ta hudud va 10 ta mini-o‘yin uchun yagona interaktiv topshiriq bajarish sikli.
 */
import { createAnalogClock } from '../modules/analog-clock.js';
import { createDigitalTimeInput } from '../modules/digital-clock.js';
import { createMinuteWheel } from '../modules/minutes.js';
import { createStopwatch } from '../modules/seconds.js';
import { createSequenceBoard } from '../modules/basic-time.js';
import { createScheduleMatcher } from '../modules/day-night.js';
import { createCalendarPicker } from '../modules/calendar.js';
import { createConversionInput } from '../modules/time-conversion.js';
import { createIntervalWorkspace } from '../modules/time-interval.js';

import { validateAnswer } from './answer-validator.js';
import { calculateTaskScore, calculateStars, getNextDifficultyTier, SCORE_VALUES } from './scoring.js';
import { getHintForTask } from './help-system.js';
import { recordTaskResult, completeWorldRun, completeMiniGameRun } from './progress.js';
import { playClick, playSuccess, playError, playVictory } from './audio.js';
import { navigateTo } from './router.js';

export function renderTaskInteractive(workspaceEl, task) {
  workspaceEl.innerHTML = '';
  let controller = null;
  let selectedChoice = null;

  switch (task.type) {
    case 'choice': {
      const grid = document.createElement('div');
      grid.className = 'options-grid';
      const opts = [...task.options];
      // Shuffle options so answer isn't always first
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      opts.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          playClick();
          grid.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedChoice = opt;
        });
        grid.appendChild(btn);
      });
      workspaceEl.appendChild(grid);
      controller = { getValue: () => selectedChoice };
      break;
    }

    case 'sequence': {
      controller = createSequenceBoard(workspaceEl, task.items);
      break;
    }

    case 'set-clock': {
      controller = createAnalogClock(workspaceEl, {
        hours: 12,
        minutes: 0,
        interactive: true,
        showDigital: false
      });
      break;
    }

    case 'read-clock': {
      createAnalogClock(workspaceEl, {
        hours: task.clock.hours,
        minutes: task.clock.minutes,
        interactive: false,
        showDigital: false
      });
      controller = createDigitalTimeInput(workspaceEl, { initialHours: 0, initialMinutes: 0 });
      break;
    }

    case 'minute-wheel': {
      controller = createMinuteWheel(workspaceEl, { initialMinutes: 0 });
      break;
    }

    case 'stopwatch': {
      controller = createStopwatch(workspaceEl);
      break;
    }

    case 'convert': {
      controller = createConversionInput(workspaceEl, {
        defaultUnit: task.expectedUnit || task.answerUnit || 'minut'
      });
      break;
    }

    case 'interval': {
      controller = createIntervalWorkspace(workspaceEl, {
        startTime: task.startTime,
        endTime: task.endTime,
        defaultUnit: task.answerUnit || 'minut'
      });
      break;
    }

    case 'calendar-pick': {
      controller = createCalendarPicker(workspaceEl, {
        year: task.year || 2026,
        month: task.month || 3,
        allowMonthSwitch: false
      });
      break;
    }

    case 'schedule': {
      controller = createScheduleMatcher(workspaceEl, {
        slots: task.slots,
        items: task.items
      });
      break;
    }

    default:
      workspaceEl.innerHTML = '<p>Topshiriq turi qo‘llab-quvvatlanmaydi.</p>';
      controller = { getValue: () => null };
  }

  return controller;
}

/**
 * Ko‘p bosqichli o‘yin sessiyasini ishga tushiradi (hudud yoki mini-o‘yin).
 */
export function runSession(container, {
  title,
  world = null,
  miniGameId = null,
  tasks = [],
  showLessonFirst = false,
  onExit = () => navigateTo('map'),
  onRestart = null
}) {
  let index = 0;
  let runScore = 0;
  let firstAttemptCorrectCount = 0;
  let attemptsOnCurrent = 0;
  let helpCountOnCurrent = 0;
  let taskSolved = false;
  let activeController = null;

  function renderLesson() {
    const lesson = world.lesson;
    container.innerHTML = `
      <div class="gameplay-wrapper anim-pop">
        <div class="lesson-card">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="mini-game-card__icon" style="background:${world.gradient}">
              <i class="fa-solid ${world.icon}"></i>
            </div>
            <div>
              <span class="badge badge--primary">${world.grade}</span>
              <h1 style="font-size:1.55rem;margin-top:4px;">${world.id}-hudud. ${world.name}</h1>
            </div>
          </div>
          <h2 style="font-size:1.25rem;color:var(--color-primary);">${lesson.title}</h2>
          <ul class="lesson-points">
            ${lesson.points.map((p) => `<li><i class="fa-solid fa-circle-check"></i><span>${p}</span></li>`).join('')}
          </ul>
          <div class="lesson-formula">${lesson.formula}</div>
          <div style="display:flex;justify-content:flex-end;gap:12px;flex-wrap:wrap;">
            <button type="button" class="btn btn--secondary" id="lesson-back">
              <i class="fa-solid fa-map"></i> Xaritaga qaytish
            </button>
            <button type="button" class="btn btn--primary btn--lg" id="lesson-start">
              <i class="fa-solid fa-play"></i> Topshiriqlarni boshlash (${tasks.length} ta)
            </button>
          </div>
        </div>
      </div>
    `;
    container.querySelector('#lesson-back').addEventListener('click', onExit);
    container.querySelector('#lesson-start').addEventListener('click', () => {
      playClick();
      renderCurrentTask();
    });
  }

  function renderCurrentTask() {
    if (index >= tasks.length) {
      renderResults();
      return;
    }

    const task = tasks[index];
    attemptsOnCurrent = 0;
    helpCountOnCurrent = 0;
    taskSolved = false;

    const pct = Math.round((index / tasks.length) * 100);
    const badgeEl = document.getElementById('context-badge');
    if (badgeEl) {
      badgeEl.textContent = `${index + 1}/${tasks.length}`;
      badgeEl.classList.remove('hidden');
    }

    container.innerHTML = `
      <div class="gameplay-wrapper anim-pop">
        <div class="gameplay-progress-header">
          <div class="gameplay-progress-meta">
            <span><i class="fa-solid fa-layer-group" style="color:var(--color-primary)"></i> ${title}</span>
            <span>${index + 1} / ${tasks.length}-bosqich • Ball: <strong id="run-score">${runScore}</strong></span>
          </div>
          <div class="progress-bar">
            <div class="progress-bar__fill" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="task-card" id="task-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            ${task.category ? `<span class="badge badge--primary">${task.category}</span>` : `<span class="badge badge--primary">${index + 1}-topshiriq</span>`}
            <span class="badge badge--warning"><i class="fa-solid fa-star"></i> +${task.points || 10} ball</span>
          </div>
          <h2 class="task-prompt">${task.prompt}</h2>
          <div class="task-workspace" id="task-workspace"></div>
          <div id="hint-area"></div>
          <div id="feedback-area"></div>
        </div>

        <div class="gameplay-controls">
          <div class="gameplay-controls__group">
            <button type="button" class="btn btn--warning" id="btn-help">
              <i class="fa-solid fa-circle-question"></i> Yordam
            </button>
            <button type="button" class="btn btn--secondary" id="btn-restart-task">
              <i class="fa-solid fa-rotate-right"></i> Qayta boshlash
            </button>
          </div>
          <div class="gameplay-controls__group">
            <button type="button" class="btn btn--primary btn--lg" id="btn-check">
              <i class="fa-solid fa-circle-check"></i> Tekshirish
            </button>
            <button type="button" class="btn btn--success btn--lg hidden" id="btn-next">
              Keyingi bosqich <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    const workspaceEl = container.querySelector('#task-workspace');
    activeController = renderTaskInteractive(workspaceEl, task);

    const hintArea = container.querySelector('#hint-area');
    const feedbackArea = container.querySelector('#feedback-area');
    const btnHelp = container.querySelector('#btn-help');
    const btnRestartTask = container.querySelector('#btn-restart-task');
    const btnCheck = container.querySelector('#btn-check');
    const btnNext = container.querySelector('#btn-next');
    const taskCard = container.querySelector('#task-card');

    btnHelp.addEventListener('click', () => {
      playClick();
      helpCountOnCurrent = Math.min(3, helpCountOnCurrent + 1);
      const hint = getHintForTask(task, helpCountOnCurrent);
      hintArea.innerHTML = `
        <div class="feedback-banner feedback-banner--hint anim-pop">
          <i class="fa-solid fa-lightbulb" style="font-size:1.3rem;margin-top:2px;"></i>
          <div>
            <strong>${hint.title}</strong>
            <p>${hint.text}</p>
          </div>
        </div>
      `;
    });

    btnRestartTask.addEventListener('click', () => {
      playClick();
      if (activeController && typeof activeController.destroy === 'function') {
        activeController.destroy();
      }
      renderCurrentTask();
    });

    btnCheck.addEventListener('click', async () => {
      if (taskSolved) return;
      attemptsOnCurrent += 1;
      const val = activeController ? activeController.getValue() : null;
      const res = validateAnswer(task, val);

      if (res.correct) {
        taskSolved = true;
        playSuccess();
        const isFirst = attemptsOnCurrent === 1;
        if (isFirst) firstAttemptCorrectCount += 1;

        const scoreInfo = calculateTaskScore(task, {
          firstAttempt: isFirst,
          usedHelp: helpCountOnCurrent > 0
        });
        runScore += scoreInfo.total;
        container.querySelector('#run-score').textContent = runScore;

        await recordTaskResult(task.id, scoreInfo.total, true);

        feedbackArea.innerHTML = `
          <div class="feedback-banner feedback-banner--success anim-pop">
            <i class="fa-solid fa-circle-check" style="font-size:1.4rem;margin-top:2px;"></i>
            <div>
              <strong>${res.message} (+${scoreInfo.total} ball)</strong>
              <p>${task.explanation || ''}</p>
            </div>
          </div>
        `;
        btnCheck.classList.add('hidden');
        btnNext.classList.remove('hidden');
        btnNext.focus();
      } else {
        playError();
        taskCard.classList.remove('anim-shake');
        void taskCard.offsetWidth;
        taskCard.classList.add('anim-shake');
        await recordTaskResult(task.id, 0, false);

        feedbackArea.innerHTML = `
          <div class="feedback-banner feedback-banner--error anim-pop">
            <i class="fa-solid fa-circle-exclamation" style="font-size:1.3rem;margin-top:2px;"></i>
            <div>
              <strong>${res.message}</strong>
              <p>Xato qilganingiz muammo emas! Qayta urinib ko‘ring yoki «Yordam» tugmasini bosing.</p>
            </div>
          </div>
        `;
      }
    });

    btnNext.addEventListener('click', () => {
      playClick();
      if (activeController && typeof activeController.destroy === 'function') {
        activeController.destroy();
      }
      index += 1;
      renderCurrentTask();
    });
  }

  async function renderResults() {
    const percent = tasks.length > 0 ? Math.round((firstAttemptCorrectCount / tasks.length) * 100) : 100;
    const bonus = miniGameId ? SCORE_VALUES.miniGameComplete : 0;
    const totalRunScore = runScore + bonus;

    let outcome = { stars: calculateStars(percent), passed: percent >= 50, newBadges: [] };
    if (world) {
      outcome = await completeWorldRun(world.id, percent, totalRunScore);
    } else if (miniGameId) {
      outcome = await completeMiniGameRun(miniGameId, totalRunScore, percent);
    }

    if (outcome.passed) playVictory();
    const diffTier = getNextDifficultyTier(percent);

    const starsHtml = [1, 2, 3].map((s) =>
      `<i class="fa-solid fa-star" style="font-size:2.4rem;color:${s <= outcome.stars ? '#FFC857' : '#CBD5E1'};"></i>`
    ).join('');

    container.innerHTML = `
      <div class="gameplay-wrapper anim-pop">
        <div class="card" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;padding:34px 24px;">
          <div style="display:flex;gap:12px;">${starsHtml}</div>
          <h1 style="font-size:2rem;">${outcome.passed ? 'Tabriklaymiz!' : 'Yaxshi harakat!'}</h1>
          <p style="color:var(--color-text-muted);max-width:480px;">
            ${outcome.passed
              ? (world && world.id === 9
                  ? 'Siz barcha 30 ta sinovni muvaffaqiyatli yakunlab, Vaqt mashinasini ishga tushirdingiz va «Vaqt bilimdoni» unvoniga ega bo‘ldingiz!'
                  : 'Siz hudud topshiriqlarini muvaffaqiyatli bajardingiz va Vaqt kristaliga ega bo‘ldingiz!')
              : 'Keyingi safar yanada yaxshiroq natija ko‘rsatish uchun qayta mashq qiling.'}
          </p>

          <div class="home-progress-strip" style="width:100%;margin:8px 0;">
            <div class="summary-stat-card">
              <div class="summary-stat-card__icon" style="background:var(--color-primary-light);color:var(--color-primary);"><i class="fa-solid fa-bullseye"></i></div>
              <div style="text-align:left;">
                <div class="summary-stat-card__val">${percent}%</div>
                <div class="summary-stat-card__lbl">Birinchi urinish aniqligi</div>
              </div>
            </div>
            <div class="summary-stat-card">
              <div class="summary-stat-card__icon" style="background:var(--color-yellow-light);color:#B45309;"><i class="fa-solid fa-star"></i></div>
              <div style="text-align:left;">
                <div class="summary-stat-card__val">+${totalRunScore}</div>
                <div class="summary-stat-card__lbl">To‘plangan ball</div>
              </div>
            </div>
            <div class="summary-stat-card">
              <div class="summary-stat-card__icon" style="background:var(--color-green-light);color:var(--color-green-dark);"><i class="fa-solid fa-chart-line"></i></div>
              <div style="text-align:left;">
                <div class="summary-stat-card__val" style="font-size:1.1rem;">${diffTier.label}</div>
                <div class="summary-stat-card__lbl">Keyingi tavsiya</div>
              </div>
            </div>
          </div>

          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn--secondary" id="res-restart">
              <i class="fa-solid fa-rotate-right"></i> Qayta o‘ynash
            </button>
            <button type="button" class="btn btn--primary btn--lg" id="res-exit">
              <i class="fa-solid fa-map"></i> Davom etish
            </button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#res-restart').addEventListener('click', () => {
      playClick();
      if (onRestart) {
        onRestart();
      } else {
        index = 0;
        runScore = 0;
        firstAttemptCorrectCount = 0;
        renderCurrentTask();
      }
    });

    container.querySelector('#res-exit').addEventListener('click', () => {
      playClick();
      onExit();
    });
  }

  if (showLessonFirst && world && world.lesson) {
    renderLesson();
  } else {
    renderCurrentTask();
  }
}
