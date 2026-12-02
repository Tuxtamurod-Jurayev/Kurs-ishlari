document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollProgress();
  initScrollReveal();
  initStepper();
  initSimTabs();
  initNumberLine();
  initColumnArithmetic();
  initArraySimulator();
  initQuiz();
});

/* ==========================================================================
   1. Navigation & Scroll Progress
   ========================================================================== */
function initNavigation() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   2. Scroll Reveal (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   3. Metodik Ketma-ketlik Stepper
   ========================================================================== */
const STEPS_DATA = [
  {
    title: "1-bosqich: Tayyorgarlik davri va 10 ichida qo‘shish-ayirish",
    desc: "O‘quvchilar sonning miqdoriy ma’nosini, to‘plamlarni birlashtirish (qo‘shish) va qismini ajratish (ayirish) orqali amallarning mohiyatini tushunadilar.",
    points: [
      "Ko‘rgazmali qurollar (cho‘plar, kubiklar, mevalar) yordamida amaliy bajarish.",
      "Bitta-bittadan qo‘shish va ayirish (+1, −1) hamda qismlarga bo‘lib hisoblash (+2, +3).",
      "Qo‘shishning o‘rin almashtirish xossasini kashf etish (2 + 5 o‘rniga 5 + 2).",
      "Ayirishni qo‘shishga teskari amal sifatida bog‘lab o‘rgatish (5 + 3 = 8 ⇒ 8 − 3 = 5)."
    ],
    exampleTitle: "Metodik namuna (10 ichida)",
    exampleMath: "3 + 2 = 3 + 1 + 1 = 5",
    exampleNote: "O‘quvchi sonlar o‘qida avval 1 birlik, so‘ng yana 1 birlik o‘ngga yurishni o‘rganadi."
  },
  {
    title: "2-bosqich: 20 va 100 ichida o‘nlikdan o‘tish va ustun usuli",
    desc: "Sonlarni o‘nlik va birliklarga ajratish (xona qo‘shiluvchilari yig‘indisi) orqali og‘zaki va yozma hisoblash algoritmlari shakllantiriladi.",
    points: [
      "10 ga to‘ldirish usuli: birinchi qo‘shiluvchini 10 gacha to‘ldirib, qolgan qismini qo‘shish.",
      "O‘nlikdan o‘tib ayirishda sonni avval 10 gacha kamaytirish (13 − 5 = 13 − 3 − 2).",
      "Ikki xonali sonlarni ustun shaklida yozish: birliklar ostiga birlik, o‘nliklar ostiga o‘nlik.",
      "Yangi o‘nlik hosil bo‘lganda yodda saqlash (carry) va ayirishda o‘nlik qarz olish (borrow)."
    ],
    exampleTitle: "10 ga to‘ldirish usuli",
    exampleMath: "8 + 5 = 8 + (2 + 3) = 10 + 3 = 13",
    exampleNote: "Avval 8 ni 10 ga to‘ldirish uchun 5 dan 2 olinadi, qolgan 3 esa 10 ga qo‘shiladi."
  },
  {
    title: "3-bosqich: Ko‘paytirish va bo‘lish metodikasi",
    desc: "Ko‘paytirish bir xil qo‘shiluvchilar yig‘indisining qisqa yozuvi sifatida, bo‘lish esa teng bo‘laklarga va mazmunan bo‘lish orqali kiritiladi.",
    points: [
      "Bir xil qo‘shiluvchilar yig‘indisini ko‘paytma bilan almashtirish: 4 + 4 + 4 = 4 × 3.",
      "Karra jadvalini yodlashdan oldin uning mantiqiy tuzilishini tushunish.",
      "Bo‘lishning ikki turi: 12 ta olmani 3 kishiga teng bo‘lish va 12 ta olmani 3 tadan taqsimlash.",
      "Qoldiqli bo‘lishni kiritish: qoldiq har doim bo‘luvchidan kichik (r < b) bo‘lishi shart."
    ],
    exampleTitle: "Ko‘paytirish va bo‘lish bog‘liqligi",
    exampleMath: "4 × 3 = 12  ⇒  12 ÷ 3 = 4,  12 ÷ 4 = 3",
    exampleNote: "Ko‘paytma jadvalining har bir misoli bo‘lish uchun tayyor tayanch bo‘lib xizmat qiladi."
  },
  {
    title: "4-bosqich: Ko‘p xonali sonlar va amallar tartibi",
    desc: "O‘quvchilar 1000 ichida va ko‘p xonali sonlar ustida yozma hisoblash algoritmlarini umumlashtiradilar hamda murakkab ifodalarni yechadilar.",
    points: [
      "Ko‘p xonali sonlarni ustun shaklida ko‘paytirish (to‘liqsiz ko‘paytmalarni siljitib yozish).",
      "Burchak usulida bo‘lish algoritmi: birinchi to‘liqsiz bo‘linuvchini aniqlash va raqamlar sonini topish.",
      "Amallar tartibi: 1) qavslar ichi, 2) ko‘paytirish va bo‘lish (chapdan o‘ngga), 3) qo‘shish va ayirish.",
      "Matnli masalalarni tahlil qilish, qisqa shart tuzish va tekshirish."
    ],
    exampleTitle: "Amallar tartibi namunasi",
    exampleMath: "24 + (18 − 6) ÷ 3 = 24 + 12 ÷ 3 = 24 + 4 = 28",
    exampleNote: "Avval qavs ichidagi ayirish, keyin bo‘lish va oxirida qo‘shish bajariladi."
  }
];

function initStepper() {
  const tabs = document.querySelectorAll(".step-tab");
  const content = document.getElementById("stepperContent");
  const prevBtn = document.getElementById("prevStepBtn");
  const nextBtn = document.getElementById("nextStepBtn");
  const dotsContainer = document.getElementById("stepDots");
  if (!tabs.length || !content) return;

  let current = 0;

  STEPS_DATA.forEach((_, idx) => {
    const dot = document.createElement("span");
    dot.className = "step-dot" + (idx === 0 ? " active" : "");
    dotsContainer.appendChild(dot);
  });

  const render = (index) => {
    current = index;
    const item = STEPS_DATA[index];

    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    dotsContainer.querySelectorAll(".step-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    content.style.animation = "none";
    void content.offsetWidth;
    content.style.animation = "";

    content.innerHTML = `
      <div class="step-detail-grid" id="panel-${index}" aria-labelledby="tab-${index}">
        <div class="step-detail-main">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <ul class="step-list">
            ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
        </div>
        <aside class="step-example-box">
          <h4>${item.exampleTitle}</h4>
          <div class="example-math">${item.exampleMath}</div>
          <p>${item.exampleNote}</p>
        </aside>
      </div>
    `;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === STEPS_DATA.length - 1;
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => render(idx));
  });

  prevBtn.addEventListener("click", () => {
    if (current > 0) render(current - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (current < STEPS_DATA.length - 1) render(current + 1);
  });

  render(0);
}

/* ==========================================================================
   4. Simulator Tabs
   ========================================================================== */
function initSimTabs() {
  const tabs = document.querySelectorAll(".sim-tab");
  const panels = document.querySelectorAll(".sim-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.sim;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle("active", p.id === `sim-${target}`);
      });
    });
  });
}

