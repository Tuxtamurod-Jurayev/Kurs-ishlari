/**
 * Asosiy O‘yin Dvigateli (Game Engine)
 * 9 ta hudud topshiriqlari, interaktiv laboratoriyalar, avtomatik tekshiruv va 3 bosqichli yordamni boshqaradi.
 */

import { getState } from './state.js';
import { navigate } from './router.js';
import { selectTasksForWorld, getAdaptiveDifficulty } from './question-generator.js';
import { validateAnswer } from './answer-validator.js';
import { calculateTaskPoints, getChampionshipRank } from './scoring.js';
import { getProgressiveHelp } from './help-system.js';
import { recordTaskAttempt, completeWorldSession } from './progress.js';
import { playClick, playCorrect, playWrong, playLevelUp } from './audio.js';
import { openModal, showToast } from './accessibility.js';

import * as basicShapesMod from '../modules/basic-shapes.js';
import * as pointsLinesMod from '../modules/points-lines.js';
import * as anglesMod from '../modules/angles.js';
import * as polygonsMod from '../modules/polygons.js';
import * as solidsMod from '../modules/solids.js';
import * as measurementMod from '../modules/measurement.js';
import * as perimeterAreaMod from '../modules/perimeter-area.js';
import * as constructorMod from '../modules/constructor.js';

const MODULE_MAP = {
  'basic-shapes': basicShapesMod,
  'points-lines': pointsLinesMod,
  angles: anglesMod,
  polygons: polygonsMod,
  solids: solidsMod,
  measurement: measurementMod,
  'perimeter-area': perimeterAreaMod,
  constructor: constructorMod,
};

function renderTaskVisual(visual) {
  if (!visual) return '';
  if (visual.shape === 'circle') {
    return '<svg viewBox="0 0 120 120" width="110" height="110"><circle cx="60" cy="60" r="44" fill="#E8EEFF" stroke="#4361EE" stroke-width="4"/></svg>';
  }
  if (visual.shape === 'triangle') {
    return '<svg viewBox="0 0 120 110" width="110" height="100"><polygon points="60,12 14,96 106,96" fill="#FFF7DF" stroke="#F59E0B" stroke-width="4"/></svg>';
  }
  if (visual.shape === 'square') {
    return `<svg viewBox="0 0 130 120" width="120" height="110"><rect x="20" y="15" width="80" height="80" rx="4" fill="#E7FAEE" stroke="#22C55E" stroke-width="4"/>${visual.a ? `<text x="50" y="112" font-size="12" font-weight="700" fill="#1F2937">a = ${visual.a} sm</text>` : ''}</svg>`;
  }
  if (visual.shape === 'rectangle') {
    return `<svg viewBox="0 0 160 120" width="150" height="110"><rect x="18" y="22" width="116" height="68" rx="4" fill="#F1EBFF" stroke="#7950D8" stroke-width="4"/>${visual.a ? `<text x="58" y="16" font-size="12" font-weight="700" fill="#1F2937">a = ${visual.a} sm</text><text x="14" y="108" font-size="12" font-weight="700" fill="#1F2937">b = ${visual.b} sm</text>` : ''}</svg>`;
  }
  return '';
}

