/**
 * game.js — 5 ta interaktiv o‘yin modulini boshqaruvchi dvigatel.
 * Modullar: Sonni yasang, Katta sonni top, Matematik ko‘prik, Raqamli labirint, Sirli xazina.
 */
(function (RS) {
  'use strict';

  const fmt = (n) => RS.Validator.formatNumber(n);

  let session = null;

  async function startLevel(levelConfig, onExit, onComplete) {
    const tasks = await RS.Questions.buildLevelTasks(levelConfig);
    session = {
      level: levelConfig,
      tasks,
      index: 0,
      attempt: 1,
      locked: false,
      tracker: RS.Scoring.createSessionTracker(tasks.length),
      onExit,
      onComplete,
      // Per-question transient UI state
      selectedBankDigit: null,
      slotValues: [],
      selectedCompare: null,
      orderPicked: [],
      buildMaxDigits: [],
      selectedOps: []
    };
    renderCurrentTask();
  }

  function currentTask() {
    return session ? session.tasks[session.index] : null;
  }

  function resetTaskUIState(q) {
    session.attempt = 1;
    session.locked = false;
    session.selectedBankDigit = null;
    session.slotValues = q.type === 'place_value' ? new Array(q.digits.length).fill(null) : [];
    session.selectedCompare = null;
    session.orderPicked = [];
    session.buildMaxDigits = [];
    session.selectedOps = [];
  }

  function renderCurrentTask() {
    const root = document.getElementById('app');
    if (!root || !session) return;

    const q = currentTask();
    if (!q) {
      finishSession();
      return;
    }

    if (session.attempt === 1 && !session.locked && session.slotValues.length === 0 && q.type === 'place_value') {
      session.slotValues = new Array(q.digits.length).fill(null);
    }

    const progressPct = Math.round((session.index / session.tasks.length) * 100);

    root.innerHTML = `
      <div class="game-shell anim-pop">
        <div class="game-topbar">
          <button class="btn btn-outline" id="btn-game-back" type="button">
            <i class="fa-solid fa-arrow-left"></i> Orqaga
          </button>
          <div class="game-progress-wrap">
            <div class="game-progress-label">
              <span>${session.level.id}-daraja: ${session.level.title}</span>
              <span>${session.index + 1} / ${session.tasks.length}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${progressPct}%"></div>
            </div>
          </div>
          <div class="stat-pill score">
            <i class="fa-solid fa-star"></i>
            <span>${session.tracker.sessionScore} ball</span>
          </div>
          <button class="btn btn-yellow" id="btn-hint" type="button" title="Yordam">
            <i class="fa-solid fa-lightbulb"></i> Yordam
          </button>
        </div>

        <div class="game-arena" id="game-arena"></div>
      </div>
    `;

    document.getElementById('btn-game-back').addEventListener('click', () => {
      RS.Audio.playClick();
      session.onExit();
    });

    document.getElementById('btn-hint').addEventListener('click', () => {
      RS.Audio.playClick();
      showFeedback('hint', 'fa-solid fa-lightbulb', `Maslahat: ${q.explanation}`);
    });

    const arena = document.getElementById('game-arena');
    renderModule(arena, q);
  }

  function renderModule(arena, q) {
    switch (q.type) {
      case 'place_value':
        renderPlaceValue(arena, q);
        break;
      case 'compare':
        renderCompare(arena, q);
        break;
      case 'order':
        renderOrder(arena, q);
        break;
      case 'build_max':
        renderBuildMax(arena, q);
        break;
      case 'bridge':
        renderBridge(arena, q);
        break;
      case 'maze':
        renderMaze(arena, q);
        break;
      case 'treasure':
        renderTreasure(arena, q);
        break;
      default:
        renderBridge(arena, q);
    }
  }

  /* ========================================================================
     4.1. SONNI YASANG — Xona birliklari konstruktori
     ======================================================================== */
  function renderPlaceValue(arena, q) {
    const expandedLive = session.slotValues.map((v, idx) => {
      const digit = v === null ? '?' : v;
      return v === null ? '?' : fmt(Number(digit) * q.places[idx].power);
    }).join(' + ');

    arena.innerHTML = `
      <div class="question-prompt">${q.prompt}</div>
      <div class="math-number-box"><span class="math-number">${fmt(q.number)}</span></div>

      <div class="place-slots" id="place-slots">
        ${q.places.map((p, idx) => `
          <div class="place-slot-card" data-color="${p.colorKey}" data-slot="${idx}">
            <span class="place-slot-title">${p.label}</span>
            <button type="button" class="place-slot-drop" data-slot="${idx}" aria-label="${p.label} xonasi">
              ${session.slotValues[idx] !== null ? session.slotValues[idx] : ''}
            </button>
          </div>
        `).join('')}
      </div>

      <div class="expanded-preview" id="expanded-preview">
        ${expandedLive} = ${fmt(q.number)}
      </div>

      <div class="digit-bank" id="digit-bank">
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `
          <button type="button"
            class="digit-tile ${session.selectedBankDigit === d ? 'selected' : ''}"
            draggable="true"
            data-digit="${d}">${d}</button>
        `).join('')}
      </div>

      <div id="feedback-area"></div>

      <div class="options-row">
        <button type="button" class="btn btn-outline" id="btn-clear-slots">
          <i class="fa-solid fa-rotate-right"></i> Tozalash
        </button>
        <button type="button" class="btn btn-green btn-lg" id="btn-check-pv">
          <i class="fa-solid fa-circle-check"></i> Javobni tekshirish
        </button>
      </div>
    `;

    // Click-to-select digit & click-to-place into slot
    arena.querySelectorAll('.digit-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        RS.Audio.playClick();
        const d = Number(tile.dataset.digit);
        session.selectedBankDigit = d;
        // Auto-fill first empty slot if user just taps a digit quickly
        const emptyIdx = session.slotValues.findIndex((v) => v === null);
        if (emptyIdx !== -1) {
          session.slotValues[emptyIdx] = d;
          session.selectedBankDigit = null;
        }
        renderModule(arena, q);
      });

      tile.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', tile.dataset.digit);
      });
    });

    arena.querySelectorAll('.place-slot-card').forEach((card) => {
      const idx = Number(card.dataset.slot);
      const dropBtn = card.querySelector('.place-slot-drop');

      dropBtn.addEventListener('click', () => {
        RS.Audio.playClick();
        if (session.selectedBankDigit !== null) {
          session.slotValues[idx] = session.selectedBankDigit;
          session.selectedBankDigit = null;
        } else {
          session.slotValues[idx] = null;
        }
        renderModule(arena, q);
      });

      card.addEventListener('dragover', (e) => {
        e.preventDefault();
        card.classList.add('drag-over');
      });

      card.addEventListener('dragleave', () => {
        card.classList.remove('drag-over');
      });

      card.addEventListener('drop', (e) => {
        e.preventDefault();
        card.classList.remove('drag-over');
        const val = Number(e.dataTransfer.getData('text/plain'));
        if (!Number.isNaN(val)) {
          RS.Audio.playClick();
          session.slotValues[idx] = val;
          renderModule(arena, q);
        }
      });
    });

    document.getElementById('btn-clear-slots').addEventListener('click', () => {
      RS.Audio.playClick();
      session.slotValues = new Array(q.digits.length).fill(null);
      renderModule(arena, q);
    });

    document.getElementById('btn-check-pv').addEventListener('click', () => {
      const res = RS.Validator.validatePlaceValue(q, session.slotValues);
      handleValidationResult(res);
    });
  }

  /* ========================================================================
     4.2. KATTA SONNI TOP — Taqqoslash, tartiblash va eng katta son yasash
     ======================================================================== */
  function renderCompare(arena, q) {
    arena.innerHTML = `
      <div class="question-prompt">${q.prompt}</div>
      <div class="compare-stage">
        <div class="compare-card">${fmt(q.a)}</div>
        <div class="compare-sign-slot">${session.selectedCompare || '?'}</div>
        <div class="compare-card">${fmt(q.b)}</div>
      </div>
      <div class="options-row">
        ${['>', '<', '='].map((sign) => `
          <button type="button" class="option-btn ${session.selectedCompare === sign ? 'selected' : ''}" data-sign="${sign}">
            ${sign}
          </button>
        `).join('')}
      </div>
      <div id="feedback-area"></div>
    `;

    arena.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.locked) return;
        session.selectedCompare = btn.dataset.sign;
        const res = RS.Validator.validateCompare(q, session.selectedCompare);
        handleValidationResult(res);
      });
    });
  }

  function renderOrder(arena, q) {
    const remaining = q.numbers.filter((n) => !session.orderPicked.includes(n));
    arena.innerHTML = `
      <div class="question-prompt">${q.prompt}</div>
      <div class="expanded-preview">
        Tanlangan tartib: ${session.orderPicked.length ? session.orderPicked.map(fmt).join(' → ') : 'Pastdagi sonlarni ketma-ket bosing'}
      </div>
      <div class="compare-stage">
        ${remaining.map((n) => `
          <button type="button" class="compare-card clickable" data-num="${n}">${fmt(n)}</button>
        `).join('')}
      </div>
      <div id="feedback-area"></div>
      <div class="options-row">
        <button type="button" class="btn btn-outline" id="btn-reset-order">
          <i class="fa-solid fa-rotate-right"></i> Qayta tanlash
        </button>
        <button type="button" class="btn btn-green btn-lg" id="btn-check-order">
          <i class="fa-solid fa-circle-check"></i> Tekshirish
        </button>
      </div>
    `;

    arena.querySelectorAll('.compare-card.clickable').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.locked) return;
        RS.Audio.playClick();
        session.orderPicked.push(Number(btn.dataset.num));
        renderModule(arena, q);
      });
    });

    document.getElementById('btn-reset-order').addEventListener('click', () => {
      RS.Audio.playClick();
      session.orderPicked = [];
      renderModule(arena, q);
    });

    document.getElementById('btn-check-order').addEventListener('click', () => {
      const res = RS.Validator.validateOrder(q, session.orderPicked);
      handleValidationResult(res);
    });
  }

  function renderBuildMax(arena, q) {
    const usedIndices = new Set(session.buildMaxDigits.map((item) => item.idx));
    const currentStr = session.buildMaxDigits.map((item) => item.digit).join('');

    arena.innerHTML = `
      <div class="question-prompt">${q.prompt}</div>
      <div class="math-number-box">
        <span class="math-number">${currentStr ? fmt(currentStr) : '?'}</span>
      </div>
      <div class="digit-bank">
        ${q.digits.map((d, idx) => `
          <button type="button" class="digit-tile" data-idx="${idx}" data-digit="${d}" ${usedIndices.has(idx) ? 'disabled style="opacity:0.35"' : ''}>
            ${d}
          </button>
        `).join('')}
      </div>
      <div id="feedback-area"></div>
      <div class="options-row">
        <button type="button" class="btn btn-outline" id="btn-reset-bmax">
          <i class="fa-solid fa-rotate-right"></i> Tozalash
        </button>
        <button type="button" class="btn btn-green btn-lg" id="btn-check-bmax">
          <i class="fa-solid fa-circle-check"></i> Tekshirish
        </button>
      </div>
    `;

    arena.querySelectorAll('.digit-tile:not([disabled])').forEach((tile) => {
      tile.addEventListener('click', () => {
        if (session.locked) return;
        RS.Audio.playClick();
        session.buildMaxDigits.push({ idx: Number(tile.dataset.idx), digit: tile.dataset.digit });
        renderModule(arena, q);
      });
    });

    document.getElementById('btn-reset-bmax').addEventListener('click', () => {
      RS.Audio.playClick();
      session.buildMaxDigits = [];
      renderModule(arena, q);
    });

    document.getElementById('btn-check-bmax').addEventListener('click', () => {
      if (currentStr.length < q.digits.length) {
        showFeedback('error', 'fa-solid fa-circle-xmark', 'Barcha raqamlardan foydalaning.');
        return;
      }
      const res = RS.Validator.validateBuildMax(q, currentStr);
      handleValidationResult(res);
    });
  }

  /* ========================================================================
     4.3. MATEMATIK KO‘PRIK — Arifmetik amallar
     ======================================================================== */
  function renderBridge(arena, q) {
    const totalPlanks = Math.min(10, session.tasks.length);
    const builtCount = Math.round((session.index / session.tasks.length) * totalPlanks);
    const isColumn = q.op === '+' || q.op === '-';

    arena.innerHTML = `
      <div class="bridge-visual">
        <div class="game-progress-label">
          <span><i class="fa-solid fa-bridge"></i> Ko‘prik qurilishi</span>
          <span>${builtCount} / ${totalPlanks} bo‘lak</span>
        </div>
        <div class="bridge-track">
          ${Array.from({ length: totalPlanks }).map((_, i) => `
            <div class="bridge-plank ${i < builtCount ? 'built' : ''}"></div>
          `).join('')}
        </div>
      </div>

      <div class="question-prompt">${q.prompt}</div>

      ${isColumn ? `
        <div class="column-arithmetic">
          <div>${fmt(q.a)}</div>
          <div class="column-row"><span class="column-op">${q.opSymbol}</span><span>${fmt(q.b)}</span></div>
          <div class="column-line"></div>
        </div>
      ` : `
        <div class="math-number-box">
          <span class="math-number">${fmt(q.a)} ${q.opSymbol} ${fmt(q.b)} = ?</span>
        </div>
      `}

      <div class="answer-input-wrap">
        <input type="text" inputmode="numeric" class="answer-input" id="arith-answer" placeholder="Javob" autocomplete="off">
        ${q.hasRemainder ? `
          <input type="text" inputmode="numeric" class="answer-input" id="arith-rem" placeholder="Qoldiq" style="max-width:130px" autocomplete="off">
        ` : ''}
        <button type="button" class="btn btn-green btn-lg" id="btn-check-arith">
          <i class="fa-solid fa-circle-check"></i> Tekshirish
        </button>
      </div>

      <div class="math-keypad" id="math-keypad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '⌫'].map((k) => `
          <button type="button" class="keypad-btn" data-key="${k}">${k}</button>
        `).join('')}
      </div>

      <div id="feedback-area"></div>
    `;

    const inputEl = document.getElementById('arith-answer');
    const remEl = document.getElementById('arith-rem');
    let activeInput = inputEl;
    inputEl.focus();

    inputEl.addEventListener('focus', () => { activeInput = inputEl; });
    if (remEl) remEl.addEventListener('focus', () => { activeInput = remEl; });

    const submit = () => {
      if (session.locked) return;
      const res = RS.Validator.validateArithmetic(q, inputEl.value, remEl ? remEl.value : 0);
      handleValidationResult(res);
    };

    document.getElementById('btn-check-arith').addEventListener('click', submit);
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });

    arena.querySelectorAll('.keypad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        RS.Audio.playClick();
        const k = btn.dataset.key;
        if (k === 'C') activeInput.value = '';
        else if (k === '⌫') activeInput.value = activeInput.value.slice(0, -1);
        else activeInput.value += k;
        activeInput.focus();
      });
    });
  }

  /* ========================================================================
     4.4. RAQAMLI LABIRINT
     ======================================================================== */
  function renderMaze(arena, q) {
    const steps = 6;
    const currentStep = session.index % steps;

    arena.innerHTML = `
      <div class="maze-board">
        ${Array.from({ length: steps }).map((_, i) => `
          <div class="maze-node ${i < currentStep ? 'passed' : i === currentStep ? 'current' : ''}">
            ${i === currentStep
              ? '<img src="assets/characters/hero.svg" alt="Qahramon">'
              : i < currentStep
                ? '<i class="fa-solid fa-check"></i>'
                : i + 1}
          </div>
          ${i < steps - 1 ? `<div class="maze-connector ${i < currentStep ? 'passed' : ''}"></div>` : ''}
        `).join('')}
      </div>

      <div class="question-prompt">${q.prompt}</div>

      <div class="maze-doors">
        ${q.options.map((opt, idx) => `
          <button type="button" class="maze-door-btn" data-val="${opt}">
            <span class="badge badge-blue">${idx + 1}-yo‘l</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>

      <div id="feedback-area"></div>
    `;

    arena.querySelectorAll('.maze-door-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.locked) return;
        const res = RS.Validator.validateMaze(q, btn.dataset.val);
        handleValidationResult(res);
      });
    });
  }

  /* ========================================================================
     4.5. SIRLI XAZINA — Matnli masalalar
     ======================================================================== */
  function renderTreasure(arena, q) {
    const opLabels = { '+': '+', '-': '−', '*': '×', '/': '÷' };

    arena.innerHTML = `
      <div class="question-prompt">${q.prompt}</div>

      <div class="treasure-layout">
        <div class="treasure-chest-box">
          <img id="chest-img" src="assets/images/chest-closed.svg" alt="Sirli xazina sandig‘i" class="anim-float">
          <span class="badge badge-yellow"><i class="fa-solid fa-lock"></i> Sandiq yopiq</span>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.85rem;">
          <div class="story-text">${q.text}</div>

          <div>
            <strong>1-qadam: Kerakli amallar ketma-ketligini tanlang (${q.ops.length} ta amal):</strong>
            <div class="options-row" style="justify-content:flex-start; margin-top:0.45rem;">
              ${['+', '-', '*', '/'].map((op) => `
                <button type="button" class="option-btn" data-op="${op}">${opLabels[op]}</button>
              `).join('')}
              <button type="button" class="btn btn-outline" id="btn-clear-ops">
                <i class="fa-solid fa-rotate-right"></i>
              </button>
            </div>
            <div style="margin-top:0.4rem; font-weight:800; color:var(--purple);">
              Tanlangan amallar: ${session.selectedOps.length ? session.selectedOps.map((o) => opLabels[o]).join(' → ') : '—'}
            </div>
          </div>

          <div>
            <strong>2-qadam: Yakuniy javobni kiriting (${q.unit}):</strong>
            <div class="answer-input-wrap" style="justify-content:flex-start; margin-top:0.45rem;">
              <input type="text" inputmode="numeric" class="answer-input" id="treasure-answer" placeholder="Javob" autocomplete="off">
              <button type="button" class="btn btn-green btn-lg" id="btn-check-treasure">
                <i class="fa-solid fa-circle-check"></i> Sandiqni ochish
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="feedback-area"></div>
    `;

    arena.querySelectorAll('[data-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.locked) return;
        RS.Audio.playClick();
        if (session.selectedOps.length < q.ops.length) {
          session.selectedOps.push(btn.dataset.op);
          renderModule(arena, q);
        }
      });
    });

    document.getElementById('btn-clear-ops').addEventListener('click', () => {
      RS.Audio.playClick();
      session.selectedOps = [];
      renderModule(arena, q);
    });

    document.getElementById('btn-check-treasure').addEventListener('click', () => {
      if (session.locked) return;
      const ans = document.getElementById('treasure-answer').value;
      const res = RS.Validator.validateTreasure(q, session.selectedOps, ans);
      if (res.correct) {
        const chest = document.getElementById('chest-img');
        if (chest) chest.src = 'assets/images/chest-open.svg';
      }
      handleValidationResult(res);
    });
  }

  /* ========================================================================
     JAVOBNI QAYTA ISHLASH VA KEYINGI TOPSHIRIQ
     ======================================================================== */
  function showFeedback(type, icon, text) {
    const area = document.getElementById('feedback-area');
    if (!area) return;
    area.innerHTML = `
      <div class="feedback-banner ${type} anim-pop">
        <i class="${icon}" style="font-size:1.35rem; margin-top:2px;"></i>
        <div>${text}</div>
      </div>
    `;
  }

  function handleValidationResult(res) {
    const q = currentTask();
    const arena = document.getElementById('game-arena');

    if (res.correct) {
      session.locked = true;
      const { points, bonusMsg } = RS.Scoring.recordCorrect(session.tracker, session.attempt);
      RS.Audio.playCorrect();
      if (bonusMsg) {
        RS.Audio.playReward();
        RS.Animations.showToast(bonusMsg, 'success', 'fa-solid fa-trophy');
      }
      showFeedback('success', 'fa-solid fa-circle-check', `${res.message} (+${points} ball)`);
      appendNextButton();
    } else {
      RS.Audio.playWrong();
      RS.Animations.trigger(arena, 'anim-shake');

      if (session.attempt === 1) {
        session.attempt = 2;
        showFeedback('error', 'fa-solid fa-circle-xmark', `${res.message} Yana bir bor urinib ko‘ring!`);
      } else {
        session.locked = true;
        RS.Scoring.recordWrong(session.tracker);
        showFeedback('error', 'fa-solid fa-circle-xmark', `${res.message} To‘g‘ri izoh: ${q.explanation}`);
        appendNextButton();
      }
    }
  }

  function appendNextButton() {
    const area = document.getElementById('feedback-area');
    if (!area) return;
    const isLast = session.index >= session.tasks.length - 1;
    const btnWrap = document.createElement('div');
    btnWrap.style.marginTop = '0.75rem';
    btnWrap.style.display = 'flex';
    btnWrap.style.justifyContent = 'center';
    btnWrap.innerHTML = `
      <button type="button" class="btn btn-primary btn-lg" id="btn-next-task">
        ${isLast ? 'Natijani ko‘rish' : 'Keyingi topshiriq'} <i class="fa-solid fa-arrow-right"></i>
      </button>
    `;
    area.appendChild(btnWrap);
    document.getElementById('btn-next-task').addEventListener('click', () => {
      RS.Audio.playClick();
      session.index += 1;
      if (session.index < session.tasks.length) {
        resetTaskUIState(session.tasks[session.index]);
        renderCurrentTask();
      } else {
        finishSession();
      }
    });
  }

  function finishSession() {
    const summary = RS.Scoring.finalizeSession(session.tracker, session.level.minPassPercent);
    if (summary.passed) {
      RS.Audio.playLevelComplete();
    }
    session.onComplete(session.level, summary);
  }

  RS.Game = { startLevel };
})(window.RS = window.RS || {});
