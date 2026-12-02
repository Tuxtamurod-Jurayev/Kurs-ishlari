(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const { db } = IM.state.get();
    const s1 = db.students[0] || { id: 's1', firstName: '1-o‘quvchi', lastName: '' };
    const s2 = db.students[1] || { id: 's2', firstName: '2-o‘quvchi', lastName: '' };

    const a = 250;
    const b = 350;
    const sum = a + b;

    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-primary">6-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-user-group" style="color:var(--primary);"></i> Juftlikda ishlash</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>
        <p class="page-header-subtitle">Ikki o‘quvchi o‘z misolini alohida yechadi, natijalarni taqqoslaydi va umumiy xulosani yuboradi.</p>
      </div>

      <div class="grid-2" style="margin-bottom:18px;">
        <div class="card">
          <span class="badge badge-primary" style="margin-bottom:10px;">1-o‘quvchi: ${IM.helpers.escapeHtml(s1.firstName)}</span>
          <div class="math-expr" style="margin:12px 0;">${a} + ${b} = ?</div>
          <input id="pw-ans-1" class="form-control" type="number" placeholder="1-o'quvchi javobi...">
        </div>
        <div class="card">
          <span class="badge badge-purple" style="margin-bottom:10px;">2-o‘quvchi: ${IM.helpers.escapeHtml(s2.firstName)}</span>
          <div class="math-expr" style="margin:12px 0;">${sum} − ${a} = ?</div>
          <input id="pw-ans-2" class="form-control" type="number" placeholder="2-o'quvchi javobi...">
        </div>
      </div>

      <div class="card">
        <div class="form-group">
          <label class="form-label" for="pw-joint-note">Birgalikdagi izoh va yakuniy xulosa</label>
          <input id="pw-joint-note" class="form-control" type="text" placeholder="Masalan: Qo'shish va ayirish o'zaro teskari amallar, natijalar mos keldi.">
        </div>
        <button type="button" class="btn btn-success" id="pw-submit-btn">
          <i class="fa-solid fa-circle-check"></i> Taqqoslash va yuborish
        </button>
        <div id="pw-result" style="margin-top:14px;"></div>
      </div>
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    document.getElementById('pw-submit-btn').addEventListener('click', async () => {
      const v1 = Number(document.getElementById('pw-ans-1').value);
      const v2 = Number(document.getElementById('pw-ans-2').value);
      const resEl = document.getElementById('pw-result');

      const ok1 = v1 === sum;
      const ok2 = v2 === b;

      if (ok1 && ok2) {
        IM.helpers.playSound('success');
        resEl.innerHTML = `<span class="badge badge-success" style="padding:10px 14px;font-size:0.95rem;"><i class="fa-solid fa-circle-check"></i> Ajoyib hamkorlik! Ikkala javob ham to‘g‘ri (+10 ball).</span>`;
        await IM.scoring.recordResult({
          studentId: s1.id,
          classId: s1.classId || 'class_001',
          methodId: 'pair-work',
          methodName: 'Juftlikda ishlash',
          topic: 'Qo‘shish va ayirish',
          score: 10,
          maxScore: 10
        });
      } else {
        IM.helpers.playSound('error');
        resEl.innerHTML = `<span class="badge badge-warning" style="padding:10px 14px;font-size:0.95rem;"><i class="fa-solid fa-triangle-exclamation"></i> 1-o‘quvchi: ${ok1 ? 'To‘g‘ri' : 'Xato'} | 2-o‘quvchi: ${ok2 ? 'To‘g‘ri' : 'Xato'}. Qayta tekshiring!</span>`;
      }
    });
  }

  IM.methodPairWork = { render };
})(window);
