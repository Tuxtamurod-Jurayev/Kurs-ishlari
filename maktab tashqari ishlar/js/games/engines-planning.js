window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.EnginesPlanning = (function () {
  const State = window.FaolMaktab.State;

  function renderSequenceGame(container, game, onComplete) {
    const scenarios = [
      {
        title: '“Kitobxonlik haftaligi” tadbirini tashkil etish ketma-ketligi',
        correctOrder: [
          'Maqsad va maqsadli auditoriyani belgilash',
          'Tashkiliy guruh tuzish va vazifalarni taqsimlash',
          'Ssenariy, jadval va resurslarni tayyorlash',
          'Tadbirni o‘tkazish va xavfsizlikni ta’minlash',
          'Refleksiya, taqdirlash va yakuniy tahlil'
        ]
      },
      {
        title: 'Ekologik ekskursiya tashkil etish bosqichlari',
        correctOrder: [
          'Marshrutni tanlash va xavfsizlikni o‘rganish',
          'Ota-onalar roziligi va tibbiy aptechkani tayyorlash',
          'O‘quvchilarga yo‘l-yo‘riq va kuzatuv topshirig‘ini berish',
          'Ekskursiyani o‘tkazish va kuzatuv olib borish',
          'Taassurotlar va ko‘rgazma natijalarini muhokama qilish'
        ]
      }
    ];

    const pick = scenarios[Math.floor(Math.random() * scenarios.length)];
    let current = [...pick.correctOrder].sort(() => Math.random() - 0.5);
    if (current.every((item, idx) => item === pick.correctOrder[idx])) {
      [current[0], current[1]] = [current[1], current[0]];
    }

    function draw() {
      container.innerHTML = `
        <div class="task-context"><strong>Vazifa:</strong> ${pick.title}. Bosqichlarni yuqoridan pastga to‘g‘ri tartibda joylashtiring.</div>
        <div class="sequence-list" id="seqList">
          ${current.map((text, idx) => `
            <div class="sequence-item">
              <span><strong>${idx + 1}.</strong> ${text}</span>
              <div class="sequence-controls">
                <button class="btn btn-outline btn-sm" data-move="up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>
                  <i class="fa-solid fa-arrow-up"></i>
                </button>
                <button class="btn btn-outline btn-sm" data-move="down" data-idx="${idx}" ${idx === current.length - 1 ? 'disabled' : ''}>
                  <i class="fa-solid fa-arrow-down"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-primary btn-block" id="checkSeqBtn">
          <i class="fa-solid fa-check"></i> Tartibni tekshirish
        </button>
        <div id="seqFeedback"></div>
      `;

      container.querySelectorAll('[data-move]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          const dir = btn.dataset.move === 'up' ? -1 : 1;
          const target = idx + dir;
          [current[idx], current[target]] = [current[target], current[idx]];
          draw();
        });
      });

      container.querySelector('#checkSeqBtn').addEventListener('click', () => {
        let correctCount = 0;
        current.forEach((item, idx) => {
          if (item === pick.correctOrder[idx]) correctCount++;
        });
        const fb = container.querySelector('#seqFeedback');
        if (correctCount === pick.correctOrder.length) {
          const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} yakunlandi`);
          fb.innerHTML = `<div class="feedback-box success"><strong>Ajoyib!</strong> Barcha ${correctCount} bosqich to‘g‘ri ketma-ketlikda joylashtirildi. (+${xp} XP)</div>`;
          container.querySelector('#checkSeqBtn').disabled = true;
          onComplete();
        } else {
          fb.innerHTML = `<div class="feedback-box error">Hozircha <strong>${correctCount} / ${pick.correctOrder.length}</strong> ta bosqich o‘z o‘rnida. Rejalashtirish mantiqini qayta ko‘rib chiqing.</div>`;
        }
      });
    }
    draw();
  }

  function renderClubMatchGame(container, game, onComplete) {
    const pairs = [
      { student: 'Dilnoza (8-B)', trait: 'Sahna ko‘rinishlari, she’r o‘qish va boshlovchilikka qiziqadi', ideal: 'Sahna va Notiqlik' },
      { student: 'Azizbek (8-A)', trait: 'Mantiqiy masalalar, dasturlash va konstruktorlarga qiziqadi', ideal: 'Robototexnika va IT' },
      { student: 'Jasur (9-A)', trait: 'Jamoaviy o‘yinlar, yugurish va sport musobaqalarini yoqtiradi', ideal: 'Voleybol va Sport' },
      { student: 'Zarina (8-B)', trait: 'O‘simliklar parvarishi va ekologik aksiyalarda faol', ideal: 'Yosh ekologlar' }
    ];
    const clubs = ['Robototexnika va IT', 'Sahna va Notiqlik', 'Voleybol va Sport', 'Yosh ekologlar'];

    container.innerHTML = `
      <div class="task-context">Har bir o‘quvchining qiziqishi va qobiliyatiga eng mos to‘garakni tanlang.</div>
      <div class="stack-form">
        ${pairs.map((p, idx) => `
          <div class="student-row">
            <div><strong>${p.student}</strong></div>
            <div class="student-traits">${p.trait}</div>
            <select class="club-match-select" data-idx="${idx}">
              <option value="">-- To‘garakni tanlang --</option>
              ${clubs.map((c) => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
        `).join('')}
        <button class="btn btn-primary btn-block" id="checkMatchBtn">
          <i class="fa-solid fa-check-double"></i> Moslikni tekshirish
        </button>
        <div id="matchFeedback"></div>
      </div>
    `;

    container.querySelector('#checkMatchBtn').addEventListener('click', () => {
      const selects = container.querySelectorAll('.club-match-select');
      let score = 0;
      selects.forEach((sel, idx) => {
        if (sel.value === pairs[idx].ideal) score++;
      });
      const fb = container.querySelector('#matchFeedback');
      if (score === pairs.length) {
        const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} yakunlandi`);
        fb.innerHTML = `<div class="feedback-box success"><strong>Barakalla!</strong> Barcha 4 nafar o‘quvchi o‘z iqtidoriga mos to‘garakka joylashtirildi. (+${xp} XP)</div>`;
        container.querySelector('#checkMatchBtn').disabled = true;
        onComplete();
      } else {
        fb.innerHTML = `<div class="feedback-box error">To‘g‘ri moslik: <strong>${score} / ${pairs.length}</strong>. O‘quvchilarning asosiy qiziqishiga e’tibor bering.</div>`;
      }
    });
  }

  function renderRoleAllocatorGame(container, game, onComplete) {
    const roles = [
      { role: 'Tadbir boshlovchisi', desc: 'Ravon nutq, sahna madaniyati va improvizatsiya talab etiladi', ideal: 'Madina (nutqi ravon, she’riyatga qiziqadi)' },
      { role: 'Texnik va ovoz operatori', desc: 'Kompyuter, mikrofon va taqdimotlarni boshqarish', ideal: 'Azizbek (IT va texnikaga moyil)' },
      { role: 'Zal tartibi va xavfsizlik sardori', desc: 'Intizom, mas’uliyat va tezkor harakatlanish', ideal: 'Jasur (sportchi, jamoani boshqara oladi)' },
      { role: 'Bezak va ko‘rgazma mas’uli', desc: 'Estetik did, tabiat va ijodiy bezak ishlari', ideal: 'Zarina (dizayn va tabiat loyihalarida faol)' }
    ];
    const candidates = roles.map((r) => r.ideal);

    container.innerHTML = `
      <div class="task-context">Navro‘z bayrami tadbiri uchun tashkiliy jamoaga rollarni to‘g‘ri taqsimlang.</div>
      <div class="stack-form">
        ${roles.map((r, idx) => `
          <div class="student-row">
            <div><strong>${r.role}</strong></div>
            <div class="student-traits">${r.desc}</div>
            <select class="role-select" data-idx="${idx}">
              <option value="">-- Mas’ulni tanlang --</option>
              ${candidates.map((c) => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
        `).join('')}
        <button class="btn btn-primary btn-block" id="checkRolesBtn">
          <i class="fa-solid fa-users-gear"></i> Taqsimotni tasdiqlash
        </button>
        <div id="rolesFeedback"></div>
      </div>
    `;

    container.querySelector('#checkRolesBtn').addEventListener('click', () => {
      const selects = Array.from(container.querySelectorAll('.role-select'));
      const chosen = selects.map((s) => s.value);
      const unique = new Set(chosen.filter(Boolean));
      const fb = container.querySelector('#rolesFeedback');

      if (unique.size < roles.length) {
        fb.innerHTML = `<div class="feedback-box error">Har bir rolga alohida (takrorlanmaydigan) o‘quvchini tanlang!</div>`;
        return;
      }

      let ok = 0;
      selects.forEach((s, idx) => {
        if (s.value === roles[idx].ideal) ok++;
      });

      if (ok === roles.length) {
        const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} yakunlandi`);
        fb.innerHTML = `<div class="feedback-box success"><strong>Mukammal jamoa!</strong> Barcha rollar o‘quvchilarning kuchli tomoniga mos taqsimlandi. (+${xp} XP)</div>`;
        container.querySelector('#checkRolesBtn').disabled = true;
        onComplete();
      } else {
        fb.innerHTML = `<div class="feedback-box error">To‘g‘ri taqsimlangan rollar: <strong>${ok} / ${roles.length}</strong>. Qayta tekshiring.</div>`;
      }
    });
  }

  function renderScenarioGame(container, game, onComplete) {
    const cases = [
      {
        context: 'Sinfdagi ikki do‘st tadbir ssenariysi ustida bahslashib, bir-biri bilan gaplashmay qo‘ydi. Tadbirga 2 kun qoldi.',
        options: [
          { text: 'Ikkalasini ham tadbirdan chetlatib, o‘zingiz yakka o‘tkazasiz', ok: false, note: 'Chetlatish nizoni chuqurlashtiradi va o‘quvchilarni ranjitadi.' },
          { text: 'Har ikkisini alohida tinglab, ikkalasining ham eng yaxshi g‘oyalarini ssenariyga birlashtirasiz', ok: true, note: 'To‘g‘ri! Hammualliflik va hurmat o‘zaro ishonchni tiklaydi.' },
          { text: 'Sinf oldida kim aybdorligini muhokama qilasiz', ok: false, note: 'Ommaviy muhokama shaxsiy nizoni kuchaytiradi.' }
        ]
      }
    ];
    const item = cases[0];

    container.innerHTML = `
      <div class="task-context">${item.context}</div>
      <div class="task-prompt">Qaysi pedagogik yechimni tanlaysiz?</div>
      <div class="options-list">
        ${item.options.map((o, idx) => `<button class="option-btn" data-idx="${idx}">${o.text}</button>`).join('')}
      </div>
      <div id="scenFeedback"></div>
    `;

    container.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const opt = item.options[Number(btn.dataset.idx)];
        const fb = container.querySelector('#scenFeedback');
        container.querySelectorAll('.option-btn').forEach((b) => (b.disabled = true));
        if (opt.ok) {
          btn.classList.add('correct');
          const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} muvaffaqiyatli hal qilindi`);
          fb.innerHTML = `<div class="feedback-box success"><strong>To‘g‘ri qaror!</strong> ${opt.note} (+${xp} XP)</div>`;
          onComplete();
        } else {
          btn.classList.add('wrong');
          fb.innerHTML = `<div class="feedback-box error"><strong>Qayta o‘ylab ko‘ring:</strong> ${opt.note}</div>`;
          setTimeout(() => {
            container.querySelectorAll('.option-btn').forEach((b) => {
              b.disabled = false;
              b.classList.remove('wrong');
            });
          }, 1200);
        }
      });
    });
  }

  function renderMediationGame(container, game, onComplete) {
    let step = 1;

    function drawStep() {
      if (step === 1) {
        container.innerHTML = `
          <div class="task-context"><strong>1-bosqich:</strong> Ota-ona sinf rahbariga qo‘ng‘iroq qilib, farzandiga tadbirda asosiy rol berilmaganidan norozi bo‘lmoqda.</div>
          <div class="task-prompt">Mediator sifatida birinchi qadamingiz nima bo‘ladi?</div>
          <div class="options-list">
            <button class="option-btn" data-ok="false">“Farzandingiz hali tayyor emas” deb keskin javob berish</button>
            <button class="option-btn" data-ok="true">Ota-onani xotirjam tinglab, farzandining kuchli tomonlarini e’tirof etish va maktabga suhbatga taklif qilish</button>
            <button class="option-btn" data-ok="false">Boshqa o‘quvchining rolini tortib olib berish</button>
          </div>
          <div id="medFb"></div>
        `;
      } else {
        container.innerHTML = `
          <div class="task-context"><strong>2-bosqich:</strong> Ota-ona maktabga keldi va tinchlandi. Endi o‘quvchining ham qiziqishini inobatga olish kerak.</div>
          <div class="task-prompt">Uchrashuvni qanday konstruktiv yechim bilan yakunlaysiz?</div>
          <div class="options-list">
            <button class="option-btn" data-ok="true">O‘quvchiga o‘z qobiliyatiga mos muhim mas’uliyat (masalan, sahna ko‘rinishi yoki ko‘rgazma taqdimoti) berib, keyingi tadbirda asosiy rolga tayyorlash rejasini kelishish</button>
            <button class="option-btn" data-ok="false">Faqat jim o‘tirishini so‘rash</button>
          </div>
          <div id="medFb"></div>
        `;
      }

      container.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ok = btn.dataset.ok === 'true';
          const fb = container.querySelector('#medFb');
          if (!ok) {
            btn.classList.add('wrong');
            fb.innerHTML = `<div class="feedback-box error">Bu yondashuv ziddiyatni yumshatmaydi. Bosiqlik va hamkorlik yo‘lini tanlang.</div>`;
            return;
          }
          btn.classList.add('correct');
          if (step === 1) {
            step = 2;
            setTimeout(drawStep, 600);
          } else {
            const xp = State.completeMinigame(game.id, game.rewardXP, `${game.title} — nizo muvaffaqiyatli hal qilindi`);
            fb.innerHTML = `<div class="feedback-box success"><strong>Ajoyib mediatorlik!</strong> Siz ota-ona, o‘quvchi va maktab o‘rtasida ishonchni saqlab qoldingiz. (+${xp} XP)</div>`;
            container.querySelectorAll('.option-btn').forEach((b) => (b.disabled = true));
            onComplete();
          }
        });
      });
    }
    drawStep();
  }

  return {
    renderSequenceGame,
    renderClubMatchGame,
    renderRoleAllocatorGame,
    renderScenarioGame,
    renderMediationGame
  };
})();