/* ==========================================================================
   5. Simulator 1: Sonlar o'qi (SVG Animatsiya)
   ========================================================================== */
function initNumberLine() {
  const aInput = document.getElementById("nlA");
  const opSelect = document.getElementById("nlOp");
  const bInput = document.getElementById("nlB");
  const runBtn = document.getElementById("nlRunBtn");
  const svg = document.getElementById("nlSvg");
  const explain = document.getElementById("nlExplain");
  if (!svg || !runBtn) return;

  const draw = () => {
    const a = clampInt(aInput.value, 0, 10);
    const b = clampInt(bInput.value, 0, 10);
    const op = opSelect.value;

    aInput.value = a;
    bInput.value = b;

    if (op === "-" && a < b) {
      svg.innerHTML = "";
      explain.innerHTML =
        `<strong>Metodik eslatma:</strong> Nomanfiy sonlar to‘plamida kamayuvchi (${a}) ayriluvchidan (${b}) kichik bo‘lganda ayirish bajarilmaydi.`;
      return;
    }

    let result = 0;
    let maxTick = 20;

    if (op === "+") {
      result = a + b;
      maxTick = Math.max(12, result + 2);
    } else if (op === "-") {
      result = a - b;
      maxTick = Math.max(12, a + 2);
    } else {
      result = a * b;
      maxTick = Math.max(12, Math.min(30, result + 2));
      if (result > 30) {
        maxTick = result + 1;
      }
    }

    const padX = 40;
    const width = 840;
    const axisY = 150;
    const usableW = width - padX * 2;
    const stepX = usableW / maxTick;

    let html = `<line x1="${padX}" y1="${axisY}" x2="${width - padX}" y2="${axisY}" stroke="#334155" stroke-width="3" />`;

    for (let i = 0; i <= maxTick; i++) {
      const x = padX + i * stepX;
      const isMajor = maxTick <= 20 || i % 2 === 0 || i === result;
      html += `<line x1="${x}" y1="${axisY - 7}" x2="${x}" y2="${axisY + 7}" stroke="#475569" stroke-width="2" />`;
      if (isMajor) {
        html += `<text x="${x}" y="${axisY + 28}" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">${i}</text>`;
      }
    }

    const addArc = (from, to, color, delaySec) => {
      const x1 = padX + from * stepX;
      const x2 = padX + to * stepX;
      const midX = (x1 + x2) / 2;
      const height = Math.min(95, Math.max(32, Math.abs(x2 - x1) * 0.45));
      const ctrlY = axisY - height;
      return `<path d="M ${x1} ${axisY} Q ${midX} ${ctrlY} ${x2} ${axisY}" class="nl-arc" stroke="${color}" style="animation-delay:${delaySec}s" />`;
    };

    if (op === "+") {
      html += `<circle cx="${padX + a * stepX}" cy="${axisY}" r="6" fill="#1d4ed8" />`;
      for (let i = 0; i < b; i++) {
        html += addArc(a + i, a + i + 1, "#16a34a", i * 0.25);
      }
      explain.innerHTML = `<strong>Metodik izoh:</strong> ${a} nuqtasidan o‘ngga ${b} marta 1 birlikdan sakraymiz: <strong>${a} + ${b} = ${result}</strong>.`;
    } else if (op === "-") {
      html += `<circle cx="${padX + a * stepX}" cy="${axisY}" r="6" fill="#1d4ed8" />`;
      for (let i = 0; i < b; i++) {
        html += addArc(a - i, a - i - 1, "#dc2626", i * 0.25);
      }
      explain.innerHTML = `<strong>Metodik izoh:</strong> ${a} nuqtasidan chapga ${b} marta 1 birlikdan qaytamiz: <strong>${a} − ${b} = ${result}</strong>.`;
    } else {
      html += `<circle cx="${padX}" cy="${axisY}" r="6" fill="#1d4ed8" />`;
      if (a === 0 || b === 0) {
        explain.innerHTML = `<strong>Metodik izoh:</strong> Nolgа ko‘paytirishda sakrashlar bo‘lmaydi, natija <strong>0</strong> ga teng.`;
      } else {
        for (let i = 0; i < b; i++) {
          html += addArc(i * a, (i + 1) * a, "#9333ea", i * 0.3);
        }
        explain.innerHTML = `<strong>Metodik izoh:</strong> 0 dan boshlab ${a} birlikdan ${b} marta sakraymiz: <strong>${a} × ${b} = ${result}</strong>.`;
      }
    }

    html += `<circle cx="${padX + result * stepX}" cy="${axisY}" r="7" fill="#eab308" stroke="#0f172a" stroke-width="2" />`;
    svg.innerHTML = html;
  };

  runBtn.addEventListener("click", draw);
  draw();
}

