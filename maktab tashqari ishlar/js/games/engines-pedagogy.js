window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.EnginesPedagogy = (function () {
  const State = window.FaolMaktab.State;

  function renderBudgetGame(container, game, onComplete) {
    container.innerHTML = `
      <div class="task-context">
        <strong>Vazifa:</strong> “Maktab festivali” uchun ajratilgan 100% resursni 4 ta yo‘nalishga muvozanatli taqsimlang.
        Har bir yo‘nalish kamida 15% olishi, jami esa aynan <strong>100%</strong> bo‘lishi shart.
      </div>
      <div class="budget-row">
        <span><i class="fa-solid fa-masks-theater"></i> Dastur va ijodiy chiqishlar</span>
        <input type="range" min="0" max="60" step="5" value="25" id="b1">
        <strong id="b1Val">25%</strong>
      </div>
      <div class="budget-row">
        <span><i class="fa-solid fa-shield-halved"></i> Xavfsizlik va tibbiy tayyorgarlik</span>
        <input type="range" min="0" max="60" step="5" value="25" id="b2">
        <strong id="b2Val">25%</strong>
      </div>
      <div class="budget-row">
        <span><i class="fa-solid fa-award"></i> Rag‘batlantirish va sertifikatlar</span>
        <input type="range" min="0" max="60" step="5" value="25" id="b3">
        <strong id="b3Val">25%</strong>
      </div>
      <div class="budget-row">
        <span><i class="fa-solid fa-volume-high"></i> Texnik ta’minot va bezak</span>
        <input type="range" min="0" max="60" step="5" value="25" id="b4">
        <strong id="b4Val">25%</strong>
      </div>
      <p style="margin: 12px 0;">Jami taqsimot: <strong id="bTotal">100%</strong></p>
      <button class="btn btn-primary btn-block" id="checkBudgetBtn">
        <i class="fa-solid fa-scale-balanced"></i> Balansni tasdiqlash
      </button>
      <div id="budgetFb"></div>
    `;

    const sliders = ['b1', 'b2', 'b3', 'b4'].map((id) => container.querySelector('#' + id));
    const totalEl = container.querySelector('#bTotal');

    function updateLabels() {
      let sum = 0;
      sliders.forEach((s) => {
        const val = Number(s.value);
        sum += val;
        container.querySelector('#' + s.id + 'Val').textContent = val + '%';
      });
      totalEl.textContent = sum + '%';
      totalEl.className = sum === 100 ? 'text-emerald' : 'text-danger';
      return sum;
    }

    sliders.forEach((s) => s.addEventListener('input', updateLabels));

    container.querySelector('#checkBudgetBtn').addEventListener('click', () => {
      const vals = sliders.map((s) => Number(s.value));
      const sum = vals.reduce((a, b) => a + b, 0);
      const fb = container.querySelector('#budgetFb');

      if (sum !== 100) {
        fb.innerHTML = `<div class="feedback-box error">Jami foiz aynan 100% bo‘lishi kerak (hozir: ${sum}%).</div>`;
        return;
      }
      if (vals.some((v) => v < 15)) {
        fb.innerHTML = `<div class="feedback-box error">Hech bir muhim yo‘nalish 15% dan kam bo‘lmasligi kerak (ayniqsa xavfsizlik!).</div>`;
        return;
      }
      const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} — optimal balans tuzildi`);
      fb.innerHTML = `<div class="feedback-box success"><strong>A’lo boshqaruv!</strong> Resurslar barcha muhim yo‘nalishlarga muvozanatli taqsimlandi. (+${xp} XP)</div>`;
      container.querySelector('#checkBudgetBtn').disabled = true;
      onComplete();
    });
  }

  function renderScheduleGame(container, game, onComplete) {
    const items = [
      { id: 's1', name: 'Robototexnika (7–9-sinf)', idealDay: 'Dushanba' },
      { id: 's2', name: 'Yosh kitobxonlar (6–8-sinf)', idealDay: 'Chorshanba' },
      { id: 's3', name: 'Voleybol musobaqasi (9-sinf)', idealDay: 'Juma' },
      { id: 's4', name: 'Eko-bog‘ hashar soati (Barcha)', idealDay: 'Shanba' }
    ];
    const days = ['Dushanba', 'Chorshanba', 'Juma', 'Shanba'];

    container.innerHTML = `
      <div class="task-context">
        Haftalik yuklamani teng taqsimlash uchun har bir to‘garak va tadbirni alohida kunga joylashtiring (hech bir kunda ikkita tadbir to‘qnashmasin, ekologik hashar dam olish/hafta oxiri kuniga qo‘yilsin).
      </div>
      <div class="stack-form">
        ${items.map((it, idx) => `
          <div class="student-row">
            <strong>${it.name}</strong>
            <select class="sched-select" data-idx="${idx}">
              <option value="">-- Kunni tanlang --</option>
              ${days.map((d) => `<option value="${d}">${d}</option>`).join('')}
            </select>
          </div>
        `).join('')}
        <button class="btn btn-primary btn-block" id="checkSchedBtn">
          <i class="fa-solid fa-calendar-check"></i> Jadvalni tekshirish
        </button>
        <div id="schedFb"></div>
      </div>
    `;

    container.querySelector('#checkSchedBtn').addEventListener('click', () => {
      const selects = Array.from(container.querySelectorAll('.sched-select'));
      const chosen = selects.map((s) => s.value);
      const fb = container.querySelector('#schedFb');

      if (chosen.some((v) => !v)) {
        fb.innerHTML = `<div class="feedback-box error">Barcha mashg‘ulotlarga kun belgilang.</div>`;
        return;
      }
      if (new Set(chosen).size < items.length) {
        fb.innerHTML = `<div class="feedback-box error">Bir kunga ikkita tadbir to‘g‘ri kelib qoldi! Yuklamani turli kunlarga taqsimlang.</div>`;
        return;
      }
      if (chosen[3] !== 'Shanba') {
        fb.innerHTML = `<div class="feedback-box error">Ekologik hashar soati hafta oxirida (Shanba) o‘tkazilishi maqsadga muvofiq.</div>`;
        return;
      }

      const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} — to‘qnashuvsiz jadval tuzildi`);
      fb.innerHTML = `<div class="feedback-box success"><strong>Mukammal jadval!</strong> Barcha mashg‘ulotlar to‘qnashuvsiz va gigiyenik talablarga mos joylashtirildi. (+${xp} XP)</div>`;
      container.querySelector('#checkSchedBtn').disabled = true;
      onComplete();
    });
  }

  function renderSafetyInspectorGame(container, game, onComplete) {
    const checks = [
      { id: 'c1', label: 'Ota-onalarning yozma roziligi olingan', required: true },
      { id: 'c2', label: 'Birinchi yordam tibbiy aptechkasi tayyorlangan', required: true },
      { id: 'c3', label: 'Favqulodda chiqish eshiklari qulflab qo‘yilgan', required: false },
      { id: 'c4', label: 'Har 15 o‘quvchiga kamida 1 nafar mas’ul pedagog biriktirilgan', required: true },
      { id: 'c5', label: 'Elektr kabellari o‘tish yo‘lagining o‘rtasida ochiq qoldirilgan', required: false },
      { id: 'c6', label: 'Ichimlik suvi zaxirasi va xavfsizlik instruktaji o‘tkazilgan', required: true }
    ];

    container.innerHTML = `
      <div class="task-context">
        <strong>Xavfsizlik inspektori:</strong> Ekskursiya va ommaviy tadbir oldidan faqat <strong>TO‘G‘RI va MAJBURIY</strong> xavfsizlik talablarini belgilang (xavfli holatlarni belgilamang!).
      </div>
      <div class="stack-form">
        ${checks.map((c) => `
          <label class="student-row" style="flex-direction: row; align-items: center; cursor: pointer;">
            <input type="checkbox" value="${c.id}" class="safety-chk" style="width:18px; height:18px;">
            <span>${c.label}</span>
          </label>
        `).join('')}
        <button class="btn btn-primary btn-block" id="checkSafetyBtn">
          <i class="fa-solid fa-shield-halved"></i> Tekshiruvni yakunlash
        </button>
        <div id="safetyFb"></div>
      </div>
    `;

    container.querySelector('#checkSafetyBtn').addEventListener('click', () => {
      const checkedIds = Array.from(container.querySelectorAll('.safety-chk:checked')).map((el) => el.value);
      const requiredIds = checks.filter((c) => c.required).map((c) => c.id);
      const forbiddenIds = checks.filter((c) => !c.required).map((c) => c.id);
      const fb = container.querySelector('#safetyFb');

      const hasForbidden = checkedIds.some((id) => forbiddenIds.includes(id));
      const allRequired = requiredIds.every((id) => checkedIds.includes(id));

      if (hasForbidden) {
        fb.innerHTML = `<div class="feedback-box error"><strong>Xavf aniqlandi!</strong> Qulflangan chiqish eshiklari va ochiq kabellar qat’iyan taqiqlanadi.</div>`;
        return;
      }
      if (!allRequired) {
        fb.innerHTML = `<div class="feedback-box error">Barcha majburiy xavfsizlik talablarini (4 ta) belgilang.</div>`;
        return;
      }

      const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} — xavfsizlik tasdiqlandi`);
      fb.innerHTML = `<div class="feedback-box success"><strong>Xavfsizlik ta’minlandi!</strong> Barcha me’yoriy talablar to‘g‘ri aniqlandi. (+${xp} XP)</div>`;
      container.querySelector('#checkSafetyBtn').disabled = true;
      onComplete();
    });
  }

  function renderTeamBuilderGame(container, game, onComplete) {
    const members = [
      { id: 'm1', name: 'Sevinch (9-B)', skill: '3D dizayn va taqdimot tayyorlash', needed: true },
      { id: 'm2', name: 'Sardorbek (8-A)', skill: 'Tarixiy-ilmiy manbalar tahlili va notiqlik', needed: true },
      { id: 'm3', name: 'Bekzod (7-A)', skill: 'Tabiat va ekologiya bo‘yicha amaliy tajriba', needed: true },
      { id: 'm4', name: 'Dilshod (8-A)', skill: 'Loyiha mavzusiga qiziqmaydi, boshqa musobaqaga tayyorlanmoqda', needed: false },
      { id: 'm5', name: 'Kamola (7-B)', skill: 'Bir vaqtning o‘zida 4 ta boshqa tadbir bilan band', needed: false }
    ];

    container.innerHTML = `
      <div class="task-context">
        <strong>Loyiha:</strong> “Yashil kelajak” ekologik-ilmiy loyiha tanlovi uchun <strong>3 nafar</strong> eng mos va bir-birini to‘ldiruvchi o‘quvchini tanlang.
      </div>
      <div class="stack-form">
        ${members.map((m) => `
          <label class="student-row" style="flex-direction: row; align-items: center; cursor: pointer;">
            <input type="checkbox" value="${m.id}" class="team-chk" style="width:18px; height:18px;">
            <div>
              <strong>${m.name}</strong>
              <div class="student-traits">${m.skill}</div>
            </div>
          </label>
        `).join('')}
        <button class="btn btn-primary btn-block" id="checkTeamBtn">
          <i class="fa-solid fa-people-arrows"></i> Jamoani shakllantirish
        </button>
        <div id="teamFb"></div>
      </div>
    `;

    container.querySelector('#checkTeamBtn').addEventListener('click', () => {
      const selected = Array.from(container.querySelectorAll('.team-chk:checked')).map((el) => el.value);
      const fb = container.querySelector('#teamFb');

      if (selected.length !== 3) {
        fb.innerHTML = `<div class="feedback-box error">Aynan 3 nafar o‘quvchini tanlang (hozir: ${selected.length} ta).</div>`;
        return;
      }

      const ideal = ['m1', 'm2', 'm3'];
      const ok = ideal.every((id) => selected.includes(id));

      if (!ok) {
        fb.innerHTML = `<div class="feedback-box error">Jamoa a’zolarining bandligi va loyiha yo‘nalishiga mosligini qayta tekshiring.</div>`;
        return;
      }

      const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} — kuchli jamoa tuzildi`);
      fb.innerHTML = `<div class="feedback-box success"><strong>Ajoyib tanlov!</strong> Dizayner, notiq-tadqiqotchi va ekologdan iborat muvozanatli jamoa tuzildi. (+${xp} XP)</div>`;
      container.querySelector('#checkTeamBtn').disabled = true;
      onComplete();
    });
  }

  function renderBlitzGame(container, game, onComplete) {
    const questions = [
      {
        q: 'Sinfdan tashqari ishlarning asosiy tamoyili qaysi?',
        opts: ['Majburiylik', 'Ixtiyoriylik, qiziqishga asoslanish va ijodkorlik', 'Faqat nazorat'],
        ans: 1
      },
      {
        q: 'Ommaviy tadbir paytida evakuatsiya eshiklari qanday holatda bo‘lishi kerak?',
        opts: ['Qulflangan', 'Ochiq va to‘siqsiz', 'Mebel bilan to‘silgan'],
        ans: 1
      },
      {
        q: 'Tortinchoq o‘quvchini jamoaga qo‘shish uchun eng yaxshi usul?',
        opts: ['Sahna ortidagi qulay vazifadan boshlash', 'Sinf oldida tanbeh berish', 'Majburlash'],
        ans: 0
      },
      {
        q: 'To‘garak mashg‘uloti maktab darsidan nimasi bilan farq qiladi?',
        opts: ['Hech qanday farqi yo‘q', 'Erkin ijodiy muhit va amaliy loyihalarga yo‘nalganligi bilan', 'Faqat baho qo‘yilishi bilan'],
        ans: 1
      },
      {
        q: 'Tadbir yakunida refleksiya nima uchun o‘tkaziladi?',
        opts: ['Vaqtni cho‘zish uchun', 'Xulosa chiqarish va keyingi ishlarni yaxshilash uchun', 'Hisobot yopish uchun'],
        ans: 1
      }
    ];

    let idx = 0;
    let score = 0;

    function drawQ() {
      if (idx >= questions.length) {
        const xp = State.completeMinigame(
          game.id,
          Math.round((score / questions.length) * game.rewardXP),
          `${game.title} (${score}/${questions.length})`
        );
        container.innerHTML = `
          <div class="feedback-box success">
            <h3>Blits yakunlandi!</h3>
            <p>Siz <strong>${questions.length}</strong> ta savoldan <strong>${score}</strong> tasiga to‘g‘ri javob berdingiz. (+${xp} XP)</p>
          </div>
        `;
        onComplete();
        return;
      }

      const item = questions[idx];
      container.innerHTML = `
        <div class="task-context">Savol <strong>${idx + 1} / ${questions.length}</strong> | To‘g‘ri javoblar: <strong>${score}</strong></div>
        <div class="task-prompt">${item.q}</div>
        <div class="options-list">
          ${item.opts.map((o, i) => `<button class="option-btn" data-i="${i}">${o}</button>`).join('')}
        </div>
      `;

      container.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.i);
          container.querySelectorAll('.option-btn').forEach((b) => (b.disabled = true));
          if (picked === item.ans) {
            score++;
            btn.classList.add('correct');
          } else {
            btn.classList.add('wrong');
          }
          idx++;
          setTimeout(drawQ, 550);
        });
      });
    }
    drawQ();
  }

  return {
    renderBudgetGame,
    renderScheduleGame,
    renderSafetyInspectorGame,
    renderTeamBuilderGame,
    renderBlitzGame
  };
})();
