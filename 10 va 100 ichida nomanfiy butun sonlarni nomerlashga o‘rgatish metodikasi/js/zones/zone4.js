/* ==========================================================================
   4-ZONA: "CHEMPIONLAR MAYDONI" — Reja III (Xulosa)
   10 savollik vizual test, bo'limlar bo'yicha shkala va chop etiladigan Diplom
   ========================================================================== */

(function (global) {
  const Zone4 = {
    id: 4,
    title: '4-Zona: Chempionlar maydoni',
    sublevels: [{ id: '4.1', title: 'Yakuniy sinov va Diplom' }],

    render(stage, subId, App) {
      const questions = [
        // Bo'lim II.a (0-10 sanoq va nol)
        {
          section: 'a',
          prompt: 'Bo‘sh savatda nechta olma bor?',
          visual: () => Icons.basket(),
          options: ['0', '1', '5', '10'],
          answer: '0',
          hint: 'Savat ichida hech narsa yo‘q.'
        },
        {
          section: 'a',
          prompt: 'Rasmda nechta yulduzcha bor?',
          visual: () => `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">${Array.from({ length: 7 }, () => `<span style="width:42px;height:42px;">${Icons.object('star')}</span>`).join('')}</div>`,
          options: ['6', '7', '8', '5'],
          answer: '7',
          hint: 'Yulduzchalarni chapdan o‘ngga birma-bir sana!'
        },
        {
          section: 'a',
          prompt: 'Chapdan 3-chi hayvoncha qaysi?',
          visual: () => '<div style="font-size:2.6rem;letter-spacing:10px;">🐻 🐰 🦊 🐼 🦁</div>',
          options: ['🐻 Ayiqcha', '🐰 Quyoncha', '🦊 Tulkicha', '🐼 Panda'],
          answer: '🦊 Tulkicha',
          hint: '1-chi Ayiqcha, 2-chi Quyoncha, 3-chi kim?'
        },
        // Bo'lim II.b (Ketma-ketlik, tarkib, taqqoslash)
        {
          section: 'b',
          prompt: '8 sonining oldingi qo‘shnisi qaysi son?',
          visual: () => '<div style="display:flex;gap:12px;align-items:center;font-size:2rem;font-weight:900;"><span class="wagon wagon-slot" style="margin:0;">?</span><span class="wagon neighbor-center" style="margin:0;">8</span><span class="wagon" style="margin:0;">9</span></div>',
          options: ['6', '7', '9', '10'],
          answer: '7',
          hint: '8 dan 1 ta kichik sonni top!'
        },
        {
          section: 'b',
          prompt: 'Sonlar uychasi: 9 = 5 + ?',
          visual: () => '<div style="font-size:2.2rem;font-weight:900;color:#B45309;background:#FEF3C7;padding:12px 26px;border-radius:16px;border:3px solid #F59E0B;">9 = 5 + ?</div>',
          options: ['3', '4', '5', '2'],
          answer: '4',
          hint: '5 ga necha qo‘shsak 9 bo‘ladi?'
        },
        {
          section: 'b',
          prompt: 'To‘g‘ri taqqoslash belgisini tanla: 6 ? 9',
          visual: () => '<div style="font-size:2.6rem;font-weight:900;color:#1D4ED8;">6 &nbsp; [ ? ] &nbsp; 9</div>',
          options: ['<', '>', '='],
          answer: '<',
          hint: 'Timsoh og‘zi katta son (9) tomonga ochiladi!'
        },
        // Bo'lim II.c (100 ichida nomerlash: Base-10, cho't, 100 lik jadval, tanga)
        {
          section: 'c',
          prompt: 'Rasmdagi bloklar qaysi sonni bildiradi?',
          visual: () => `<div style="display:flex;align-items:flex-end;gap:14px;">
            <div style="display:flex;gap:6px;">${Icons.tenRod(84)}${Icons.tenRod(84)}${Icons.tenRod(84)}${Icons.tenRod(84)}</div>
            <div style="display:flex;gap:6px;">${Icons.oneCube(26)}${Icons.oneCube(26)}${Icons.oneCube(26)}</div>
          </div>`,
          options: ['34', '43', '40', '7'],
          answer: '43',
          hint: '4 ta o‘nlik va 3 ta birlik qaysi son?'
        },
        {
          section: 'c',
          prompt: '6 o‘nlik va 0 birlikdan qaysi son hosil bo‘ladi?',
          visual: () => '<div style="font-size:1.5rem;font-weight:900;color:#15803D;background:#DCFCE7;padding:14px 24px;border-radius:16px;">6 o‘nlik + 0 birlik = ?</div>',
          options: ['6', '16', '60', '66'],
          answer: '60',
          hint: 'Birliklar xonasida 0 turadi.'
        },
        {
          section: 'c',
          prompt: '100 lik jadvalda 54 dan 1 ta o‘nlik katta son qaysi?',
          visual: () => '<div style="font-size:1.6rem;font-weight:900;color:#1D4ED8;background:#DBEAFE;padding:14px 24px;border-radius:16px;">54 + 10 = ?</div>',
          options: ['55', '64', '44', '53'],
          answer: '64',
          hint: 'Bir qator pastga tushganda o‘nliklar 1 taga ortadi!'
        },
        {
          section: 'c',
          prompt: '10 ta o‘nlik nechaga teng?',
          visual: () => Icons.hundredFlat(86),
          options: ['10', '90', '100', '20'],
          answer: '100',
          hint: 'Yuzlik plitada 10 ta o‘nlik ustuncha bor!'
        }
      ];

      let qIdx = 0;
      const stats = {
        a: { ok: 0, total: 0 },
        b: { ok: 0, total: 0 },
        c: { ok: 0, total: 0 }
      };

      const drawQuestion = () => {
        const q = questions[qIdx];
        App.resetHintPulse();

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '4.1', qIdx, questions.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">${qIdx + 1}-savol: ${q.prompt}</div>
                <div class="instruction-sub">To‘g‘ri javobni tanla. Barcha 10 ta savoldan so‘ng Diplom olasan!</div>
              </div>
            </div>

            <div class="quiz-visual-box">${q.visual()}</div>

            <div class="quiz-options">
              ${q.options.map((opt) => `
                <button class="choice-card" data-opt="${opt}" type="button">${opt}</button>
              `).join('')}
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '4.1');

        App.registerHint(() => {
          App.showFeedback(q.hint, 'hint');
        });

        let locked = false;
        stage.querySelectorAll('.choice-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            stats[q.section].total++;
            const picked = btn.dataset.opt;
            if (picked === q.answer) {
              stats[q.section].ok++;
              btn.classList.add('state-correct');
              AudioEngine.correct();
              App.showFeedback('To‘g‘ri javob! Barakalla!', 'success');
            } else {
              btn.classList.add('state-wrong');
              const rightBtn = Array.from(stage.querySelectorAll('.choice-card')).find((b) => b.dataset.opt === q.answer);
              if (rightBtn) rightBtn.classList.add('state-correct');
              AudioEngine.wrong();
              App.showFeedback(`To‘g‘ri javob: ${q.answer}`, 'error');
            }

            setTimeout(() => {
              qIdx++;
              if (qIdx < questions.length) {
                drawQuestion();
              } else {
                drawResults();
              }
            }, 950);
          });
        });
      };

      const drawResults = () => {
        const totalOk = stats.a.ok + stats.b.ok + stats.c.ok;
        const percent = Math.round((totalOk / questions.length) * 100);
        const grade = percent >= 90 ? 5 : percent >= 70 ? 4 : percent >= 50 ? 3 : 2;
        const pctA = Math.round((stats.a.ok / stats.a.total) * 100);
        const pctB = Math.round((stats.b.ok / stats.b.total) * 100);
        const pctC = Math.round((stats.c.ok / stats.c.total) * 100);

        AppState.saveQuizResult({ totalOk, total: questions.length, percent, grade, pctA, pctB, pctC });
        App.updateHeader();
        AudioEngine.fanfare();
        App.launchConfetti();

        const today = new Date().toLocaleDateString('uz-UZ', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        const diplomaHtml = `
          <div class="diploma-card">
            <div style="width:68px;height:68px;margin:0 auto 4px;">${Icons.trophy()}</div>
            <div class="diploma-title">DIPLOM</div>
            <div class="diploma-subtitle">“100 gacha sonlar bilimdoni”</div>
            <p style="margin:6px 0;font-weight:700;color:#475569;">Ushbu diplom <strong>“Sonlar Shahri: 0 dan 100 gacha”</strong> interaktiv ta’limiy o‘yinini muvaffaqiyatli yakunlagani uchun</p>
            <div class="diploma-student">${App.escapeHtml(AppState.data.name)}</div>
            <p style="margin:8px 0;font-weight:700;color:#334155;">
              Yakuniy natija: <strong>${totalOk} / ${questions.length} (${percent}%)</strong> — Baho: <strong>“${grade}”</strong><br>
              Jami to‘plangan yulduzchalar: ⭐ <strong>${AppState.getTotalStars()}</strong>
            </p>
            <div class="diploma-meta">
              <span>Sana: ${today}</span>
              <span>Hisobchi Robot 🤖</span>
            </div>
          </div>
        `;

        const printRoot = document.getElementById('print-diploma-root');
        if (printRoot) printRoot.innerHTML = diplomaHtml;

        stage.innerHTML = `
          <div class="game-card results-summary">
            <div class="grade-circle">
              <span style="font-size:0.85rem;font-weight:800;">BAHO</span>
              <span class="grade-big">${grade}</span>
            </div>
            <h2 style="margin:0 0 6px;color:#1D4ED8;">Tabriklaymiz, ${App.escapeHtml(AppState.data.name)}!</h2>
            <p style="margin:0 0 16px;font-weight:700;color:#64748B;">
              10 ta savoldan <strong>${totalOk}</strong> tasiga to‘g‘ri javob berding (${percent}%).
            </p>

            <div class="mastery-bars">
              <div class="mastery-row">
                <div class="mastery-head"><span>II.a) 0–10 sanoq va nol tushunchasi</span><span>${pctA}%</span></div>
                <div class="mastery-track"><div class="mastery-fill" style="width:${pctA}%"></div></div>
              </div>
              <div class="mastery-row">
                <div class="mastery-head"><span>II.b) Ketma-ketlik, tarkib va taqqoslash</span><span>${pctB}%</span></div>
                <div class="mastery-track"><div class="mastery-fill" style="width:${pctB}%"></div></div>
              </div>
              <div class="mastery-row">
                <div class="mastery-head"><span>II.c) 100 ichida o‘nlik-birlik va 100 lik jadval</span><span>${pctC}%</span></div>
                <div class="mastery-track"><div class="mastery-fill" style="width:${pctC}%"></div></div>
              </div>
            </div>

            ${diplomaHtml}

            <div class="modal-actions">
              <button class="btn btn-amber" id="btn-print-diploma" type="button">🖨️ Diplomni chop etish</button>
              <button class="btn btn-primary" id="btn-retry-quiz" type="button">🔄 Testni qayta yechish</button>
              <button class="btn btn-secondary" id="btn-back-map" type="button">🏠 Xaritaga qaytish</button>
            </div>
          </div>
        `;

        stage.querySelector('#btn-print-diploma').addEventListener('click', () => {
          window.print();
        });
        stage.querySelector('#btn-retry-quiz').addEventListener('click', () => {
          this.render(stage, '4.1', App);
        });
        stage.querySelector('#btn-back-map').addEventListener('click', () => {
          App.showMap();
        });
      };

      drawQuestion();
    }
  };

  global.Zone4 = Zone4;
})(window);