/* ==========================================================================
   6. Simulator 2: Ustun usulida qo'shish va ayirish
   ========================================================================== */
function initColumnArithmetic() {
  const aInput = document.getElementById("colA");
  const opSelect = document.getElementById("colOp");
  const bInput = document.getElementById("colB");
  const runBtn = document.getElementById("colRunBtn");
  const board = document.getElementById("columnBoard");
  const stepsList = document.getElementById("columnSteps");
  if (!board || !runBtn) return;

  let timers = [];

  const clearTimers = () => {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  };

  const run = () => {
    clearTimers();
    const a = clampInt(aInput.value, 10, 999);
    const b = clampInt(bInput.value, 10, 999);
    const op = opSelect.value;

    aInput.value = a;
    bInput.value = b;
    stepsList.innerHTML = "";

    if (op === "-" && a < b) {
      board.innerHTML = `<div style="font-size:1rem;text-align:left;color:#dc2626">Nomanfiy sonlarda ${a} − ${b} bajarilmaydi (kamayuvchi katta bo‘lishi kerak).</div>`;
      return;
    }

    const res = op === "+" ? a + b : a - b;
    const len = Math.max(String(a).length, String(b).length, String(res).length);
    const pad = (n) => String(n).padStart(len, " ");
    const sA = pad(a);
    const sB = pad(b);
    const sR = pad(res);

    const makeRow = (str, prefix = "") =>
      `<div class="col-row">${prefix ? `<span>${prefix}</span>` : ""}${[...str]
        .map((ch, idx) => `<span class="col-digit" data-col="${idx}">${ch === " " ? "&nbsp;" : ch}</span>`)
        .join("")}</div>`;

    board.innerHTML = `
      <div class="col-carry" id="colCarryRow"></div>
      ${makeRow(sA)}
      ${makeRow(sB, op === "+" ? "+" : "−")}
      <div class="col-line"></div>
      ${makeRow(" ".repeat(len), "")}
    `;

    const resDigits = board.querySelectorAll(".col-row:last-child .col-digit");
    const carryRow = document.getElementById("colCarryRow");
    const placeNames = ["birliklar", "o‘nliklar", "yuzliklar", "mingliklar"];

    let carry = 0;
    let borrow = 0;
    let stepDelay = 0;

    for (let pos = len - 1; pos >= 0; pos--) {
      const placeIdx = len - 1 - pos;
      const placeName = placeNames[placeIdx] || `${placeIdx + 1}-xona`;
      const dA = sA[pos] === " " ? 0 : Number(sA[pos]);
      const dB = sB[pos] === " " ? 0 : Number(sB[pos]);
      const dR = sR[pos] === " " ? "" : sR[pos];

      const timer = setTimeout(() => {
        board.querySelectorAll(`.col-digit.highlight`).forEach((el) => el.classList.remove("highlight"));
        board.querySelectorAll(`.col-digit[data-col="${pos}"]`).forEach((el) => el.classList.add("highlight"));

        if (dR !== "") {
          resDigits[pos].textContent = dR;
        }

        let msg = "";
        if (op === "+") {
          const sum = dA + dB + carry;
          msg = `${placeName.toUpperCase()}: ${dA} + ${dB}${carry ? ` + ${carry} (yodda)` : ""} = ${sum}.`;
          if (sum >= 10) {
            carry = 1;
            msg += ` ${sum % 10} yoziladi, 1 keyingi xonaga o‘tadi.`;
            carryRow.textContent = "1 yodda";
          } else {
            carry = 0;
            carryRow.textContent = "";
          }
        } else {
          let top = dA - borrow;
          if (top < dB) {
            top += 10;
            borrow = 1;
            msg = `${placeName.toUpperCase()}: ${dA} dan ${dB} ni ayirib bo‘lmaydi, qo‘shni xonadan 1 o‘nlik qarz olamiz: ${top} − ${dB} = ${top - dB}.`;
            carryRow.textContent = "• qarz olindi";
          } else {
            msg = `${placeName.toUpperCase()}: ${top} − ${dB} = ${top - dB}.`;
            borrow = 0;
            carryRow.textContent = "";
          }
        }

        const li = document.createElement("li");
        li.textContent = msg;
        stepsList.appendChild(li);
      }, stepDelay);

      timers.push(timer);
      stepDelay += 750;
    }
  };

  runBtn.addEventListener("click", run);
  run();
}

