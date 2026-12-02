// Main Vanilla JS Application Controller for «Tenglamalar olami»
(function () {
  const {
    WORLDS,
    LEVELS,
    MECHANICS,
    PRACTICE_CATEGORIES,
    EQUATIONS_BY_CATEGORY,
    LEVEL_QUESTIONS,
    generateBlockOptions,
    pickQuestions,
  } = window.GameData;
  const MathEngine = window.MathEngine;
  const Storage = window.GameStorage;
  const Sound = window.SoundEffects;

  let appState = Storage.loadAppState();
  let currentPage = 'home'; // home | levels | lessons | practice | exam | results | settings | teacher
  let examTimerId = null;

  // Ephemeral view states
  let lessonState = { exampleIdx: 0, testX: 1 };
  let practiceConfig = { mechanic: 'scale' };

  let session = null; // Active gameplay session (for levels, practice, exam)

  const LESSON_EXAMPLES = [
    { equation: 'x + 3 = 8', answer: 5, explanation: '8 dan 3 ni ayiramiz: x = 8 − 3 = 5. Tekshirish: 5 + 3 = 8.' },
    { equation: 'x − 2 = 5', answer: 7, explanation: '5 ga 2 ni qo‘shamiz: x = 5 + 2 = 7. Tekshirish: 7 − 2 = 5.' },
    { equation: 'x × 2 = 12', answer: 6, explanation: '12 ni 2 ga bo‘lamiz: x = 12 ÷ 2 = 6. Tekshirish: 6 × 2 = 12.' },
    { equation: 'x ÷ 3 = 4', answer: 12, explanation: '4 ni 3 ga ko‘paytiramiz: x = 4 × 3 = 12. Tekshirish: 12 ÷ 3 = 4.' },
  ];

  const headerEl = document.getElementById('app-header');
  const mainEl = document.getElementById('app-main');
  const modalBackdrop = document.getElementById('result-modal');
  const modalCard = document.getElementById('result-modal-card');

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clearExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function navigate(page) {
    clearExamTimer();
    session = null;
    currentPage = page;
    closeModal();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateActiveStudent(mutator) {
    appState = {
      settings: appState.settings,
      activeStudentId: appState.activeStudentId,
      students: appState.students.map(function (s) {
        return s.id === appState.activeStudentId ? mutator(s) : s;
      }),
    };
    Storage.saveAppState(appState);
  }

  function recordCorrectAnswer(points) {
    updateActiveStudent(function (s) {
      return Object.assign({}, s, {
        totalScore: (s.totalScore || 0) + points,
        correctCount: (s.correctCount || 0) + 1,
      });
    });
  }

  function recordWrongAnswer(question) {
    updateActiveStudent(function (s) {
      const mistakes = Object.assign({}, s.mistakes || {});
      if (question && question.equation) {
        const prev = mistakes[question.equation] || {
          equation: question.equation,
          category: question.category || 'Umumiy',
          count: 0,
        };
        mistakes[question.equation] = {
          equation: prev.equation,
          category: prev.category,
          count: prev.count + 1,
        };
      }
      return Object.assign({}, s, {
        wrongCount: (s.wrongCount || 0) + 1,
        mistakes: mistakes,
      });
    });
  }

  function recordLevelComplete(levelId, outcome) {
    updateActiveStudent(function (s) {
      const completed = Object.assign({}, s.completedLevels || {});
      const prev = completed[levelId];
      completed[levelId] = {
        stars: Math.max(prev ? prev.stars : 0, outcome.stars),
        bestAccuracy: Math.max(prev ? prev.bestAccuracy : 0, outcome.accuracy),
        bestScore: Math.max(prev ? prev.bestScore : 0, outcome.totalScore),
      };
      const nextUnlocked = outcome.passed
        ? Math.max(s.unlockedLevel || 1, Math.min(7, levelId + 1))
        : s.unlockedLevel || 1;
      return Object.assign({}, s, {
        totalScore: (s.totalScore || 0) + outcome.completionBonus,
        bestScore: Math.max(s.bestScore || 0, outcome.totalScore),
        unlockedLevel: nextUnlocked,
        completedLevels: completed,
      });
    });
  }

  function getPageTitle() {
    const map = {
      home: 'Tenglamalar olami',
      levels: 'Sarguzasht xaritasi',
      lessons: 'Mavzuni o‘rganish',
      practice: 'Mashqlar bajarish',
      exam: 'Sinov rejimi',
      results: 'Mening natijalarim',
      settings: 'O‘yin sozlamalari',
      teacher: 'O‘qituvchi nazorat paneli',
    };
    return map[currentPage] || 'Tenglamalar olami';
  }

  function renderHeader() {
    const student = Storage.getActiveStudent(appState);
    const stars = Storage.getTotalStars(student);
    const soundOn = appState.settings.soundEnabled;
    const streak = session ? session.streak : 0;

    document.body.classList.toggle('no-anim', !appState.settings.animationsEnabled);

    headerEl.innerHTML = `
      <div class="header-inner">
        <div class="header-left">
          ${
            currentPage !== 'home'
              ? `<button id="btn-back-home" class="btn-3d btn-soft btn-sm" type="button">⬅️ Orqaga</button>`
              : ''
          }
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:1.7rem;">🧮</span>
            <div>
              <div class="brand-title">${escHtml(getPageTitle())}</div>
              <div class="brand-sub">O‘quvchi: ${escHtml(student.name)} (${escHtml(student.grade)})</div>
            </div>
          </div>
        </div>
        <div class="header-right">
          ${streak >= 2 ? `<span class="pill pill-fire" title="Ketma-ket to‘g‘ri">🔥 ${streak}x</span>` : ''}
          <span class="pill pill-blue">🏆 ${student.totalScore || 0} ball</span>
          <span class="pill pill-gold">⭐ ${stars}</span>
          <button id="btn-toggle-sound" class="btn-3d btn-soft btn-sm" type="button" title="Ovoz">
            ${soundOn ? '🔊' : '🔇'}
          </button>
          <button id="btn-toggle-fs" class="btn-3d btn-soft btn-sm" type="button" title="To‘liq ekran">
            ⛶
          </button>
        </div>
      </div>
    `;

    const backBtn = document.getElementById('btn-back-home');
    if (backBtn) {
      backBtn.onclick = function () {
        Sound.click(soundOn);
        navigate('home');
      };
    }

    document.getElementById('btn-toggle-sound').onclick = function () {
      const next = !appState.settings.soundEnabled;
      appState.settings.soundEnabled = next;
      Storage.saveAppState(appState);
      if (next) Sound.click(true);
      renderHeader();
    };

    document.getElementById('btn-toggle-fs').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () {});
      } else {
        document.exitFullscreen && document.exitFullscreen().catch(function () {});
      }
    };
  }

  // ---------- RENDERERS ----------

  function renderHome() {
    const student = Storage.getActiveStudent(appState);
    const animClass = appState.settings.animationsEnabled ? 'animate-float' : '';

    const cards = [
      { id: 'levels', title: 'O‘yinni boshlash', sub: '4 ta hudud va 7 ta sarguzasht bosqichi', icon: '🗺️', btn: 'btn-success', action: '▶️' },
      { id: 'lessons', title: 'Mavzuni o‘rganish', sub: 'Tenglama nima? Tarozi bilan ko‘rgazmali dars', icon: '⚖️', btn: 'btn-primary', action: '📖' },
      { id: 'practice', title: 'Mashqlar bajarish', sub: '4 amal bo‘yicha 80+ interaktiv topshiriq', icon: '🧩', btn: 'btn-purple', action: '💪' },
      { id: 'exam', title: 'Sinov rejimi', sub: 'Aralash tenglamalar va vaqt sinovi', icon: '🏆', btn: 'btn-warning', action: '⏱️' },
      { id: 'results', title: 'Mening natijalarim', sub: 'Ballar, yulduzlar va o‘zlashtirish foizi', icon: '⭐', btn: 'btn-primary', action: '📊' },
      { id: 'settings', title: 'O‘yin sozlamalari', sub: 'Ovoz, animatsiya va o‘quvchi profili', icon: '⚙️', btn: 'btn-soft', action: '🔧' },
    ];

    mainEl.innerHTML = `
      <div class="card hero-banner">
        <div style="flex:1 1 320px;">
          <div class="hero-badge">1–4-sinf o‘quvchilari uchun matematik sarguzasht</div>
          <h1 class="hero-title">Tenglamalar olami</h1>
          <p style="font-size:1.05rem;opacity:0.95;font-weight:600;max-width:520px;">
            Salom, <strong>${escHtml(student.name)}</strong>! Noma’lum sonlarni toping,
            tarozini muvozanatga keltiring va Bilimlar qal’asini zabt eting!
          </p>
        </div>
        <div class="mascot-box ${animClass}">
          <div style="font-size:3.5rem;line-height:1;">🦉</div>
          <div style="font-size:1.05rem;font-weight:800;margin-top:6px;">Donishmand Boyo‘g‘li</div>
          <div style="font-size:0.84rem;opacity:0.9;font-weight:700;">x + 3 = 8 → x = 5!</div>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:22px;">
        ${cards
          .map(function (c) {
            return `
            <button type="button" class="card menu-card" data-nav="${c.id}">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span style="font-size:2.1rem;">${c.icon}</span>
                <span class="btn-3d ${c.btn} btn-sm">${c.action}</span>
              </div>
              <div>
                <div style="font-size:1.22rem;font-weight:900;color:#0f172a;margin-bottom:4px;">${c.title}</div>
                <div style="font-size:0.9rem;color:#64748b;font-weight:600;">${c.sub}</div>
              </div>
            </button>
          `;
          })
          .join('')}
      </div>

      <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;background:#f8fafc;border:2px dashed #94a3b8;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="width:48px;height:48px;border-radius:14px;background:#e0e7ff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;">👩‍🏫</div>
          <div>
            <div style="font-size:1.15rem;font-weight:900;color:#1e293b;">O‘qituvchi nazorat paneli</div>
            <div style="font-size:0.9rem;color:#64748b;font-weight:600;">O‘quvchilar ro‘yxati, xatolar tahlili, sinf reytingi va topshiriqlar sonini boshqarish</div>
          </div>
        </div>
        <button type="button" class="btn-3d btn-primary" data-nav="teacher">Panelni ochish</button>
      </div>
    `;

    mainEl.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        navigate(btn.getAttribute('data-nav'));
      };
    });
  }

  // ---------- BALANCE SCALE SVG BUILDER ----------
  function buildScaleHtml(equation, userValue, isCorrect) {
    const parts = String(equation).split('=');
    const leftExpr = (parts[0] || '').trim();
    const rightExpr = (parts[1] || '').trim();
    const hasVal = String(userValue).trim() !== '' && Number.isFinite(Number(userValue));
    const evalRes = hasVal
      ? MathEngine.evaluateEquationSides(equation, Number(userValue))
      : { leftValue: null, rightValue: null, isBalanced: false, diff: -6 };

    let tiltAngle = -8;
    if (hasVal && evalRes.leftValue !== null && evalRes.rightValue !== null) {
      if (evalRes.isBalanced) {
        tiltAngle = 0;
      } else {
        const clamped = Math.max(-14, Math.min(14, -evalRes.diff * 1.4));
        tiltAngle = clamped === 0 ? -4 : clamped;
      }
    }

    const leftText = hasVal ? leftExpr + ' = ' + (evalRes.leftValue !== null ? evalRes.leftValue : '?') : leftExpr;

    return `
      <div class="mechanic-box ${isCorrect ? 'is-correct' : ''}">
        <div style="font-size:0.9rem;font-weight:800;color:${isCorrect ? '#059669' : '#64748b'};margin-bottom:8px;text-align:center;">
          ⚖️ Tarozi muvozanati: ikki tomonni tenglashtiring!
        </div>
        <div style="max-width:420px;margin:0 auto;">
          <svg viewBox="0 0 360 175" style="width:100%;height:auto;display:block;">
            <rect x="135" y="152" width="90" height="14" rx="7" fill="#475569" />
            <rect x="173" y="42" width="14" height="112" rx="6" fill="#64748b" />
            <circle cx="180" cy="42" r="10" fill="${isCorrect ? '#10b981' : '#3b82f6'}" />
            <g class="scale-beam" style="transform:rotate(${tiltAngle}deg);">
              <rect x="44" y="37" width="272" height="10" rx="5" fill="#334155" />
              <line x1="65" y1="47" x2="45" y2="100" stroke="#94a3b8" stroke-width="3" />
              <line x1="65" y1="47" x2="85" y2="100" stroke="#94a3b8" stroke-width="3" />
              <rect x="22" y="100" width="86" height="34" rx="10" fill="${isCorrect ? '#d1fae5' : '#dbeafe'}" stroke="${isCorrect ? '#10b981' : '#3b82f6'}" stroke-width="3" />
              <text x="65" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${escHtml(leftText)}</text>

              <line x1="295" y1="47" x2="275" y2="100" stroke="#94a3b8" stroke-width="3" />
              <line x1="295" y1="47" x2="315" y2="100" stroke="#94a3b8" stroke-width="3" />
              <rect x="252" y="100" width="86" height="34" rx="10" fill="${isCorrect ? '#d1fae5' : '#fef3c7'}" stroke="${isCorrect ? '#10b981' : '#f59e0b'}" stroke-width="3" />
              <text x="295" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">${escHtml(rightExpr)}</text>
            </g>
          </svg>
        </div>
      </div>
    `;
  }

  // ---------- LESSONS PAGE ----------
  function renderLessons() {
    const ex = LESSON_EXAMPLES[lessonState.exampleIdx];
    const isBalanced = Number(lessonState.testX) === ex.answer;

    const steps = [
      { title: '1. Tenglama nima?', text: 'Tenglama — bu tarkibida noma’lum son qatnashgan tenglikdir. Masalan: x + 3 = 8.', emoji: '⚖️' },
      { title: '2. Noma’lum son qanday belgilanadi?', text: 'Noma’lum son odatda x, y yoki a kabi lotin harflari bilan belgilanadi.', emoji: '🔤' },
      { title: '3. Tenglamani yechish nima?', text: 'Tenglamani yechish — tenglikni to‘g‘ri qiladigan noma’lum sonning qiymatini topishdir.', emoji: '🔍' },
      { title: '4. Tekshirish bosqichi', text: 'Topilgan qiymatni tenglamaga qo‘yib tekshiramiz: 5 + 3 = 8. Demak, javob to‘g‘ri!', emoji: '✅' },
    ];

    mainEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;">
        <div class="card">
          <h2 style="font-size:1.7rem;font-weight:900;color:#0f172a;margin-bottom:6px;">📚 Tenglama nima?</h2>
          <p style="color:#64748b;font-weight:700;margin-bottom:16px;">Tenglama tushunchasini 4 ta oddiy qadamda va tarozi yordamida o‘rganing!</p>
          <div class="grid-2">
            ${steps
              .map(function (st) {
                return `
                <div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:18px;padding:16px;display:flex;gap:12px;align-items:flex-start;">
                  <span style="font-size:1.9rem;line-height:1;">${st.emoji}</span>
                  <div>
                    <div style="font-size:1.08rem;font-weight:900;color:#1e293b;margin-bottom:4px;">${st.title}</div>
                    <div style="font-size:0.94rem;color:#475569;font-weight:600;">${st.text}</div>
                  </div>
                </div>
              `;
              })
              .join('')}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
            <div>
              <h3 style="font-size:1.45rem;font-weight:900;color:#0f172a;">🧪 Tarozi laboratoriya</h3>
              <p style="color:#64748b;font-weight:700;font-size:0.95rem;">x ning qiymatini o‘zgartirib, tarozining ikki tomonini tenglashtiring!</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${LESSON_EXAMPLES.map(function (item, idx) {
                return `<button type="button" class="btn-3d btn-sm ${idx === lessonState.exampleIdx ? 'btn-primary' : 'btn-soft'}" data-lesson-ex="${idx}">${escHtml(item.equation)}</button>`;
              }).join('')}
            </div>
          </div>

          ${buildScaleHtml(ex.equation, lessonState.testX, isBalanced)}

          <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:16px;">
            <button type="button" id="lesson-dec" class="btn-3d btn-soft">➖</button>
            <div style="background:${isBalanced ? '#ecfdf5' : '#eff6ff'};border:3px solid ${isBalanced ? '#10b981' : '#3b82f6'};border-radius:18px;padding:10px 26px;font-size:1.5rem;font-weight:900;color:${isBalanced ? '#059669' : '#1d4ed8'};">
              x = ${lessonState.testX}
            </div>
            <button type="button" id="lesson-inc" class="btn-3d btn-soft">➕</button>
            <button type="button" id="lesson-reset" class="btn-3d btn-soft">🔄</button>
          </div>

          ${
            isBalanced
              ? `<div class="feedback-ok">
                   <div style="font-size:1.15rem;font-weight:900;color:#047857;">✅ Ajoyib! Tarozi muvozanatga keldi!</div>
                   <div style="margin-top:6px;font-weight:700;color:#065f46;">${escHtml(ex.explanation)}</div>
                 </div>`
              : `<div style="text-align:center;color:#64748b;font-weight:700;">Tarozi hali teng emas. ➕ yoki ➖ tugmalari bilan x ni o‘zgartirib ko‘ring.</div>`
          }

          <div style="text-align:center;margin-top:18px;">
            <button type="button" id="lesson-go-game" class="btn-3d btn-success">Endi o‘yinda sinab ko‘raman! ➡️</button>
          </div>
        </div>
      </div>
    `;

    mainEl.querySelectorAll('[data-lesson-ex]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        lessonState.exampleIdx = Number(btn.getAttribute('data-lesson-ex'));
        lessonState.testX = 1;
        renderLessons();
      };
    });

    document.getElementById('lesson-dec').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      lessonState.testX = Math.max(0, lessonState.testX - 1);
      if (lessonState.testX === ex.answer) Sound.correct(appState.settings.soundEnabled);
      renderLessons();
    };
    document.getElementById('lesson-inc').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      lessonState.testX = Math.min(30, lessonState.testX + 1);
      if (lessonState.testX === ex.answer) Sound.correct(appState.settings.soundEnabled);
      renderLessons();
    };
    document.getElementById('lesson-reset').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      lessonState.testX = 1;
      renderLessons();
    };
    document.getElementById('lesson-go-game').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      navigate('levels');
    };
  }

  // ---------- ACTIVE GAMEPLAY SESSION RENDERER ----------
  function startLevelSession(levelId) {
    const level = LEVELS.find(function (l) {
      return l.id === levelId;
    });
    if (!level) return;
    const pool = LEVEL_QUESTIONS[level.id] || [];
    const count = Math.min(appState.settings.taskCountPerSession || 10, pool.length);
    session = {
      mode: 'level',
      level: level,
      mechanic: level.mechanic,
      title: level.title,
      accent: level.accent,
      questions: pickQuestions(pool, count),
      qIndex: 0,
      correctFirstTry: 0,
      score: 0,
      streak: 0,
      userInput: '',
      status: 'idle', // idle | correct | wrong
      hadMistake: false,
      showSteps: false,
      rewardInfo: null,
      // Word problem builder fields
      wpPhase: 'build', // build | solve | done
      wpOp: '+',
      wpRight: '',
      wpResult: '',
      wpError: '',
    };
    render();
  }

  function startPracticeSession(categoryId) {
    const cat = PRACTICE_CATEGORIES.find(function (c) {
      return c.id === categoryId;
    });
    if (!cat) return;
    const pool = EQUATIONS_BY_CATEGORY[cat.id] || [];
    const count = Math.min(appState.settings.taskCountPerSession || 10, pool.length);
    session = {
      mode: 'practice',
      category: cat,
      mechanic: practiceConfig.mechanic,
      title: cat.icon + ' ' + cat.title,
      accent: cat.color,
      questions: pickQuestions(pool, count),
      qIndex: 0,
      correctFirstTry: 0,
      score: 0,
      streak: 0,
      userInput: '',
      status: 'idle',
      hadMistake: false,
      showSteps: false,
      rewardInfo: null,
    };
    render();
  }

  function startExamSession() {
    clearExamTimer();
    const pool = [].concat(
      EQUATIONS_BY_CATEGORY.addition.slice(0, 4),
      EQUATIONS_BY_CATEGORY.subtraction.slice(0, 4),
      EQUATIONS_BY_CATEGORY.multiplication.slice(0, 4),
      EQUATIONS_BY_CATEGORY.division.slice(0, 4),
      (LEVEL_QUESTIONS[5] || []).slice(0, 4),
      (LEVEL_QUESTIONS[7] || []).slice(0, 3)
    );
    const count = Math.min(appState.settings.taskCountPerSession || 10, pool.length);
    session = {
      mode: 'exam',
      mechanic: 'race',
      title: '🏆 Sinov rejimi',
      accent: '#f59e0b',
      questions: pickQuestions(pool, count),
      qIndex: 0,
      correctFirstTry: 0,
      score: 0,
      streak: 0,
      userInput: '',
      status: 'idle',
      hadMistake: false,
      showSteps: false,
      rewardInfo: null,
      secondsLeft: count * 20,
    };

    examTimerId = setInterval(function () {
      if (!session || session.mode !== 'exam') {
        clearExamTimer();
        return;
      }
      session.secondsLeft -= 1;
      const timerBadge = document.getElementById('exam-timer-badge');
      if (timerBadge) {
        const m = Math.floor(session.secondsLeft / 60);
        const s = session.secondsLeft % 60;
        timerBadge.textContent = '⏱️ ' + m + ':' + (s < 10 ? '0' : '') + s;
      }
      if (session.secondsLeft <= 0) {
        clearExamTimer();
        finishSession();
      }
    }, 1000);

    render();
  }

  function finishSession() {
    clearExamTimer();
    const s = session;
    if (!s) return;

    if (s.mode === 'level') {
      const outcome = MathEngine.calculateLevelOutcome(s.correctFirstTry, s.questions.length, s.score);
      if (outcome.passed) {
        Sound.unlock(appState.settings.soundEnabled);
        Sound.celebrate(appState.settings.soundEnabled);
      }
      recordLevelComplete(s.level.id, outcome);
      const nextLvl = LEVELS.find(function (l) {
        return l.id === s.level.id + 1;
      });
      openModal({
        title: s.level.title,
        accuracy: outcome.accuracy,
        stars: outcome.stars,
        passed: outcome.passed,
        scoreEarned: outcome.totalScore,
        completionBonus: outcome.completionBonus,
        correctCount: s.correctFirstTry,
        totalCount: s.questions.length,
        hasNextLevel: Boolean(nextLvl),
        onReplay: function () {
          closeModal();
          startLevelSession(s.level.id);
        },
        onNextLevel: function () {
          closeModal();
          if (nextLvl) startLevelSession(nextLvl.id);
        },
        onBack: function () {
          closeModal();
          session = null;
          render();
        },
      });
    } else {
      Sound.celebrate(appState.settings.soundEnabled);
      const acc = Math.round((s.correctFirstTry / Math.max(1, s.questions.length)) * 100);
      openModal({
        title: s.title,
        accuracy: acc,
        stars: acc === 100 ? 3 : acc >= 80 ? 2 : 1,
        passed: true,
        scoreEarned: s.score,
        completionBonus: 0,
        correctCount: s.correctFirstTry,
        totalCount: s.questions.length,
        hasNextLevel: false,
        onReplay: function () {
          closeModal();
          if (s.mode === 'practice') startPracticeSession(s.category.id);
          else startExamSession();
        },
        onBack: function () {
          closeModal();
          session = null;
          render();
        },
      });
    }
    renderHeader();
  }

  function openModal(opts) {
    const starsHtml = [1, 2, 3]
      .map(function (i) {
        return `<span style="font-size:2.4rem;filter:${i <= opts.stars ? 'none' : 'grayscale(1) opacity(0.3)'};">⭐</span>`;
      })
      .join('');

    modalCard.style.border = opts.passed ? '3px solid #34d399' : '3px solid #fbbf24';
    modalCard.innerHTML = `
      <div style="font-size:3rem;margin-bottom:6px;">${opts.passed ? '🎉' : '💪'}</div>
      <h2 style="font-size:1.6rem;font-weight:900;color:#0f172a;margin-bottom:6px;">
        ${opts.passed ? 'Barakalla! Bosqich yakunlandi!' : 'Yaxshi harakat! Yana urinib ko‘ring!'}
      </h2>
      <p style="color:#475569;font-weight:700;margin-bottom:16px;">${escHtml(opts.title)}</p>
      <div style="display:flex;justify-content:center;gap:12px;margin-bottom:18px;">${starsHtml}</div>
      <div style="background:#f8fafc;border-radius:16px;padding:14px 16px;border:2px solid #e2e8f0;margin-bottom:18px;display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left;font-weight:700;">
        <div>
          <div style="font-size:0.82rem;color:#64748b;">To‘g‘ri javoblar</div>
          <div style="font-size:1.1rem;color:#059669;">${opts.correctCount} / ${opts.totalCount} (${opts.accuracy}%)</div>
        </div>
        <div>
          <div style="font-size:0.82rem;color:#64748b;">To‘plangan ball</div>
          <div style="font-size:1.1rem;color:#2563eb;">🏆 +${opts.scoreEarned}</div>
        </div>
        ${
          opts.completionBonus > 0
            ? `<div style="grid-column:1 / -1;font-size:0.9rem;color:#d97706;">✨ Bosqichni yakunlash bonusi: +${opts.completionBonus} ball!</div>`
            : ''
        }
        ${
          !opts.passed
            ? `<div style="grid-column:1 / -1;font-size:0.88rem;color:#b45309;">Keyingi bosqichni ochish uchun kamida 70% natija kerak.</div>`
            : ''
        }
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${
          opts.passed && opts.hasNextLevel
            ? `<button type="button" id="modal-next" class="btn-3d btn-success">Keyingi bosqich ➡️</button>`
            : ''
        }
        <div style="display:flex;gap:10px;">
          <button type="button" id="modal-replay" class="btn-3d btn-primary" style="flex:1;">🔄 Qayta o‘ynash</button>
          <button type="button" id="modal-back" class="btn-3d btn-soft" style="flex:1;">Orqaga</button>
        </div>
      </div>
    `;
    modalBackdrop.classList.remove('hidden');

    const nextBtn = document.getElementById('modal-next');
    if (nextBtn) nextBtn.onclick = opts.onNextLevel;
    document.getElementById('modal-replay').onclick = opts.onReplay;
    document.getElementById('modal-back').onclick = opts.onBack;
  }

  function closeModal() {
    modalBackdrop.classList.add('hidden');
  }

  function renderSessionView() {
    const q = session.questions[session.qIndex];
    const total = session.questions.length;
    const pct = Math.min(100, Math.round((session.qIndex / Math.max(1, total)) * 100));

    let timerHtml = '';
    if (session.mode === 'exam') {
      const m = Math.floor(session.secondsLeft / 60);
      const sec = session.secondsLeft % 60;
      timerHtml = `<span id="exam-timer-badge" class="pill pill-gold">⏱️ ${m}:${sec < 10 ? '0' : ''}${sec}</span>`;
    }

    const headerBar = `
      <div class="card" style="margin-bottom:18px;padding:16px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div style="font-size:1.25rem;font-weight:900;color:#0f172a;">${escHtml(session.title)}</div>
          <div style="display:flex;align-items:center;gap:10px;">
            ${timerHtml}
            <button type="button" id="session-exit" class="btn-3d btn-soft btn-sm">Chiqish</button>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.9rem;font-weight:800;color:#475569;margin-bottom:6px;">
          <span>Topshiriq: ${Math.min(session.qIndex + 1, total)} / ${total}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg, ${session.accent}, #3b82f6);"></div>
        </div>
      </div>
    `;

    if (session.mechanic === 'word_builder') {
      renderWordProblemSession(headerBar, q, total);
    } else {
      renderEquationSession(headerBar, q, total);
    }

    document.getElementById('session-exit').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      clearExamTimer();
      session = null;
      render();
    };
  }

  function renderEquationSession(headerBar, q, total) {
    const isCorrect = session.status === 'correct';
    let mechanicHtml = '';

    if (session.mechanic === 'scale') {
      mechanicHtml = buildScaleHtml(q.equation, session.userInput, isCorrect);
    } else if (session.mechanic === 'blocks') {
      const options = generateBlockOptions(q.answer, 6);
      mechanicHtml = `
        <div class="mechanic-box ${isCorrect ? 'is-correct' : ''}">
          <div style="font-size:0.9rem;font-weight:800;color:${isCorrect ? '#059669' : '#64748b'};margin-bottom:12px;text-align:center;">
            🧩 Raqamli bloklar: to‘g‘ri sonni katakka sudrang yoki bosing!
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:16px;flex-wrap:wrap;">
            <span style="font-size:1.75rem;font-weight:900;color:#0f172a;">${escHtml(q.equation)}</span>
            <span style="font-size:1.5rem;font-weight:800;color:#64748b;">→</span>
            <div id="block-drop-zone" class="drop-zone ${isCorrect ? 'is-correct' : ''}">
              ${session.userInput !== '' ? 'x = ' + escHtml(session.userInput) : 'x = ?'}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
            ${options
              .map(function (num) {
                const sel = String(session.userInput) === String(num);
                return `<button type="button" draggable="${!isCorrect}" class="btn-3d ${sel ? 'btn-primary' : 'btn-soft'}" data-block-num="${num}" ${isCorrect ? 'disabled' : ''} style="min-width:62px;font-size:1.25rem;">${num}</button>`;
              })
              .join('')}
          </div>
        </div>
      `;
    } else if (session.mechanic === 'door') {
      mechanicHtml = `
        <div class="mechanic-box ${isCorrect ? 'is-correct' : ''}" style="background:${isCorrect ? '#ecfdf5' : '#f5f3ff'};border-color:${isCorrect ? '#34d399' : '#ddd6fe'};text-align:center;">
          <div style="font-size:0.9rem;font-weight:800;color:${isCorrect ? '#059669' : '#6d28d9'};margin-bottom:10px;">
            🚪 Sirli eshik: to‘g‘ri javob bilan qulfni oching!
          </div>
          <div style="display:flex;justify-content:center;align-items:center;gap:20px;">
            <div class="door-frame ${isCorrect ? 'is-open' : ''}">
              ${isCorrect ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:2.4rem;">💎</div>` : ''}
              <div class="door-panel">
                <div style="font-size:2rem;">${isCorrect ? '🔓' : '🔒'}</div>
                <div style="width:14px;height:14px;border-radius:50%;background:#fbbf24;margin-top:8px;border:2px solid #b45309;"></div>
              </div>
            </div>
            <div style="text-align:left;max-width:200px;">
              <div style="font-weight:900;font-size:1.05rem;color:${isCorrect ? '#059669' : '#4c1d95'};">
                ${isCorrect ? 'Eshik ochildi! 🎉' : 'Eshik qulflangan'}
              </div>
              <div style="font-size:0.88rem;color:#64748b;font-weight:600;margin-top:4px;">
                ${isCorrect ? 'Ajoyib! Siz xazina yo‘lini ochdingiz.' : 'Tenglamani yechib, kalit sonni kiriting.'}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (session.mechanic === 'race') {
      const ratio = Math.min(1, (session.qIndex + (isCorrect ? 1 : 0)) / Math.max(1, total));
      const leftPct = Math.round(ratio * 84);
      mechanicHtml = `
        <div class="mechanic-box" style="background:#eff6ff;border-color:#bfdbfe;">
          <div style="display:flex;justify-content:space-between;font-size:0.88rem;font-weight:800;color:#1d4ed8;margin-bottom:10px;">
            <span>🏎️ Matematik poyga</span>
            <span>Marra: ${Math.round(ratio * 100)}%</span>
          </div>
          <div class="race-track">
            <div style="position:absolute;left:12px;right:12px;top:50%;height:3px;border-top:3px dashed #facc15;transform:translateY(-50%);"></div>
            <div style="position:absolute;right:10px;font-size:1.6rem;z-index:2;">🏁</div>
            <div class="race-car" style="left:${leftPct}%;">🏎️</div>
          </div>
        </div>
      `;
    }

    let feedbackHtml = '';
    if (session.status === 'correct') {
      const r = session.rewardInfo || { base: 10, bonus: 0, isStreakBonus: false };
      feedbackHtml = `
        <div class="feedback-ok">
          <div style="font-size:1.25rem;font-weight:900;color:#047857;">✨ Barakalla! To‘g‘ri javob!</div>
          <div style="margin-top:6px;font-weight:800;color:#059669;">
            +${r.base} ball ⭐
            ${r.isStreakBonus ? `<span style="color:#ea580c;margin-left:10px;">🔥 5 ta ketma-ket bonus: +${r.bonus} ball!</span>` : ''}
          </div>
          <button type="button" id="btn-next-q" class="btn-3d btn-success" style="margin-top:14px;">
            ${session.qIndex + 1 >= total ? 'Natijani ko‘rish 🏆' : 'Keyingi topshiriq ➡️'}
          </button>
        </div>
      `;
    } else if (session.status === 'wrong') {
      feedbackHtml = `
        <div class="feedback-warn">
          <div style="font-weight:900;color:#b45309;font-size:1.05rem;margin-bottom:4px;">Qayta urinib ko‘ring! 💪</div>
          <div style="color:#78350f;font-weight:700;font-size:0.95rem;">💡 ${escHtml(q.hint)}</div>
          <div style="margin-top:10px;">
            <button type="button" id="btn-toggle-steps" class="btn-3d btn-soft btn-sm" style="background:#fef3c7;color:#92400e;">
              ${session.showSteps ? 'Yechimni yashirish' : '❓ Bosqichma-bosqich yechimni ko‘rish'}
            </button>
            ${
              session.showSteps && q.steps
                ? `<ul style="margin-top:10px;padding-left:18px;color:#451a03;font-weight:700;font-size:0.92rem;">
                    ${q.steps.map(function (st) { return `<li>${escHtml(st)}</li>`; }).join('')}
                   </ul>`
                : ''
            }
          </div>
        </div>
      `;
    }

    const numpadHtml =
      session.mechanic !== 'blocks' && !isCorrect
        ? `
        <div class="numpad">
          <div class="numpad-grid">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9']
              .map(function (d) {
                return `<button type="button" class="numpad-key" data-pad="${d}">${d}</button>`;
              })
              .join('')}
            <button type="button" class="numpad-key" id="pad-clear" style="font-size:0.95rem;background:#fef2f2;color:#dc2626;border-color:#fecaca;">Tozalash</button>
            <button type="button" class="numpad-key" data-pad="0">0</button>
            <button type="button" class="numpad-key" id="pad-del" style="background:#fff7ed;color:#ea580c;border-color:#fed7aa;">⌫</button>
          </div>
          <button type="button" id="btn-submit-eq" class="btn-3d btn-success" style="width:100%;margin-top:12px;" ${String(session.userInput).trim() === '' ? 'disabled' : ''}>
            ✅ Tekshirish
          </button>
        </div>
      `
        : '';

    mainEl.innerHTML = `
      ${headerBar}
      <div class="card" style="max-width:760px;margin:0 auto;">
        ${mechanicHtml}
        <div style="text-align:center;margin-bottom:18px;">
          ${session.mechanic !== 'blocks' ? `<div class="equation-box">${escHtml(q.equation)}</div>` : ''}
          <div style="display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;">
            <span style="font-size:1.35rem;font-weight:800;color:#334155;">x =</span>
            <input id="eq-answer-input" type="text" inputmode="numeric" class="answer-input ${isCorrect ? 'is-correct' : session.status === 'wrong' ? 'is-wrong' : ''}"
              value="${escHtml(session.userInput)}" placeholder="?" ${session.mechanic === 'blocks' ? 'readonly' : ''} ${isCorrect ? 'disabled' : ''} />
            ${
              session.mechanic === 'blocks' && !isCorrect
                ? `<button type="button" id="btn-submit-eq" class="btn-3d btn-success" ${String(session.userInput).trim() === '' ? 'disabled' : ''}>Tekshirish</button>`
                : ''
            }
          </div>
        </div>
        ${feedbackHtml}
        ${numpadHtml}
      </div>
    `;

    // Wire events
    function submitCurrent() {
      if (session.status === 'correct' || String(session.userInput).trim() === '') return;
      if (MathEngine.checkAnswer(session.userInput, q.answer)) {
        Sound.correct(appState.settings.soundEnabled);
        session.streak += 1;
        const reward = MathEngine.calculateAnswerReward(session.streak);
        session.rewardInfo = reward;
        session.status = 'correct';
        if (!session.hadMistake) session.correctFirstTry += 1;
        session.score += reward.total;
        recordCorrectAnswer(reward.total);
      } else {
        Sound.wrong(appState.settings.soundEnabled);
        session.streak = 0;
        session.status = 'wrong';
        session.hadMistake = true;
        recordWrongAnswer(q);
      }
      renderHeader();
      renderSessionView();
    }

    const inputEl = document.getElementById('eq-answer-input');
    if (inputEl && session.mechanic !== 'blocks') {
      inputEl.oninput = function (e) {
        session.userInput = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
        e.target.value = session.userInput;
        if (session.status === 'wrong') session.status = 'idle';
        const subBtn = document.getElementById('btn-submit-eq');
        if (subBtn) subBtn.disabled = session.userInput.trim() === '';
      };
      inputEl.onkeydown = function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitCurrent();
        }
      };
    }

    mainEl.querySelectorAll('[data-pad]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        if (session.userInput.length < 4) {
          session.userInput += btn.getAttribute('data-pad');
          if (session.status === 'wrong') session.status = 'idle';
          renderSessionView();
        }
      };
    });

    const padClear = document.getElementById('pad-clear');
    if (padClear) {
      padClear.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        session.userInput = '';
        renderSessionView();
      };
    }

    const padDel = document.getElementById('pad-del');
    if (padDel) {
      padDel.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        session.userInput = session.userInput.slice(0, -1);
        renderSessionView();
      };
    }

    // Blocks drag & click
    mainEl.querySelectorAll('[data-block-num]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        session.userInput = btn.getAttribute('data-block-num');
        if (session.status === 'wrong') session.status = 'idle';
        renderSessionView();
      };
      btn.ondragstart = function (e) {
        e.dataTransfer.setData('text/plain', btn.getAttribute('data-block-num'));
      };
    });

    const dropZone = document.getElementById('block-drop-zone');
    if (dropZone && !isCorrect) {
      dropZone.ondragover = function (e) {
        e.preventDefault();
        dropZone.classList.add('drag-over');
      };
      dropZone.ondragleave = function () {
        dropZone.classList.remove('drag-over');
      };
      dropZone.ondrop = function (e) {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) {
          Sound.click(appState.settings.soundEnabled);
          session.userInput = val;
          if (session.status === 'wrong') session.status = 'idle';
          renderSessionView();
        }
      };
    }

    const submitBtn = document.getElementById('btn-submit-eq');
    if (submitBtn) submitBtn.onclick = submitCurrent;

    const stepsBtn = document.getElementById('btn-toggle-steps');
    if (stepsBtn) {
      stepsBtn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        session.showSteps = !session.showSteps;
        renderSessionView();
      };
    }

    const nextBtn = document.getElementById('btn-next-q');
    if (nextBtn) {
      nextBtn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        if (session.qIndex + 1 < total) {
          session.qIndex += 1;
          session.userInput = '';
          session.status = 'idle';
          session.hadMistake = false;
          session.showSteps = false;
          session.rewardInfo = null;
          renderSessionView();
        } else {
          finishSession();
        }
      };
    }
  }

  function renderWordProblemSession(headerBar, q, total) {
    const isBuild = session.wpPhase === 'build';
    const isDone = session.wpPhase === 'done';

    mainEl.innerHTML = `
      ${headerBar}
      <div class="card" style="max-width:760px;margin:0 auto;">
        <div style="background:#fffbeb;border:2px solid #fde68a;border-radius:20px;padding:18px 20px;margin-bottom:20px;">
          <div style="font-size:0.88rem;font-weight:800;color:#b45309;margin-bottom:6px;">
            📜 Matnli masala (${session.qIndex + 1} / ${total})
          </div>
          <p style="font-size:1.18rem;font-weight:800;color:#1e293b;line-height:1.5;">${escHtml(q.story)}</p>
          <div style="margin-top:10px;display:inline-block;background:#fef3c7;padding:5px 12px;border-radius:10px;font-size:0.88rem;font-weight:800;color:#92400e;">
            Noma’lum miqdor: ${escHtml(q.unknownLabel)}
          </div>
        </div>

        <div style="background:${isBuild ? '#eff6ff' : '#ecfdf5'};border:2px solid ${isBuild ? '#93c5fd' : '#34d399'};border-radius:18px;padding:18px;margin-bottom:18px;">
          <div style="font-weight:900;font-size:1rem;color:${isBuild ? '#1d4ed8' : '#047857'};margin-bottom:12px;">
            ${!isBuild ? '✅ ' : ''}1-qadam: Masaladan tenglama tuzing
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
            <div style="width:54px;height:54px;border-radius:14px;background:#dbeafe;border:2px solid #3b82f6;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:900;color:#1d4ed8;">x</div>
            <select id="wp-op" ${!isBuild ? 'disabled' : ''} style="height:54px;padding:0 14px;border-radius:14px;border:2px solid #93c5fd;font-size:1.45rem;font-weight:900;background:#fff;">
              ${['+', '−', '×', '÷'].map(function (op) {
                return `<option value="${op}" ${session.wpOp === op ? 'selected' : ''}>${op}</option>`;
              }).join('')}
            </select>
            <input id="wp-right" type="text" inputmode="numeric" ${!isBuild ? 'disabled' : ''} value="${escHtml(session.wpRight)}" placeholder="son"
              style="width:82px;height:54px;text-align:center;border-radius:14px;border:2px solid #93c5fd;font-size:1.35rem;font-weight:900;" />
            <span style="font-size:1.6rem;font-weight:900;color:#334155;">=</span>
            <input id="wp-result" type="text" inputmode="numeric" ${!isBuild ? 'disabled' : ''} value="${escHtml(session.wpResult)}" placeholder="natija"
              style="width:90px;height:54px;text-align:center;border-radius:14px;border:2px solid #93c5fd;font-size:1.35rem;font-weight:900;" />
          </div>
          ${
            session.wpError
              ? `<div style="margin-top:12px;background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;padding:10px 14px;color:#92400e;font-weight:700;">💡 ${escHtml(session.wpError)}</div>`
              : ''
          }
          ${
            isBuild
              ? `<div style="text-align:center;margin-top:16px;">
                   <button type="button" id="wp-check-eq" class="btn-3d btn-primary">Tenglamani tekshirish</button>
                 </div>`
              : ''
          }
        </div>

        ${
          !isBuild
            ? `<div style="background:${isDone ? '#ecfdf5' : '#f8fafc'};border:2px solid ${isDone ? '#34d399' : '#cbd5e1'};border-radius:18px;padding:18px;">
                 <div style="font-weight:900;font-size:1rem;color:#0f172a;margin-bottom:10px;">
                   2-qadam: Endi tuzilgan tenglamani yeching (${escHtml(q.equation)})
                 </div>
                 <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:14px;">
                   <span style="font-size:1.4rem;font-weight:900;">x =</span>
                   <input id="wp-solve-input" type="text" inputmode="numeric" ${isDone ? 'disabled' : ''} value="${escHtml(session.userInput)}" placeholder="?"
                     class="answer-input ${isDone ? 'is-correct' : session.status === 'wrong' ? 'is-wrong' : ''}" />
                 </div>
                 ${
                   session.status === 'wrong'
                     ? `<div style="text-align:center;color:#b45309;font-weight:800;margin-bottom:12px;">Qayta urinib ko‘ring! ${escHtml(q.steps && q.steps[1] ? q.steps[1] : '')}</div>`
                     : ''
                 }
                 ${
                   !isDone
                     ? `<div style="text-align:center;">
                          <button type="button" id="wp-check-solve" class="btn-3d btn-success">✅ Javobni tekshirish</button>
                        </div>`
                     : `<div style="text-align:center;">
                          <div style="color:#047857;font-weight:900;font-size:1.2rem;margin-bottom:6px;">Barakalla! To‘g‘ri javob: x = ${q.answer} 🎉</div>
                          <div style="color:#065f46;font-weight:700;font-size:0.95rem;margin-bottom:14px;">${escHtml(q.steps[q.steps.length - 1])}</div>
                          <button type="button" id="wp-next" class="btn-3d btn-success">${session.qIndex + 1 >= total ? 'Natijani ko‘rish 🏆' : 'Keyingi masala ➡️'}</button>
                        </div>`
                 }
               </div>`
            : ''
        }
      </div>
    `;

    const opEl = document.getElementById('wp-op');
    if (opEl) opEl.onchange = function (e) { session.wpOp = e.target.value; };
    const rightEl = document.getElementById('wp-right');
    if (rightEl) rightEl.oninput = function (e) { session.wpRight = e.target.value.replace(/[^0-9]/g, '').slice(0, 3); e.target.value = session.wpRight; };
    const resEl = document.getElementById('wp-result');
    if (resEl) resEl.oninput = function (e) { session.wpResult = e.target.value.replace(/[^0-9]/g, '').slice(0, 3); e.target.value = session.wpResult; };

    const checkEqBtn = document.getElementById('wp-check-eq');
    if (checkEqBtn) {
      checkEqBtn.onclick = function () {
        if (session.wpOp === q.operator && Number(session.wpRight) === Number(q.rightNum) && Number(session.wpResult) === Number(q.resultNum)) {
          Sound.correct(appState.settings.soundEnabled);
          session.wpError = '';
          session.wpPhase = 'solve';
        } else {
          Sound.wrong(appState.settings.soundEnabled);
          session.hadMistake = true;
          session.wpError = 'Tenglama shartga mos kelmadi. Maslahat: ' + q.hint;
          recordWrongAnswer(q);
        }
        renderHeader();
        renderSessionView();
      };
    }

    const solveEl = document.getElementById('wp-solve-input');
    if (solveEl) {
      solveEl.oninput = function (e) {
        session.userInput = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
        e.target.value = session.userInput;
        if (session.status === 'wrong') session.status = 'idle';
      };
    }

    const checkSolveBtn = document.getElementById('wp-check-solve');
    if (checkSolveBtn) {
      checkSolveBtn.onclick = function () {
        if (MathEngine.checkAnswer(session.userInput, q.answer)) {
          Sound.correct(appState.settings.soundEnabled);
          session.streak += 1;
          const reward = MathEngine.calculateAnswerReward(session.streak);
          session.score += reward.total;
          if (!session.hadMistake) session.correctFirstTry += 1;
          session.status = 'correct';
          session.wpPhase = 'done';
          recordCorrectAnswer(reward.total);
        } else {
          Sound.wrong(appState.settings.soundEnabled);
          session.streak = 0;
          session.status = 'wrong';
          session.hadMistake = true;
          recordWrongAnswer(q);
        }
        renderHeader();
        renderSessionView();
      };
    }

    const nextBtn = document.getElementById('wp-next');
    if (nextBtn) {
      nextBtn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        if (session.qIndex + 1 < total) {
          session.qIndex += 1;
          session.userInput = '';
          session.status = 'idle';
          session.hadMistake = false;
          session.wpPhase = 'build';
          session.wpOp = '+';
          session.wpRight = '';
          session.wpResult = '';
          session.wpError = '';
          renderSessionView();
        } else {
          finishSession();
        }
      };
    }
  }

  // ---------- LEVELS MAP PAGE ----------
  function renderLevels() {
    if (session) {
      renderSessionView();
      return;
    }
    const student = Storage.getActiveStudent(appState);
    const unlockedLevel = student.unlockedLevel || 1;
    const completed = student.completedLevels || {};

    mainEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;">
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:1.7rem;font-weight:900;color:#0f172a;">🗺️ Sarguzasht xaritasi</h2>
            <p style="color:#64748b;font-weight:700;">4 ta hududdan o‘tib, barcha 7 ta bosqichni oching! Har bir bosqichda kamida 70% natija zarur.</p>
          </div>
          <span class="pill pill-blue">Ochilgan bosqichlar: ${Math.min(unlockedLevel, 7)} / 7</span>
        </div>

        ${WORLDS.map(function (w) {
          const wLevels = LEVELS.filter(function (l) { return l.worldId === w.id; });
          const isHere = wLevels.some(function (l) { return l.id === unlockedLevel; });
          return `
            <div class="card" style="background:${w.bgGradient};border:2px solid ${w.color}55;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span style="font-size:2.4rem;">${w.badge}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h3 style="font-size:1.45rem;font-weight:900;color:#0f172a;">${escHtml(w.name)}</h3>
                      <span style="background:rgba(255,255,255,0.85);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:800;">${escHtml(w.subtitle)}</span>
                    </div>
                    <p style="color:#334155;font-weight:700;font-size:0.94rem;">${escHtml(w.description)}</p>
                  </div>
                </div>
                ${isHere ? `<span class="pill pill-blue">🦉 Siz shu yerdasiz!</span>` : ''}
              </div>

              <div class="grid-2">
                ${wLevels.map(function (lvl) {
                  const isUnlocked = lvl.id <= unlockedLevel;
                  const info = completed[lvl.id];
                  const starsHtml = [1, 2, 3]
                    .map(function (s) {
                      return `<span style="filter:${info && s <= info.stars ? 'none' : 'grayscale(1) opacity(0.3)'};">⭐</span>`;
                    })
                    .join('');
                  return `
                    <div style="background:${isUnlocked ? '#ffffff' : 'rgba(255,255,255,0.65)'};border-radius:18px;padding:18px;border:2px solid ${info && info.stars ? '#34d399' : '#e2e8f0'};display:flex;flex-direction:column;justify-content:space-between;gap:12px;opacity:${isUnlocked ? 1 : 0.78};">
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                          <span style="font-size:1.6rem;">${lvl.icon}</span>
                          <div>${starsHtml}</div>
                        </div>
                        <div style="font-size:1.15rem;font-weight:900;color:#0f172a;margin-bottom:4px;">${escHtml(lvl.title)}</div>
                        <div style="font-size:0.88rem;color:#64748b;font-weight:600;">${escHtml(lvl.description)}</div>
                      </div>
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                        <span style="font-size:0.8rem;font-weight:800;background:#f1f5f9;color:#475569;padding:4px 10px;border-radius:10px;">
                          ${escHtml(lvl.mechanicLabel)} • ${lvl.taskCount} ta
                        </span>
                        ${
                          isUnlocked
                            ? `<button type="button" class="btn-3d btn-success btn-sm" data-start-level="${lvl.id}">${info ? '✅ Qayta o‘ynash' : '▶️ Boshlash'}</button>`
                            : `<span style="color:#64748b;font-weight:800;font-size:0.9rem;">🔒 Qulflangan</span>`
                        }
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    mainEl.querySelectorAll('[data-start-level]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        startLevelSession(Number(btn.getAttribute('data-start-level')));
      };
    });
  }

  // ---------- PRACTICE PAGE ----------
  function renderPractice() {
    if (session) {
      renderSessionView();
      return;
    }

    mainEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;">
        <div class="card">
          <h2 style="font-size:1.7rem;font-weight:900;color:#0f172a;margin-bottom:6px;">🧩 Amallar bo‘yicha mashqlar</h2>
          <p style="color:#64748b;font-weight:700;margin-bottom:14px;">Har bir kategoriyada 20 dan ortiq topshiriq bor. O‘yin mexanikasini tanlab mashq qiling!</p>
          <div style="font-weight:800;color:#334155;font-size:0.95rem;margin-bottom:8px;">O‘yin mexanikasini tanlang:</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${MECHANICS.map(function (m) {
              return `<button type="button" class="btn-3d btn-sm ${practiceConfig.mechanic === m.id ? 'btn-primary' : 'btn-soft'}" data-mech="${m.id}">${m.icon} ${escHtml(m.name)}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="grid-2">
          ${PRACTICE_CATEGORIES.map(function (cat) {
            const count = (EQUATIONS_BY_CATEGORY[cat.id] || []).length;
            return `
              <div class="card" style="background:${cat.bg};border:2px solid ${cat.color}55;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span style="font-size:2.2rem;">${cat.icon}</span>
                    <span style="background:#fff;padding:4px 12px;border-radius:999px;font-weight:800;font-size:0.82rem;color:${cat.color};">${count} ta topshiriq</span>
                  </div>
                  <h3 style="font-size:1.3rem;font-weight:900;color:#0f172a;margin-bottom:4px;">${escHtml(cat.title)}</h3>
                  <p style="color:#475569;font-weight:600;font-size:0.92rem;">${escHtml(cat.description)}</p>
                </div>
                <button type="button" class="btn-3d btn-success" data-practice-cat="${cat.id}" style="align-self:flex-start;">▶️ Mashqni boshlash</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    mainEl.querySelectorAll('[data-mech]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        practiceConfig.mechanic = btn.getAttribute('data-mech');
        renderPractice();
      };
    });

    mainEl.querySelectorAll('[data-practice-cat]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        startPracticeSession(btn.getAttribute('data-practice-cat'));
      };
    });
  }

  // ---------- EXAM PAGE ----------
  function renderExam() {
    if (session) {
      renderSessionView();
      return;
    }
    mainEl.innerHTML = `
      <div class="card" style="max-width:560px;margin:0 auto;text-align:center;">
        <div style="font-size:3.2rem;margin-bottom:8px;">🏆</div>
        <h2 style="font-size:1.75rem;font-weight:900;color:#0f172a;margin-bottom:8px;">Sinov rejimi</h2>
        <p style="color:#475569;font-weight:700;margin-bottom:20px;">
          Qo‘shish, ayirish, ko‘paytirish, bo‘lish va murakkab tenglamalardan iborat aralash sinov! Vaqt tugamasidan barcha topshiriqlarni yeching.
        </p>
        <button type="button" id="btn-start-exam" class="btn-3d btn-warning">▶️ Sinovni boshlash</button>
      </div>
    `;
    document.getElementById('btn-start-exam').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      startExamSession();
    };
  }

  // ---------- RESULTS PAGE ----------
  function renderResults() {
    const student = Storage.getActiveStudent(appState);
    const stars = Storage.getTotalStars(student);
    const acc = Storage.getOverallAccuracy(student);
    const doneCount = Object.keys(student.completedLevels || {}).length;

    const cards = [
      { label: 'Jami to‘plangan ball', val: student.totalScore || 0, icon: '🏆', color: '#2563eb', bg: '#eff6ff' },
      { label: 'To‘g‘ri javoblar soni', val: student.correctCount || 0, icon: '✅', color: '#059669', bg: '#ecfdf5' },
      { label: 'Noto‘g‘ri urinishlar', val: student.wrongCount || 0, icon: '❌', color: '#d97706', bg: '#fffbeb' },
      { label: 'O‘tilgan bosqichlar', val: doneCount + ' / ' + LEVELS.length, icon: '🎖️', color: '#7c3aed', bg: '#f5f3ff' },
      { label: 'Umumiy o‘zlashtirish foizi', val: acc + '%', icon: '🎯', color: '#0284c7', bg: '#e0f2fe' },
      { label: 'Eng yaxshi bosqich natijasi', val: (student.bestScore || 0) + ' ball', icon: '⭐', color: '#ca8a04', bg: '#fefce8' },
    ];

    mainEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;">
        <div class="card">
          <h2 style="font-size:1.7rem;font-weight:900;color:#0f172a;margin-bottom:4px;">📊 Mening natijalarim</h2>
          <p style="color:#64748b;font-weight:700;margin-bottom:18px;">O‘quvchi: ${escHtml(student.name)} (${escHtml(student.grade)}) • Jami yulduzlar: ${stars} ⭐</p>
          <div class="grid-3">
            ${cards.map(function (c) {
              return `
                <div style="background:${c.bg};border-radius:18px;padding:18px;border:2px solid ${c.color}33;">
                  <div style="font-weight:800;font-size:0.88rem;color:${c.color};margin-bottom:8px;">${c.icon} ${c.label}</div>
                  <div style="font-size:1.8rem;font-weight:900;color:#0f172a;">${escHtml(c.val)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:1.35rem;font-weight:900;color:#0f172a;margin-bottom:14px;">Bosqichlar bo‘yicha natijalar</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${LEVELS.map(function (lvl) {
              const info = (student.completedLevels || {})[lvl.id];
              const starsHtml = [1, 2, 3]
                .map(function (s) {
                  return `<span style="filter:${info && s <= info.stars ? 'none' : 'grayscale(1) opacity(0.3)'};">⭐</span>`;
                })
                .join('');
              return `
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 16px;border-radius:14px;background:${info ? '#f8fafc' : '#f1f5f9'};border:2px solid #e2e8f0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <span style="font-size:1.4rem;">${lvl.icon}</span>
                    <div>
                      <div style="font-weight:800;color:#1e293b;">${escHtml(lvl.title)}</div>
                      <div style="font-size:0.84rem;color:#64748b;font-weight:700;">
                        ${info ? 'Eng yaxshi aniqlik: ' + info.bestAccuracy + '% • Ball: ' + info.bestScore : 'Hali yakunlanmagan'}
                      </div>
                    </div>
                  </div>
                  <div>${starsHtml}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- SETTINGS PAGE ----------
  function renderSettings() {
    const sOn = appState.settings.soundEnabled;
    const aOn = appState.settings.animationsEnabled;

    mainEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;max-width:740px;margin:0 auto;">
        <div class="card">
          <h2 style="font-size:1.7rem;font-weight:900;color:#0f172a;margin-bottom:16px;">⚙️ O‘yin sozlamalari</h2>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:16px;background:#f8fafc;border:2px solid #e2e8f0;">
              <div>
                <div style="font-weight:800;color:#1e293b;">🔊 Ovoz effektlari</div>
                <div style="font-size:0.88rem;color:#64748b;font-weight:600;">Tugma bosish, to‘g‘ri va noto‘g‘ri javob tovushlari</div>
              </div>
              <button type="button" id="set-sound" class="btn-3d btn-sm ${sOn ? 'btn-success' : 'btn-soft'}">${sOn ? 'Yoqilgan' : 'O‘chirilgan'}</button>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:16px;background:#f8fafc;border:2px solid #e2e8f0;">
              <div>
                <div style="font-weight:800;color:#1e293b;">✨ Animatsiyalar</div>
                <div style="font-size:0.88rem;color:#64748b;font-weight:600;">Tarozi, eshik, mashina va mukofot harakatlari</div>
              </div>
              <button type="button" id="set-anim" class="btn-3d btn-sm ${aOn ? 'btn-success' : 'btn-soft'}">${aOn ? 'Yoqilgan' : 'O‘chirilgan'}</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:1.35rem;font-weight:900;color:#0f172a;margin-bottom:12px;">👤 O‘quvchi profili</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
            ${appState.students.map(function (st) {
              return `<button type="button" class="btn-3d btn-sm ${st.id === appState.activeStudentId ? 'btn-primary' : 'btn-soft'}" data-pick-student="${st.id}">${escHtml(st.name)} (${escHtml(st.grade)})</button>`;
            }).join('')}
          </div>
          <form id="add-student-form" style="display:flex;gap:10px;flex-wrap:wrap;">
            <input id="new-student-name" type="text" placeholder="Yangi o‘quvchi ismi..." style="flex:1 1 200px;padding:12px 14px;border-radius:14px;border:2px solid #cbd5e1;font-size:1rem;font-weight:700;" />
            <select id="new-student-grade" style="padding:12px 14px;border-radius:14px;border:2px solid #cbd5e1;font-size:1rem;font-weight:700;background:#fff;">
              <option value="1-sinf">1-sinf</option>
              <option value="2-sinf" selected>2-sinf</option>
              <option value="3-sinf">3-sinf</option>
              <option value="4-sinf">4-sinf</option>
            </select>
            <button type="submit" class="btn-3d btn-success">➕ Qo‘shish</button>
          </form>
        </div>

        <div class="card" style="border-color:#fecaca;background:#fef2f2;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-weight:900;color:#991b1b;">Barcha natijalarni tiklash</div>
            <div style="font-size:0.88rem;color:#b91c1c;font-weight:600;">O‘quvchi ballari va bosqich progressi boshlang‘ich holatga qaytadi.</div>
          </div>
          <button type="button" id="btn-reset-all" class="btn-3d btn-soft" style="background:#fee2e2;color:#b91c1c;">🔄 Tozalash</button>
        </div>
      </div>
    `;

    document.getElementById('set-sound').onclick = function () {
      appState.settings.soundEnabled = !appState.settings.soundEnabled;
      Storage.saveAppState(appState);
      if (appState.settings.soundEnabled) Sound.click(true);
      render();
    };

    document.getElementById('set-anim').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      appState.settings.animationsEnabled = !appState.settings.animationsEnabled;
      Storage.saveAppState(appState);
      render();
    };

    mainEl.querySelectorAll('[data-pick-student]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        appState.activeStudentId = btn.getAttribute('data-pick-student');
        Storage.saveAppState(appState);
        render();
      };
    });

    document.getElementById('add-student-form').onsubmit = function (e) {
      e.preventDefault();
      const nameVal = document.getElementById('new-student-name').value.trim();
      const gradeVal = document.getElementById('new-student-grade').value;
      if (!nameVal) return;
      Sound.click(appState.settings.soundEnabled);
      appState = Storage.addNewStudent(appState, nameVal, gradeVal);
      render();
    };

    document.getElementById('btn-reset-all').onclick = function () {
      if (window.confirm('Haqiqatan ham barcha natijalarni tozalamoqchimisiz?')) {
        appState = Storage.resetAppState();
        render();
      }
    };
  }

  // ---------- TEACHER PANEL ----------
  let inspectedTeacherStudentId = null;
  function renderTeacher() {
    if (!inspectedTeacherStudentId) {
      inspectedTeacherStudentId = appState.activeStudentId;
    }
    const inspected =
      appState.students.find(function (s) { return s.id === inspectedTeacherStudentId; }) ||
      appState.students[0];
    const ranked = appState.students.slice().sort(function (a, b) {
      return (b.totalScore || 0) - (a.totalScore || 0);
    });

    const allMistakes = {};
    appState.students.forEach(function (st) {
      Object.values(st.mistakes || {}).forEach(function (m) {
        if (!allMistakes[m.equation]) allMistakes[m.equation] = Object.assign({}, m);
        else allMistakes[m.equation].count += m.count;
      });
    });
    const topMistakes = Object.values(allMistakes)
      .sort(function (a, b) { return b.count - a.count; })
      .slice(0, 6);

    mainEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;">
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
          <div>
            <h2 style="font-size:1.7rem;font-weight:900;color:#0f172a;">👩‍🏫 O‘qituvchi nazorat paneli</h2>
            <p style="color:#64748b;font-weight:700;">Sinf reytingi, o‘quvchilarning o‘zlashtirish foizi va xatolar statistikasi (mahalliy saqlash).</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;background:#f8fafc;border:2px solid #cbd5e1;padding:10px 14px;border-radius:14px;">
            <label for="teacher-task-count" style="font-weight:800;font-size:0.9rem;color:#334155;">Topshiriqlar soni:</label>
            <select id="teacher-task-count" style="padding:6px 10px;border-radius:10px;border:2px solid #93c5fd;font-weight:800;background:#fff;">
              <option value="5" ${appState.settings.taskCountPerSession === 5 ? 'selected' : ''}>5 ta</option>
              <option value="10" ${appState.settings.taskCountPerSession === 10 ? 'selected' : ''}>10 ta (Tavsiya)</option>
            </select>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="font-size:1.3rem;font-weight:900;color:#0f172a;margin-bottom:14px;">🏅 Sinf reytingi</h3>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${ranked.map(function (st, idx) {
                const acc = Storage.getOverallAccuracy(st);
                const stars = Storage.getTotalStars(st);
                const isSel = st.id === inspected.id;
                return `
                  <button type="button" data-inspect-student="${st.id}" style="text-align:left;padding:12px 14px;border-radius:14px;background:${isSel ? '#eff6ff' : '#f8fafc'};border:2px solid ${isSel ? '#3b82f6' : '#e2e8f0'};display:flex;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="width:28px;height:28px;border-radius:50%;background:${idx === 0 ? '#fef08a' : '#e2e8f0'};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:0.88rem;">${idx + 1}</span>
                      <div>
                        <div style="font-weight:800;color:#0f172a;">${escHtml(st.name)}</div>
                        <div style="font-size:0.82rem;color:#64748b;font-weight:700;">${escHtml(st.grade)} • O‘zlashtirish: ${acc}% • ${stars} ⭐</div>
                      </div>
                    </div>
                    <div style="font-weight:900;color:#2563eb;font-size:1.05rem;">${st.totalScore || 0} ball</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="card">
            <h3 style="font-size:1.3rem;font-weight:900;color:#0f172a;margin-bottom:14px;">👤 O‘quvchi tahlili: ${escHtml(inspected.name)}</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#f8fafc;padding:14px;border-radius:14px;border:2px solid #e2e8f0;margin-bottom:14px;">
              <div>
                <div style="font-size:0.82rem;color:#64748b;font-weight:700;">To‘g‘ri javoblar</div>
                <div style="font-size:1.25rem;font-weight:900;color:#059669;">${inspected.correctCount || 0}</div>
              </div>
              <div>
                <div style="font-size:0.82rem;color:#64748b;font-weight:700;">Xato urinishlar</div>
                <div style="font-size:1.25rem;font-weight:900;color:#d97706;">${inspected.wrongCount || 0}</div>
              </div>
              <div>
                <div style="font-size:0.82rem;color:#64748b;font-weight:700;">O‘zlashtirish</div>
                <div style="font-size:1.25rem;font-weight:900;color:#2563eb;">${Storage.getOverallAccuracy(inspected)}%</div>
              </div>
              <div>
                <div style="font-size:0.82rem;color:#64748b;font-weight:700;">Ochilgan bosqich</div>
                <div style="font-size:1.25rem;font-weight:900;color:#7c3aed;">${Math.min(inspected.unlockedLevel || 1, 7)} / 7</div>
              </div>
            </div>
            <button type="button" id="teacher-switch-student" class="btn-3d btn-primary btn-sm">Ushbu o‘quvchi sifatida kirish</button>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:1.3rem;font-weight:900;color:#0f172a;margin-bottom:12px;">⚠️ Ko‘p xato qilingan tenglamalar</h3>
          ${
            topMistakes.length === 0
              ? `<p style="color:#64748b;font-weight:700;">Hozircha xatolar qayd etilmagan.</p>`
              : `<div class="grid-3">
                  ${topMistakes.map(function (m) {
                    return `
                      <div style="background:#fffbeb;border:2px solid #fde68a;border-radius:14px;padding:12px 14px;">
                        <div style="font-weight:900;font-size:1.15rem;color:#0f172a;">${escHtml(m.equation)}</div>
                        <div style="font-size:0.84rem;color:#92400e;font-weight:700;margin-top:4px;">Bo‘lim: ${escHtml(m.category)} • Xatolar: ${m.count} marta</div>
                      </div>
                    `;
                  }).join('')}
                </div>`
          }
        </div>
      </div>
    `;

    document.getElementById('teacher-task-count').onchange = function (e) {
      Sound.click(appState.settings.soundEnabled);
      appState.settings.taskCountPerSession = Number(e.target.value);
      Storage.saveAppState(appState);
    };

    mainEl.querySelectorAll('[data-inspect-student]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click(appState.settings.soundEnabled);
        inspectedTeacherStudentId = btn.getAttribute('data-inspect-student');
        renderTeacher();
      };
    });

    document.getElementById('teacher-switch-student').onclick = function () {
      Sound.click(appState.settings.soundEnabled);
      appState.activeStudentId = inspected.id;
      Storage.saveAppState(appState);
      renderHeader();
    };
  }

  function render() {
    renderHeader();
    if (currentPage === 'home') renderHome();
    else if (currentPage === 'levels') renderLevels();
    else if (currentPage === 'lessons') renderLessons();
    else if (currentPage === 'practice') renderPractice();
    else if (currentPage === 'exam') renderExam();
    else if (currentPage === 'results') renderResults();
    else if (currentPage === 'settings') renderSettings();
    else if (currentPage === 'teacher') renderTeacher();
  }

  // Initial render
  render();
})();
