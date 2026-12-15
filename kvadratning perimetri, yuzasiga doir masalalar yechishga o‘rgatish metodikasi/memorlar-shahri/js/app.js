/* ==========================================================================
   app.js — "Me'morlar Shahri" asosiy o'yin mantiqi, diagnostika, localStorage va Diplom
   ========================================================================== */

(() => {
  const STORAGE_KEY = 'memorlar_shahri_state_v1';
  const LEVEL_ORDER = ['1.1', '1.2', '1.3', '2.1', '2.2', '2.3', '3.1', '3.2', '4.1'];

  // O'yin holati
  let state = {
    playerName: '',
    avatarId: 'girl',
    teacherMode: false,
    soundEnabled: true,
    stars: {}, // { '1.1': 3, ... }
    quizResult: null // { score, total, errorsByCategory }
  };

  // Joriy bosqich holati
  let currentStageId = null;
  let stageMistakes = 0;
  let currentHintText = '';

  // DOM elementlari
  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = { ...state, ...parsed };
      }
    } catch (e) {
      // localStorage bloklangan bo'lsa jim davom etamiz
    }
    SoundFX.setEnabled(state.soundEnabled);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getTotalStars() {
    return Object.values(state.stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
  }

  function isLevelUnlocked(levelId) {
    if (state.teacherMode) return true;
    const idx = LEVEL_ORDER.indexOf(levelId);
    if (idx <= 0) return true;
    const prevId = LEVEL_ORDER[idx - 1];
    return (state.stars[prevId] || 0) > 0;
  }

  function getAvatarSVG(id) {
    const found = GAME_DATA.AVATARS.find(a => a.id === id) || GAME_DATA.AVATARS[0];
    return found.svg;
  }

  /* ==================== EKRANLAR VA HEADER ==================== */
  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(screenId).classList.add('active');

    const header = $('app-header');
    if (screenId === 'screen-welcome') {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
      updateHeaderUI();
    }

    // Yordam tugmasi faqat bosqich ichida ko'rinadi
    $('btn-hint').classList.toggle('hidden', screenId !== 'screen-stage');
    hideFeedback();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderUI() {
    $('header-name').textContent = state.playerName || 'Yosh Me’mor';
    $('header-avatar').innerHTML = getAvatarSVG(state.avatarId);
    $('total-stars-count').textContent = getTotalStars();
    $('teacher-badge').classList.toggle('hidden', !state.teacherMode);
    $('btn-teacher').classList.toggle('active', state.teacherMode);
    $('icon-sound-on').classList.toggle('hidden', !state.soundEnabled);
    $('icon-sound-off').classList.toggle('hidden', state.soundEnabled);
    $('btn-sound').classList.toggle('active', state.soundEnabled);
  }

  function showFeedback(type, title, text) {
    const banner = $('feedback-banner');
    banner.className = `feedback-banner fb-${type}`;
    const icoName = type === 'success' ? 'check' : type === 'diag' ? 'warn' : 'cross';
    $('feedback-icon').innerHTML = GAME_DATA.icon(icoName, 'ico-md');
    $('feedback-title').textContent = title;
    $('feedback-text').textContent = text;
    banner.classList.remove('hidden');
  }

  function hideFeedback() {
    $('feedback-banner').classList.add('hidden');
  }

  function recordMistake() {
    stageMistakes++;
    if (stageMistakes >= 2) {
      $('btn-hint').classList.add('glow');
    }
  }

  function launchConfetti() {
    const layer = $('confetti-layer');
    layer.innerHTML = '';
    const colors = ['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444', '#FACC15'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${1.8 + Math.random() * 1.4}s`;
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      layer.appendChild(piece);
    }
    setTimeout(() => { layer.innerHTML = ''; }, 3600);
  }

  function completeStage(stageId, customMsg) {
    const earned = stageMistakes === 0 ? 3 : stageMistakes <= 2 ? 2 : 1;
    state.stars[stageId] = Math.max(state.stars[stageId] || 0, earned);
    saveState();
    updateHeaderUI();

    SoundFX.playFanfare();
    launchConfetti();

    $('complete-stars').innerHTML = GAME_DATA.starsHTML(earned, 3, 'ico-lg');
    $('complete-title').textContent = earned === 3 ? 'Ajoyib me’mor!' : 'Barakalla!';
    $('complete-desc').textContent = customMsg || `Siz ${stageId}-bosqichni muvaffaqiyatli yakunladingiz va ${earned} ta yulduz oldingiz!`;

    const nextIdx = LEVEL_ORDER.indexOf(stageId) + 1;
    const nextBtn = $('btn-complete-next');
    if (nextIdx < LEVEL_ORDER.length) {
      const nextId = LEVEL_ORDER[nextIdx];
      nextBtn.classList.remove('hidden');
      nextBtn.innerHTML = nextId === '4.1'
        ? `${GAME_DATA.icon('trophy', 'ico-sm')} Diplomni ochish →`
        : `Keyingi bosqich (${nextId}) →`;
      nextBtn.onclick = () => {
        $('modal-complete').classList.add('hidden');
        openStage(nextId);
      };
    } else {
      nextBtn.classList.add('hidden');
    }

    $('modal-complete').classList.remove('hidden');
  }

  /* ==================== 0-QADAM: KIRISH EKRANI ==================== */
  function initWelcome() {
    $('mascot-welcome').innerHTML = GAME_DATA.USTA_MEMOR_SVG;
    const selector = $('avatar-selector');
    selector.innerHTML = '';

    GAME_DATA.AVATARS.forEach(av => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `avatar-option ${state.avatarId === av.id ? 'selected' : ''}`;
      btn.innerHTML = `${av.svg}<span>${av.name}</span>`;
      btn.addEventListener('click', () => {
        SoundFX.playClick();
        state.avatarId = av.id;
        selector.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
      selector.appendChild(btn);
    });

    if (state.playerName) {
      $('input-player-name').value = state.playerName;
    }
    if (getTotalStars() > 0) {
      $('btn-reset-progress').classList.remove('hidden');
    }

    $('btn-start-game').addEventListener('click', () => {
      SoundFX.playSuccess();
      const val = $('input-player-name').value.trim();
      state.playerName = val || 'Yosh Me’mor';
      saveState();
      renderMap();
      showScreen('screen-map');
    });

    $('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Barcha yulduzlar va natijalarni tozalab, yangidan boshlaysizmi?')) {
        state.stars = {};
        state.quizResult = null;
        saveState();
        $('btn-reset-progress').classList.add('hidden');
        SoundFX.playClick();
      }
    });
  }

  /* ==================== SHAHAR XARITASI ==================== */
  function renderMap() {
    $('map-greeting').textContent = `Salom, ${state.playerName}! Qurilish zonasini tanlang va me’morlik mahoratingizni oshiring.`;
    const grid = $('zones-grid');
    grid.innerHTML = '';

    GAME_DATA.ZONES.forEach(zone => {
      const anyUnlocked = zone.levels.some(l => isLevelUnlocked(l.id));
      const card = document.createElement('div');
      card.className = `zone-card card-3d ${zone.theme} ${anyUnlocked ? '' : 'zone-locked'}`;

      const levelsHtml = zone.levels.map(lvl => {
        const unlocked = isLevelUnlocked(lvl.id);
        const st = state.stars[lvl.id] || 0;
        const starsStr = lvl.id === '4.1'
          ? (unlocked ? `${GAME_DATA.icon('trophy', 'ico-sm')} Tayyor` : `${GAME_DATA.icon('lock', 'ico-sm')} Qulflangan`)
          : st > 0 ? GAME_DATA.starsHTML(st, 3, 'ico-xs') : (unlocked ? `${GAME_DATA.icon('play', 'ico-xs')} Boshlash` : GAME_DATA.icon('lock', 'ico-xs'));
        return `
          <button class="level-row-btn ${st > 0 ? 'done' : ''}" data-level="${lvl.id}" ${unlocked ? '' : 'disabled'}>
            <span>${lvl.title}</span>
            <span class="level-stars">${starsStr}</span>
          </button>
        `;
      }).join('');

      card.innerHTML = `
        <div class="zone-card-head">
          <div class="zone-icon-wrap">${zone.icon}</div>
          <div class="zone-title-wrap">
            <div class="zone-meta-tag">${zone.tag}</div>
            <h3>${zone.title}</h3>
          </div>
        </div>
        <p class="zone-desc">${zone.desc}</p>
        <div class="zone-levels-list">${levelsHtml}</div>
      `;

      card.querySelectorAll('.level-row-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          openStage(btn.dataset.level);
        });
      });

      grid.appendChild(card);
    });
  }

  /* ==================== BOSQICHLARNI OCHISH ROUTERI ==================== */
  function setStageHeader(zoneTagText, tagClass, title, totalSubsteps, activeIdx, speaker, instruction, hint) {
    const tagEl = $('stage-zone-tag');
    tagEl.textContent = zoneTagText;
    tagEl.className = `zone-tag ${tagClass}`;
    $('stage-title').textContent = title;

    const dots = $('stage-substeps');
    dots.innerHTML = '';
    for (let i = 0; i < totalSubsteps; i++) {
      const d = document.createElement('span');
      d.className = `substep-dot ${i < activeIdx ? 'done' : i === activeIdx ? 'active' : ''}`;
      dots.appendChild(d);
    }

    $('stage-mascot-svg').innerHTML = speaker === 'robot' ? GAME_DATA.ROBOT_SVG : GAME_DATA.USTA_MEMOR_SVG;
    $('stage-speaker-name').textContent = speaker === 'robot' ? 'Shoshqaloq Robot' : 'Usta Me’mor';
    $('stage-instruction').textContent = instruction;
    currentHintText = hint || 'Formulalarni ko‘rish uchun yuqoridagi "Eslatma" tugmasini bosing.';
  }

  function openStage(stageId) {
    if (stageId === '4.1') {
      renderDiploma();
      showScreen('screen-diploma');
      return;
    }

    currentStageId = stageId;
    stageMistakes = 0;
    $('btn-hint').classList.remove('glow');
    showScreen('screen-stage');

    switch (stageId) {
      case '1.1': renderStage_1_1(0); break;
      case '1.2': renderStage_1_2(0); break;
      case '1.3': renderStage_1_3(0); break;
      case '2.1': renderStage_2_1(0); break;
      case '2.2': renderStage_2_2(); break;
      case '2.3': renderStage_2_3(0); break;
      case '3.1': renderStage_3_1(0); break;
      case '3.2': renderStage_3_2(); break;
    }
  }

  /* ========================================================================
     1.1-BOSQICH: "BOG'NI O'RA!" (Perimetr chizish — Tracing)
     ======================================================================== */
  function renderStage_1_1(subIdx) {
    const tasks = [
      { name: 'To‘g‘ri to‘rtburchak bog‘', cols: 5, rows: 3, unit: 'sm' },
      { name: 'Kvadrat bog‘', cols: 4, rows: 4, unit: 'sm' }
    ];
    const t = tasks[subIdx];
    hideFeedback();

    setStageHeader(
      '1-Zona • Perimetr', '', `1.1. Bog‘ni o‘ra! (${t.name})`, 2, subIdx, 'usta',
      `Bog‘ning 4 ta tashqi tomonini ketma-ket bosib (yoki barmoq bilan yurgizib) yog‘och panjara o‘rnating!`,
      'Shaklning 4 ta tashqi uzuq chiziqli tomonini birma-bir bosing.'
    );

    const content = $('stage-content');
    content.innerHTML = `
      <div class="workspace-card card-3d">
        <div class="svg-stage-box" id="tracing-container"></div>
        <div class="live-formula-bar live-formula-p" id="tracing-sum">
          Panjara uzunligi (P): 0 ${t.unit}
        </div>
        <div style="text-align:center; margin-top:16px;">
          <button id="btn-1-1-next" class="btn-3d btn-primary hidden">Keyingi bog‘ga o‘tish →</button>
        </div>
      </div>
    `;

    const parts = [];
    GridEngine.createTracingGrid($('tracing-container'), {
      cols: t.cols,
      rows: t.rows,
      unit: t.unit,
      onEdgeTraced(edge, count, total) {
        parts.push(edge.len);
        const sum = parts.reduce((a, b) => a + b, 0);
        $('tracing-sum').textContent = `P = ${parts.join(' + ')} = ${sum} ${t.unit}`;
        if (count === total) {
          SoundFX.playSuccess();
          showFeedback('success', 'Ajoyib!', `Barcha tomonlar panjara bilan o‘raldi! Perimetr P = ${sum} ${t.unit}.`);
          const nextBtn = $('btn-1-1-next');
          nextBtn.classList.remove('hidden');
          nextBtn.textContent = subIdx === 0 ? 'Kvadrat bog‘ni o‘rash →' : 'Bosqichni yakunlash ✓';
          nextBtn.onclick = () => {
            if (subIdx === 0) renderStage_1_1(1);
            else completeStage('1.1', 'Siz perimetr — shaklning barcha tomonlari yig‘indisi ekanligini amalda isbotladingiz!');
          };
        }
      }
    });
  }

  /* ========================================================================
     1.2-BOSQICH: "FORMULANI O'ZING KASHF ET!" (Formula Constructor)
     ======================================================================== */
  function renderStage_1_2(subIdx) {
    const tasks = [
      {
        prompt: '5 + 3 + 5 + 3 = 16 sm (To‘g‘ri to‘rtburchak)',
        question: 'Bo‘yi a va eni b bo‘lgan to‘rtburchak perimetrini qisqaroq qanday yozamiz?',
        template: ['P = (', { slot: 0 }, '+', { slot: 1 }, ') ×', { slot: 2 }],
        chips: ['a', 'b', '2', '4', 'sm²', 'S'],
        validate: (vals) => ((vals[0] === 'a' && vals[1] === 'b') || (vals[0] === 'b' && vals[1] === 'a')) && vals[2] === '2',
        hint: 'To‘rtburchakda a va b tomonlar 2 martadan takrorlanadi: P = (a + b) × 2.'
      },
      {
        prompt: '4 + 4 + 4 + 4 = 16 sm (Kvadrat)',
        question: 'Kvadratning 4 ta teng tomoni (a) bor. Uning perimetr formulasini yig‘ing!',
        template: ['P =', { slot: 0 }, '×', { slot: 1 }],
        chips: ['a', '4', '2', 'b', 'sm²'],
        validate: (vals) => (vals[0] === 'a' && vals[1] === '4') || (vals[0] === '4' && vals[1] === 'a'),
        hint: 'Kvadratning barcha 4 tomoni teng: P = a × 4.'
      }
    ];
    const t = tasks[subIdx];
    hideFeedback();

    setStageHeader(
      '1-Zona • Formulalar', '', '1.2. Formulani o‘zing kashf et!', 2, subIdx, 'usta',
      t.question + ' (Kartochkani bosing yoki katakka sudrab qo‘ying)',
      t.hint
    );

    const slotCount = t.template.filter(x => typeof x === 'object').length;
    const slotValues = Array(slotCount).fill(null);
    let selectedChip = null;

    const content = $('stage-content');
    content.innerHTML = `
      <div class="workspace-card card-3d">
        <div class="formula-prompt-box">${t.prompt}</div>
        <div class="formula-slots-row" id="formula-slots"></div>
        <div class="card-bank" id="formula-bank"></div>
        <div style="display:flex; justify-content:center; gap:12px; margin-top:22px;">
          <button id="btn-clear-formula" class="btn-3d btn-ghost">Tozalash</button>
          <button id="btn-check-formula" class="btn-3d btn-primary">Tekshirish ✓</button>
        </div>
      </div>
    `;

    function renderSlotsAndBank() {
      const slotsWrap = $('formula-slots');
      slotsWrap.innerHTML = '';
      t.template.forEach(item => {
        if (typeof item === 'string') {
          const sp = document.createElement('span');
          sp.textContent = item;
          slotsWrap.appendChild(sp);
        } else {
          const idx = item.slot;
          const sl = document.createElement('div');
          sl.className = `formula-slot ${slotValues[idx] ? 'filled' : ''} ${selectedChip && !slotValues[idx] ? 'target-active' : ''}`;
          sl.textContent = slotValues[idx] || '?';
          sl.dataset.slotIdx = idx;

          // Click-to-Place & Click-to-Remove
          sl.addEventListener('click', () => {
            if (selectedChip) {
              slotValues[idx] = selectedChip;
              selectedChip = null;
              SoundFX.playClick();
              renderSlotsAndBank();
            } else if (slotValues[idx]) {
              slotValues[idx] = null;
              SoundFX.playClick();
              renderSlotsAndBank();
            }
          });

          // Drag & Drop qabul qilish
          sl.addEventListener('dragover', e => e.preventDefault());
          sl.addEventListener('drop', e => {
            e.preventDefault();
            const val = e.dataTransfer.getData('text/plain');
            if (val) {
              slotValues[idx] = val;
              selectedChip = null;
              SoundFX.playClick();
              renderSlotsAndBank();
            }
          });

          slotsWrap.appendChild(sl);
        }
      });

      const bank = $('formula-bank');
      bank.innerHTML = '';
      t.chips.forEach(chip => {
        const used = slotValues.includes(chip);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `formula-chip ${selectedChip === chip ? 'selected' : ''} ${used ? 'used' : ''}`;
        btn.textContent = chip;
        btn.draggable = !used;

        btn.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/plain', chip);
        });

        btn.addEventListener('click', () => {
          SoundFX.playClick();
          // Agar bo'sh katak bo'lsa, birinchi bo'sh katakka darhol joylashtirish qulayligi
          const firstEmpty = slotValues.indexOf(null);
          if (selectedChip === chip && firstEmpty !== -1) {
            slotValues[firstEmpty] = chip;
            selectedChip = null;
          } else if (firstEmpty !== -1 && !selectedChip) {
            slotValues[firstEmpty] = chip;
          } else {
            selectedChip = selectedChip === chip ? null : chip;
          }
          renderSlotsAndBank();
        });

        bank.appendChild(btn);
      });
    }

    renderSlotsAndBank();

    $('btn-clear-formula').addEventListener('click', () => {
      slotValues.fill(null);
      selectedChip = null;
      hideFeedback();
      SoundFX.playClick();
      renderSlotsAndBank();
    });

    $('btn-check-formula').addEventListener('click', () => {
      if (slotValues.includes(null)) {
        SoundFX.playError();
        showFeedback('error', 'Kataklar to‘lmagan', 'Barcha bo‘sh kataklarga kerakli kartochkalarni joylashtiring!');
        return;
      }

      if (slotValues.includes('sm²')) {
        recordMistake();
        SoundFX.playError();
        showFeedback('diag', 'Diqqat! Birlik xatosi', 'sm² — bu yuza o‘lchov birligi, perimetr formulasida ishlatilmaydi!');
        return;
      }

      if (t.validate(slotValues)) {
        SoundFX.playSuccess();
        document.querySelectorAll('.formula-slot').forEach(s => s.classList.add('slot-correct', 'anim-bounce'));
        showFeedback('success', 'Ofarin! Formula kashf etildi!', subIdx === 0 ? 'P = (a + b) × 2 — to‘g‘ri to‘rtburchak perimetri!' : 'P = a × 4 — kvadrat perimetri!');
        setTimeout(() => {
          if (subIdx === 0) renderStage_1_2(1);
          else completeStage('1.2', 'Siz to‘g‘ri to‘rtburchak va kvadrat perimetri formulalarini mustaqil keltirib chiqardingiz!');
        }, 1200);
      } else {
        recordMistake();
        SoundFX.playError();
        document.querySelectorAll('.formula-slot').forEach(s => s.classList.add('slot-wrong', 'anim-shake'));
        showFeedback('error', 'Yana bir bor o‘ylab ko‘ring!', t.hint);
        setTimeout(() => renderSlotsAndBank(), 600);
      }
    });
  }

  /* ========================================================================
     1.3-BOSQICH: "TEZKOR HISOB" (Perimetrga doir 3 ta amaliy masala + Diagnostika)
     ======================================================================== */
  function renderStage_1_3(probIdx) {
    const p = GAME_DATA.STAGE_1_3_PROBLEMS[probIdx];
    hideFeedback();

    setStageHeader(
      '1-Zona • Amaliy masalalar', '', `1.3. Tezkor hisob (${probIdx + 1}/3)`, 3, probIdx, 'usta',
      'Masalani diqqat bilan o‘qing, perimetr qiymatini yozing va albatta to‘g‘ri o‘lchov birligini tanlang!',
      p.hint
    );

    let selectedUnit = null;
    const content = $('stage-content');
    content.innerHTML = `
      <div class="workspace-card card-3d workspace-split">
        <div class="svg-stage-box">
          ${GridEngine.renderDiagramSVG({ type: p.shape, a: p.a, b: p.b, unit: p.unit, highlight: 'perimeter' })}
        </div>
        <div>
          <p style="font-size:1.1rem; font-weight:700; margin-bottom:14px;">${p.text}</p>
          <label style="font-weight:700; display:block; margin-bottom:6px;">Javobingiz (P = ?):</label>
          <div class="answer-row">
            <input type="number" id="input-1-3-num" class="num-input" placeholder="Son" inputmode="numeric">
            <div class="unit-group" id="unit-1-3-group">
              ${p.unitOptions.map(u => `<button type="button" class="unit-btn" data-unit="${u}">${u}</button>`).join('')}
            </div>
          </div>
          <button id="btn-1-3-check" class="btn-3d btn-primary" style="margin-top:10px;">Tekshirish ✓</button>
        </div>
      </div>
    `;

    const unitBtns = content.querySelectorAll('.unit-btn');
    unitBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.playClick();
        selectedUnit = btn.dataset.unit;
        unitBtns.forEach(b => b.classList.remove('selected', 'diag-error'));
        btn.classList.add('selected');
      });
    });

    $('btn-1-3-check').addEventListener('click', () => {
      const val = Number($('input-1-3-num').value);
      if (!val) {
        SoundFX.playError();
        showFeedback('error', 'Son kiriting', 'Iltimos, avval javob sonini yozing.');
        return;
      }
      if (!selectedUnit) {
        SoundFX.playError();
        showFeedback('error', 'Birlikni tanlang', 'Har bir geometrik kattalikning o‘lchov birligi bo‘lishi shart!');
        return;
      }

      // MAXSUS DIAGNOSTIK XATO 1: sm² / m² tanlansa
      if (selectedUnit.includes('²')) {
        recordMistake();
        SoundFX.playError();
        const errBtn = content.querySelector(`.unit-btn[data-unit="${selectedUnit}"]`);
        if (errBtn) errBtn.classList.add('diag-error');
        showFeedback('diag', 'Diqqat! O‘lchov birligi xatosi', `Perimetr — bu uzunlik! U "${p.unit}" da o‘lchanadi, "${selectedUnit}" (kvadrat birlik) da emas!`);
        return;
      }

      // MAXSUS DIAGNOSTIK XATO 2: Yuzani (a * b) topib qo'ysa
      if (val === p.a * p.b && val !== p.answer) {
        recordMistake();
        SoundFX.playError();
        $('input-1-3-num').classList.add('anim-shake');
        showFeedback('diag', 'Diqqat! Perimetr va yuzani adashtirdingiz', `Siz a × b = ${val} qilib yuzani (S) topib qo‘ydingiz. Perimetr — tomonlar yig‘indisi!`);
        return;
      }

      // MAXSUS DIAGNOSTIK XATO 3: Faqat 2 tomonni qo'shsa (a + b)
      if (p.shape === 'rect' && val === p.a + p.b) {
        recordMistake();
        SoundFX.playError();
        showFeedback('diag', 'Faqat 2 tomon qo‘shildi!', `Siz ${p.a} + ${p.b} = ${val} qildingiz. To‘g‘ri to‘rtburchakning 4 ta tomoni bor, natijani 2 ga ko‘paytiring!`);
        return;
      }

      if (val === p.answer && selectedUnit === p.unit) {
        SoundFX.playSuccess();
        showFeedback('success', 'Ajoyib me’mor!', `To‘g‘ri javob: P = ${p.answer} ${p.unit}!`);
        setTimeout(() => {
          if (probIdx + 1 < GAME_DATA.STAGE_1_3_PROBLEMS.length) renderStage_1_3(probIdx + 1);
          else completeStage('1.3', '1-Zona muvaffaqiyatli yakunlandi! Endi 2-Zona — Katta qurilish maydoni ochildi!');
        }, 1100);
      } else {
        recordMistake();
        SoundFX.playError();
        showFeedback('error', 'Xatolik bor', selectedUnit !== p.unit
          ? `Masalada o‘lchov birligi "${p.unit}" berilgan!`
          : p.hint);
      }
    });
  }

  /* ========================================================================
     2.1-BOSQICH: "POLGA PLITKA TER!" (Yuza — Tiling)
     ======================================================================== */
  function renderStage_2_1(subIdx) {
    const rooms = [
      { name: 'To‘g‘ri to‘rtburchak xona (4×3)', cols: 4, rows: 3 },
      { name: 'Kvadrat xona (3×3)', cols: 3, rows: 3 }
    ];
    const r = rooms[subIdx];
    const total = r.cols * r.rows;
    hideFeedback();

    setStageHeader(
      '2-Zona • Yuza (S)', 'tag-s', `2.1. Polga plitka ter! (${r.name})`, 2, subIdx, 'usta',
      `Xona polini 1 sm² yashil plitkalar bilan to‘ldiring (kataklarni bosing yoki ustidan suring) va yuzani toping!`,
      `Har bir qatorda ${r.cols} tadan ${r.rows} ta qator bor: S = ${r.cols} × ${r.rows} = ${total} sm².`
    );

    const content = $('stage-content');
    content.innerHTML = `
      <div class="workspace-card card-3d">
        <div class="svg-stage-box" id="tiling-container"></div>
        <div class="live-formula-bar live-formula-s" id="tiling-counter">
          Terilgan plitkalar (Yuza): S = 0 sm²
        </div>
        <div style="display:flex; justify-content:center; gap:12px; margin-top:14px; flex-wrap:wrap;">
          <button id="btn-fill-fast" class="btn-3d btn-ghost btn-sm">${GAME_DATA.icon('bolt', 'ico-xs')} Qolganini tez terish</button>
          <button id="btn-2-1-next" class="btn-3d btn-success hidden">Keyingi xona →</button>
        </div>
      </div>
    `;

    const gridApi = GridEngine.createTilingGrid($('tiling-container'), {
      cols: r.cols,
      rows: r.rows,
      unit: 'sm²',
      onTileChange(count, max) {
        $('tiling-counter').textContent = `Terilgan plitkalar (Yuza): S = ${count} sm²` + (count === max ? `  (${r.cols} × ${r.rows} = ${max} sm²)` : '');
        if (count === max) {
          SoundFX.playSuccess();
          $('btn-fill-fast').classList.add('hidden');
          showFeedback('success', 'Barakalla!', `Xona to‘liq qoplandi! Yuza formulasi: S = ${r.cols === r.rows ? 'a × a' : 'a × b'} = ${r.cols} × ${r.rows} = ${max} sm².`);
          const nextBtn = $('btn-2-1-next');
          nextBtn.classList.remove('hidden');
          nextBtn.textContent = subIdx === 0 ? 'Kvadrat xonaga o‘tish →' : 'Bosqichni yakunlash ✓';
          nextBtn.onclick = () => {
            if (subIdx === 0) renderStage_2_1(1);
            else completeStage('2.1', 'Siz yuza (S) — shakl ichidagi birlik kvadratlar soni ekanligini o‘rgandingiz!');
          };
        }
      }
    });

    $('btn-fill-fast').addEventListener('click', () => {
      gridApi.fillAll();
    });
  }

  /* ========================================================================
     2.2-BOSQICH: "ME'MOR JADVALI" (Interaktiv jadval + Real-vaqt SVG chizma)
     ======================================================================== */
  function renderStage_2_2() {
    hideFeedback();
    setStageHeader(
      '2-Zona • Jadval va Teskari masalalar', 'tag-s', '2.2. Me’mor jadvali', 1, 0, 'usta',
      'Jadvaldagi bo‘sh kataklarni to‘ldiring! Har bir qatorni tanlaganingizda o‘ng tomondagi chizma real vaqtda o‘zgaradi.',
      '2-xona uchun: b = P : 2 − a. Kvadrat uchun: a = P : 4.'
    );

    const rows = GAME_DATA.STAGE_2_2_TABLE;
    let activeRowIdx = 0;

    const content = $('stage-content');
    content.innerHTML = `
      <div class="workspace-card card-3d workspace-split">
        <div>
          <table class="architect-table">
            <thead>
              <tr>
                <th>Shakl</th>
                <th>Bo‘yi (a)</th>
                <th>Eni (b)</th>
                <th class="text-p">Perimetr (P)</th>
                <th class="text-s">Yuza (S)</th>
              </tr>
            </thead>
            <tbody id="table-body-2-2"></tbody>
          </table>
          <div style="margin-top:16px; display:flex; gap:10px;">
            <button id="btn-2-2-check" class="btn-3d btn-primary">Jadvalni tekshirish ✓</button>
          </div>
        </div>
        <div class="svg-stage-box">
          <div id="live-table-svg-title" style="font-weight:800; margin-bottom:8px; color:#1D4ED8;"></div>
          <div id="live-table-svg"></div>
          <div id="live-table-formula" style="font-size:0.9rem; color:#475569; margin-top:8px; text-align:center;"></div>
        </div>
      </div>
    `;

    const tbody = $('table-body-2-2');
    rows.forEach((row, idx) => {
      const tr = document.createElement('tr');
      tr.dataset.rowIdx = idx;
      if (idx === 0) tr.classList.add('active-row');

      const cellHtml = (field, suffix) => {
        if (row.isSquare && field === 'b') return '—';
        if (row.given[field]) return `<strong>${row[field]} ${suffix}</strong>`;
        return `<input type="number" class="table-input" data-row="${idx}" data-field="${field}" placeholder="?" inputmode="numeric"> <small>${suffix}</small>`;
      };

      tr.innerHTML = `
        <td>${row.name}</td>
        <td>${cellHtml('a', row.unit)}</td>
        <td>${cellHtml('b', row.unit)}</td>
        <td>${cellHtml('p', row.unit)}</td>
        <td>${cellHtml('s', row.unit + '²')}</td>
      `;

      tr.addEventListener('click', () => {
        activeRowIdx = idx;
        tbody.querySelectorAll('tr').forEach(r => r.classList.remove('active-row'));
        tr.classList.add('active-row');
        updateLivePreview(idx);
      });
      tbody.appendChild(tr);
    });

    function getRowCurrentValues(idx) {
      const row = rows[idx];
      const getVal = (f) => {
        if (row.given[f]) return row[f];
        const inp = tbody.querySelector(`input[data-row="${idx}"][data-field="${f}"]`);
        return inp && inp.value ? Number(inp.value) : null;
      };
      const a = getVal('a');
      const b = row.isSquare ? a : getVal('b');
      return { a, b, p: getVal('p'), s: getVal('s') };
    }

    function updateLivePreview(idx) {
      const row = rows[idx];
      const cur = getRowCurrentValues(idx);
      $('live-table-svg-title').textContent = row.name;
      $('live-table-svg').innerHTML = GridEngine.renderDiagramSVG({
        type: row.isSquare ? 'square' : 'rect',
        a: cur.a || '?',
        b: cur.b || '?',
        unit: row.unit,
        highlight: 'area',
        extra: cur.p ? `P = ${cur.p} ${row.unit}` : ''
      });
      $('live-table-formula').textContent = row.isSquare
        ? 'Kvadrat: P = a × 4, S = a × a'
        : 'To‘rtburchak: P = (a + b) × 2, S = a × b';
    }

    tbody.querySelectorAll('.table-input').forEach(inp => {
      inp.addEventListener('input', () => {
        inp.classList.remove('ok', 'err');
        updateLivePreview(Number(inp.dataset.row));
      });
    });

    updateLivePreview(0);

    $('btn-2-2-check').addEventListener('click', () => {
      const inputs = tbody.querySelectorAll('.table-input');
      let allOk = true;
      let diagMsg = '';

      inputs.forEach(inp => {
        const rIdx = Number(inp.dataset.row);
        const field = inp.dataset.field;
        const expected = rows[rIdx][field];
        const val = Number(inp.value);

        if (val === expected) {
          inp.classList.remove('err');
          inp.classList.add('ok');
        } else {
          allOk = false;
          inp.classList.remove('ok');
          inp.classList.add('err', 'anim-shake');
          if (rIdx === 1 && field === 'b' && val === 11) {
            diagMsg = '2-xonada 16 − 5 = 11 qilib qo‘ydingiz! Avval perimetrni 2 ga bo‘ling: 16 : 2 = 8, so‘ng 8 − 5 = 3 m!';
          } else if (!diagMsg) {
            diagMsg = rows[rIdx].hint;
          }
        }
      });

      if (allOk) {
        SoundFX.playSuccess();
        showFeedback('success', 'Jadval mukammal to‘ldirildi!', 'Siz ham to‘g‘ri, ham teskari masalalarni chizma bilan a’lo yechdingiz!');
        setTimeout(() => completeStage('2.2', 'Me’mor jadvali 100% to‘g‘ri bajarildi!'), 1100);
      } else {
        recordMistake();
        SoundFX.playError();
        showFeedback('diag', 'Qizil kataklarni tekshiring', diagMsg);
      }
    });
  }

  /* ========================================================================
     2.3-BOSQICH: "MURAKKAB CHIZMA" (Taqqoslash va Tarkibli L-shakl)
     ======================================================================== */
  function renderStage_2_3(subIdx) {
    hideFeedback();
    if (subIdx === 0) {
      setStageHeader(
        '2-Zona • Murakkab chizma', 'tag-s', '2.3.1. Perimetri bir xil, yuzasi har xil!', 2, 0, 'usta',
        'Ikkala to‘rda ham PERIMETRI 16 sm bo‘lgan, lekin YUZASI HAR XIL 2 ta shakl (masalan, 4×4 kvadrat va 6×2 to‘rtburchak) yasang!',
        'P = 16 sm bo‘lishi uchun bo‘yi + eni = 8 sm bo‘lishi kerak: 4+4=8 (kvadrat) va 6+2=8 (to‘rtburchak).'
      );

      let s1 = { w: 2, h: 2, p: 8, s: 4 };
      let s2 = { w: 2, h: 2, p: 8, s: 4 };

      const content = $('stage-content');
      content.innerHTML = `
        <div class="workspace-card card-3d">
          <div class="workspace-split">
            <div class="svg-stage-box">
              <strong>1-shakl (Masalan: 4×4 kvadrat)</strong>
              <div id="builder-grid-1" style="margin:8px 0;"></div>
              <div id="builder-stat-1" class="live-formula-bar live-formula-p">P = 8 sm | S = 4 sm²</div>
            </div>
            <div class="svg-stage-box">
              <strong>2-shakl (Masalan: 6×2 to‘rtburchak)</strong>
              <div id="builder-grid-2" style="margin:8px 0;"></div>
              <div id="builder-stat-2" class="live-formula-bar live-formula-s">P = 8 sm | S = 4 sm²</div>
            </div>
          </div>
          <div style="text-align:center; margin-top:16px;">
            <button id="btn-2-3-1-check" class="btn-3d btn-primary">Shakllarni taqqoslash ✓</button>
          </div>
        </div>
      `;

      GridEngine.createRectBuilderGrid($('builder-grid-1'), {
        maxCols: 7, maxRows: 5, initW: 3, initH: 2, color: '#10B981',
        onChange(st) {
          s1 = st;
          $('builder-stat-1').textContent = `O‘lcham: ${st.w}×${st.h} | P = ${st.p} sm | S = ${st.s} sm²`;
        }
      });

      GridEngine.createRectBuilderGrid($('builder-grid-2'), {
        maxCols: 7, maxRows: 5, initW: 2, initH: 3, color: '#8B5CF6',
        onChange(st) {
          s2 = st;
          $('builder-stat-2').textContent = `O‘lcham: ${st.w}×${st.h} | P = ${st.p} sm | S = ${st.s} sm²`;
        }
      });

      $('btn-2-3-1-check').addEventListener('click', () => {
        if (s1.p === 16 && s2.p === 16 && s1.s !== s2.s) {
          SoundFX.playSuccess();
          showFeedback('success', 'Ajoyib kashfiyot!', `Ikkalasining ham perimetri 16 sm, lekin yuzalari har xil: ${s1.s} sm² va ${s2.s} sm²!`);
          setTimeout(() => renderStage_2_3(1), 1400);
        } else {
          recordMistake();
          SoundFX.playError();
          if (s1.p !== 16 || s2.p !== 16) {
            showFeedback('error', 'Perimetr 16 sm bo‘lishi kerak', `Hozir: 1-shakl P = ${s1.p} sm, 2-shakl P = ${s2.p} sm. Bo‘yi + eni = 8 sm qilib tanlang!`);
          } else {
            showFeedback('diag', 'Yuzalari bir xil bo‘lib qoldi!', 'Perimetri 16 sm, lekin shakli va yuzasi har xil bo‘lsin (masalan 4×4 va 6×2).');
          }
        }
      });
    } else {
      // Substep 2: Tarkibli L-shakl
      setStageHeader(
        '2-Zona • Tarkibli shakl', 'tag-s', '2.3.2. "L" shaklidagi xona yuzasi', 2, 1, 'usta',
        'Avval "L" shaklidagi xonani chiziq bilan 2 ta to‘g‘ri to‘rtburchakka ajrating, so‘ng S₁, S₂ va umumiy yuzani (S) toping!',
        'Gorizontal bo‘lsangiz: S₁ = 3×2 = 6 sm², S₂ = 6×3 = 18 sm², Jami S = 24 sm². Vertikal bo‘lsangiz: S₁ = 3×5 = 15 sm², S₂ = 3×3 = 9 sm², Jami S = 24 sm².'
      );

      let splitMode = 'none';
      const content = $('stage-content');
      content.innerHTML = `
        <div class="workspace-card card-3d workspace-split">
          <div class="svg-stage-box">
            <div id="lshape-grid"></div>
            <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap; justify-content:center;">
              <button id="btn-split-h" class="btn-3d btn-ghost btn-sm">${GAME_DATA.icon('scissors', 'ico-xs')} Gorizontal bo‘lish</button>
              <button id="btn-split-v" class="btn-3d btn-ghost btn-sm">${GAME_DATA.icon('scissors', 'ico-xs')} Vertikal bo‘lish</button>
            </div>
          </div>
          <div>
            <p style="font-weight:700; margin-bottom:12px;">Xonani 2 qismga ajrating va har bir qism yuzasini hisoblang:</p>
            <div id="lshape-inputs" class="hidden">
              <div class="answer-row">
                <label style="width:90px; font-weight:800; color:#047857;">S₁ =</label>
                <input type="number" id="inp-s1" class="num-input" placeholder="?"> <strong>sm²</strong>
              </div>
              <div class="answer-row">
                <label style="width:90px; font-weight:800; color:#6D28D9;">S₂ =</label>
                <input type="number" id="inp-s2" class="num-input" placeholder="?"> <strong>sm²</strong>
              </div>
              <div class="answer-row">
                <label style="width:90px; font-weight:800; color:#0F172A;">Jami S =</label>
                <input type="number" id="inp-stotal" class="num-input" placeholder="?"> <strong>sm²</strong>
              </div>
              <button id="btn-2-3-2-check" class="btn-3d btn-success" style="margin-top:8px;">Tekshirish ✓</button>
            </div>
            <p id="lshape-wait-msg" style="color:#64748B;">👆 Avval chap tomondan bo‘lish usulini tanlang.</p>
          </div>
        </div>
      `;

      const applySplit = (mode) => {
        splitMode = mode;
        SoundFX.playClick();
        GridEngine.createLShapeGrid($('lshape-grid'), { splitMode });
        $('lshape-inputs').classList.remove('hidden');
        $('lshape-wait-msg').classList.add('hidden');
      };

      GridEngine.createLShapeGrid($('lshape-grid'), { splitMode: 'none', onSplitClick: applySplit });
      $('btn-split-h').addEventListener('click', () => applySplit('horizontal'));
      $('btn-split-v').addEventListener('click', () => applySplit('vertical'));

      $('btn-2-3-2-check').addEventListener('click', () => {
        const v1 = Number($('inp-s1').value);
        const v2 = Number($('inp-s2').value);
        const vt = Number($('inp-stotal').value);
        const exp1 = splitMode === 'horizontal' ? 6 : 15;
        const exp2 = splitMode === 'horizontal' ? 18 : 9;

        if (v1 === exp1 && v2 === exp2 && vt === 24) {
          SoundFX.playSuccess();
          showFeedback('success', 'Dahosiz!', `S₁ = ${exp1} sm², S₂ = ${exp2} sm², Umumiy yuza S = ${exp1} + ${exp2} = 24 sm²!`);
          setTimeout(() => completeStage('2.3', '2-Zona yakunlandi! Endi 3-Zona — Xatolar detektivi ochildi!'), 1200);
        } else {
          recordMistake();
          SoundFX.playError();
          showFeedback('error', 'Hisobni qayta tekshiring', `Yashil qism S₁ = ${splitMode === 'horizontal' ? '3 × 2' : '3 × 5'}, binafsha qism S₂ = ${splitMode === 'horizontal' ? '6 × 3' : '3 × 3'}, jami S = S₁ + S₂.`);
        }
      });
    }
  }

  /* ========================================================================
     3.1-BOSQICH: "XATONI TOP VA TUZAT!" (4 ta tipik xato ssenariysi)
     ======================================================================== */
  function renderStage_3_1(bugIdx) {
    const bug = GAME_DATA.STAGE_3_1_BUGS[bugIdx];
    hideFeedback();

    setStageHeader(
      '3-Zona • Xatolar detektivi', 'tag-c', `3.1. ${bug.title}`, 4, bugIdx, 'robot',
      bug.bugPrompt,
      'Robotning yechimidagi xato belgi, son yoki o‘lchov birligini lupa bilan bosing.'
    );

    const content = $('stage-content');
    content.innerHTML = `
      <div class="workspace-card card-3d workspace-split">
        <div class="svg-stage-box">
          ${GridEngine.renderDiagramSVG(bug.diagram)}
        </div>
        <div>
          <p style="font-weight:700; margin-bottom:10px;">${bug.problem}</p>
          <div class="detective-card">
            <div style="font-size:0.85rem; font-weight:800; color:#B45309;">${GAME_DATA.icon('detective', 'ico-sm')} Shoshqaloq Robotning yechimi (xato qismini bosing):</div>
            <div class="robot-solution-tokens" id="bug-tokens">
              ${bug.tokens.map((tk, i) => `<button type="button" class="sol-token" data-idx="${i}">${tk}</button>`).join('')}
            </div>
          </div>
          <div id="fix-area" class="hidden">
            <p style="font-weight:700; color:#166534; margin-bottom:8px;">${bug.fixPrompt}</p>
            <div class="fix-options-grid" id="fix-options"></div>
          </div>
        </div>
      </div>
    `;

    const tokenBtns = content.querySelectorAll('.sol-token');
    let bugFound = false;

    tokenBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (bugFound) return;
        const idx = Number(btn.dataset.idx);
        if (idx === bug.bugIndex) {
          bugFound = true;
          SoundFX.playSuccess();
          btn.classList.add('found-bug');
          $('fix-area').classList.remove('hidden');
          showFeedback('success', 'Xato topildi! 🔍', 'Endi quyidan to‘g‘ri tuzatishni tanlang.');

          const optsWrap = $('fix-options');
          optsWrap.innerHTML = '';
          bug.fixOptions.forEach(opt => {
            const ob = document.createElement('button');
            ob.type = 'button';
            ob.className = 'option-btn';
            ob.textContent = opt.label;
            ob.addEventListener('click', () => {
              if (opt.correct) {
                SoundFX.playSuccess();
                ob.classList.add('opt-correct', 'anim-bounce');
                optsWrap.querySelectorAll('button').forEach(b => b.disabled = true);
                showFeedback('success', 'Tuzatildi! ✅', `To‘g‘ri yechim: ${bug.fixedDisplay}`);
                setTimeout(() => {
                  if (bugIdx + 1 < GAME_DATA.STAGE_3_1_BUGS.length) renderStage_3_1(bugIdx + 1);
                  else completeStage('3.1', 'Siz barcha 4 ta tipik xatoni topib tuzatdingiz! Endi Yakuniy Sinovga tayyorsiz!');
                }, 1300);
              } else {
                recordMistake();
                SoundFX.playError();
                ob.classList.add('opt-wrong', 'anim-shake');
                showFeedback('diag', 'Bu to‘g‘ri emas', opt.reason || 'Qayta o‘ylab ko‘ring!');
              }
            });
            optsWrap.appendChild(ob);
          });
        } else {
          recordMistake();
          SoundFX.playError();
          btn.classList.add('anim-shake');
          setTimeout(() => btn.classList.remove('anim-shake'), 450);
          showFeedback('error', 'Bu yerda xato yo‘q', 'Boshqa qismiga diqqat bilan qarang!');
        }
      });
    });
  }

  /* ========================================================================
     3.2-BOSQICH: "YAKUNIY DIAGNOSTIK SINOV" (10 ta vizual savol + Xatolar hisoboti)
     ======================================================================== */
  function renderStage_3_2() {
    const questions = GAME_DATA.QUIZ_QUESTIONS;
    let qIdx = 0;
    let score = 0;
    const errorsByCategory = {};

    function renderQuestion() {
      hideFeedback();
      const q = questions[qIdx];
      setStageHeader(
        '3-Zona • Yakuniy sinov', 'tag-c', `3.2. Diagnostik sinov (${qIdx + 1}/${questions.length})`, questions.length, qIdx, 'usta',
        'Diqqat bilan hisoblang va eng to‘g‘ri javobni belgilang!',
        'Chizmadagi o‘lchamlarga va so‘ralayotgan kattalikka (P yoki S) e’tibor bering.'
      );

      const pct = Math.round((qIdx / questions.length) * 100);
      const content = $('stage-content');
      content.innerHTML = `
        <div class="workspace-card card-3d">
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
          <div class="workspace-split">
            <div class="svg-stage-box">
              ${GridEngine.renderDiagramSVG(q.diagram)}
            </div>
            <div>
              <p style="font-size:1.12rem; font-weight:700; margin-bottom:14px;">${qIdx + 1}. ${q.text}</p>
              <div class="fix-options-grid" style="grid-template-columns:1fr;" id="quiz-opts"></div>
            </div>
          </div>
        </div>
      `;

      const optsWrap = $('quiz-opts');
      q.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.textContent = `${['A', 'B', 'C', 'D'][i]}) ${optText}`;
        btn.addEventListener('click', () => {
          optsWrap.querySelectorAll('button').forEach(b => b.disabled = true);
          if (i === q.correctIndex) {
            score++;
            SoundFX.playSuccess();
            btn.classList.add('opt-correct', 'anim-bounce');
            showFeedback('success', 'To‘g‘ri!', 'Barakalla, keyingi savolga o‘tamiz.');
          } else {
            errorsByCategory[q.category] = (errorsByCategory[q.category] || 0) + 1;
            SoundFX.playError();
            btn.classList.add('opt-wrong', 'anim-shake');
            optsWrap.children[q.correctIndex].classList.add('opt-correct');
            showFeedback('error', 'Noto‘g‘ri', `To‘g‘ri javob: ${q.options[q.correctIndex]}`);
          }
          setTimeout(() => {
            qIdx++;
            if (qIdx < questions.length) renderQuestion();
            else renderQuizReport();
          }, 1150);
        });
        optsWrap.appendChild(btn);
      });
    }

    function renderQuizReport() {
      hideFeedback();
      const pct = Math.round((score / questions.length) * 100);
      let gradeText = 'Qayta mashq qilamiz — Yosh Me’mor';
      let stars = 1;
      if (pct >= 90) { gradeText = `"5" A’lo — ${GAME_DATA.icon('medal', 'ico-sm ico-gold')} Oltin Me’mor`; stars = 3; }
      else if (pct >= 70) { gradeText = `"4" Yaxshi — ${GAME_DATA.icon('medal', 'ico-sm ico-silver')} Kumush Me’mor`; stars = 2; }
      else if (pct >= 50) { gradeText = `"3" Qoniqarli — ${GAME_DATA.icon('medal', 'ico-sm ico-bronze')} Bronza Me’mor`; stars = 1; }

      state.quizResult = { score, total: questions.length, pct, gradeText, errorsByCategory };
      state.stars['3.2'] = Math.max(state.stars['3.2'] || 0, stars);
      saveState();
      updateHeaderUI();
      SoundFX.playFanfare();
      launchConfetti();

      setStageHeader(
        '3-Zona • Xatolar tahlili', 'tag-c', 'Diagnostik sinov natijasi', 1, 1, 'usta',
        `Tabriklayman, ${state.playerName}! Siz ${questions.length} ta savoldan ${score} tasiga to‘g‘ri javob berdingiz (${pct}%).`,
        ''
      );

      const errEntries = Object.entries(errorsByCategory);
      let reportHtml = '';
      if (errEntries.length === 0) {
        reportHtml = `<div class="error-stat-card zero-err"><strong>${GAME_DATA.icon('check', 'ico-sm')} Birorta ham xato qilmadingiz!</strong><span>Barcha mavzularni mukammal o‘zlashtirgansiz!</span></div>`;
      } else {
        reportHtml = errEntries.map(([catKey, cnt]) => {
          const cat = GAME_DATA.ERROR_CATEGORIES[catKey] || { label: catKey, practiceStage: '1.1' };
          return `
            <div class="error-stat-card">
              <strong>${GAME_DATA.icon('warn', 'ico-sm')} ${cat.label}</strong>
              <span>Xatolar soni: <b>${cnt} ta</b></span>
              <button class="btn-3d btn-ghost btn-sm btn-practice-jump" data-stage="${cat.practiceStage}">Qayta mashq qilish (${cat.practiceStage}) →</button>
            </div>
          `;
        }).join('');
      }

      const content = $('stage-content');
      content.innerHTML = `
        <div class="workspace-card card-3d" style="text-align:center;">
          <div style="margin-bottom:8px;">${GAME_DATA.starsHTML(stars, 3, 'ico-lg')}</div>
          <h2 style="font-size:1.7rem;">Natija: ${score} / ${questions.length} (${pct}%)</h2>
          <div class="diploma-rank-badge" style="margin-top:10px;">${gradeText}</div>
          <h3 style="text-align:left; margin-top:16px;">Xatolar tahlili paneli:</h3>
          <div class="report-grid" style="text-align:left;">${reportHtml}</div>
          <div style="display:flex; justify-content:center; gap:12px; margin-top:20px; flex-wrap:wrap;">
            <button id="btn-retry-quiz" class="btn-3d btn-ghost">Testni qayta topshirish</button>
            <button id="btn-open-diploma" class="btn-3d btn-amber btn-lg">${GAME_DATA.icon('trophy', 'ico-md')} Bosh Me’mor Diplomini olish</button>
          </div>
        </div>
      `;

      content.querySelectorAll('.btn-practice-jump').forEach(btn => {
        btn.addEventListener('click', () => openStage(btn.dataset.stage));
      });
      $('btn-retry-quiz').addEventListener('click', () => renderStage_3_2());
      $('btn-open-diploma').addEventListener('click', () => openStage('4.1'));
    }

    renderQuestion();
  }

  /* ========================================================================
     4-ZONA: "BOSH ME'MOR DIPLOMI" (Chop etiladigan Diplom)
     ======================================================================== */
  function renderDiploma() {
    $('diploma-student-name').textContent = state.playerName || 'Yosh Me’mor';
    $('diploma-avatar').innerHTML = getAvatarSVG(state.avatarId);

    const totalStars = getTotalStars();
    const z1 = (state.stars['1.1'] || 0) + (state.stars['1.2'] || 0) + (state.stars['1.3'] || 0);
    const z2 = (state.stars['2.1'] || 0) + (state.stars['2.2'] || 0) + (state.stars['2.3'] || 0);
    const quizScore = state.quizResult ? `${state.quizResult.score}/${state.quizResult.total} (${state.quizResult.pct}%)` : 'Topshirilmagan';

    let rank = `${GAME_DATA.icon('medal', 'ico-sm ico-bronze')} BRONZA ME’MOR`;
    if (state.quizResult && state.quizResult.pct >= 90) rank = `${GAME_DATA.icon('medal', 'ico-sm ico-gold')} OLTIN ME’MOR ("5" A’lo)`;
    else if (state.quizResult && state.quizResult.pct >= 70) rank = `${GAME_DATA.icon('medal', 'ico-sm ico-silver')} KUMUSH ME’MOR ("4" Yaxshi)`;
    else if (totalStars >= 18) rank = `${GAME_DATA.icon('medal', 'ico-sm ico-gold')} OLTIN ME’MOR`;

    $('diploma-rank-badge').innerHTML = rank;
    $('diploma-stats-grid').innerHTML = `
      <div class="diploma-stat-box"><div class="stat-val">${GAME_DATA.icon('star', 'ico-sm')} ${totalStars} / 24</div><div class="stat-lbl">Jami yulduzlar</div></div>
      <div class="diploma-stat-box"><div class="stat-val">${z1} / 9 ${GAME_DATA.icon('star', 'ico-xs')}</div><div class="stat-lbl">1-Zona: Perimetr</div></div>
      <div class="diploma-stat-box"><div class="stat-val">${z2} / 9 ${GAME_DATA.icon('star', 'ico-xs')}</div><div class="stat-lbl">2-Zona: Yuza va Jadval</div></div>
      <div class="diploma-stat-box"><div class="stat-val">${quizScore}</div><div class="stat-lbl">Diagnostik sinov</div></div>
    `;

    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    $('diploma-date-val').textContent = `${dd}.${mm}.${yyyy}`;
  }

  /* ==================== GLOBAL TUGMALAR VA MODALLAR ==================== */
  function bindGlobalEvents() {
    $('btn-home').addEventListener('click', () => {
      SoundFX.playClick();
      renderMap();
      showScreen('screen-map');
    });

    $('btn-back-map').addEventListener('click', () => {
      SoundFX.playClick();
      renderMap();
      showScreen('screen-map');
    });

    $('btn-diploma-back').addEventListener('click', () => {
      SoundFX.playClick();
      renderMap();
      showScreen('screen-map');
    });

    $('btn-print-diploma').addEventListener('click', () => {
      SoundFX.playClick();
      window.print();
    });

    $('btn-ruler').addEventListener('click', () => {
      SoundFX.playClick();
      $('modal-ruler').classList.remove('hidden');
    });

    $('btn-hint').addEventListener('click', () => {
      SoundFX.playClick();
      $('btn-hint').classList.remove('glow');
      showFeedback('diag', '💡 Usta Me’mor maslahati', currentHintText);
    });

    $('btn-sound').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      SoundFX.setEnabled(state.soundEnabled);
      saveState();
      updateHeaderUI();
      if (state.soundEnabled) SoundFX.playClick();
    });

    $('btn-teacher').addEventListener('click', () => {
      SoundFX.playClick();
      state.teacherMode = !state.teacherMode;
      saveState();
      updateHeaderUI();
      if ($('screen-map').classList.contains('active')) {
        renderMap();
      }
    });

    $('btn-complete-map').addEventListener('click', () => {
      $('modal-complete').classList.add('hidden');
      renderMap();
      showScreen('screen-map');
    });

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        $(btn.dataset.closeModal).classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-overlay').forEach(ov => {
      ov.addEventListener('click', (e) => {
        if (e.target === ov) ov.classList.add('hidden');
      });
    });
  }

  /* ==================== ISHGA TUSHIRISH ==================== */
  loadState();
  initWelcome();
  bindGlobalEvents();
})();