/* ==========================================================================
   7. Simulator 3: Ko'paytirish jadvali (Array)
   ========================================================================== */
function initArraySimulator() {
  const rowsInput = document.getElementById("arrRows");
  const colsInput = document.getElementById("arrCols");
  const runBtn = document.getElementById("arrRunBtn");
  const grid = document.getElementById("arrayGrid");
  const explain = document.getElementById("arrExplain");
  if (!grid || !runBtn) return;

  const render = () => {
    const rows = clampInt(rowsInput.value, 1, 8);
    const cols = clampInt(colsInput.value, 1, 10);
    rowsInput.value = rows;
    colsInput.value = cols;

    grid.style.gridTemplateColumns = `repeat(${cols}, 34px)`;
    grid.innerHTML = "";

    const total = rows * cols;
    for (let i = 0; i < total; i++) {
      const cell = document.createElement("div");
      cell.className = "array-cell";
      cell.style.animationDelay = `${i * 0.025}s`;
      grid.appendChild(cell);
    }

    const sumExpr = Array(rows).fill(cols).join(" + ");
    explain.innerHTML = `<strong>${rows} × ${cols} = ${total}:</strong> ${cols} tadan ${rows} qator (${sumExpr} = ${total}).`;
  };

  runBtn.addEventListener("click", render);
  render();
}

