/* ==========================================================================
   TO‘PLAMLAR OLAMI — ASOSIY O‘YIN DVIJOGI, NAVIGATSIYA VA LOCALSTORAGE
   ========================================================================== */

(() => {
  const STORAGE_KEY = "toplamlar_olami_state_v1";

  const defaultState = () => ({
    playerName: "",
    avatar: "👦",
    xp: 0,
    teacherMode: false,
    unlockedLevel: 1, // 1..7
    stars: {},        // { 1: 3, 2: 2, ... }
    mistakes: {},     // { 1: 0, ... }
    diploma: null     // { percent, gradeText, trophy, rank, date }
  });

  let state = loadState();
  let currentLevel = null;
  let currentRoundIndex = 0;
  let roundMistakes = 0;
  let levelMistakes = 0;
  let currentHintFn = null;
  let introStartsLevel = false;

  /* ==================== DOM ELEMENTLAR ==================== */
  const el = {
    topBar: document.getElementById("top-bar"),
    btnHome: document.getElementById("btn-home"),
    btnSound: document.getElementById("btn-sound"),
    btnStats: document.getElementById("btn-stats"),
    headerAvatar: document.getElementById("header-avatar"),
    headerName: document.getElementById("header-name"),
    headerStars: document.getElementById("header-stars"),
    headerXp: document.getElementById("header-xp"),
    teacherBadge: document.getElementById("teacher-badge"),

    screenStart: document.getElementById("screen-start"),
    screenMap: document.getElementById("screen-map"),
    screenGame: document.getElementById("screen-game"),

    startForm: document.getElementById("start-form"),
    inputName: document.getElementById("input-player-name"),
    btnStartTeacher: document.getElementById("btn-start-teacher"),

    mapNodes: document.getElementById("map-nodes"),
    mapSvg: document.getElementById("map-path-svg"),
    mapContainer: document.getElementById("world-map-container"),

    gameLevelCode: document.getElementById("game-level-code"),
    gameLevelTitle: document.getElementById("game-level-title"),
    gameLevelTopic: document.getElementById("game-level-topic"),
    gameRoundLabel: document.getElementById("game-round-label"),
    gameProgressFill: document.getElementById("game-progress-fill"),
    btnMiniLesson: document.getElementById("btn-mini-lesson"),
    btnHint: document.getElementById("btn-hint"),
    owlBar: document.getElementById("owl-bar"),
    owlSpeech: document.getElementById("owl-speech"),
    gameStage: document.getElementById("game-stage"),

    modalIntro: document.getElementById("modal-intro"),
    introBadge: document.getElementById("intro-badge"),
    introTitle: document.getElementById("intro-title"),
    introText: document.getElementById("intro-text"),
    introVisual: document.getElementById("intro-visual"),
    btnIntroStart: document.getElementById("btn-intro-start"),

    modalComplete: document.getElementById("modal-complete"),
    completeStars: document.getElementById("complete-stars"),
    completeTitle: document.getElementById("complete-title"),
    completeMessage: document.getElementById("complete-message"),
    completeXp: document.getElementById("complete-xp"),
    completeAccuracy: document.getElementById("complete-accuracy"),
    btnCompleteNext: document.getElementById("btn-complete-next"),
    btnCompleteReplay: document.getElementById("btn-complete-replay"),
    btnCompleteMap: document.getElementById("btn-complete-map"),

    modalStats: document.getElementById("modal-stats"),
    statsAvatar: document.getElementById("stats-avatar"),
    statsName: document.getElementById("stats-name"),
    statsStars: document.getElementById("stats-stars"),
    statsXp: document.getElementById("stats-xp"),
    toggleTeacher: document.getElementById("toggle-teacher-mode"),
    statsSectionList: document.getElementById("stats-section-list"),
    btnReset: document.getElementById("btn-reset-progress"),

    modalDiploma: document.getElementById("modal-diploma"),
    diplomaTrophy: document.getElementById("diploma-trophy"),
    diplomaStudentName: document.getElementById("diploma-student-name"),
    diplomaRank: document.getElementById("diploma-rank"),
    diplomaGrade: document.getElementById("diploma-grade"),
    diplomaPercent: document.getElementById("diploma-percent"),
    diplomaDate: document.getElementById("diploma-date"),
    btnPrintDiploma: document.getElementById("btn-print-diploma"),

    confettiContainer: document.getElementById("confetti-container")
  };

  /* ==================== SAQLASH (LOCALSTORAGE) ==================== */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultState(), ...JSON.parse(raw) };
      }
    } catch (_) {}
    return defaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getTotalStars() {
    return Object.values(state.stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
  }

  /* ==================== UI YANGILASH ==================== */
  function syncHeader() {
    el.headerAvatar.textContent = state.avatar;
    el.headerName.textContent = state.playerName || "O‘quvchi";
    el.headerStars.textContent = getTotalStars();
    el.headerXp.textContent = state.xp;
    el.teacherBadge.classList.toggle("hidden", !state.teacherMode);
    el.btnSound.textContent = SoundFX.isMuted() ? "🔇" : "🔊";
  }

  function showScreen(name) {
    LevelEngine.cleanup();
    el.screenStart.classList.toggle("hidden", name !== "start");
    el.screenMap.classList.toggle("hidden", name !== "map");
    el.screenGame.classList.toggle("hidden", name !== "game");
    el.topBar.classList.toggle("hidden", name === "start");

    syncHeader();
    if (name === "map") {
      renderWorldMap();
    }
  }

  function speakOwl(text, type = "normal") {
    el.owlSpeech.textContent = text;
    el.owlBar.classList.remove("feedback-correct", "feedback-wrong", "feedback-hint");
    if (type === "correct") el.owlBar.classList.add("feedback-correct");
    if (type === "wrong") el.owlBar.classList.add("feedback-wrong");
    if (type === "hint") el.owlBar.classList.add("feedback-hint");
  }

  function launchConfetti() {
    el.confettiContainer.innerHTML = "";
    const colors = ["#3B82F6", "#F59E0B", "#10B981", "#EF4444", "#8B5CF6", "#EC4899"];
    for (let i = 0; i < 48; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      el.confettiContainer.appendChild(piece);
    }
    setTimeout(() => {
      el.confettiContainer.innerHTML = "";
    }, 3400);
  }

  /* ==================== SARGUZASHT XARITASI ==================== */
  function renderWorldMap() {
    el.mapNodes.innerHTML = GAME_DATA.levels
      .map((lvl) => {
        const isUnlocked = state.teacherMode || lvl.id <= state.unlockedLevel;
        const earned = state.stars[lvl.id] || 0;
        const isCompleted = earned > 0;
        const isActive = isUnlocked && !isCompleted;

        const statusIcon = !isUnlocked ? "🔒" : isCompleted ? "✅" : "▶️";
        const cls = !isUnlocked
          ? "locked"
          : isCompleted
          ? "completed-node"
          : isActive
          ? "active-node"
          : "";

        const starsHtml = [1, 2, 3]
          .map((s) => `<span class="${s <= earned ? "" : "node-star-empty"}">⭐</span>`)
          .join("");

        return `
          <button type="button" class="map-node ${cls}" data-level-id="${lvl.id}" ${
          !isUnlocked ? "disabled" : ""
        }>
            <div class="map-node-top">
              <span class="node-badge">${lvl.code} bo‘lim • ${lvl.id}-bosqich</span>
              <span class="node-status-icon">${statusIcon}</span>
            </div>
            <h3 class="node-title">${lvl.icon} ${lvl.title}</h3>
            <p class="node-topic">${lvl.topic}</p>
            <div class="node-stars">${starsHtml}</div>
          </button>
        `;
      })
      .join("");

    el.mapNodes.querySelectorAll(".map-node:not(.locked)").forEach((btn) => {
      btn.addEventListener("click", () => {
        SoundFX.click();
        startLevel(Number(btn.dataset.levelId));
      });
    });

    requestAnimationFrame(drawMapPath);
  }

  function drawMapPath() {
    const nodes = Array.from(el.mapNodes.querySelectorAll(".map-node"));
    if (nodes.length < 2) return;
    const containerRect = el.mapContainer.getBoundingClientRect();
    const pts = nodes.map((n) => {
      const r = n.getBoundingClientRect();
      return {
        x: r.left - containerRect.left + r.width / 2,
        y: r.top - containerRect.top + r.height / 2
      };
    });

    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const mx = (prev.x + curr.x) / 2;
      d += ` Q ${mx} ${prev.y}, ${curr.x} ${curr.y}`;
    }

    el.mapSvg.setAttribute("viewBox", `0 0 ${containerRect.width} ${containerRect.height}`);
    el.mapSvg.innerHTML = `
      <path d="${d}" fill="none" stroke="#CBD5E1" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>
    `;
  }

  /* ==================== BOSQICHNI BOSHLASH VA BOSHQARISH ==================== */
  function startLevel(levelId, skipIntro = false) {
    const lvl = GAME_DATA.levels.find((l) => l.id === levelId);
    if (!lvl) return;

    currentLevel = lvl;
    currentRoundIndex = 0;
    roundMistakes = 0;
    levelMistakes = 0;

    el.gameLevelCode.textContent = lvl.code;
    el.gameLevelTitle.textContent = `${lvl.id}-Bosqich: ${lvl.title}`;
    el.gameLevelTopic.textContent = lvl.topic;

    showScreen("game");
    if (skipIntro) {
      loadCurrentRound();
    } else {
      openIntroModal(lvl);
    }
  }

  function openIntroModal(lvl, startsLevel = true) {
    introStartsLevel = startsLevel;
    el.introBadge.textContent = startsLevel ? `${lvl.code} BO‘LIM • MINI-DARS` : `${lvl.code} BO‘LIM • QOIDA`;
    el.introTitle.textContent = `${lvl.icon} ${lvl.title}`;
    el.introText.textContent = lvl.introText;
    el.introVisual.innerHTML = lvl.introVisual;
    el.btnIntroStart.textContent = startsLevel ? "Boshladik! 🚀" : "Davom etish ▶️";
    el.modalIntro.classList.remove("hidden");
  }

  function updateRoundIndicator(current, total) {
    el.gameRoundLabel.textContent = `${current} / ${total}`;
    const pct = Math.max(8, Math.round((current / Math.max(1, total)) * 100));
    el.gameProgressFill.style.width = `${pct}%`;
  }

  function loadCurrentRound() {
    if (!currentLevel) return;
    roundMistakes = 0;
    el.btnHint.classList.remove("anim-hint-pulse");

    const totalRounds = currentLevel.rounds ? currentLevel.rounds.length : 1;
    updateRoundIndicator(currentRoundIndex + 1, totalRounds);
    speakOwl("Diqqat bilan bajar! Qiyin bo‘lsa, 'Yordam 💡' tugmasini bosishing mumkin.");

    const ctx = {
      speak: speakOwl,
      updateRoundIndicator,
      setHint: (fn) => {
        currentHintFn = fn;
      },
      recordMistake: () => {
        roundMistakes++;
        levelMistakes++;
        state.mistakes[currentLevel.id] = (state.mistakes[currentLevel.id] || 0) + 1;
        saveState();
        if (roundMistakes >= 2) {
          el.btnHint.classList.add("anim-hint-pulse");
        }
      },
      nextRound: () => {
        currentRoundIndex++;
        if (currentLevel.rounds && currentRoundIndex < currentLevel.rounds.length) {
          loadCurrentRound();
        } else {
          completeCurrentLevel();
        }
      },
      completeLevel: () => completeCurrentLevel(),
      saveExamResult: ({ percent, gradeText, trophy, rank, stars }) => {
        const prev = state.stars[7] || 0;
        if (stars > prev) state.stars[7] = stars;
        state.xp += Math.round(percent * 1.2);
        state.diploma = {
          percent,
          gradeText,
          trophy,
          rank,
          date: new Date().toLocaleDateString("uz-UZ")
        };
        saveState();
        syncHeader();
        launchConfetti();
      },
      showDiploma: (info) => openDiplomaModal(info),
      goToMap: () => showScreen("map"),
      jumpToSection: (secCode) => {
        const found = GAME_DATA.levels.find((l) => l.code === secCode);
        if (found) startLevel(found.id);
      }
    };

    LevelEngine.renderRound(el.gameStage, currentLevel, currentRoundIndex, ctx);
  }

  function completeCurrentLevel() {
    LevelEngine.cleanup();
    SoundFX.fanfare();
    launchConfetti();

    const earnedStars = levelMistakes <= 1 ? 3 : levelMistakes <= 4 ? 2 : 1;
    const xpGain = earnedStars * 25;
    const accuracy = Math.max(40, Math.round(100 - levelMistakes * 8));

    const prevStars = state.stars[currentLevel.id] || 0;
    if (earnedStars > prevStars) state.stars[currentLevel.id] = earnedStars;
    state.xp += xpGain;
    if (currentLevel.id >= state.unlockedLevel && currentLevel.id < 7) {
      state.unlockedLevel = currentLevel.id + 1;
    }
    saveState();
    syncHeader();

    // Complete modalni to‘ldirish
    el.completeTitle.textContent = `${currentLevel.id}-Bosqich yakunlandi!`;
    el.completeMessage.textContent =
      earnedStars === 3
        ? "Mukammal natija! Barcha 3 ta yulduzchani qo‘lga kiritding!"
        : "Barakalla! Yana mashq qilib 3 ta yulduzcha olishing mumkin.";
    el.completeXp.textContent = `+${xpGain} XP`;
    el.completeAccuracy.textContent = `${accuracy}%`;

    const starEls = el.completeStars.querySelectorAll(".big-star");
    starEls.forEach((s, idx) => {
      s.className = idx < earnedStars ? "big-star anim-star-pop" : "big-star dim";
      s.style.animationDelay = `${idx * 0.18}s`;
      if (idx < earnedStars) {
        setTimeout(() => SoundFX.star(), idx * 180 + 100);
      }
    });

    el.btnCompleteNext.classList.toggle("hidden", currentLevel.id >= 7);
    el.modalComplete.classList.remove("hidden");
  }

  /* ==================== STATISTIKA VA DIPLOM ==================== */
  function openStatsModal() {
    el.statsAvatar.textContent = state.avatar;
    el.statsName.textContent = state.playerName || "O‘quvchi";
    el.statsStars.textContent = `${getTotalStars()} / 21`;
    el.statsXp.textContent = `${state.xp} XP`;
    el.toggleTeacher.checked = state.teacherMode;

    el.statsSectionList.innerHTML = GAME_DATA.levels
      .map((lvl) => {
        const s = state.stars[lvl.id] || 0;
        const pct = Math.round((s / 3) * 100);
        return `
          <div class="sec-prog-row">
            <div class="sec-prog-head">
              <span>${lvl.code} bo‘lim: ${lvl.title}</span>
              <span>${pct}% (${s}/3 ⭐)</span>
            </div>
            <div class="sec-prog-bar">
              <div class="sec-prog-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    el.modalStats.classList.remove("hidden");
  }

  function openDiplomaModal(info) {
    const data = info || state.diploma;
    if (!data) return;
    el.diplomaTrophy.textContent = data.trophy || "🏆";
    el.diplomaStudentName.textContent = state.playerName || "Bilimdon O‘quvchi";
    el.diplomaRank.textContent = data.rank || '"To‘plamlar Akademigi"';
    el.diplomaGrade.textContent = data.gradeText || '"5" (A’lo)';
    el.diplomaPercent.textContent = `${data.percent}%`;
    el.diplomaDate.textContent = data.date || new Date().toLocaleDateString("uz-UZ");
    el.modalDiploma.classList.remove("hidden");
  }

  /* ==================== HODISALAR (EVENT LISTENERS) ==================== */
  // Avatar tanlash
  document.querySelectorAll(".avatar-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.click();
      document.querySelectorAll(".avatar-option").forEach((b) => {
        b.classList.remove("selected");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("selected");
      btn.setAttribute("aria-pressed", "true");
      state.avatar = btn.dataset.avatar;
    });
  });

  // Kirish formasi
  el.startForm.addEventListener("submit", (e) => {
    e.preventDefault();
    SoundFX.click();
    const name = el.inputName.value.trim();
    if (!name) {
      el.inputName.focus();
      return;
    }
    state.playerName = name;
    saveState();
    showScreen("map");
  });

  el.btnStartTeacher.addEventListener("click", () => {
    SoundFX.click();
    if (!state.playerName && el.inputName.value.trim()) {
      state.playerName = el.inputName.value.trim();
      saveState();
    }
    openStatsModal();
  });

  // Yuqori panel tugmalari
  el.btnHome.addEventListener("click", () => {
    SoundFX.click();
    showScreen("map");
  });

  el.btnSound.addEventListener("click", () => {
    SoundFX.toggleMute();
    syncHeader();
  });

  el.btnStats.addEventListener("click", () => {
    SoundFX.click();
    openStatsModal();
  });

  // Mini-dars va Yordam
  el.btnIntroStart.addEventListener("click", () => {
    SoundFX.click();
    el.modalIntro.classList.add("hidden");
    if (introStartsLevel) {
      introStartsLevel = false;
      loadCurrentRound();
    }
  });

  el.btnMiniLesson.addEventListener("click", () => {
    SoundFX.click();
    if (currentLevel) {
      openIntroModal(currentLevel, false);
    }
  });

  el.btnHint.addEventListener("click", () => {
    SoundFX.click();
    el.btnHint.classList.remove("anim-hint-pulse");
    if (typeof currentHintFn === "function") {
      currentHintFn();
    }
  });

  // Complete Modal tugmalari
  el.btnCompleteNext.addEventListener("click", () => {
    SoundFX.click();
    el.modalComplete.classList.add("hidden");
    if (currentLevel && currentLevel.id < 7) {
      startLevel(currentLevel.id + 1);
    }
  });

  el.btnCompleteReplay.addEventListener("click", () => {
    SoundFX.click();
    el.modalComplete.classList.add("hidden");
    if (currentLevel) startLevel(currentLevel.id, true);
  });

  el.btnCompleteMap.addEventListener("click", () => {
    SoundFX.click();
    el.modalComplete.classList.add("hidden");
    showScreen("map");
  });

  // O‘qituvchi rejimi
  el.toggleTeacher.addEventListener("change", (e) => {
    SoundFX.click();
    state.teacherMode = e.target.checked;
    saveState();
    syncHeader();
    if (!el.screenMap.classList.contains("hidden")) {
      renderWorldMap();
    }
  });

  // Reset
  el.btnReset.addEventListener("click", () => {
    SoundFX.click();
    const ok = confirm("Haqiqatan ham barcha natijalarni o‘chirib, yangidan boshlamoqchimisiz?");
    if (!ok) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    el.modalStats.classList.add("hidden");
    el.inputName.value = "";
    showScreen("start");
  });

  // Diplom chop etish
  el.btnPrintDiploma.addEventListener("click", () => {
    SoundFX.click();
    window.print();
  });

  // Modal yopish tugmalari
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.click();
      const id = btn.dataset.closeModal;
      document.getElementById(id)?.classList.add("hidden");
    });
  });

  window.addEventListener("resize", () => {
    if (!el.screenMap.classList.contains("hidden")) {
      drawMapPath();
    }
  });

  /* ==================== ILK ISHGA TUSHIRISH ==================== */
  function init() {
    if (state.playerName) {
      el.inputName.value = state.playerName;
      document.querySelectorAll(".avatar-option").forEach((b) => {
        const match = b.dataset.avatar === state.avatar;
        b.classList.toggle("selected", match);
        b.setAttribute("aria-pressed", String(match));
      });
    }
    syncHeader();
    showScreen("start");
  }

  init();
})();
