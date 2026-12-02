(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-warning">8-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-lightbulb" style="color:var(--warning);"></i> Muammoli vaziyat</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>
        <div style="padding:18px;background:var(--warning-light);border-radius:var(--radius-md);font-size:1.1rem;font-weight:700;">
          Masala: «Do‘konda 3 ta daftar 15 000 so‘m turadi. 5 ta daftar qancha turadi?»
        </div>
      </div>

      <div class="card">
        <div class="form-group">
          <label class="form-label" for="ps-step1">1-qadam: 1 ta daftar narxini toping (15 000 ÷ 3)</label>
          <input id="ps-step1" class="form-control" type="number" placeholder="Masalan: 5000">
        </div>
        <div class="form-group">
          <label class="form-label" for="ps-step2">2-qadam: 5 ta daftar narxini hisoblang (natija × 5)</label>
          <input id="ps-step2" class="form-control" type="number" placeholder="Yakuniy javob...">
        </div>
        <div class="form-group">
          <label class="form-label" for="ps-explain">3-qadam: Yechimni qisqacha izohlang</label>
          <input id="ps-explain" class="form-control" type="text" placeholder="Avval 1 ta daftarni topdik, keyin 5 ga ko'paytirdik.">
        </div>
        <button type="button" class="btn btn-primary" id="ps-check-btn"><i class="fa-solid fa-circle-check"></i> Yechimni tekshirish</button>
        <div id="ps-feedback" style="margin-top:14px;"></div>
      </div>
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    document.getElementById('ps-check-btn').addEventListener('click', async () => {
      const s1 = Number(document.getElementById('ps-step1').value);
      const s2 = Number(document.getElementById('ps-step2').value);
      const exp = document.getElementById('ps-explain').value.trim();
      const fb = document.getElementById('ps-feedback');

      if (s1 === 5000 && s2 === 25000) {
        IM.helpers.playSound('success');
        const bonus = exp.length >= 5 ? 20 : 15;
        fb.innerHTML = `<span class="badge badge-success" style="padding:10px 14px;font-size:0.95rem;"><i class="fa-solid fa-circle-check"></i> To‘g‘ri! Yechim ketma-ketligi va yakuniy javob to‘liq tasdiqlandi (+${bonus} ball).</span>`;
        const session = IM.state.get().session;
        if (session?.role === 'student') {
          await IM.scoring.recordResult({
            studentId: session.userId,
            classId: session.classId,
            methodId: 'problem-solving',
            methodName: 'Muammoli vaziyat',
            topic: 'Muammoli masala',
            score: bonus,
            maxScore: 20
          });
        }
      } else {
        IM.helpers.playSound('error');
        fb.innerHTML = `<span class="badge badge-danger" style="padding:10px 14px;font-size:0.95rem;"><i class="fa-solid fa-circle-xmark"></i> ${s1 !== 5000 ? '1-qadamda xatolik bor (15 000 ÷ 3).' : '2-qadamda xatolik bor (5 000 × 5).'}</span>`;
      }
    });
  }

  // Methods Hub (9 ta metod)
  const METHODS_LIST = [
    { id: 'brainstorming', title: 'Aqliy hujum', icon: 'fa-solid fa-brain', color: '#4361EE', desc: 'Tezkor g‘oyalar banki va fikrlarni guruhlash' },
    { id: 'cluster', title: 'Klaster', icon: 'fa-solid fa-diagram-project', color: '#7C3AED', desc: 'Tushunchalarni bog‘lash va PNG eksport' },
    { id: 'bbb', title: 'BBB jadvali', icon: 'fa-solid fa-table-cells', color: '#16A34A', desc: 'Bilaman — Bilishni xohlayman — Bilib oldim' },
    { id: 'insert', title: 'INSERT', icon: 'fa-solid fa-highlighter', color: '#F59E0B', desc: 'Matnni V, +, −, ? belgilari bilan tahlil qilish' },
    { id: 'fishbone', title: 'Baliq skeleti', icon: 'fa-solid fa-fish', color: '#EF4444', desc: 'Muammo sabablari va yechimlari diagrammasi' },
    { id: 'pair-work', title: 'Juftlikda ishlash', icon: 'fa-solid fa-user-group', color: '#0EA5E9', desc: 'Ikki o‘quvchi hamkorligida misol yechish' },
    { id: 'group-work', title: 'Kichik guruhlar', icon: 'fa-solid fa-people-group', color: '#8B5CF6', desc: '3–5 ta guruhga avtomatik taqsimlash va baholash' },
    { id: 'problem-solving', title: 'Muammoli vaziyat', icon: 'fa-solid fa-lightbulb', color: '#F97316', desc: 'Bosqichma-bosqich hayotiy masala yechish' },
    { id: 'games', title: 'Didaktik o‘yinlar', icon: 'fa-solid fa-gamepad', color: '#10B981', desc: '5 ta interaktiv matematik o‘yin markazi' }
  ];

  function renderHub(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-lightbulb"></i> Interaktiv Metodlar Kutubxonasi</h1>
          <p class="page-header-subtitle">Boshlang‘ich sinf matematika darslari uchun 9 ta zamonaviy pedagogik metod</p>
        </div>
      </div>
      <div class="grid-3">
        ${METHODS_LIST.map(
          (m) => `
          <div class="card card-hover method-card">
            <div class="method-card-icon" style="background:${m.color}18;color:${m.color};">
              <i class="${m.icon}"></i>
            </div>
            <h3 style="margin:0;">${m.title}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);margin:0;">${m.desc}</p>
            <button type="button" class="btn btn-primary btn-sm open-method-btn" data-id="${m.id}" style="margin-top:auto;">
              <i class="fa-solid fa-play"></i> Ishga tushirish
            </button>
          </div>
        `
        ).join('')}
      </div>
    `;

    container.querySelectorAll('.open-method-btn').forEach((btn) => {
      btn.addEventListener('click', () => openMethod(container, btn.dataset.id));
    });
  }

  function openMethod(container, methodId) {
    const map = {
      brainstorming: IM.methodBrainstorming.render,
      cluster: IM.methodCluster.render,
      bbb: IM.methodBBB.render,
      insert: IM.methodInsert.render,
      fishbone: IM.methodFishbone.render,
      'pair-work': IM.methodPairWork.render,
      'group-work': IM.methodGroupWork.render,
      'problem-solving': IM.methodProblemSolving.render,
      games: (c) => IM.router.navigate('games')
    };
    const fn = map[methodId];
    if (fn) fn(container);
    else renderHub(container);
  }

  IM.methodProblemSolving = { render };
  IM.methodsHub = { renderHub, openMethod };
})(window);