/* ==========================================================================
   8. Bilimni tekshirish testi
   ========================================================================== */
const QUIZ_QUESTIONS = [
  {
    q: "Nomanfiy sonlar ustida arifmetik amallarni o‘rgatishda birinchi qaysi konsentrdan boshlanadi?",
    options: ["100 ichida", "10 ichida", "1000 ichida", "Ko‘p xonali sonlar"],
    correct: 1,
    info: "Metodikada avval 10 ichida (tayyorgarlik davri va jadval holatlari) o‘rgatiladi."
  },
  {
    q: "8 + 5 misolini 10 likdan o‘tib qo‘shishda qaysi usul qo‘llaniladi?",
    options: [
      "8 + 2 + 3 (10 ga to‘ldirish)",
      "Burchak usuli",
      "Qoldiqli bo‘lish",
      "Nolga ko‘paytirish"
    ],
    correct: 0,
    info: "Ikkinchi qo‘shiluvchini qismlarga ajratib, birinchisini 10 ga to‘ldirish eng samarali usuldir."
  },
  {
    q: "Ko‘paytirish amali boshlang‘ich sinfda qanday tushuntiriladi?",
    options: [
      "Sonlarni kamaytirish usuli",
      "Bir xil qo‘shiluvchilar yig‘indisining qisqa yozuvi",
      "Faqat ustun usulida yozish",
      "Qoldiqni topish amali"
    ],
    correct: 1,
    info: "Masalan, 4 + 4 + 4 = 4 × 3 ko‘rinishida bir xil qo‘shiluvchilar yig‘indisi sifatida kiritiladi."
  },
  {
    q: "Qoldiqli bo‘lishda qoldiq (r) va bo‘luvchi (b) orasida qanday munosabat bo‘lishi shart?",
    options: ["r > b", "r = b", "0 ≤ r < b", "r < 0"],
    correct: 2,
    info: "Qoldiq har doim nomanfiy va bo‘luvchidan qat’iy kichik bo‘lishi kerak."
  },
  {
    q: "Nima uchun nomanfiy sonlarni 0 ga bo‘lish mumkin emas?",
    options: [
      "Natija juda katta chiqadi",
      "Teskari amal (b × 0 = a) bajarilmaydi yoki aniqlanmagan",
      "Sonlar o‘qiga sig‘maydi",
      "Faqat juft sonlarni bo‘lish mumkin"
    ],
    correct: 1,
    info: "a ÷ 0 = c bo‘lsa, c × 0 = a bo‘lishi kerak edi, ammo har qanday sonni 0 ga ko‘paytirganda 0 chiqadi."
  }
];