export function renderGameplayView(container, state) {
  const world = state.worlds.find((w) => w.id === state.activeWorldId) || state.worlds[0];
  if (!world) {
    container.innerHTML = '<div class="card"><p>Hudud topilmadi.</p></div>';
    return;
  }

  const prevStat = state.progress.worldStats?.[world.id];
  const adaptiveDiff = prevStat ? getAdaptiveDifficulty(prevStat.bestPercent) : null;
  const tasks = selectTasksForWorld(
    state.questions,
    world.id,
    world.tasksCount || 6,
    state.settings.gradeFilter,
    adaptiveDiff
  );

  let stepIndex = 0;
  let correctCount = 0;
  let attemptsOnCurrent = 0;
  let usedHintOnCurrent = false;
  let selectedChoice = null;
  let taskResolved = false;

  const hasLab = Boolean(MODULE_MAP[world.module]);
  let showLabMode = hasLab;

  function renderStep() {
    const task = tasks[stepIndex];
    if (!task) {
      finishWorld();
      return;
    }

    attemptsOnCurrent = 0;
    usedHintOnCurrent = false;
    selectedChoice = null;
    taskResolved = false;

    const progressPct = Math.round(((stepIndex) / tasks.length) * 100);

    container.innerHTML = `
      <div class="gameplay-shell anim-fade-in">
        <div class="gameplay-topbar">
          <button type="button" class="btn btn-secondary btn-sm" id="gp-back">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Xarita
          </button>
          <div class="gameplay-meta">
            <span class="badge badge-blue">${world.number}-hudud: ${world.title}</span>
            <span class="badge badge-purple">Bosqich: ${stepIndex + 1} / ${tasks.length}</span>
            <span class="stat-pill"><i class="fa-solid fa-star" aria-hidden="true"></i> <span id="gp-score">${getState().progress.totalScore}</span></span>
          </div>
        </div>

        <div class="progress-track" aria-label="Hudud jarayoni">
          <div class="progress-fill" style="width:${progressPct}%"></div>
        </div>

        <section class="gameplay-stage">
          <div class="question-header">
            <span class="badge badge-yellow">${task.grade}-sinf • ${task.difficulty === 'easy' ? 'Oson' : task.difficulty === 'medium' ? 'O‘rta' : 'Murakkab'}</span>
            ${hasLab ? `
              <button type="button" class="btn btn-secondary btn-sm" id="gp-toggle-lab">
                <i class="fa-solid fa-pen-ruler" aria-hidden="true"></i>
                ${showLabMode ? 'Test topshirig‘iga o‘tish' : 'Amaliy laboratoriyani ochish'}
              </button>
            ` : ''}
          </div>

          <h2 class="question-text" id="gp-question-text">${showLabMode ? 'Amaliy laboratoriya mashqi' : task.question}</h2>

          <div class="interactive-board" id="gp-board"></div>

          <div class="feedback-banner" id="gp-feedback" role="status"></div>

          <div class="gameplay-bottombar">
            <div class="gameplay-actions-left">
              <button type="button" class="btn btn-warning btn-sm" id="gp-help">
                <i class="fa-solid fa-circle-question" aria-hidden="true"></i> Yordam
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="gp-restart">
                <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Qayta
              </button>
            </div>
            <div class="gameplay-actions-right">
              <button type="button" class="btn btn-primary" id="gp-check" ${showLabMode ? 'style="display:none"' : ''}>
                <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Tekshirish
              </button>
              <button type="button" class="btn btn-success" id="gp-next" style="display:none">
                <span>Keyingi topshiriq</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </section>
      </div>
    `;

    const board = container.querySelector('#gp-board');
    const feedbackEl = container.querySelector('#gp-feedback');
    const checkBtn = container.querySelector('#gp-check');
    const nextBtn = container.querySelector('#gp-next');

    function showFeedback(type, html) {
      feedbackEl.className = `feedback-banner is-visible is-${type}`;
      feedbackEl.innerHTML = html;
    }

    async function handleSuccess(earned) {
      if (taskResolved) return;
      taskResolved = true;
      correctCount += 1;
      playCorrect();
      const burst = document.createElement('span');
      burst.className = 'star-burst';
      burst.innerHTML = '<i class="fa-solid fa-star"></i>';
      board.appendChild(burst);

      const res = await recordTaskAttempt({
        worldId: world.id,
        topic: task.topic,
        pointsEarned: earned,
        isCorrect: true,
      });

      const scoreEl = container.querySelector('#gp-score');
      if (scoreEl) scoreEl.textContent = res.progress.totalScore;
      res.newlyUnlocked.forEach((r) => showToast(`Yangi mukofot: ${r.title}!`));

      showFeedback('success', `<i class="fa-solid fa-circle-check"></i><div><strong>To‘g‘ri! (+${earned} ball)</strong></div>`);
      checkBtn.style.display = 'none';
      nextBtn.style.display = 'inline-flex';
    }

    async function handleFailure(reason) {
      attemptsOnCurrent += 1;
      playWrong();
      board.classList.remove('anim-shake');
      void board.offsetWidth;
      board.classList.add('anim-shake');

      await recordTaskAttempt({
        worldId: world.id,
        topic: task.topic,
        pointsEarned: 0,
        isCorrect: false,
      });

      if (attemptsOnCurrent >= 3) {
        usedHintOnCurrent = true;
        const help = getProgressiveHelp(task, 3);
        showFeedback('hint', `<i class="fa-solid fa-lightbulb"></i><div><strong>${help.title}:</strong> ${help.text}${help.svgDemo || ''}</div>`);
      } else {
        const help = getProgressiveHelp(task, attemptsOnCurrent);
        showFeedback('error', `<i class="fa-solid fa-circle-exclamation"></i><div>${reason}<br><small><strong>${help.title}:</strong> ${help.text}</small></div>`);
      }
    }

    if (showLabMode && MODULE_MAP[world.module]) {
      MODULE_MAP[world.module].createInteractiveLab(board, task, (labRes) => {
        if (labRes.passive) return;
        if (labRes.valid) {
          handleSuccess(calculateTaskPoints({ taskType: 'draw', difficulty: task.difficulty, attempts: attemptsOnCurrent + 1, usedHint: usedHintOnCurrent }));
        } else {
          handleFailure(labRes.reason || 'Qayta urinib ko‘ring.');
        }
      });
    } else {
      const visualHtml = renderTaskVisual(task.visual);
      if (task.type === 'choice') {
        board.innerHTML = `${visualHtml}<div class="options-grid" id="gp-options">${task.options.map((opt) => `<button type="button" class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}</div>`;
        board.querySelectorAll('.option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (taskResolved) return;
            playClick();
            selectedChoice = btn.dataset.opt;
            board.querySelectorAll('.option-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
          });
        });
      } else {
        board.innerHTML = `
          ${visualHtml}
          <div class="answer-input-row">
            <input type="text" inputmode="decimal" id="gp-num-input" class="answer-input" placeholder="Javob" aria-label="Javobingiz">
            ${task.unit ? `
              <select id="gp-unit-select" class="answer-input" style="width:110px" aria-label="O‘lchov birligi">
                <option value="sm" ${task.unit === 'sm' ? 'selected' : ''}>sm</option>
                <option value="mm" ${task.unit === 'mm' ? 'selected' : ''}>mm</option>
                <option value="sm²" ${task.unit === 'sm²' ? 'selected' : ''}>sm²</option>
              </select>
            ` : ''}
          </div>
        `;
      }
    }

    checkBtn.addEventListener('click', () => {
      if (taskResolved) return;
      let result;
      if (task.type === 'choice') {
        if (!selectedChoice) {
          showToast('Avval javob variantini tanlang.');
          return;
        }
        result = validateAnswer(task, selectedChoice);
      } else {
        const val = container.querySelector('#gp-num-input')?.value;
        const unit = container.querySelector('#gp-unit-select')?.value || null;
        result = validateAnswer(task, val, unit);
      }

      if (result.isCorrect) {
        const pts = calculateTaskPoints({
          taskType: task.type,
          difficulty: task.difficulty,
          attempts: attemptsOnCurrent + 1,
          usedHint: usedHintOnCurrent,
        });
        handleSuccess(pts);
      } else {
        handleFailure(result.message);
      }
    });

    nextBtn.addEventListener('click', () => {
      playClick();
      showLabMode = false;
      stepIndex += 1;
      renderStep();
    });

    container.querySelector('#gp-back').addEventListener('click', () => navigate('world-map'));
    container.querySelector('#gp-restart').addEventListener('click', () => renderStep());
    container.querySelector('#gp-toggle-lab')?.addEventListener('click', () => {
      showLabMode = !showLabMode;
      renderStep();
    });

    container.querySelector('#gp-help').addEventListener('click', () => {
      usedHintOnCurrent = true;
      const help = getProgressiveHelp(task, Math.max(1, attemptsOnCurrent + 1));
      showFeedback('hint', `<i class="fa-solid fa-lightbulb"></i><div><strong>${help.title}:</strong> ${help.text}${help.svgDemo || ''}</div>`);
    });
  }

  async function finishWorld() {
    const res = await completeWorldSession({
      worldId: world.id,
      correctCount,
      totalCount: tasks.length,
    });
    playLevelUp();

    const rankText = world.id === 'world_9' ? `<p><strong>Darajangiz:</strong> ${getChampionshipRank(res.percent)}</p>` : '';
    openModal({
      title: `${world.title} yakunlandi!`,
      icon: 'fa-trophy',
      bodyHtml: `
        <p><strong>Natija:</strong> ${correctCount} / ${tasks.length} (${res.percent}%)</p>
        <p><strong>Yulduzlar:</strong> ${'<i class="fa-solid fa-star" style="color:#E0A830"></i> '.repeat(res.stars) || 'Qayta mashq qiling'}</p>
        ${rankText}
        ${res.newlyUnlocked.length ? `<p class="badge badge-green">Yangi mukofot: ${res.newlyUnlocked.map((r) => r.title).join(', ')}</p>` : ''}
      `,
      buttons: [
        { label: 'Qayta o‘ynash', icon: 'fa-rotate-right', variant: 'btn-secondary', onClick: () => renderGameplayView(container, getState()) },
        { label: 'Xaritaga qaytish', icon: 'fa-map', variant: 'btn-primary', onClick: () => navigate('world-map') },
      ],
    });
  }

  renderStep();
}
