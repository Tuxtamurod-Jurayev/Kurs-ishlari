document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Navigatsiya, Scroll Reveal va Progress Bar
  // =========================================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.querySelector('.main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const progressBar = document.getElementById('readingProgressBar');

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;

    // Faol bo'limni aniqlash
    const sections = document.querySelectorAll('section[id^="step-"]');
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  });

  // Scroll Reveal animatsiyasi
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Hero mini-demo animatsiyasi
  const heroMiniSteps = document.querySelectorAll('#heroDemoSteps .mini-step');
  let heroStepIdx = 0;
  setInterval(() => {
    heroMiniSteps.forEach((s) => s.classList.remove('active'));
    heroStepIdx = (heroStepIdx + 1) % heroMiniSteps.length;
    heroMiniSteps[heroStepIdx].classList.add('active');
  }, 2200);

  // =========================================================================
  // Yordamchi: Konfetti animatsiyasi
  // =========================================================================
  function launchConfetti(originEl) {
    const container = document.getElementById('confettiContainer');
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#2563eb', '#10b981', '#f59e0b', '#7c3aed', '#ef4444'];

    for (let i = 0; i < 24; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${cx + (Math.random() - 0.5) * 120}px`;
      piece.style.top = `${cy + (Math.random() - 0.5) * 40}px`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 1350);
    }
  }

  // =========================================================================
  // 2. 1-BOSQICH: INTERAKTIV TAROZI (x + 3 = 7, bu yerda x = 4)
  // =========================================================================
  const TRUE_X = 4;
  let leftOnes = 3;
  let rightOnes = 7;

  const leftPanItems = document.getElementById('leftPanItems');
  const rightPanItems = document.getElementById('rightPanItems');
  const scaleBeam = document.getElementById('scaleBeam');
  const scaleFulcrum = document.getElementById('scaleFulcrum');
  const scaleEqText = document.getElementById('scaleEqText');
  const scaleStatusText = document.getElementById('scaleStatusText');
  const resetScaleBtn = document.getElementById('resetScaleBtn');

  function renderScale() {
    // Chap palla
    leftPanItems.innerHTML = '<div class="weight-x" title="Noma\'lum x">x</div>';
    for (let i = 0; i < leftOnes; i++) {
      leftPanItems.innerHTML += '<div class="weight-one">1</div>';
    }

    // O'ng palla
    rightPanItems.innerHTML = '';
    for (let i = 0; i < rightOnes; i++) {
      rightPanItems.innerHTML += '<div class="weight-one">1</div>';
    }

    const leftTotal = TRUE_X + leftOnes;
    const rightTotal = rightOnes;
    const diff = rightTotal - leftTotal; // musbat -> o'ng og'irroq
    const angle = Math.max(-14, Math.min(14, diff * 3.5));

    scaleBeam.style.transform = `rotate(${angle}deg)`;
    scaleEqText.textContent = `x${leftOnes > 0 ? ' + ' + leftOnes : ''} = ${rightOnes}`;

    if (diff === 0) {
      scaleFulcrum.textContent = '=';
      scaleFulcrum.classList.remove('unbalanced');
      if (leftOnes === 0) {
        scaleStatusText.innerHTML = `<strong>Ajoyib!</strong> Tarozi muvozanatda va chap tomonda faqat <code class="math-inline">x</code> qoldi. Demak, <strong>x = ${rightOnes}</strong>!`;
        launchConfetti(scaleFulcrum);
      } else {
        scaleStatusText.innerHTML = `Tarozi muvozanatda! <code class="math-inline">x</code> yolg'iz qolishi uchun ikkala tomondan ham <strong>${leftOnes}</strong> tadan tosh oling.`;
      }
    } else {
      scaleFulcrum.textContent = '≠';
      scaleFulcrum.classList.add('unbalanced');
      scaleStatusText.innerHTML =
        diff > 0
          ? "O'ng tomon og'irlashib ketdi! Muvozanatni saqlash uchun amalni ikkala tomonda ham baravar bajaring."
          : "Chap tomon og'irlashib ketdi! Muvozanatni saqlash uchun amalni ikkala tomonda ham baravar bajaring.";
    }
  }

  document.querySelectorAll('.scale-controls button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.side;
      const delta = Number(btn.dataset.delta);

      if (side === 'left' || side === 'both') {
        leftOnes = Math.max(0, Math.min(10, leftOnes + delta));
      }
      if (side === 'right' || side === 'both') {
        rightOnes = Math.max(0, Math.min(12, rightOnes + delta));
      }
      renderScale();
    });
  });

  resetScaleBtn.addEventListener('click', () => {
    leftOnes = 3;
    rightOnes = 7;
    renderScale();
  });

  renderScale();

  // =========================================================================
  // 3. 2-BOSQICH: TENGLAMA TUZILISHI
  // =========================================================================
  const anatomyData = {
    coeff: {
      title: 'Koeffitsiyent (3)',
      desc: "Noma'lum oldida turgan ko'paytuvchi son. <code class='math-inline'>3x</code> degani <code class='math-inline'>3 · x</code> ni anglatadi. Oxirgi qadamda ikkala tomonni shu songa bo'lamiz."
    },
    var: {
      title: "Noma'lum / O'zgaruvchi (x)",
      desc: "Biz qiymatini topishimiz kerak bo'lgan harf. Tenglamani yechish — aynan shu <code class='math-inline'>x</code> ning son qiymatini aniqlashdir."
    },
    const: {
      title: 'Ozod had (+5)',
      desc: "Harfsiz keladigan oddiy son. Yechish jarayonida uni qarama-qarshi ishora bilan (<code class='math-inline'>−5</code> qilib) tenglikning o'ng tomoniga o'tkazamiz."
    },
    eq: {
      title: 'Tenglik belgisi (=)',
      desc: "Tenglamaning markazi (tarozi o'qi). Chap va o'ng tomon qiymatlari teng ekanini bildiradi. Had bu belgidan o'tsa, ishorasi o'zgaradi."
    },
    rhs: {
      title: "O'ng tomon qiymati (20)",
      desc: "Tenglikning o'ng tarafidagi son yoki ifoda. Bu yerda <code class='math-inline'>3x + 5</code> ning umumiy qiymati 20 ga teng ekani ko'rsatilgan."
    }
  };

  const anatTokens = document.querySelectorAll('.anat-token');
  const anatTitle = document.getElementById('anatTitle');
  const anatDesc = document.getElementById('anatDesc');

  // Boshlang'ich faol element
  anatTokens[0].classList.add('active');

  anatTokens.forEach((token) => {
    token.addEventListener('click', () => {
      anatTokens.forEach((t) => t.classList.remove('active'));
      token.classList.add('active');
      const info = anatomyData[token.dataset.info];
      anatTitle.textContent = info.title;
      anatDesc.innerHTML = info.desc;
    });
  });

  // =========================================================================
  // 4. 3-BOSQICH: CHIZIQLI TENGLAMANI QADAM-BAQADAM YECHUVCHI
  // =========================================================================
  const solverForm = document.getElementById('solverForm');
  const solverInput = document.getElementById('solverInput');
  const solverError = document.getElementById('solverError');
  const solverStepIndicator = document.getElementById('solverStepIndicator');
  const solverEquationDisplay = document.getElementById('solverEquationDisplay');
  const solverExplanation = document.getElementById('solverExplanation');
  const prevStepBtn = document.getElementById('prevStepBtn');
  const nextStepBtn = document.getElementById('nextStepBtn');
  const autoPlayBtn = document.getElementById('autoPlayBtn');
  const presetChips = document.querySelectorAll('.preset-chips .chip');

  let currentSteps = [];
  let currentStepIndex = 0;
  let autoPlayTimer = null;

  /**
   * Chiziqli ifodani (masalan: "2(x + 3) - 4x + 5") { xCoeff, constant, hadParens } ga ajratadi
   */
  function parseLinearSide(expr) {
    let clean = expr.replace(/\s+/g, '').replace(/−/g, '-');
    if (!clean) throw new Error("Bo'sh ifoda");

    let hadParens = false;
    // Qavslarni ochish: a(bx+c) yoki -(x+2) yoki (x+2)
    clean = clean.replace(/([+-]?\d*\.?\d*)\(([^()]+)\)/g, (_, multStr, inner) => {
      hadParens = true;
      let mult = 1;
      if (multStr === '-') mult = -1;
      else if (multStr === '+' || multStr === '') mult = 1;
      else mult = parseFloat(multStr);

      const parsedInner = parseSimpleLinear(inner);
      const newX = mult * parsedInner.x;
      const newC = mult * parsedInner.c;

      let res = '';
      if (newX !== 0) {
        res += (newX >= 0 ? '+' : '') + newX + 'x';
      }
      if (newC !== 0) {
        res += (newC >= 0 ? '+' : '') + newC;
      }
      return res || '+0';
    });

    if (clean.includes('(') || clean.includes(')')) {
      throw new Error("Qavslar noto'g'ri yozilgan.");
    }

    const parsed = parseSimpleLinear(clean);
    return { x: parsed.x, c: parsed.c, hadParens };
  }

  function parseSimpleLinear(str) {
    let s = str.replace(/\s+/g, '');
    if (!s.startsWith('+') && !s.startsWith('-')) {
      s = '+' + s;
    }
    const tokens = s.match(/[+-][^+-]+/g);
    if (!tokens) throw new Error("Ifodani o'qib bo'lmadi.");

    let xSum = 0;
    let cSum = 0;

    for (const t of tokens) {
      if (t.endsWith('x') || t.endsWith('X')) {
        const coeffStr = t.slice(0, -1);
        if (coeffStr === '+' || coeffStr === '') xSum += 1;
        else if (coeffStr === '-') xSum -= 1;
        else {
          const val = parseFloat(coeffStr);
          if (Number.isNaN(val)) throw new Error(`Noto'g'ri had: ${t}`);
          xSum += val;
        }
      } else {
        const val = parseFloat(t);
        if (Number.isNaN(val)) throw new Error(`Noto'g'ri son: ${t}`);
        cSum += val;
      }
    }
    return { x: xSum, c: cSum };
  }

  function formatNum(n) {
    const rounded = Math.round(n * 1000) / 1000;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  }

  function formatXTerm(coeff, isFirst = true) {
    if (coeff === 0) return '';
    const abs = Math.abs(coeff);
    const numStr = abs === 1 ? '' : formatNum(abs);
    if (isFirst) {
      return (coeff < 0 ? '−' : '') + numStr + 'x';
    }
    return (coeff < 0 ? ' − ' : ' + ') + numStr + 'x';
  }

  function formatConstTerm(val, isFirst = false) {
    if (val === 0) return '';
    const abs = formatNum(Math.abs(val));
    if (isFirst) {
      return (val < 0 ? '−' : '') + abs;
    }
    return (val < 0 ? ' − ' : ' + ') + abs;
  }

  function buildEquationSteps(rawEq) {
    const parts = rawEq.split('=');
    if (parts.length !== 2) {
      throw new Error("Tenglamada bitta '=' belgisi bo'lishi kerak.");
    }

    const leftRaw = parts[0].trim();
    const rightRaw = parts[1].trim();
    const left = parseLinearSide(leftRaw);
    const right = parseLinearSide(rightRaw);

    const steps = [];

    // 1-qadam: Boshlang'ich tenglama
    steps.push({
      tokens: [{ text: `${leftRaw} = ${rightRaw}`, cls: '' }],
      explanation: "Boshlang'ich tenglama. Keling, uni qadam-baqadam yechamiz."
    });

    // 2-qadam: Qavslarni ochish (agar bo'lsa)
    if (left.hadParens || right.hadParens) {
      const lStr = (formatXTerm(left.x, true) + formatConstTerm(left.c, left.x === 0)) || '0';
      const rStr = (formatXTerm(right.x, true) + formatConstTerm(right.c, right.x === 0)) || '0';
      steps.push({
        tokens: [
          { text: lStr, cls: left.hadParens ? 'moved' : '' },
          { text: '=', cls: '' },
          { text: rStr, cls: right.hadParens ? 'moved' : '' }
        ],
        explanation: "1-qadam: Qavslarni ochdik (tashqaridagi sonni qavs ichidagi har bir hadga ko'paytirdik)."
      });
    }

    // 3-qadam: Hadlarni ko'chirish
    const needMoveX = right.x !== 0;
    const needMoveC = left.c !== 0;

    if (needMoveX || needMoveC) {
      const leftTokens = [];
      if (left.x !== 0) leftTokens.push({ text: formatXTerm(left.x, true), cls: '' });
      if (needMoveX) {
        const movedX = -right.x;
        leftTokens.push({
          text: formatXTerm(movedX, left.x === 0).trim(),
          cls: 'moved'
        });
      }
      if (leftTokens.length === 0) leftTokens.push({ text: '0', cls: '' });

      const rightTokens = [];
      if (right.c !== 0) rightTokens.push({ text: formatNum(right.c), cls: '' });
      if (needMoveC) {
        const movedC = -left.c;
        rightTokens.push({
          text: formatConstTerm(movedC, right.c === 0).trim(),
          cls: 'moved'
        });
      }
      if (rightTokens.length === 0) rightTokens.push({ text: '0', cls: '' });

      steps.push({
        tokens: [...leftTokens, { text: '=', cls: '' }, ...rightTokens],
        explanation:
          "Hadlarni ko'chiramiz: noma'lumli (x) hadlarni chapga, oddiy sonlarni o'ngga o'tkazamiz. '=' dan o'tgan hadning ishorasi o'zgardi!"
      });
    }

    // 4-qadam: O'xshash hadlarni ixchamlash
    const finalA = left.x - right.x;
    const finalB = right.c - left.c;

    if (finalA === 0) {
      steps.push({
        tokens: [{ text: `0 = ${formatNum(finalB)}`, cls: 'moved' }],
        explanation:
          finalB === 0
            ? "Cheksiz ko'p yechim! Har qanday son bu tenglamani qanoatlantiradi."
            : "Yechim yo'q! Noma'lumlar qisqarib ketdi va noto'g'ri tenglik hosil bo'ldi."
      });
      return steps;
    }

    if (needMoveX || needMoveC || finalA !== 1) {
      steps.push({
        tokens: [
          { text: formatXTerm(finalA, true), cls: '' },
          { text: '=', cls: '' },
          { text: formatNum(finalB), cls: '' }
        ],
        explanation: "O'xshash hadlarni qo'shib-ayirib, tenglamani soddalashtirdik."
      });
    }

    // 5-qadam: Bo'lish va yakuniy javob
    const answer = finalB / finalA;
    if (finalA !== 1) {
      steps.push({
        tokens: [
          { text: 'x', cls: '' },
          { text: '=', cls: '' },
          { text: `${formatNum(finalB)} ÷ ${formatNum(finalA)}`, cls: 'moved' }
        ],
        explanation: `Ikkala tomonni x ning koeffitsiyenti (${formatNum(finalA)}) ga bo'lamiz.`
      });
    }

    steps.push({
      tokens: [
        { text: 'x', cls: 'result' },
        { text: '=', cls: '' },
        { text: formatNum(answer), cls: 'result' }
      ],
      explanation: `Tayyor! Tenglama yechimi: x = ${formatNum(answer)}. Boshlang'ich tenglamaga qo'yib tekshirib ko'ring!`
    });

    return steps;
  }

  function renderSolverStep() {
    const step = currentSteps[currentStepIndex];
    solverStepIndicator.textContent = `${currentStepIndex + 1}-qadam / ${currentSteps.length}`;

    solverEquationDisplay.innerHTML = '';
    step.tokens.forEach((tok) => {
      const span = document.createElement('span');
      span.className = `eq-token ${tok.cls}`;
      span.textContent = tok.text;
      solverEquationDisplay.appendChild(span);
    });

    solverExplanation.textContent = step.explanation;
    prevStepBtn.disabled = currentStepIndex === 0;
    nextStepBtn.disabled = currentStepIndex === currentSteps.length - 1;
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
      autoPlayBtn.textContent = '▶ Avto-animatsiya';
    }
  }

  function startSolver(eqText) {
    stopAutoPlay();
    solverError.textContent = '';
    try {
      currentSteps = buildEquationSteps(eqText);
      currentStepIndex = 0;
      renderSolverStep();
    } catch (err) {
      solverError.textContent = `Xatolik: ${err.message} Masalan: 3x - 4 = 11`;
    }
  }

  solverForm.addEventListener('submit', (e) => {
    e.preventDefault();
    startSolver(solverInput.value);
  });

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      presetChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      solverInput.value = chip.dataset.eq;
      startSolver(chip.dataset.eq);
    });
  });

  prevStepBtn.addEventListener('click', () => {
    stopAutoPlay();
    if (currentStepIndex > 0) {
      currentStepIndex--;
      renderSolverStep();
    }
  });

  nextStepBtn.addEventListener('click', () => {
    stopAutoPlay();
    if (currentStepIndex < currentSteps.length - 1) {
      currentStepIndex++;
      renderSolverStep();
    }
  });

  autoPlayBtn.addEventListener('click', () => {
    if (autoPlayTimer) {
      stopAutoPlay();
      return;
    }
    if (currentStepIndex >= currentSteps.length - 1) {
      currentStepIndex = 0;
      renderSolverStep();
    }
    autoPlayBtn.textContent = '⏸ To‘xtatish';
    autoPlayTimer = setInterval(() => {
      if (currentStepIndex < currentSteps.length - 1) {
        currentStepIndex++;
        renderSolverStep();
      } else {
        stopAutoPlay();
      }
    }, 1700);
  });

  startSolver('x + 5 = 12');

  // =========================================================================
  // 5. 4-BOSQICH: AMALIY MASHQLAR TRENAJYORI
  // =========================================================================
  const practiceEqBox = document.getElementById('practiceEqBox');
  const practiceForm = document.getElementById('practiceForm');
  const practiceAnswer = document.getElementById('practiceAnswer');
  const practiceFeedback = document.getElementById('practiceFeedback');
  const practiceHint = document.getElementById('practiceHint');
  const practiceScoreEl = document.getElementById('practiceScore');
  const practiceStreakEl = document.getElementById('practiceStreak');
  const hintBtn = document.getElementById('hintBtn');
  const newTaskBtn = document.getElementById('newTaskBtn');
  const levelTabs = document.querySelectorAll('.level-tab');

  let practiceLevel = 1;
  let practiceScore = 0;
  let practiceStreak = 0;
  let currentTask = { text: '', answer: 0, hint: '' };

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateTask(level) {
    const x = randInt(-6, 12);
    let text = '';
    let hint = '';

    if (level === 1) {
      const a = randInt(2, 15);
      const b = x + a;
      text = `x + ${a} = ${b}`;
      hint = `${a} ni o'ng tomonga manfiy qilib o'tkazing: x = ${b} − ${a}`;
    } else if (level === 2) {
      const a = randInt(2, 6);
      const b = randInt(1, 10);
      const isPlus = Math.random() > 0.4;
      if (isPlus) {
        const c = a * x + b;
        text = `${a}x + ${b} = ${c}`;
        hint = `Avval ${b} ni o'ngga o'tkazing: ${a}x = ${c} − ${b}, so'ng ${a} ga bo'ling.`;
      } else {
        const c = a * x - b;
        text = `${a}x − ${b} = ${c}`;
        hint = `Avval −${b} ni o'ngga +${b} qilib o'tkazing: ${a}x = ${c} + ${b}, so'ng ${a} ga bo'ling.`;
      }
    } else if (level === 3) {
      const c = randInt(2, 4);
      const a = c + randInt(1, 4);
      const b = randInt(1, 9);
      const d = (a - c) * x + b;
      text = `${a}x + ${b} = ${c}x + ${d}`;
      hint = `${c}x ni chapga, ${b} ni o'ngga o'tkazing: (${a} − ${c})x = ${d} − ${b}`;
    } else {
      const a = randInt(2, 5);
      const b = randInt(1, 6);
      const c = a * (x + b);
      text = `${a}(x + ${b}) = ${c}`;
      hint = `Qavsni oching: ${a}x + ${a * b} = ${c} (yoki ikkala tomonni ${a} ga bo'ling).`;
    }

    currentTask = { text, answer: x, hint };
    practiceEqBox.textContent = text;
    practiceEqBox.classList.remove('celebrate', 'shake');
    practiceAnswer.value = '';
    practiceFeedback.textContent = '';
    practiceFeedback.className = 'practice-feedback';
    practiceHint.textContent = '';
    practiceAnswer.focus();
  }

  levelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      levelTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      practiceLevel = Number(tab.dataset.level);
      generateTask(practiceLevel);
    });
  });

  practiceForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userVal = parseFloat(practiceAnswer.value);
    if (Number.isNaN(userVal)) return;

    if (Math.abs(userVal - currentTask.answer) < 0.001) {
      practiceScore += 10 * practiceLevel;
      practiceStreak += 1;
      practiceScoreEl.textContent = practiceScore;
      practiceStreakEl.textContent = practiceStreak;

      practiceEqBox.classList.remove('shake');
      practiceEqBox.classList.add('celebrate');
      practiceFeedback.textContent = `Barakalla! To'g'ri javob: x = ${currentTask.answer}`;
      practiceFeedback.className = 'practice-feedback ok';
      launchConfetti(practiceEqBox);

      setTimeout(() => generateTask(practiceLevel), 1400);
    } else {
      practiceStreak = 0;
      practiceStreakEl.textContent = practiceStreak;
      practiceEqBox.classList.remove('celebrate', 'shake');
      void practiceEqBox.offsetWidth; // Reflow qayta animatsiya uchun
      practiceEqBox.classList.add('shake');
      practiceFeedback.textContent = "Xato! Qayta urinib ko'ring yoki 'Yordam' tugmasini bosing.";
      practiceFeedback.className = 'practice-feedback err';
    }
  });

  hintBtn.addEventListener('click', () => {
    practiceHint.textContent = `Maslahat: ${currentTask.hint}`;
  });

  newTaskBtn.addEventListener('click', () => generateTask(practiceLevel));
  generateTask(1);

  // =========================================================================
  // 6. 5-BOSQICH: YAKUNIY 5 SAVOLLI TEST
  // =========================================================================
  const quizQuestions = [
    {
      q: "Tenglamaning bir tomonidagi had '=' belgisidan narigi tomonga o'tganda nima sodir bo'ladi?",
      options: ["Ishorasi teskarisiga o'zgaradi", "Son ikki baravar ortadi", "Hech narsa o'zgarmaydi", "Nolga aylanadi"],
      correct: 0
    },
    {
      q: "x − 8 = 12 tenglamaning yechimini toping:",
      options: ['x = 4', 'x = 20', 'x = -4', 'x = 16'],
      correct: 1
    },
    {
      q: "4x + 6 = 22 tenglamada x nimaga teng?",
      options: ['x = 7', 'x = 3', 'x = 4', 'x = 5'],
      correct: 2
    },
    {
      q: "2(x − 3) = 10 tenglamani yeching:",
      options: ['x = 8', 'x = 2', 'x = 6.5', 'x = 5'],
      correct: 0
    },
    {
      q: "5x − 4 = 3x + 6 tenglamaning ildizi nechaga teng?",
      options: ['x = 1', 'x = 2', 'x = 5', 'x = 10'],
      correct: 2
    }
  ];

  let quizIdx = 0;
  let quizScore = 0;

  const quizCounter = document.getElementById('quizCounter');
  const quizBarFill = document.getElementById('quizBarFill');
  const quizBody = document.getElementById('quizBody');
  const quizQuestion = document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');
  const quizResult = document.getElementById('quizResult');
  const quizResultEmoji = document.getElementById('quizResultEmoji');
  const quizResultTitle = document.getElementById('quizResultTitle');
  const quizResultText = document.getElementById('quizResultText');
  const restartQuizBtn = document.getElementById('restartQuizBtn');

  function renderQuiz() {
    if (quizIdx >= quizQuestions.length) {
      quizBody.classList.add('hidden');
      quizResult.classList.remove('hidden');
      quizBarFill.style.width = '100%';
      quizCounter.textContent = 'Test yakunlandi!';

      if (quizScore >= 4) {
        quizResultEmoji.textContent = '🏆';
        quizResultTitle.textContent = 'Ajoyib natija!';
        launchConfetti(quizResult);
      } else if (quizScore >= 2) {
        quizResultEmoji.textContent = '👍';
        quizResultTitle.textContent = 'Yaxshi harakat!';
      } else {
        quizResultEmoji.textContent = '📘';
        quizResultTitle.textContent = 'Yana bir bor mashq qiling!';
      }
      quizResultText.textContent = `Siz ${quizQuestions.length} ta savoldan ${quizScore} tasiga to'g'ri javob berdingiz.`;
      return;
    }

    const item = quizQuestions[quizIdx];
    quizCounter.textContent = `Savol ${quizIdx + 1} / ${quizQuestions.length}`;
    quizBarFill.style.width = `${((quizIdx + 1) / quizQuestions.length) * 100}%`;
    quizQuestion.textContent = item.q;
    quizOptions.innerHTML = '';

    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleQuizAnswer(btn, i === item.correct, item.correct));
      quizOptions.appendChild(btn);
    });
  }

  function handleQuizAnswer(clickedBtn, isCorrect, correctIdx) {
    const allBtns = quizOptions.querySelectorAll('.quiz-opt-btn');
    allBtns.forEach((b) => (b.disabled = true));

    if (isCorrect) {
      clickedBtn.classList.add('correct');
      quizScore++;
    } else {
      clickedBtn.classList.add('wrong');
      allBtns[correctIdx].classList.add('correct');
    }

    setTimeout(() => {
      quizIdx++;
      renderQuiz();
    }, 950);
  }

  restartQuizBtn.addEventListener('click', () => {
    quizIdx = 0;
    quizScore = 0;
    quizBody.classList.remove('hidden');
    quizResult.classList.add('hidden');
    renderQuiz();
  });

  renderQuiz();
});
