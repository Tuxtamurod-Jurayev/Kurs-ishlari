/* =====================================================
   Kasr tushunchasi bilan tanishtirish metodikasi — Script
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initScrollEffects();
  initHeroWidget();
  initFractionTypeTabs();
  initMethodologyStepper();
  initInteractiveLab();
});

/* -----------------------------------------------------
   1. Mavzu (Light / Dark) va Chop etish
   ----------------------------------------------------- */
function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const printBtn = document.getElementById("printBtn");

  const savedTheme = localStorage.getItem("kasr-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    html.setAttribute("data-theme", savedTheme);
  }

  toggleBtn?.addEventListener("click", () => {
    const current = html.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    html.setAttribute("data-theme", next);
    localStorage.setItem("kasr-theme", next);
  });

  printBtn?.addEventListener("click", () => window.print());
}

/* -----------------------------------------------------
   2. Mobil menyu va silliq navigatsiya
   ----------------------------------------------------- */
function initNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("mainNav");
  const links = nav?.querySelectorAll(".nav-link") || [];

  menuBtn?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });
}

/* -----------------------------------------------------
   3. O'qish indikatori, Scroll-Spy va Reveal animatsiyalar
   ----------------------------------------------------- */
function initScrollEffects() {
  const progress = document.getElementById("readingProgress");
  const header = document.getElementById("siteHeader");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progress) progress.style.width = `${pct}%`;
    header?.classList.toggle("scrolled", scrollTop > 12);

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
}

/* -----------------------------------------------------
   Yordamchi: O'zbekcha kasr o'qilishi va SVG Doira chizish
   ----------------------------------------------------- */
const DEN_NAMES = {
  1: "birdan",
  2: "ikkidan",
  3: "uchdan",
  4: "to‘rtdan",
  5: "beshdan",
  6: "oltidan",
  7: "yettidan",
  8: "sakkizdan",
  9: "to‘qqizdan",
  10: "o‘ndan",
  11: "o‘n birdan",
  12: "o‘n ikkidan",
};

const NUM_WORDS = {
  0: "nol",
  1: "bir",
  2: "ikki",
  3: "uch",
  4: "to‘rt",
  5: "besh",
  6: "olti",
  7: "yetti",
  8: "sakkiz",
  9: "to‘qqiz",
  10: "o‘n",
  11: "o‘n bir",
  12: "o‘n ikki",
};

function getFractionReading(num, den) {
  const denWord = DEN_NAMES[den] || `${den} dan`;
  const numWord = NUM_WORDS[num] || String(num);
  return `${denWord.charAt(0).toUpperCase() + denWord.slice(1)} ${numWord}`;
}

