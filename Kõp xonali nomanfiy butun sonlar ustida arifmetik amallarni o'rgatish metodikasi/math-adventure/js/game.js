(function (global) {
  const { Arithmetic, Questions, Progress, Storage, Sound, UI } = global.MathApp;

  let appState = null;
  let session = null;
  let timerHandle = null;
  let activeInputEl = null;

  function setState(state) {
    appState = state;
  }

  function clearTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startSession(config) {
    clearTimer();
    session = {
      mode: config.mode, // 'campaign', 'placeValue', 'learn', 'practice', 'test', 'speed', 'word', 'mistakes'
      regionId: config.regionId || null,
      stageNum: config.stageNum || null,
      operation: config.operation || 'add',
      difficulty: config.difficulty || 1,
      totalQuestions: config.mode === 'speed' ? 999 : (config.totalQuestions || 5),
      currentIndex: 0,
      scoreEarned: 0,
      correctCount: 0,
      wrongCount: 0,
      consecutiveCorrect: 0,
      consecutiveWrong: 0,
      timeLimitSec: config.timeLimitSec || 0,
      remainingSec: config.timeLimitSec || 0,
      perQuestionSec: config.perQuestionSec || 0,
      questions: [],
      currentQuestion: null,
      questionStartTime: Date.now(),
      attemptsLeft: 3,
      answeredCurrent: false,
      scoredCurrent: false,
      stageParams: config.stageParams || {},
      testHistory: []
    };

    UI.showView('view-play');
    updateTopBar();

    if (session.mode === 'speed' && session.timeLimitSec > 0) {
      startSessionTimer();
    }

    loadNextQuestion();
  }

  function startSessionTimer() {
    const timerEl = document.getElementById('play-timer-display');
    timerEl.classList.remove('hidden');
    timerEl.textContent = `⏱️ ${formatTime(session.remainingSec)}`;

    timerHandle = setInterval(() => {
      session.remainingSec -= 1;
      timerEl.textContent = `⏱️ ${formatTime(Math.max(0, session.remainingSec))}`;
      if (session.remainingSec <= 0) {
        clearTimer();
        finishSession();
      }
    }, 1000);
  }

  function startPerQuestionTimer() {
    clearTimer();
    if (!session.perQuestionSec) return;
    let left = session.perQuestionSec;
    const timerEl = document.getElementById('play-timer-display');
    timerEl.classList.remove('hidden');
    timerEl.textContent = `⏱️ ${formatTime(left)}`;

    timerHandle = setInterval(() => {
      left -= 1;
      timerEl.textContent = `⏱️ ${formatTime(Math.max(0, left))}`;
      if (left <= 0) {
        clearTimer();
        handleCheckAnswer(true);
      }
    }, 1000);
  }

  function updateTopBar() {
    const regionLabel = document.getElementById('play-region-name');
    const stageLabel = document.getElementById('play-stage-label');
    const qNumEl = document.getElementById('play-question-num');
    const fillEl = document.getElementById('play-progress-fill');

    if (session.mode === 'campaign' && session.regionId) {
      const reg = Progress.getRegionById(session.regionId);
      regionLabel.textContent = reg.name;
      stageLabel.textContent = `${session.stageNum}-bosqich`;
    } else {
      const titles = {
        placeValue: 'Xona birliklari vodiysi',
        learn: 'O‘rganish rejimi',
        practice: 'Mashq rejimi',
        test: 'Sinov rejimi',
        speed: 'Tezkor hisoblash',
        word: 'Amaliy masalalar',
        mistakes: 'Xatolar ustida ishlash'
      };
      regionLabel.textContent = titles[session.mode] || 'Matematik mashq';
      stageLabel.textContent = `${session.difficulty}-daraja`;
    }

    if (session.mode === 'speed') {
      qNumEl.textContent = `Yechilgan: ${session.currentIndex}`;
      fillEl.style.width = '100%';
    } else {
      const num = Math.min(session.currentIndex + 1, session.totalQuestions);
      qNumEl.textContent = `Topshiriq: ${num} / ${session.totalQuestions}`;
      const pct = Math.round((session.currentIndex / session.totalQuestions) * 100);
      fillEl.style.width = `${pct}%`;
    }

    document.getElementById('play-score').textContent = appState.totalScore;
    document.getElementById('play-stars').textContent = appState.stars;
    document.getElementById('play-attempts').textContent = session.attemptsLeft;
  }

  function buildNextQuestion() {
    if (session.mode === 'mistakes' && appState.mistakes.length > 0) {
      const m = appState.mistakes[session.currentIndex % appState.mistakes.length];
      return Questions.generateQuestion({
        operation: m.opKey === 'word' ? 'word' : (m.opKey || 'add'),
        difficulty: m.difficulty || 2,
        interactive: true,
        requireBorrow: m.opKey === 'sub',
        requireCarry: m.opKey === 'add'
      });
    }

    const params = {
      operation: session.stageParams.operation || session.operation,
      difficulty: session.difficulty,
      interactive: session.mode === 'speed' || session.mode === 'test' ? false : (session.stageParams.interactive !== false),
      requireCarry: Boolean(session.stageParams.requireCarry),
      requireBorrow: Boolean(session.stageParams.requireBorrow),
      allowZeroBorrow: Boolean(session.stageParams.allowZeroBorrow),
      threeOperands: Boolean(session.stageParams.threeOperands),
      withRemainder: Boolean(session.stageParams.withRemainder),
      multiplierDigits: session.stageParams.multiplierDigits || null,
      divisorDigits: session.stageParams.divisorDigits || null,
      checkByInverse: Boolean(session.stageParams.checkByInverse)
    };

    if (params.operation === 'word' && session.stageParams.preferredOp) {
      return Questions.generateWordProblem(session.difficulty, session.stageParams.preferredOp);
    }

    return Questions.generateQuestion(params);
  }

  function loadNextQuestion() {
    if (session.mode !== 'speed' && session.currentIndex >= session.totalQuestions) {
      finishSession();
      return;
    }

    session.currentQuestion = buildNextQuestion();
    session.attemptsLeft = session.mode === 'test' || session.mode === 'speed' ? 1 : 3;
    session.answeredCurrent = false;
    session.scoredCurrent = false;
    session.questionStartTime = Date.now();
    activeInputEl = null;

    updateTopBar();
    renderQuestionWorkspace(session.currentQuestion);

    const feedbackEl = document.getElementById('play-feedback');
    feedbackEl.className = 'feedback-box hidden';
    feedbackEl.textContent = '';

    document.getElementById('btn-check-answer').classList.remove('hidden');
    document.getElementById('btn-next-question').classList.add('hidden');
    const hintBtn = document.getElementById('btn-hint');
    hintBtn.classList.toggle('hidden', session.mode === 'test' || session.mode === 'speed');

    const banner = document.getElementById('play-mode-banner');
    if (session.mode === 'learn') {
      banner.classList.remove('hidden');
      banner.textContent = '📘 O‘rganish rejimi: Har bir qadamni tushunib bajaring. Xato bo‘lsa izoh beriladi.';
    } else if (session.mode === 'test') {
      banner.classList.remove('hidden');
      banner.textContent = '📝 Sinov rejimi: Natijalar sinov yakunida ko‘rsatiladi.';
      startPerQuestionTimer();
    } else {
      banner.classList.add('hidden');
      if (session.mode !== 'speed') {
        document.getElementById('play-timer-display').classList.add('hidden');
      }
    }
  }

  function renderQuestionWorkspace(q) {
    const container = document.getElementById('play-question-container');
    container.innerHTML = '';
    const numpad = document.getElementById('play-numpad');
    numpad.classList.add('hidden');

    const prompt = document.createElement('p');
    prompt.className = 'question-prompt';
    prompt.textContent = q.prompt;
    container.appendChild(prompt);

    if (q.type === 'placeValue') {
      renderPlaceValueBoard(container, q);
    } else if (q.type === 'columnAdd') {
      renderColumnAddBoard(container, q);
    } else if (q.type === 'columnSub') {
      renderColumnSubBoard(container, q);
    } else if (q.type === 'columnMul') {
      renderColumnMulBoard(container, q);
    } else if (q.type === 'longDiv') {
      renderLongDivBoard(container, q);
    } else if (q.type === 'word') {
      renderWordProblemBoard(container, q);
      numpad.classList.remove('hidden');
    } else {
      renderDirectBoard(container, q);
      numpad.classList.remove('hidden');
    }
  }

  /* ==================== 1. PLACE VALUE BOARD ==================== */
  function renderPlaceValueBoard(container, q) {
    const cols = Arithmetic.decomposePlaceValue(q.number);
    const digits = String(q.number).split('');
    const shuffled = [...digits].sort(() => Math.random() - 0.5);
    let selectedTile = null;

    const board = document.createElement('div');
    board.className = 'math-board anim-pop';

    const numDisp = document.createElement('div');
    numDisp.className = 'pv-number-display';
    numDisp.textContent = Arithmetic.formatNumber(q.number);
    board.appendChild(numDisp);

    const tray = document.createElement('div');
    tray.className = 'pv-tiles-tray';
    shuffled.forEach((d, idx) => {
      const tile = document.createElement('div');
      tile.className = 'pv-tile';
      tile.textContent = d;
      tile.draggable = true;
      tile.dataset.tileId = `t_${idx}`;
      tile.dataset.digit = d;

      tile.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ id: tile.dataset.tileId, digit: d }));
      });
      tile.addEventListener('click', () => {
        Sound.playClick();
        tray.querySelectorAll('.pv-tile').forEach((t) => t.classList.remove('selected'));
        selectedTile = tile;
        tile.classList.add('selected');
      });
      tray.appendChild(tile);
    });
    board.appendChild(tray);

    const colsWrap = document.createElement('div');
    colsWrap.className = 'pv-columns';

    const dropzones = [];
    cols.forEach((c) => {
      const box = document.createElement('div');
      box.className = 'pv-col-box';
      box.innerHTML = `<small>${c.placeName}</small><small style="color:#6B7280">(${Arithmetic.formatNumber(c.placeValue)})</small>`;

      const dz = document.createElement('div');
      dz.className = 'pv-dropzone';
      dz.dataset.expected = String(c.digit);
      dz.dataset.value = '';
      dz.textContent = '?';

      dz.addEventListener('dragover', (e) => e.preventDefault());
      dz.addEventListener('drop', (e) => {
        e.preventDefault();
        try {
          const data = JSON.parse(e.dataTransfer.getData('text/plain'));
          dz.textContent = data.digit;
          dz.dataset.value = data.digit;
          Sound.playClick();
        } catch (err) {}
      });
      dz.addEventListener('click', () => {
        if (selectedTile) {
          dz.textContent = selectedTile.dataset.digit;
          dz.dataset.value = selectedTile.dataset.digit;
          selectedTile.classList.remove('selected');
          selectedTile = null;
          Sound.playClick();
        } else if (dz.dataset.value) {
          dz.textContent = '?';
          dz.dataset.value = '';
        }
      });

      dropzones.push(dz);
      box.appendChild(dz);
      colsWrap.appendChild(box);
    });
    board.appendChild(colsWrap);

    // Expanded sum inputs
    const expLabel = document.createElement('p');
    expLabel.style.margin = '8px 0 2px';
    expLabel.style.fontWeight = '700';
    expLabel.textContent = 'Tarkibiy qismlarga ajratib yozing:';
    board.appendChild(expLabel);

    const expRow = document.createElement('div');
    expRow.className = 'pv-expanded-row';
    const expInputs = [];
    cols.forEach((c, idx) => {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.inputMode = 'numeric';
      inp.className = 'pv-expanded-input';
      inp.placeholder = c.placeName;
      inp.dataset.expected = String(c.expandedValue);
      inp.addEventListener('focus', () => { activeInputEl = inp; });
      expInputs.push(inp);
      expRow.appendChild(inp);
      if (idx < cols.length - 1) {
        const plus = document.createElement('span');
        plus.textContent = '+';
        plus.style.fontWeight = '800';
        expRow.appendChild(plus);
      }
    });
    board.appendChild(expRow);
    container.appendChild(board);

    q.evaluateAnswer = () => {
      const allPlaced = dropzones.every((dz) => dz.dataset.value !== '');
      const allExpFilled = expInputs.every((inp) => inp.value.trim() !== '');
      if (!allPlaced || !allExpFilled) {
        return { empty: true, message: 'Barcha xona ustunlarini va tarkibiy qismlarni to‘ldiring!' };
      }

      const colsOk = dropzones.every((dz) => dz.dataset.value === dz.dataset.expected);
      let expSum = 0;
      let expOk = true;
      expInputs.forEach((inp) => {
        const parsed = Arithmetic.parseNonNegativeInt(inp.value);
        if (parsed === null || Number(parsed) !== Number(inp.dataset.expected)) {
          expOk = false;
        }
        expSum += Number(parsed || 0);
      });

      const isCorrect = colsOk && expOk && expSum === q.number;
      const hint = cols.map((c) => Arithmetic.formatNumber(c.expandedValue)).join(' + ') + ' = ' + Arithmetic.formatNumber(q.number);
      return {
        isCorrect,
        explanation: isCorrect
          ? `Ajoyib! ${hint}`
          : `Xona birliklarini tekshiring. To‘g‘ri ajratish: ${hint}`
      };
    };
  }

  /* ==================== 2. COLUMN ADDITION ==================== */
  function renderColumnAddBoard(container, q) {
    const info = Arithmetic.getAdditionSteps(q.operands);
    const cols = info.maxLen + (info.steps.length > info.maxLen ? 1 : 0);
    const board = document.createElement('div');
    board.className = 'math-board anim-pop';

    const grid = document.createElement('div');
    grid.className = 'col-grid';
    grid.style.gridTemplateColumns = `32px repeat(${cols}, 44px)`;

    // Carry row
    const carryInputs = [];
    grid.appendChild(document.createElement('div'));
    for (let c = 0; c < cols; c++) {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 1;
      inp.inputMode = 'numeric';
      inp.className = 'carry-input';
      inp.title = 'Dildagi son';
      inp.placeholder = '·';
      inp.addEventListener('focus', () => { activeInputEl = inp; });
      carryInputs.push(inp);
      grid.appendChild(inp);
    }

    // Operand rows
    q.operands.forEach((op, rIdx) => {
      const opSign = document.createElement('div');
      opSign.className = 'col-cell';
      opSign.textContent = rIdx === q.operands.length - 1 ? '+' : '';
      grid.appendChild(opSign);

      const padded = String(op).padStart(cols, ' ');
      for (let c = 0; c < cols; c++) {
        const cell = document.createElement('div');
        cell.className = 'col-cell';
        cell.textContent = padded[c] === ' ' ? '' : padded[c];
        grid.appendChild(cell);
      }
    });

    const div = document.createElement('div');
    div.className = 'col-divider';
    grid.appendChild(div);

    // Result inputs (right-to-left focus)
    const resultStr = String(info.total).padStart(cols, '0');
    const resultInputs = [];
    grid.appendChild(document.createElement('div'));
    for (let c = 0; c < cols; c++) {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 1;
      inp.inputMode = 'numeric';
      inp.className = 'digit-input';
      inp.dataset.expected = resultStr[c];
      inp.addEventListener('focus', () => { activeInputEl = inp; });
      inp.addEventListener('input', () => {
        if (inp.value.length === 1 && c > 0) {
          resultInputs[c - 1].focus();
        }
      });
      resultInputs.push(inp);
      grid.appendChild(inp);
    }

    board.appendChild(grid);
    container.appendChild(board);

    // Focus rightmost unit column
    setTimeout(() => resultInputs[resultInputs.length - 1].focus(), 50);

    q.evaluateAnswer = () => {
      const rawDigits = resultInputs.map((i) => i.value.trim());
      if (rawDigits.every((d) => d === '')) {
        return { empty: true, message: 'Natija raqamlarini birliklar xonasidan boshlab kiriting!' };
      }
      const joined = rawDigits.map((d) => (d === '' ? '0' : d)).join('');
      const parsed = Arithmetic.parseNonNegativeInt(joined);
      if (parsed === null) {
        return { empty: true, message: 'Faqat raqam kiriting!' };
      }
      const isCorrect = Number(parsed) === info.total;
      resultInputs.forEach((inp) => {
        const val = inp.value.trim() || '0';
        inp.classList.remove('correct', 'wrong');
        inp.classList.add(val === inp.dataset.expected ? 'correct' : 'wrong');
      });
      const stepDesc = info.steps
        .map((s) => `${s.placeName}: ${s.digits.join('+')}${s.carryIn ? `+${s.carryIn}(dilda)` : ''} = ${s.colSum}`)
        .join(' | ');
      return {
        isCorrect,
        explanation: isCorrect
          ? `To‘g‘ri! Javob: ${Arithmetic.formatNumber(info.total)}`
          : `Qadamlarni tekshiring: ${stepDesc}. To‘g‘ri javob: ${Arithmetic.formatNumber(info.total)}`
      };
    };
  }

  /* ==================== 3. COLUMN SUBTRACTION WITH ANIMATED BORROW ==================== */
  function renderColumnSubBoard(container, q) {
    const [a, b] = q.operands;
    const info = Arithmetic.getSubtractionSteps(a, b);
    const cols = info.maxLen;
    const workingTop = [...info.topDigits];

    const board = document.createElement('div');
    board.className = 'math-board anim-pop';

    const borrowBtn = document.createElement('button');
    borrowBtn.type = 'button';
    borrowBtn.className = 'btn btn-yellow btn-sm';
    borrowBtn.textContent = '🔄 Qarz olishni ko‘rsatish (animatsiya)';
    board.appendChild(borrowBtn);

    const grid = document.createElement('div');
    grid.className = 'col-grid';
    grid.style.gridTemplateColumns = `32px repeat(${cols}, 44px)`;

    const topCells = [];
    grid.appendChild(document.createElement('div'));
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement('div');
      cell.className = 'col-cell';
      cell.textContent = String(workingTop[c]);
      topCells.push(cell);
      grid.appendChild(cell);
    }

    const botSign = document.createElement('div');
    botSign.className = 'col-cell';
    botSign.textContent = '−';
    grid.appendChild(botSign);
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement('div');
      cell.className = 'col-cell';
      cell.textContent = String(info.botDigits[c]);
      grid.appendChild(cell);
    }

    const div = document.createElement('div');
    div.className = 'col-divider';
    grid.appendChild(div);

    const diffStr = String(info.difference).padStart(cols, '0');
    const resultInputs = [];
    grid.appendChild(document.createElement('div'));
    for (let c = 0; c < cols; c++) {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 1;
      inp.inputMode = 'numeric';
      inp.className = 'digit-input';
      inp.dataset.expected = diffStr[c];
      inp.addEventListener('focus', () => { activeInputEl = inp; });
      inp.addEventListener('input', () => {
        if (inp.value.length === 1 && c > 0) {
          resultInputs[c - 1].focus();
        }
      });
      resultInputs.push(inp);
      grid.appendChild(inp);
    }

    board.appendChild(grid);
    container.appendChild(board);

    let borrowApplied = false;
    borrowBtn.addEventListener('click', () => {
      if (borrowApplied) return;
      borrowApplied = true;
      Sound.playBorrow();
      info.steps.forEach((st) => {
        if (st.needsBorrow) {
          st.borrowChain.forEach((ch) => {
            const fromCell = topCells[ch.fromCol];
            const toCell = topCells[ch.toCol];
            fromCell.classList.add('borrowed', 'anim-borrow');
            const badgeFrom = document.createElement('span');
            badgeFrom.className = 'borrow-badge';
            badgeFrom.textContent = ch.newFromVal;
            fromCell.appendChild(badgeFrom);

            const badgeTo = document.createElement('span');
            badgeTo.className = 'borrow-badge';
            badgeTo.textContent = ch.newToVal;
            toCell.appendChild(badgeTo);
          });
        }
      });
    });

    setTimeout(() => resultInputs[resultInputs.length - 1].focus(), 50);

    q.evaluateAnswer = () => {
      const rawDigits = resultInputs.map((i) => i.value.trim());
      if (rawDigits.every((d) => d === '')) {
        return { empty: true, message: 'Ayirish natijasini birliklar xonasidan boshlab kiriting!' };
      }
      const joined = rawDigits.map((d) => (d === '' ? '0' : d)).join('');
      const parsed = Arithmetic.parseNonNegativeInt(joined);
      if (parsed === null) {
        return { empty: true, message: 'Faqat raqam kiriting!' };
      }
      const isCorrect = Number(parsed) === info.difference;
      resultInputs.forEach((inp) => {
        const val = inp.value.trim() || '0';
        inp.classList.remove('correct', 'wrong');
        inp.classList.add(val === inp.dataset.expected ? 'correct' : 'wrong');
      });
      return {
        isCorrect,
        explanation: isCorrect
          ? `Barakalla! ${Arithmetic.formatNumber(a)} − ${Arithmetic.formatNumber(b)} = ${Arithmetic.formatNumber(info.difference)}`
          : `Qarz olishga e’tibor bering! To‘g‘ri javob: ${Arithmetic.formatNumber(info.difference)} (Tekshirish: ${Arithmetic.formatNumber(info.difference)} + ${Arithmetic.formatNumber(b)} = ${Arithmetic.formatNumber(a)})`
      };
    };
  }

  /* ==================== 4. COLUMN MULTIPLICATION ==================== */
  function renderColumnMulBoard(container, q) {
    const [a, b] = q.operands;
    const info = Arithmetic.getMultiplicationSteps(a, b);
    const board = document.createElement('div');
    board.className = 'math-board anim-pop';

    const eq = document.createElement('div');
    eq.className = 'big-equation';
    eq.textContent = `${Arithmetic.formatNumber(a)} × ${Arithmetic.formatNumber(b)}`;
    board.appendChild(eq);

    const partialInputs = [];
    if (info.partials.length > 1) {
      info.partials.forEach((p, idx) => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.gap = '10px';
        row.innerHTML = `<span style="font-weight:700">${idx + 1}-qisman ko‘paytma (${Arithmetic.formatNumber(a)} × ${p.multiplierDigit * Math.pow(10, p.shift)}):</span>`;
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.className = 'pv-expanded-input';
        inp.style.width = '140px';
        inp.dataset.expected = String(p.shiftedProduct);
        inp.addEventListener('focus', () => { activeInputEl = inp; });
        partialInputs.push(inp);
        row.appendChild(inp);
        board.appendChild(row);
      });
    }

    const finalRow = document.createElement('div');
    finalRow.style.display = 'flex';
    finalRow.style.alignItems = 'center';
    finalRow.style.gap = '10px';
    finalRow.innerHTML = '<span style="font-weight:800; color:var(--primary)">Yakuniy ko‘paytma:</span>';
    const finalInput = document.createElement('input');
    finalInput.type = 'text';
    finalInput.inputMode = 'numeric';
    finalInput.className = 'answer-input-lg';
    finalInput.placeholder = 'Javob';
    finalInput.addEventListener('focus', () => { activeInputEl = finalInput; });
    finalRow.appendChild(finalInput);
    board.appendChild(finalRow);

    container.appendChild(board);
    setTimeout(() => (partialInputs[0] || finalInput).focus(), 50);

    q.evaluateAnswer = () => {
      if (finalInput.value.trim() === '') {
        return { empty: true, message: 'Yakuniy ko‘paytmani kiriting!' };
      }
      const parsedFinal = Arithmetic.parseNonNegativeInt(finalInput.value);
      if (parsedFinal === null) {
        return { empty: true, message: 'Faqat musbat butun son kiriting!' };
      }
      let partialsOk = true;
      partialInputs.forEach((inp) => {
        const pVal = Arithmetic.parseNonNegativeInt(inp.value);
        if (pVal === null || Number(pVal) !== Number(inp.dataset.expected)) {
          partialsOk = false;
        }
      });
      const finalOk = Number(parsedFinal) === info.product;
      const isCorrect = finalOk && partialsOk;
      const stepsSummary = info.partials
        .map((p) => `${Arithmetic.formatNumber(a)}×${p.multiplierDigit * Math.pow(10, p.shift)}=${Arithmetic.formatNumber(p.shiftedProduct)}`)
        .join(' + ');

      return {
        isCorrect,
        explanation: isCorrect
          ? `Ajoyib! ${Arithmetic.formatNumber(a)} × ${Arithmetic.formatNumber(b)} = ${Arithmetic.formatNumber(info.product)}`
          : !partialsOk && finalOk
            ? `Yakuniy javob to‘g‘ri, lekin qisman ko‘paytmalarni tekshiring: ${stepsSummary}`
            : `Bosqichma-bosqich hisoblang: ${stepsSummary} = ${Arithmetic.formatNumber(info.product)}`
      };
    };
  }

  /* ==================== 5. LONG DIVISION ==================== */
  function renderLongDivBoard(container, q) {
    const [a, b] = q.operands;
    const info = Arithmetic.getDivisionSteps(a, b);
    const board = document.createElement('div');
    board.className = 'math-board anim-pop';

    const eq = document.createElement('div');
    eq.className = 'big-equation';
    eq.textContent = `${Arithmetic.formatNumber(a)} ÷ ${Arithmetic.formatNumber(b)}`;
    board.appendChild(eq);

    const layout = document.createElement('div');
    layout.className = 'division-layout';

    const stepsList = document.createElement('div');
    stepsList.className = 'division-steps-list';
    const stepInputs = [];
    info.steps.forEach((st, idx) => {
      const row = document.createElement('div');
      row.className = 'div-step-row';
      row.innerHTML = `<span>${idx + 1}-qadam: ${st.partialDividend} ÷ ${b} → bo‘linma raqami: </span>`;
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 1;
      inp.inputMode = 'numeric';
      inp.className = 'digit-input';
      inp.style.width = '40px';
      inp.style.height = '38px';
      inp.dataset.expected = String(st.quotientDigit);
      inp.addEventListener('focus', () => { activeInputEl = inp; });
      stepInputs.push(inp);
      row.appendChild(inp);
      stepsList.appendChild(row);
    });
    layout.appendChild(stepsList);

    const finalBox = document.createElement('div');
    finalBox.style.display = 'flex';
    finalBox.style.flexDirection = 'column';
    finalBox.style.gap = '10px';

    const qInput = document.createElement('input');
    qInput.type = 'text';
    qInput.inputMode = 'numeric';
    qInput.className = 'answer-input-lg';
    qInput.placeholder = 'Yakuniy bo‘linma';
    qInput.addEventListener('focus', () => { activeInputEl = qInput; });
    finalBox.appendChild(qInput);

    let rInput = null;
    if (q.withRemainder) {
      rInput = document.createElement('input');
      rInput.type = 'text';
      rInput.inputMode = 'numeric';
      rInput.className = 'answer-input-lg';
      rInput.placeholder = 'Qoldiq (r < ' + b + ')';
      rInput.addEventListener('focus', () => { activeInputEl = rInput; });
      finalBox.appendChild(rInput);
    }

    layout.appendChild(finalBox);
    board.appendChild(layout);
    container.appendChild(board);

    setTimeout(() => (stepInputs[0] || qInput).focus(), 50);

    q.evaluateAnswer = () => {
      if (qInput.value.trim() === '') {
        return { empty: true, message: 'Bo‘linma qiymatini kiriting!' };
      }
      const qVal = Arithmetic.parseNonNegativeInt(qInput.value);
      const rVal = rInput ? Arithmetic.parseNonNegativeInt(rInput.value || '0') : 0;
      if (qVal === null || rVal === null) {
        return { empty: true, message: 'Faqat manfiy bo‘lmagan butun son kiriting!' };
      }
      if (Number(rVal) >= b) {
        return {
          isCorrect: false,
          explanation: `Xato: Qoldiq (${rVal}) bo‘luvchidan (${b}) kichik bo‘lishi shart! (0 ≤ r < ${b})`
        };
      }

      const stepsOk = stepInputs.every((inp) => inp.value.trim() === inp.dataset.expected);
      const eqOk = Number(qVal) === info.quotient && Number(rVal) === info.remainder && a === b * Number(qVal) + Number(rVal);
      const isCorrect = stepsOk && eqOk;

      return {
        isCorrect,
        explanation: isCorrect
          ? `To‘g‘ri! ${a} = ${b} × ${info.quotient} + ${info.remainder}`
          : `Tekshirish: ${a} = ${b} × ${info.quotient} + ${info.remainder}. Bo‘linma: ${info.quotient}${q.withRemainder ? `, qoldiq: ${info.remainder}` : ''}`
      };
    };
  }

  /* ==================== 6. WORD PROBLEM ==================== */
  function renderWordProblemBoard(container, q) {
    const story = document.createElement('div');
    story.className = 'word-story-card anim-pop';
    story.innerHTML = `<span class="badge badge-blue" style="margin-bottom:8px;display:inline-block;">${q.category}</span><br>${q.story}`;
    container.appendChild(story);

    let chosenOp = null;
    const opWrap = document.createElement('div');
    opWrap.className = 'op-selector';
    ['+', '−', '×', '÷'].forEach((sym) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'op-choice-btn';
      btn.textContent = sym;
      btn.addEventListener('click', () => {
        Sound.playClick();
        chosenOp = sym;
        opWrap.querySelectorAll('.op-choice-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
      opWrap.appendChild(btn);
    });
    container.appendChild(opWrap);

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.inputMode = 'numeric';
    inp.className = 'answer-input-lg';
    inp.placeholder = 'Javobni kiriting';
    inp.addEventListener('focus', () => { activeInputEl = inp; });
    activeInputEl = inp;
    container.appendChild(inp);
    setTimeout(() => inp.focus(), 50);

    q.evaluateAnswer = () => {
      if (!chosenOp) {
        return { empty: true, message: 'Avval masala uchun mos arifmetik amalni (+, −, ×, ÷) tanlang!' };
      }
      if (inp.value.trim() === '') {
        return { empty: true, message: 'Masala javobini kiriting!' };
      }
      const parsed = Arithmetic.parseNonNegativeInt(inp.value);
      if (parsed === null) {
        return { empty: true, message: 'Faqat manfiy bo‘lmagan son kiriting!' };
      }
      const opOk = chosenOp === q.expectedOp;
      const valOk = Number(parsed) === q.answer;
      const isCorrect = opOk && valOk;
      return {
        isCorrect,
        explanation: isCorrect
          ? `Barakalla! To‘g‘ri amal (${q.expectedOp}) va to‘g‘ri javob: ${Arithmetic.formatNumber(q.answer)}`
          : !opOk
            ? `Bu masalada «${q.expectedOp}» amalidan foydalanish kerak. To‘g‘ri javob: ${Arithmetic.formatNumber(q.answer)}`
            : `Amal to‘g‘ri, lekin hisoblashni tekshiring. To‘g‘ri javob: ${Arithmetic.formatNumber(q.answer)}`
      };
    };
  }

  /* ==================== 7. DIRECT / SPEED / TEST BOARD ==================== */
  function renderDirectBoard(container, q) {
    const eq = document.createElement('div');
    eq.className = 'big-equation anim-pop';
    eq.textContent = q.operands.map((n) => Arithmetic.formatNumber(n)).join(` ${q.symbol} `) + ' = ?';
    container.appendChild(eq);

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.inputMode = 'numeric';
    inp.className = 'answer-input-lg';
    inp.placeholder = 'Javob';
    inp.addEventListener('focus', () => { activeInputEl = inp; });
    activeInputEl = inp;
    container.appendChild(inp);

    let rInp = null;
    if (q.withRemainder) {
      rInp = document.createElement('input');
      rInp.type = 'text';
      rInp.inputMode = 'numeric';
      rInp.className = 'answer-input-lg';
      rInp.placeholder = 'Qoldiq';
      rInp.addEventListener('focus', () => { activeInputEl = rInp; });
      container.appendChild(rInp);
    }

    setTimeout(() => inp.focus(), 50);

    q.evaluateAnswer = () => {
      if (inp.value.trim() === '') {
        return { empty: true, message: 'Javob maydoni bo‘sh bo‘lmasligi kerak!' };
      }
      const val = Arithmetic.parseNonNegativeInt(inp.value);
      if (val === null) {
        return { empty: true, message: 'Faqat musbat butun son kiriting!' };
      }
      const rVal = rInp ? Arithmetic.parseNonNegativeInt(rInp.value || '0') : 0;
      const isCorrect = Number(val) === q.answer && (!q.withRemainder || Number(rVal) === q.remainder);
      return {
        isCorrect,
        explanation: isCorrect
          ? `To‘g‘ri! Javob: ${Arithmetic.formatNumber(q.answer)}`
          : `To‘g‘ri javob: ${Arithmetic.formatNumber(q.answer)}${q.withRemainder ? `, qoldiq: ${q.remainder}` : ''}`
      };
    };
  }

  /* ==================== CHECK & SCORE ==================== */
  function handleCheckAnswer(isTimeout = false) {
    if (!session || !session.currentQuestion || session.answeredCurrent) return;
    const q = session.currentQuestion;
    const evalRes = isTimeout
      ? { isCorrect: false, explanation: `Vaqt tugadi! To‘g‘ri javob: ${Arithmetic.formatNumber(q.answer)}` }
      : q.evaluateAnswer();

    if (evalRes.empty) {
      showFeedback('info', evalRes.message);
      Sound.playWrong();
      return;
    }

    const elapsedMs = Date.now() - session.questionStartTime;
    const feedbackEl = document.getElementById('play-feedback');

    if (session.mode === 'test') {
      clearTimer();
      session.answeredCurrent = true;
      recordStats(q.opKey, evalRes.isCorrect, elapsedMs);
      if (evalRes.isCorrect) {
        session.correctCount += 1;
        session.scoreEarned += 10;
        appState.totalScore += 10;
      } else {
        session.wrongCount += 1;
        saveMistake(q);
      }
      session.testHistory.push({
        text: q.story || q.operands.join(` ${q.symbol || ''} `),
        isCorrect: evalRes.isCorrect,
        explanation: evalRes.explanation
      });
      Storage.saveState(appState);
      session.currentIndex += 1;
      loadNextQuestion();
      return;
    }

    if (evalRes.isCorrect) {
      Sound.playCorrect();
      session.answeredCurrent = true;
      if (!session.scoredCurrent) {
        session.scoredCurrent = true;
        let pts = 10;
        if (session.attemptsLeft === 3) pts += 5; // first-attempt bonus
        session.consecutiveCorrect += 1;
        session.consecutiveWrong = 0;
        if (session.consecutiveCorrect % 5 === 0) {
          pts += 15;
        }
        session.scoreEarned += pts;
        appState.totalScore += pts;
        session.correctCount += 1;
        recordStats(q.opKey, true, elapsedMs);
        Progress.updateDailyTasks(appState, q.opKey, true);
        if (session.mode === 'mistakes' && appState.mistakes.length > 0) {
          appState.mistakes.shift();
        }
        // Adaptive upgrade
        if (session.consecutiveCorrect >= 3 && session.difficulty < 5 && session.mode !== 'campaign') {
          session.difficulty += 1;
        }
        Storage.saveState(appState);
      }

      if (session.mode === 'speed') {
        session.currentIndex += 1;
        loadNextQuestion();
        return;
      }

      showFeedback('success', `✅ ${evalRes.explanation}`);
      document.getElementById('btn-check-answer').classList.add('hidden');
      document.getElementById('btn-next-question').classList.remove('hidden');
      updateTopBar();
    } else {
      Sound.playWrong();
      feedbackEl.classList.add('anim-shake');
      session.attemptsLeft -= 1;
      session.consecutiveCorrect = 0;
      session.consecutiveWrong += 1;
      updateTopBar();

      if (session.attemptsLeft <= 0 || session.mode === 'speed') {
        session.answeredCurrent = true;
        session.wrongCount += 1;
        recordStats(q.opKey, false, elapsedMs);
        saveMistake(q);
        // Adaptive ease
        if (session.consecutiveWrong >= 2 && session.difficulty > 1 && session.mode !== 'campaign') {
          session.difficulty -= 1;
        }
        Storage.saveState(appState);

        if (session.mode === 'speed') {
          session.currentIndex += 1;
          loadNextQuestion();
          return;
        }

        showFeedback('error', `❌ ${evalRes.explanation}`);
        document.getElementById('btn-check-answer').classList.add('hidden');
        document.getElementById('btn-next-question').classList.remove('hidden');
      } else {
        showFeedback('error', `⚠️ Urinib ko‘ring! Qolgan urinish: ${session.attemptsLeft}. ${session.mode === 'learn' ? evalRes.explanation : ''}`);
      }
    }
  }

  function recordStats(opKey, isCorrect, elapsedMs) {
    appState.stats.totalSolved += 1;
    appState.stats.totalTimeMs += elapsedMs;
    if (isCorrect) {
      appState.stats.correctCount += 1;
      appState.stats.currentStreak += 1;
      appState.stats.bestStreak = Math.max(appState.stats.bestStreak, appState.stats.currentStreak);
    } else {
      appState.stats.wrongCount += 1;
      appState.stats.currentStreak = 0;
    }
    const opStat = appState.stats.byOperation[opKey] || { total: 0, correct: 0 };
    opStat.total += 1;
    if (isCorrect) opStat.correct += 1;
    appState.stats.byOperation[opKey] = opStat;
  }

  function saveMistake(q) {
    appState.mistakes.push({
      opKey: q.opKey,
      difficulty: q.difficulty,
      operands: q.operands,
      timestamp: Date.now()
    });
    if (appState.mistakes.length > 25) {
      appState.mistakes = appState.mistakes.slice(-25);
    }
  }

  function showFeedback(kind, msg) {
    const el = document.getElementById('play-feedback');
    el.className = `feedback-box ${kind} anim-pop`;
    el.textContent = msg;
  }

  function finishSession() {
    clearTimer();
    const total = session.mode === 'speed' ? session.currentIndex : session.totalQuestions;
    const accuracy = total > 0 ? Math.round((session.correctCount / total) * 100) : 0;

    let stageResult = { earnedStars: Progress.calculateStars(accuracy), unlockedNew: [] };
    if (session.mode === 'campaign' && session.regionId) {
      stageResult = Progress.completeStage(appState, session.regionId, session.stageNum, accuracy, session.scoreEarned);
    } else if (session.mode === 'speed') {
      appState.stats.bestSpeedScore = Math.max(appState.stats.bestSpeedScore, session.scoreEarned);
      Storage.saveState(appState);
    } else {
      Storage.saveState(appState);
    }

    if (stageResult.earnedStars > 0) {
      Sound.playStar();
    }

    const modal = document.getElementById('modal-summary');
    document.getElementById('summary-stars-row').textContent =
      '⭐'.repeat(stageResult.earnedStars) + '☆'.repeat(3 - stageResult.earnedStars);
    document.getElementById('summary-title').textContent =
      session.mode === 'test' ? 'Sinov yakunlandi!' : session.mode === 'speed' ? 'Vaqt tugadi!' : 'Bosqich yakunlandi!';
    document.getElementById('summary-subtitle').textContent = `Aniqlik: ${accuracy}% (${session.correctCount}/${total})`;

    document.getElementById('summary-metrics').innerHTML = `
      <div class="kpi-box"><strong>+${session.scoreEarned}</strong><span>Ball</span></div>
      <div class="kpi-box"><strong>${session.correctCount}</strong><span>To‘g‘ri</span></div>
      <div class="kpi-box"><strong>${accuracy}%</strong><span>Natija</span></div>
    `;

    const unlocksEl = document.getElementById('summary-unlocks');
    if (stageResult.unlockedNew.length > 0) {
      unlocksEl.classList.remove('hidden');
      unlocksEl.textContent = stageResult.unlockedNew.join(' ');
      Sound.playUnlock();
    } else {
      unlocksEl.classList.add('hidden');
    }

    const nextBtn = document.getElementById('btn-summary-next');
    const canNext = session.mode === 'campaign' && session.stageNum < 10 && stageResult.earnedStars >= 1;
    nextBtn.classList.toggle('hidden', !canNext);

    modal.classList.remove('hidden');
  }

  function handleNumpadKey(key) {
    if (!activeInputEl) return;
    Sound.playClick();
    if (key === 'clear') {
      activeInputEl.value = '';
    } else if (key === 'back') {
      activeInputEl.value = activeInputEl.value.slice(0, -1);
    } else {
      activeInputEl.value += key;
    }
    activeInputEl.focus();
  }

  function showHint() {
    if (!session || !session.currentQuestion) return;
    const q = session.currentQuestion;
    let msg = 'Maslahat: Xona birliklarini o‘ngdan chapga qarab hisoblang.';
    if (q.type === 'placeValue') {
      msg = 'Har bir raqamni o‘z xona nomiga mos ustunga joylashtiring (o‘ngda birliklar, chapda katta xonalar).';
    } else if (q.type === 'columnSub') {
      msg = 'Yuqori raqam kichik bo‘lsa, chapdagi xonadan 1 ta qarz oling (u +10 birlik bo‘ladi).';
    } else if (q.type === 'word') {
      msg = `Masalada «${q.expectedOp}» amalini tanlash kerak.`;
    }
    showFeedback('info', `💡 ${msg}`);
  }

  global.MathApp = global.MathApp || {};
  global.MathApp.Game = {
    setState,
    startSession,
    handleCheckAnswer,
    nextQuestion: () => {
      session.currentIndex += 1;
      loadNextQuestion();
    },
    handleNumpadKey,
    showHint,
    stopSession: clearTimer,
    getSession: () => session
  };
})(window);