function initQuiz() {
  const counter = document.getElementById("quizCounter");
  const barFill = document.getElementById("quizBarFill");
  const questionEl = document.getElementById("quizQuestion");
  const optionsEl = document.getElementById("quizOptions");
  const feedbackEl = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNextBtn");
  const restartBtn = document.getElementById("quizRestartBtn");
  if (!questionEl || !optionsEl) return;

  let index = 0;
  let score = 0;

  const loadQuestion = () => {
    const item = QUIZ_QUESTIONS[index];
    counter.textContent = `Savol ${index + 1} / ${QUIZ_QUESTIONS.length}`;
    barFill.style.width = `${((index + 1) / QUIZ_QUESTIONS.length) * 100}%`;
    questionEl.textContent = item.q;
    optionsEl.innerHTML = "";
    feedbackEl.hidden = true;
    nextBtn.hidden = true;
    restartBtn.hidden = true;

    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleAnswer(i, btn));
      optionsEl.appendChild(btn);
    });
  };

  const handleAnswer = (chosen, chosenBtn) => {
    const item = QUIZ_QUESTIONS[index];
    const buttons = optionsEl.querySelectorAll(".quiz-option");
    buttons.forEach((b) => (b.disabled = true));

    if (chosen === item.correct) {
      chosenBtn.classList.add("correct");
      score++;
      feedbackEl.innerHTML = `<strong>To‘g‘ri!</strong> ${item.info}`;
    } else {
      chosenBtn.classList.add("wrong");
      buttons[item.correct].classList.add("correct");
      feedbackEl.innerHTML = `<strong>Noto‘g‘ri.</strong> ${item.info}`;
    }

    feedbackEl.hidden = false;

    if (index < QUIZ_QUESTIONS.length - 1) {
      nextBtn.hidden = false;
    } else {
      setTimeout(showSummary, 400);
    }
  };

  const showSummary = () => {
    questionEl.textContent = `Test yakunlandi! Natijangiz: ${score} / ${QUIZ_QUESTIONS.length}`;
    optionsEl.innerHTML = "";
    feedbackEl.innerHTML =
      score >= 4
        ? "Ajoyib! Siz nomanfiy sonlar ustida arifmetik amallarni o‘rgatish metodikasini juda yaxshi bilasiz."
        : "Yaxshi urinish! Metodik bosqichlarni yana bir bor ko‘rib chiqib, qayta urinib ko‘ring.";
    feedbackEl.hidden = false;
    nextBtn.hidden = true;
    restartBtn.hidden = false;
  };

  nextBtn.addEventListener("click", () => {
    index++;
    loadQuestion();
  });

  restartBtn.addEventListener("click", () => {
    index = 0;
    score = 0;
    loadQuestion();
  });

  loadQuestion();
}

/* ==========================================================================
   Yordamchi funksiya
   ========================================================================== */
function clampInt(val, min, max) {
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, n));
}