function createPieSvgContent(num, den, cx = 100, cy = 100, r = 82) {
  if (den === 1) {
    const fill = num >= 1 ? "var(--primary)" : "var(--surface-2)";
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="var(--border)" stroke-width="2" />`;
  }

  let paths = "";
  const angleStep = (2 * Math.PI) / den;

  for (let i = 0; i < den; i++) {
    const startAngle = i * angleStep - Math.PI / 2;
    const endAngle = (i + 1) * angleStep - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = angleStep > Math.PI ? 1 : 0;
    const filled = i < num;

    paths += `<path
      class="pie-slice"
      data-index="${i}"
      d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"
      fill="${filled ? "var(--primary)" : "var(--surface-2)"}"
      stroke="var(--surface)"
      stroke-width="2.5"
    />`;
  }
  return paths;
}

/* -----------------------------------------------------
   4. Hero Interaktiv Vidjeti
   ----------------------------------------------------- */
function initHeroWidget() {
  const svg = document.getElementById("heroPieSvg");
  const numEl = document.getElementById("heroNum");
  const denEl = document.getElementById("heroDen");
  const pctEl = document.getElementById("heroPercent");
  const labelEl = document.getElementById("heroFracLabel");
  const presetBtns = document.querySelectorAll(".preset-btn");

  if (!svg) return;

  let currentNum = 3;
  let currentDen = 4;

  const renderHero = () => {
    svg.innerHTML = createPieSvgContent(currentNum, currentDen);
    numEl.textContent = currentNum;
    denEl.textContent = currentDen;
    pctEl.textContent = `${Math.round((currentNum / currentDen) * 100)}%`;
    labelEl.textContent = getFractionReading(currentNum, currentDen);

    svg.querySelectorAll(".pie-slice").forEach((slice) => {
      slice.addEventListener("click", () => {
        const idx = Number(slice.dataset.index);
        currentNum = idx + 1 === currentNum ? idx : idx + 1;
        presetBtns.forEach((b) => b.classList.remove("active"));
        renderHero();
      });
    });
  };

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentNum = Number(btn.dataset.num);
      currentDen = Number(btn.dataset.den);
      renderHero();
    });
  });

  renderHero();
}

/* -----------------------------------------------------
   5. Kasr Turlari Tablari (II.a)
   ----------------------------------------------------- */
function initFractionTypeTabs() {
  const tabBtns = document.querySelectorAll(".tabs-vertical .tab-btn");
  const panels = document.querySelectorAll(".tab-panels .tab-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      panels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(targetId)?.classList.add("active");
    });
  });
}

/* -----------------------------------------------------
   6. 4 Bosqichli Metodik Yo'l Xaritasi (II.b)
   ----------------------------------------------------- */
const METHODOLOGY_STEPS = [
  {
    title: "1-bosqich: Hayotiy tasavvur va teng bo‘lish (1–2-sinflar)",
    desc: "Bu bosqichda hali “kasr” atamasi ishlatilmaydi. O‘quvchilar olma, non, lenta yoki qog‘oz varag‘ini teng 2, 4 bo‘lakka bo‘lish orqali “yarim”, “chorak” tushunchalarini amaliy his qiladilar.",
    tasks: [
      "Kvadrat qog‘ozni buklab, ikkita teng uchburchak yoki to‘g‘ri to‘rtburchak hosil qilish;",
      "Soat strelkasi misolida yarim soat va chorak soatni tushuntirish;",
      "Teng bo‘lmagan bo‘laklardan teng bo‘laklarni ajratish mashqi."
    ],
    exampleTitle: "Amaliy topshiriq namunasi",
    exampleText: "“Ona 1 ta tarvuzni 2 ta o‘g‘liga teng bo‘lib berdi. Har biriga tarvuzning qancha qismi tegdi?” — Javob: Yarimta (ikkidan bir ulush)."
  },
  {
    title: "2-bosqich: “Ulush” tushunchasi bilan tanishtirish (3-sinf)",
    desc: "O‘quvchilar butunning bitta teng bo‘lagi — ulush (birlik kasr: 1/2, 1/3, 1/4, 1/8) ekanini o‘rganadilar. Sonning ulushini topish va ulushiga ko‘ra sonni topish masalalari yechiladi.",
    tasks: [
      "Kesmani teng bo‘laklarga bo‘lib, bitta ulushini belgilash;",
      "12 sm li lentaning 1/3 qismini (12 : 3 = 4 sm) hisoblash;",
      "Ulushlarni ko‘rgazmali asosda taqqoslash (1/2 > 1/4)."
    ],
    exampleTitle: "Qoida shakllantirish",
    exampleText: "Sonning ulushini topish uchun shu sonni ulush ko‘rsatkichiga (maxrajga) bo‘lish kerak. Masalan, 24 ning 1/4 ulushi = 24 : 4 = 6."
  },
  {
    title: "3-bosqich: Umumiy kasr tushunchasi (4-sinf)",
    desc: "Bir nechta ulushni birlashtirish orqali m/n ko‘rinishidagi oddiy kasrlar kiritiladi. Surat, maxraj va kasr chizig‘ining aniq vazifasi tushuntiriladi.",
    tasks: [
      "Shaklni 5 teng bo‘lakka bo‘lib, 3 tasini bo‘yash va 3/5 deb yozish;",
      "Sonning bir necha ulushini (masalan, 20 ning 3/4 qismini) topish;",
      "Kasrni bo‘lish amali bilan bog‘lash."
    ],
    exampleTitle: "Eslab qolish usuli",
    exampleText: "“Maxraj — pastda turadi va butun nechta bo‘lakka bo‘linganini ko‘rsatadi; Surat — tepada turadi va nechta bo‘lak olinganini sanaydi.”"
  },
  {
    title: "4-bosqich: Taqqoslash, qo‘shish va ayirishning boshlang‘ich asoslari",
    desc: "Bir xil maxrajli kasrlarni taqqoslash, qo‘shish va ayirish ko‘rgazmali modellar (doira, lenta, sonlar nuri) yordamida o‘rgatiladi.",
    tasks: [
      "Bir xil maxrajli kasrlardan surati kattasi katta ekanini ko‘rsatish (3/7 < 5/7);",
      "Bir xil maxrajli kasrlarni qo‘shish: 2/6 + 3/6 = 5/6;",
      "Butundan kasrni ayirish: 1 - 1/4 = 4/4 - 1/4 = 3/4."
    ],
    exampleTitle: "Sonlar nurida tasvirlash",
    exampleText: "0 dan 1 gacha bo‘lgan kesmani 5 teng bo‘lakka bo‘lib, 1/5, 2/5, 3/5 nuqtalarini belgilash — kasrning son ekanini anglashga yordam beradi."
  }
];

function initMethodologyStepper() {
  const pills = document.querySelectorAll(".step-pill");
  const container = document.getElementById("stepperContent");
  if (!container) return;

  const renderStep = (idx) => {
    const data = METHODOLOGY_STEPS[idx];
    container.innerHTML = `
      <div class="step-detail-grid">
        <div>
          <h3>${data.title}</h3>
          <p>${data.desc}</p>
          <ul class="clean-list">
            ${data.tasks.map((t) => `<li>${t}</li>`).join("")}
          </ul>
        </div>
        <div class="step-example-box">
          <span class="section-tag">${data.exampleTitle}</span>
          <p style="margin-bottom:0">${data.exampleText}</p>
        </div>
      </div>
    `;
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        p.classList.remove("active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");
      renderStep(Number(pill.dataset.step));
    });
  });

  renderStep(0);
}

/* -----------------------------------------------------
   7. Interaktiv Kasr Laboratoriyasi
   ----------------------------------------------------- */
function initInteractiveLab() {
  // Lab tablarini almashtirish
  const labTabs = document.querySelectorAll(".lab-tab");
  const labPanels = document.querySelectorAll(".lab-panel");

  labTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      labTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      labPanels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(`lab-${tab.dataset.lab}`)?.classList.add("active");
    });
  });

  initBuilderLab();
  initCompareLab();
  initQuizLab();
}

/* --- 7.1 Vizual Kasr Konstruktori --- */
function initBuilderLab() {
  const numSlider = document.getElementById("numSlider");
  const denSlider = document.getElementById("denSlider");
  const numVal = document.getElementById("numVal");
  const denVal = document.getElementById("denVal");
  const stageNum = document.getElementById("stageNum");
  const stageDen = document.getElementById("stageDen");
  const labReading = document.getElementById("labReading");
  const labType = document.getElementById("labType");
  const labDecimal = document.getElementById("labDecimal");
  const stageVisual = document.getElementById("stageVisual");
  const stageHint = document.getElementById("stageHint");
  const modelBtns = document.querySelectorAll(".model-btn");

  if (!numSlider || !denSlider) return;

  let activeModel = "circle";

  const renderBuilder = () => {
    const num = Number(numSlider.value);
    const den = Number(denSlider.value);

    numVal.textContent = num;
    denVal.textContent = den;
    stageNum.textContent = num;
    stageDen.textContent = den;

    labReading.textContent = getFractionReading(num, den);

    if (num === 0) {
      labType.textContent = "Nol kasr";
    } else if (num < den) {
      labType.textContent = "To‘g‘ri kasr (1 dan kichik)";
    } else if (num === den) {
      labType.textContent = "Noto‘g‘ri kasr (= 1 butun)";
    } else {
      const whole = Math.floor(num / den);
      const rem = num % den;
      labType.textContent = rem === 0
        ? `Butun son (= ${whole})`
        : `Noto‘g‘ri kasr (${whole} ${rem}/${den})`;
    }

    const dec = (num / den).toFixed(2);
    const pct = Math.round((num / den) * 100);
    labDecimal.textContent = `${dec} (${pct}%)`;

    stageHint.textContent = `Har bir butun ${den} ta teng bo‘lakka bo‘lingan va jami ${num} ta bo‘lak olingan.`;

    // Vizualizatsiya
    if (activeModel === "circle") {
      const piesCount = Math.max(1, Math.ceil(num / den));
      let html = "";
      let remaining = num;
      for (let p = 0; p < piesCount; p++) {
        const fillInThis = Math.min(den, Math.max(0, remaining));
        remaining -= fillInThis;
        const size = piesCount > 1 ? 140 : 190;
        html += `<svg width="${size}" height="${size}" viewBox="0 0 200 200">${createPieSvgContent(fillInThis, den)}</svg>`;
      }
      stageVisual.innerHTML = html;
    } else if (activeModel === "bar") {
      const rowsCount = Math.max(1, Math.ceil(num / den));
      let html = '<div class="bar-container">';
      let remaining = num;
      for (let r = 0; r < rowsCount; r++) {
        const fillInRow = Math.min(den, Math.max(0, remaining));
        remaining -= fillInRow;
        html += '<div class="bar-row">';
        for (let c = 0; c < den; c++) {
          html += `<div class="bar-cell ${c < fillInRow ? "filled" : ""}"></div>`;
        }
        html += "</div>";
      }
      html += "</div>";
      stageVisual.innerHTML = html;
    } else if (activeModel === "line") {
      const maxWhole = Math.max(1, Math.ceil(num / den));
      const totalTicks = maxWhole * den;
      const width = 440;
      const pad = 28;
      const usable = width - pad * 2;
      const posX = pad + (num / totalTicks) * usable;

      let ticksSvg = "";
      for (let i = 0; i <= totalTicks; i++) {
        const x = pad + (i / totalTicks) * usable;
        const isWhole = i % den === 0;
        ticksSvg += `<line x1="${x}" y1="${isWhole ? 44 : 52}" x2="${x}" y2="${isWhole ? 76 : 68}" stroke="var(--text)" stroke-width="${isWhole ? 2.5 : 1.5}" />`;
        if (isWhole) {
          ticksSvg += `<text x="${x}" y="96" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="13" font-weight="700">${i / den}</text>`;
        }
      }

      stageVisual.innerHTML = `
        <svg viewBox="0 0 ${width} 120" style="width:100%;max-width:460px;">
          <line x1="${pad}" y1="60" x2="${width - pad}" y2="60" stroke="var(--border)" stroke-width="4" stroke-linecap="round" />
          <line x1="${pad}" y1="60" x2="${posX}" y2="60" stroke="var(--primary)" stroke-width="5" stroke-linecap="round" />
          ${ticksSvg}
          <circle cx="${posX}" cy="60" r="8" fill="var(--amber)" stroke="#fff" stroke-width="2" />
          <text x="${posX}" y="30" text-anchor="middle" fill="var(--primary)" font-family="var(--font-mono)" font-size="14" font-weight="700">${num}/${den}</text>
        </svg>
      `;
    }
  };

  numSlider.addEventListener("input", renderBuilder);
  denSlider.addEventListener("input", renderBuilder);

  document.getElementById("numDec")?.addEventListener("click", () => {
    numSlider.value = Math.max(0, Number(numSlider.value) - 1);
    renderBuilder();
  });
  document.getElementById("numInc")?.addEventListener("click", () => {
    numSlider.value = Math.min(12, Number(numSlider.value) + 1);
    renderBuilder();
  });
  document.getElementById("denDec")?.addEventListener("click", () => {
    denSlider.value = Math.max(1, Number(denSlider.value) - 1);
    renderBuilder();
  });
  document.getElementById("denInc")?.addEventListener("click", () => {
    denSlider.value = Math.min(12, Number(denSlider.value) + 1);
    renderBuilder();
  });

  modelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modelBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeModel = btn.dataset.model;
      renderBuilder();
    });
  });

  renderBuilder();
}

/* --- 7.2 Kasrlarni Taqqoslash Simulyatori --- */
function initCompareLab() {
  const c1Num = document.getElementById("c1Num");
  const c1Den = document.getElementById("c1Den");
  const c2Num = document.getElementById("c2Num");
  const c2Den = document.getElementById("c2Den");
  const bar1 = document.getElementById("compBar1");
  const bar2 = document.getElementById("compBar2");
  const val1El = document.getElementById("compVal1");
  const val2El = document.getElementById("compVal2");
  const symEl = document.getElementById("compSymbol");
  const wordEl = document.getElementById("compWord");
  const expEl = document.getElementById("compExplanation");

  if (!c1Num) return;

  const drawBar = (el, num, den) => {
    let html = "";
    for (let i = 0; i < den; i++) {
      html += `<div class="bar-cell ${i < num ? "filled" : ""}"></div>`;
    }
    el.innerHTML = html;
  };

  const updateCompare = () => {
    const n1 = Math.max(1, Math.min(12, Number(c1Num.value) || 1));
    const d1 = Math.max(1, Math.min(12, Number(c1Den.value) || 1));
    const n2 = Math.max(1, Math.min(12, Number(c2Num.value) || 1));
    const d2 = Math.max(1, Math.min(12, Number(c2Den.value) || 1));

    const v1 = n1 / d1;
    const v2 = n2 / d2;

    drawBar(bar1, n1, d1);
    drawBar(bar2, n2, d2);

    val1El.textContent = `${n1}/${d1} = ${v1.toFixed(2)} (${Math.round(v1 * 100)}%)`;
    val2El.textContent = `${n2}/${d2} = ${v2.toFixed(2)} (${Math.round(v2 * 100)}%)`;

    if (Math.abs(v1 - v2) < 1e-6) {
      symEl.textContent = "=";
      wordEl.textContent = "teng";
      expEl.innerHTML = `<strong>Metodik izoh:</strong> ${n1}/${d1} va ${n2}/${d2} kasrlari teng qiymatga ega (ekvivalent kasrlar). Ularning bo‘yalgan qismi bir xil uzunlikda!`;
    } else if (v1 > v2) {
      symEl.textContent = ">";
      wordEl.textContent = "katta";
      expEl.innerHTML = `<strong>Metodik izoh:</strong> ${n1}/${d1} (${Math.round(v1 * 100)}%) kasri ${n2}/${d2} (${Math.round(v2 * 100)}%) kasridan katta.`;
    } else {
      symEl.textContent = "<";
      wordEl.textContent = "kichik";
      expEl.innerHTML = `<strong>Metodik izoh:</strong> ${n1}/${d1} (${Math.round(v1 * 100)}%) kasri ${n2}/${d2} (${Math.round(v2 * 100)}%) kasridan kichik.`;
    }
  };

  [c1Num, c1Den, c2Num, c2Den].forEach((inp) => {
    inp.addEventListener("input", updateCompare);
  });

  updateCompare();
}

/* --- 7.3 Amaliy Mini-Test --- */
const QUIZ_DATA = [
  {
    q: "Boshlang‘ich sinfda kasr tushunchasiga o‘tishdan avval qaysi tushuncha shakllantiriladi?",
    options: ["O‘nli kasrlar", "Butunning teng ulushlari", "Foizlar", "Manfiy sonlar"],
    correct: 1,
    feedback: "To‘g‘ri! Avval amaliy mashqlar yordamida butunning teng bo‘lagi — ulush (1/2, 1/4) tushunchasi o‘rgatiladi."
  },
  {
    q: "Kasr yozuvida maxraj (kasr chizig‘ining ostidagi son) nimani bildiradi?",
    options: [
      "Nechta bo‘lak olinganini",
      "Butun nechta teng bo‘lakka bo‘linganini",
      "Kasrning butun qismini",
      "Bo‘laklarning rangini"
    ],
    correct: 1,
    feedback: "Barakalla! Maxraj butunning nechta teng qismga bo‘linganini ko‘rsatadi."
  },
  {
    q: "O‘quvchi 1/4 > 1/2 deb xato qilsa, qanday ko‘rgazmali usul eng samarali bo‘ladi?",
    options: [
      "Qoidani 10 marta yodlatish",
      "Bir xil 2 ta pitsani 2 va 4 kishiga bo‘lib taqqoslash",
      "Maxrajlarni ko‘paytirib ko‘rsatish",
      "Faqat daftarga yozdirish"
    ],
    correct: 1,
    feedback: "To‘g‘ri! Hayotiy ko‘rgazmali misol orqali bo‘luvchi ko‘paysa, ulush kichrayishini o‘quvchi o‘zi ko‘radi."
  },
  {
    q: "Quyidagi kasrlardan qaysi biri to‘g‘ri kasr hisoblanadi?",
    options: ["5/5", "7/4", "3/8", "9/2"],
    correct: 2,
    feedback: "To‘g‘ri! Surati maxrajidan kichik bo‘lgan kasr (3 < 8) to‘g‘ri kasr deyiladi."
  },
  {
    q: "CPA (Concrete–Pictorial–Abstract) yondashuvining birinchi bosqichi qaysi?",
    options: [
      "Raqamli formula yozish",
      "Haqiqiy predmetlar (olma, qog‘oz) bilan ishlash",
      "Test yechish",
      "O‘nli kasrga o‘tkazish"
    ],
    correct: 1,
    feedback: "Ajoyib! CPA modeli avval konkret (haqiqiy) predmetlar bilan amaliy harakatdan boshlanadi."
  },
  {
    q: "24 ta daftar 4 ta teng guruhga bo‘linsa, 3 ta guruhda jami nechta daftar bo‘ladi (24 ning 3/4 qismi)?",
    options: ["6 ta", "12 ta", "18 ta", "20 ta"],
    correct: 2,
    feedback: "To‘g‘ri! 24 : 4 = 6 (bir ulush), 6 × 3 = 18 ta daftar."
  }
];

function initQuizLab() {
  const qEl = document.getElementById("quizQuestion");
  const optsEl = document.getElementById("quizOptions");
  const fbEl = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNextBtn");
  const restartBtn = document.getElementById("quizRestartBtn");
  const progText = document.getElementById("quizProgressText");
  const progFill = document.getElementById("quizProgressFill");
  const scorePill = document.getElementById("quizScorePill");

  if (!qEl) return;

  let currentIdx = 0;
  let score = 0;

  const renderQuestion = () => {
    const item = QUIZ_DATA[currentIdx];
    progText.textContent = `Savol ${currentIdx + 1} / ${QUIZ_DATA.length}`;
    progFill.style.width = `${((currentIdx + 1) / QUIZ_DATA.length) * 100}%`;
    scorePill.textContent = `Ball: ${score}`;
    qEl.textContent = item.q;
    fbEl.hidden = true;
    nextBtn.hidden = true;
    restartBtn.hidden = true;

    optsEl.innerHTML = item.options
      .map((opt, idx) => `<button type="button" class="quiz-opt" data-idx="${idx}">${opt}</button>`)
      .join("");

    optsEl.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.idx);
        const allBtns = optsEl.querySelectorAll(".quiz-opt");
        allBtns.forEach((b) => (b.disabled = true));

        if (chosen === item.correct) {
          btn.classList.add("correct");
          score++;
          scorePill.textContent = `Ball: ${score}`;
        } else {
          btn.classList.add("wrong");
          allBtns[item.correct].classList.add("correct");
        }

        fbEl.textContent = item.feedback;
        fbEl.hidden = false;

        if (currentIdx < QUIZ_DATA.length - 1) {
          nextBtn.hidden = false;
        } else {
          progText.textContent = "Test yakunlandi!";
          fbEl.innerHTML += `<br><br><strong>Yakuniy natija: ${score} / ${QUIZ_DATA.length}</strong> (${Math.round((score / QUIZ_DATA.length) * 100)}%)`;
          restartBtn.hidden = false;
        }
      });
    });
  };

  nextBtn.addEventListener("click", () => {
    currentIdx++;
    renderQuestion();
  });

  restartBtn.addEventListener("click", () => {
    currentIdx = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
}
