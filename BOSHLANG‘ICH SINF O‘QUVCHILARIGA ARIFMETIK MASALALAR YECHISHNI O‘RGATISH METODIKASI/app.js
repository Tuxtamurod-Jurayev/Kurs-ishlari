/* ==========================================================================
   Arifmetika Akademiyasi — O‘yin Dvigateli va Interfaol Mexanikalar
   ========================================================================== */

(() => {
  const DATA = window.GAME_DATA;
  const STORAGE_KEY = "arifmetika_akademiyasi_v1";

  const defaultState = {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    completed: {}, // { stageId: stars (1..3) }
    badges: [],
    theme: "light",
    sound: true
  };

  let state = loadState();
  let currentStage = null;
  let arcadeTimer = null;

  // DOM Elements
  const mapView = document.getElementById("mapView");
  const stageView = document.getElementById("stageView");
  const finaleView = document.getElementById("finaleView");

  const xpDisplay = document.getElementById("xpDisplay");
  const xpBarFill = document.getElementById("xpBarFill");
  const starsDisplay = document.getElementById("starsDisplay");
  const streakDisplay = document.getElementById("streakDisplay");
  const rankBadge = document.getElementById("rankBadge");
  const overallPercent = document.getElementById("overallPercent");
  const overallBar = document.getElementById("overallBar");
  const chaptersContainer = document.getElementById("chaptersContainer");

  // ========================================================================
  // Initialization
  // ========================================================================
  function init() {
    applyTheme(state.theme);
    updateSoundBtn();
    spawnMathBackground();
    renderMap();
    updateHUD();
    renderBibliography();
    bindGlobalEvents();
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function allStages() {
    return DATA.chapters.flatMap((ch) => ch.stages);
  }

  // ========================================================================
  // Sound Effects (Web Audio API)
  // ========================================================================
  let audioCtx = null;
  function playSound(type) {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;

      const tone = (freq, dur, delay = 0, wave = "sine", gainVal = 0.12) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(gainVal, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur);
      };

      if (type === "click") tone(520, 0.06, 0, "triangle", 0.08);
      if (type === "correct") {
        tone(523.25, 0.12, 0, "sine", 0.12);
        tone(659.25, 0.16, 0.08, "sine", 0.14);
      }
      if (type === "wrong") {
        tone(220, 0.14, 0, "sawtooth", 0.08);
        tone(175, 0.2, 0.1, "sawtooth", 0.08);
      }
      if (type === "win") {
        tone(523.25, 0.12, 0);
        tone(659.25, 0.12, 0.1);
        tone(783.99, 0.14, 0.2);
        tone(1046.5, 0.28, 0.32);
      }
    } catch {
      // Ignore audio errors if blocked by browser policy
    }
  }

  // ========================================================================
  // Floating Background & Confetti
  // ========================================================================
  function spawnMathBackground() {
    const bg = document.getElementById("mathBg");
    const symbols = ["+", "−", "×", "÷", "=", "1", "2", "3", "5", "7", "%", "?"];
    for (let i = 0; i < 22; i++) {
      const el = document.createElement("span");
      el.className = "math-symbol";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = `${1.4 + Math.random() * 2.2}rem`;
      el.style.animationDuration = `${16 + Math.random() * 18}s`;
      el.style.animationDelay = `${-Math.random() * 20}s`;
      bg.appendChild(el);
    }
  }

  function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#4f46e5", "#10b981", "#f59e0b", "#f43f5e", "#0ea5e9"];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 150,
      w: 8 + Math.random() * 6,
      h: 6 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 120) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(draw);
  }

  // ========================================================================
  // HUD & Navigation
  // ========================================================================
  function updateHUD() {
    const stages = allStages();
    const maxStars = stages.length * 3;
    const earnedStars = Object.values(state.completed).reduce((a, b) => a + b, 0);
    const completedCount = Object.keys(state.completed).length;
    const pct = Math.round((completedCount / stages.length) * 100);

    xpDisplay.textContent = `${state.xp} XP`;
    const level = Math.floor(state.xp / 100) + 1;
    const levelProgress = state.xp % 100;
    xpBarFill.style.width = `${levelProgress}%`;
    starsDisplay.textContent = `${earnedStars} / ${maxStars}`;
    streakDisplay.textContent = state.streak;

    const ranks = [
      "1-daraja: Izlanuvchi",
      "2-daraja: Yosh Metodist",
      "3-daraja: Mohir Ustoz",
      "4-daraja: Arifmetika Eksperti",
      "5-daraja: Akademik"
    ];
    rankBadge.textContent = `🎓 ${ranks[Math.min(level - 1, ranks.length - 1)]}`;

    overallPercent.textContent = `${pct}% (${completedCount}/${stages.length} bekat)`;
    overallBar.style.width = `${pct}%`;

    checkBadges(completedCount, stages.length);
  }

  function showView(viewEl) {
    clearInterval(arcadeTimer);
    [mapView, stageView, finaleView].forEach((v) => v.classList.remove("active"));
    viewEl.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  // ========================================================================
  // World Map Rendering
  // ========================================================================
  function renderMap() {
    chaptersContainer.innerHTML = "";
    DATA.chapters.forEach((ch) => {
      const chEl = document.createElement("div");
      chEl.className = "chapter-block";

      const completedInCh = ch.stages.filter((s) => state.completed[s.id]).length;

      chEl.innerHTML = `
        <div class="chapter-header">
          <div>
            <span class="chapter-badge" style="background: ${ch.color}20; color: ${ch.color}">
              ${ch.badge}
            </span>
            <h2 class="chapter-title">${ch.title}</h2>
          </div>
          <span class="stage-type-tag">${completedInCh} / ${ch.stages.length} yakunlandi</span>
        </div>
        <div class="stages-grid"></div>
      `;

      const grid = chEl.querySelector(".stages-grid");
      ch.stages.forEach((st) => {
        const stars = state.completed[st.id] || 0;
        const card = document.createElement("div");
        card.className = `stage-card ${stars > 0 ? "completed" : ""}`;
        card.innerHTML = `
          <div class="stage-card-top">
            <div class="stage-icon">${st.icon}</div>
            <div class="stage-stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
          </div>
          <div>
            <div class="stage-code">${st.code}</div>
            <h4>${st.title}</h4>
          </div>
          <div class="stage-type-tag">🎮 ${st.gameLabel}</div>
        `;
        card.addEventListener("click", () => {
          playSound("click");
          openStage(ch, st);
        });
        grid.appendChild(card);
      });

      chaptersContainer.appendChild(chEl);
    });
  }

  // ========================================================================
  // Stage Opening & Tabs
  // ========================================================================
  function openStage(chapter, stage) {
    currentStage = { chapter, stage };
    document.getElementById("stageBreadcrumb").textContent = `${chapter.badge} • ${stage.code}`;

    // Render Theory
    const theoryEl = document.getElementById("theoryContent");
    theoryEl.innerHTML = `
      <h2>${stage.icon} ${stage.title}</h2>
      <p class="theory-lead">${stage.theory.lead}</p>
      <div class="theory-blocks">
        ${stage.theory.blocks
          .map(
            (b) => `
          <div class="theory-box">
            <h4>${b.icon} ${b.title}</h4>
            <p>${b.text}</p>
          </div>`
          )
          .join("")}
      </div>
      <div class="theory-example">${stage.theory.example}</div>
    `;

    switchStageTab("theory");
    showView(stageView);
  }

  function switchStageTab(tab) {
    const tabTheory = document.getElementById("tabTheory");
    const tabGame = document.getElementById("tabGame");
    const theoryPanel = document.getElementById("theoryPanel");
    const gamePanel = document.getElementById("gamePanel");

    if (tab === "theory") {
      clearInterval(arcadeTimer);
      tabTheory.classList.add("active");
      tabGame.classList.remove("active");
      theoryPanel.classList.add("active");
      gamePanel.classList.remove("active");
    } else {
      tabGame.classList.add("active");
      tabTheory.classList.remove("active");
      gamePanel.classList.add("active");
      theoryPanel.classList.remove("active");
      startStageGame(currentStage.stage);
    }
  }

  // ========================================================================
  // Game Dispatcher
  // ========================================================================
  function startStageGame(stage) {
    const container = document.getElementById("gameContainer");
    clearInterval(arcadeTimer);

    if (stage.gameType === "quiz") renderQuizGame(stage, container);
    else if (stage.gameType === "order") renderOrderGame(stage, container);
    else if (stage.gameType === "stepSolver") renderStepSolverGame(stage, container);
    else if (stage.gameType === "barModel") renderBarModelGame(stage, container);
    else if (stage.gameType === "arcade") renderArcadeGame(stage, container);
  }

  function completeStage(stage, stars, earnedXp) {
    playSound("win");
    launchConfetti();
    const prev = state.completed[stage.id] || 0;
    state.completed[stage.id] = Math.max(prev, stars);
    state.xp += earnedXp;
    saveState();
    updateHUD();
    renderMap();

    const container = document.getElementById("gameContainer");
    container.innerHTML = `
      <div class="stage-complete-card">
        <div class="complete-trophy">🏆</div>
        <h2>Bekat zabt etildi!</h2>
        <div class="complete-stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
        <p>Siz <strong>+${earnedXp} XP</strong> qo‘lga kiritdingiz!</p>
        <div style="margin-top: 22px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" id="finishToMapBtn">🗺️ Xaritaga qaytish</button>
          <button class="btn btn-secondary" id="replayStageBtn">🔄 Qayta o‘ynash</button>
        </div>
      </div>
    `;
    document.getElementById("finishToMapBtn").onclick = () => showView(mapView);
    document.getElementById("replayStageBtn").onclick = () => startStageGame(stage);
  }

  // 1) QUIZ ENGINE
  function renderQuizGame(stage, container) {
    let idx = 0;
    let score = 0;
    const results = [];

    function renderQ() {
      const qObj = stage.questions[idx];
      const dots = stage.questions
        .map((_, i) => {
          let cls = "dot";
          if (i === idx) cls += " current";
          else if (results[i] === true) cls += " done";
          else if (results[i] === false) cls += " wrong";
          return `<span class="${cls}"></span>`;
        })
        .join("");

      container.innerHTML = `
        <div class="game-header">
          <h3>🎮 ${stage.gameLabel}</h3>
          <div class="game-progress-dots">${dots}</div>
        </div>
        <div class="question-box">
          <div class="question-text">${idx + 1}/${stage.questions.length}. ${qObj.q}</div>
          <div class="question-hint">💡 Maslahat: ${qObj.hint}</div>
        </div>
        <div class="options-grid">
          ${qObj.options
            .map((opt, i) => `<button class="option-btn" data-idx="${i}">${opt}</button>`)
            .join("")}
        </div>
        <div id="quizFeedback"></div>
      `;

      container.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.idx);
          const isRight = chosen === qObj.correct;
          container.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));

          if (isRight) {
            btn.classList.add("correct");
            score++;
            state.streak++;
            state.bestStreak = Math.max(state.bestStreak, state.streak);
            playSound("correct");
          } else {
            btn.classList.add("wrong");
            container.querySelectorAll(".option-btn")[qObj.correct].classList.add("correct");
            state.streak = 0;
            playSound("wrong");
          }
          results[idx] = isRight;
          saveState();
          updateHUD();

          const fb = document.getElementById("quizFeedback");
          fb.innerHTML = `
            <div class="feedback-banner ${isRight ? "success" : "error"}">
              <span>${isRight ? "✅ " : "❌ "}${qObj.explain}</span>
              <button class="btn btn-primary" id="nextQBtn">
                ${idx + 1 < stage.questions.length ? "Keyingi savol →" : "Yakunlash 🏆"}
              </button>
            </div>
          `;
          document.getElementById("nextQBtn").onclick = () => {
            idx++;
            if (idx < stage.questions.length) renderQ();
            else {
              const ratio = score / stage.questions.length;
              const stars = ratio === 1 ? 3 : ratio >= 0.6 ? 2 : 1;
              completeStage(stage, stars, score * 20 + 20);
            }
          };
        });
      });
    }

    renderQ();
  }

  // 2) ORDER BUILDER ENGINE (Stage 1.3)
  function renderOrderGame(stage, container) {
    const items = [...stage.orderTask.items].sort(() => Math.random() - 0.5);
    let selected = [];

    function render() {
      container.innerHTML = `
        <div class="game-header">
          <h3>🧩 ${stage.gameLabel}</h3>
          <span class="stage-type-tag">To‘g‘ri tartibni tuzing</span>
        </div>
        <div class="question-box">
          <div class="question-text">${stage.orderTask.prompt}</div>
          <div class="question-hint">Pastdagi bosqichlarni tartib bilan bosing.</div>
        </div>
        <h4>Sizning tartibingiz:</h4>
        <div class="order-slots" id="orderSlots">
          ${
            selected.length === 0
              ? '<span style="color:var(--text-muted)">Bosqichlarni shu yerga qo‘shing...</span>'
              : selected
                  .map(
                    (it, i) =>
                      `<button class="chip-btn selected" data-remove="${i}">${it.text} ✕</button>`
                  )
                  .join("")
          }
        </div>
        <h4>Mavjud bosqichlar:</h4>
        <div class="order-pool">
          ${items
            .filter((it) => !selected.some((s) => s.id === it.id))
            .map((it) => `<button class="chip-btn" data-add="${it.id}">${it.text}</button>`)
            .join("")}
        </div>
        <div id="orderFeedback"></div>
      `;

      container.querySelectorAll("[data-add]").forEach((b) => {
        b.onclick = () => {
          playSound("click");
          const found = items.find((i) => i.id === b.dataset.add);
          selected.push(found);
          render();
          if (selected.length === stage.orderTask.items.length) checkOrder();
        };
      });

      container.querySelectorAll("[data-remove]").forEach((b) => {
        b.onclick = () => {
          playSound("click");
          selected.splice(Number(b.dataset.remove), 1);
          render();
        };
      });
    }

    function checkOrder() {
      const correctOrder = stage.orderTask.items.map((i) => i.id).join(",");
      const userOrder = selected.map((i) => i.id).join(",");
      const fb = document.getElementById("orderFeedback");

      if (correctOrder === userOrder) {
        playSound("correct");
        fb.innerHTML = `
          <div class="feedback-banner success">
            <span>✅ Barakalla! Barcha 4 ta bosqich mukammal tartibda!</span>
            <button class="btn btn-emerald" id="winOrderBtn">Bekatni yakunlash 🏆</button>
          </div>
        `;
        document.getElementById("winOrderBtn").onclick = () => completeStage(stage, 3, 60);
      } else {
        playSound("wrong");
        fb.innerHTML = `
          <div class="feedback-banner error">
            <span>❌ Tartibda xatolik bor. Bosqichlarni bosib olib tashlang va qayta urinib ko‘ring!</span>
          </div>
        `;
      }
    }

    render();
  }

  // 3) STEP-BY-STEP SOLVER (Stage 2.2)
  function renderStepSolverGame(stage, container) {
    let pIdx = 0;
    let sIdx = 0;

    function renderStep() {
      const prob = stage.problems[pIdx];
      const step = prob.steps[sIdx];

      container.innerHTML = `
        <div class="game-header">
          <h3>⚙️ ${prob.title}</h3>
          <span class="stage-type-tag">${pIdx + 1}/${stage.problems.length}-masala</span>
        </div>
        <div class="question-box">
          <div class="question-text">${prob.text}</div>
          <div class="question-hint" style="margin-top:8px; color:var(--primary); font-weight:700;">
            ${step.prompt}
          </div>
        </div>
        <div class="options-grid">
          ${step.options
            .map((opt, i) => `<button class="option-btn" data-idx="${i}">${opt}</button>`)
            .join("")}
        </div>
        <div id="stepFeedback"></div>
      `;

      container.querySelectorAll(".option-btn").forEach((btn) => {
        btn.onclick = () => {
          const isRight = Number(btn.dataset.idx) === step.correct;
          if (isRight) {
            btn.classList.add("correct");
            container.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
            playSound("correct");
            const isLastStep = sIdx + 1 >= prob.steps.length;
            const isLastProb = pIdx + 1 >= stage.problems.length;

            document.getElementById("stepFeedback").innerHTML = `
              <div class="feedback-banner success">
                <span>✅ To‘g‘ri! ${isLastStep ? prob.finalAnswer : "Keyingi qadamga o‘ting."}</span>
                <button class="btn btn-primary" id="nextStepBtn">
                  ${!isLastStep ? "Keyingi qadam →" : !isLastProb ? "Keyingi masala →" : "Yakunlash 🏆"}
                </button>
              </div>
            `;
            document.getElementById("nextStepBtn").onclick = () => {
              if (!isLastStep) {
                sIdx++;
                renderStep();
              } else if (!isLastProb) {
                pIdx++;
                sIdx = 0;
                renderStep();
              } else {
                completeStage(stage, 3, 70);
              }
            };
          } else {
            btn.classList.add("wrong");
            playSound("wrong");
            showToast("Qayta o‘ylab ko‘ring!");
          }
        };
      });
    }

    renderStep();
  }

  // 4) BAR MODEL STUDIO (Stage 3.1)
  function renderBarModelGame(stage, container) {
    const task = stage.barTask;
    let countB = 2;

    function render() {
      const segsA = Array.from({ length: task.targetA }, () => `<div class="bar-seg type-a">🍎</div>`).join("");
      const segsB = Array.from({ length: countB }, () => `<div class="bar-seg type-b">🍏</div>`).join("");

      container.innerHTML = `
        <div class="game-header">
          <h3>📊 ${stage.gameLabel}</h3>
          <span class="stage-type-tag">Ko‘rgazmali model</span>
        </div>
        <div class="question-box">
          <div class="question-text">${task.problem}</div>
          <div class="question-hint">${task.question}</div>
        </div>

        <div class="bar-model-stage">
          <div class="bar-row">
            <span class="bar-label">1-savat (${task.targetA} ta):</span>
            <div class="bar-segments">${segsA}</div>
          </div>
          <div class="bar-row">
            <span class="bar-label">2-savat (${countB} ta):</span>
            <div class="bar-segments">${segsB}</div>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-secondary" id="minusB">−1</button>
              <button class="btn btn-secondary" id="plusB">+1</button>
            </div>
          </div>
        </div>

        <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-top:16px;">
          <label style="font-weight:700;">Jami olmalar soni:</label>
          <input type="number" id="totalApplesInput" placeholder="?" style="max-width:120px;" />
          <button class="btn btn-primary" id="checkBarBtn">Tekshirish ✓</button>
        </div>
        <div id="barFeedback"></div>
      `;

      document.getElementById("minusB").onclick = () => {
        if (countB > 1) {
          countB--;
          playSound("click");
          render();
        }
      };
      document.getElementById("plusB").onclick = () => {
        if (countB < 12) {
          countB++;
          playSound("click");
          render();
        }
      };
      document.getElementById("checkBarBtn").onclick = () => {
        const val = Number(document.getElementById("totalApplesInput").value);
        const fb = document.getElementById("barFeedback");
        if (countB === task.targetB && val === task.targetA + task.targetB) {
          playSound("correct");
          fb.innerHTML = `
            <div class="feedback-banner success">
              <span>✅ Ajoyib! 4 + 3 = 7 (2-savat), jami 4 + 7 = 11 ta olma!</span>
              <button class="btn btn-emerald" id="winBarBtn">Yakunlash 🏆</button>
            </div>
          `;
          document.getElementById("winBarBtn").onclick = () => completeStage(stage, 3, 75);
        } else {
          playSound("wrong");
          fb.innerHTML = `
            <div class="feedback-banner error">
              <span>❌ 2-savatda 4 + 3 = 7 ta blok bo‘lishi, jami esa 11 chiqishi kerak.</span>
            </div>
          `;
        }
      };
    }

    render();
  }

  // 5) TIMED DIDACTIC ARCADE (Stage 3.2)
  function renderArcadeGame(stage, container) {
    let timeLeft = 30;
    let score = 0;
    let currentAns = 0;

    function nextPuzzle() {
      const a = 3 + Math.floor(Math.random() * 14);
      const b = 2 + Math.floor(Math.random() * 9);
      const ops = ["+", "−", "×"];
      const op = ops[Math.floor(Math.random() * ops.length)];
      let text = "";

      if (op === "+") {
        currentAns = a + b;
        text = `Savatda ${a} ta, stolda ${b} ta nok bor. Jami nechta?`;
      } else if (op === "−") {
        const big = a + b;
        currentAns = a;
        text = `${big} ta qushdan ${b} tasi uchib ketdi. Nechta qoldi?`;
      } else {
        const smallA = 2 + Math.floor(Math.random() * 7);
        currentAns = smallA * b;
        text = `Har bir qutida ${smallA} tadan ${b} ta qutida nechta qalam bor?`;
      }

      const wrong1 = currentAns + 2;
      const wrong2 = Math.max(1, currentAns - 3);
      const wrong3 = currentAns + 5;
      const choices = [currentAns, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5);

      const body = document.getElementById("arcadeBody");
      if (!body) return;
      body.innerHTML = `
        <div class="question-box">
          <div class="question-text">${text}</div>
        </div>
        <div class="options-grid">
          ${choices.map((c) => `<button class="option-btn" data-val="${c}">${c}</button>`).join("")}
        </div>
      `;

      body.querySelectorAll(".option-btn").forEach((btn) => {
        btn.onclick = () => {
          if (Number(btn.dataset.val) === currentAns) {
            score++;
            playSound("correct");
            document.getElementById("arcadeScore").textContent = score;
            nextPuzzle();
          } else {
            btn.classList.add("wrong");
            playSound("wrong");
          }
        };
      });
    }

    container.innerHTML = `
      <div class="arcade-hud">
        <span>⚡ Tezkor Didaktik Arena</span>
        <span>Ball: <strong id="arcadeScore">0</strong></span>
        <span class="timer-badge">⏱️ <span id="arcadeTimer">30</span>s</span>
      </div>
      <div id="arcadeBody"></div>
    `;

    nextPuzzle();
    arcadeTimer = setInterval(() => {
      timeLeft--;
      const tEl = document.getElementById("arcadeTimer");
      if (tEl) tEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(arcadeTimer);
        const stars = score >= 6 ? 3 : score >= 3 ? 2 : 1;
        completeStage(stage, stars, score * 12 + 20);
      }
    }, 1000);
  }

  // ========================================================================
  // Badges, Bibliography, Certificate & Theme
  // ========================================================================
  function checkBadges(completedCount, totalStages) {
    const unlock = (id) => {
      if (!state.badges.includes(id)) {
        state.badges.push(id);
        const b = DATA.badges.find((x) => x.id === id);
        if (b) showToast(`🏆 Yangi nishon: ${b.emoji} ${b.name}!`);
      }
    };

    if (completedCount >= 1) unlock("first_step");
    if (state.bestStreak >= 5) unlock("streak_5");

    const chDone = (chId) => {
      const ch = DATA.chapters.find((c) => c.id === chId);
      return ch && ch.stages.every((s) => state.completed[s.id]);
    };

    if (chDone("bob1")) unlock("bob1_master");
    if (chDone("bob2")) unlock("bob2_master");
    if (chDone("bob3")) unlock("bob3_master");
    if (completedCount === totalStages) unlock("grand_master");

    saveState();
  }

  function renderBadgesModal() {
    const grid = document.getElementById("badgesGrid");
    grid.innerHTML = DATA.badges
      .map((b) => {
        const unlocked = state.badges.includes(b.id);
        return `
        <div class="badge-item ${unlocked ? "unlocked" : ""}">
          <div class="badge-emoji">${b.emoji}</div>
          <div class="badge-name">${b.name}</div>
          <div class="badge-desc">${b.desc}</div>
        </div>`;
      })
      .join("");
  }

  function renderBibliography(filter = "") {
    const list = document.getElementById("bibList");
    const q = filter.toLowerCase();
    list.innerHTML = DATA.bibliography
      .filter((item) => item.toLowerCase().includes(q))
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function updateSoundBtn() {
    document.getElementById("soundBtn").textContent = state.sound ? "🔊" : "🔇";
  }

  function bindGlobalEvents() {
    document.getElementById("homeBtn").onclick = () => showView(mapView);
    document.getElementById("backToMapBtn").onclick = () => showView(mapView);
    document.getElementById("backFromFinaleBtn").onclick = () => showView(mapView);

    document.getElementById("startJourneyBtn").onclick = () => {
      playSound("click");
      const firstIncomplete =
        allStages().find((s) => !state.completed[s.id]) || allStages()[0];
      const ch = DATA.chapters.find((c) => c.stages.some((s) => s.id === firstIncomplete.id));
      openStage(ch, firstIncomplete);
    };

    document.getElementById("openBibliographyBtn").onclick = () => {
      playSound("click");
      const earnedStars = Object.values(state.completed).reduce((a, b) => a + b, 0);
      document.getElementById("certScoreText").textContent = `${state.xp} XP • ${earnedStars} ⭐`;
      document.getElementById("certDateText").textContent = new Date().toLocaleDateString("uz-UZ");
      showView(finaleView);
    };

    document.getElementById("resetProgressBtn").onclick = () => {
      if (confirm("Haqiqatan ham barcha natijalarni noldan boshlamoqchimisiz?")) {
        state = { ...defaultState, theme: state.theme, sound: state.sound };
        saveState();
        renderMap();
        updateHUD();
        showToast("🔄 Natijalar tozalandi!");
      }
    };

    document.getElementById("tabTheory").onclick = () => switchStageTab("theory");
    document.getElementById("tabGame").onclick = () => switchStageTab("game");
    document.getElementById("goToGameBtn").onclick = () => {
      playSound("click");
      switchStageTab("game");
    };

    document.getElementById("themeBtn").onclick = () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme(state.theme);
      saveState();
    };

    document.getElementById("soundBtn").onclick = () => {
      state.sound = !state.sound;
      updateSoundBtn();
      saveState();
    };

    const modal = document.getElementById("badgesModal");
    document.getElementById("badgesBtn").onclick = () => {
      renderBadgesModal();
      modal.classList.add("open");
    };
    document.getElementById("closeBadgesBtn").onclick = () => modal.classList.remove("open");
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.remove("open");
    };

    document.getElementById("bibSearch").addEventListener("input", (e) => {
      renderBibliography(e.target.value);
    });

    document.getElementById("generateCertBtn").onclick = () => {
      const name = document.getElementById("certNameInput").value.trim() || "Bo‘lajak Pedagog";
      document.getElementById("certNameDisplay").textContent = name;
      launchConfetti();
      playSound("win");
      showToast("🏅 Sertifikat yangilandi!");
    };

    document.getElementById("printCertBtn").onclick = () => window.print();
  }

  init();
})();
