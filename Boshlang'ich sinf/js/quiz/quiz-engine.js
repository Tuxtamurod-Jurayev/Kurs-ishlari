(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderQuizRunner(container, tasks, meta = {}) {
    if (!tasks || tasks.length === 0) {
      container.innerHTML = `
        <div class="state-box">
          <div class="state-box-icon"><i class="fa-solid fa-clipboard-list"></i></div>
          <h3>Topshiriqlar mavjud emas</h3>
          <p class="page-header-subtitle">Hozircha bu bo‘limda topshiriqlar yo‘q. Tezkor mashq yaratib boshlashingiz mumkin.</p>
        </div>
      `;
      return;
    }

    let index = 0;
    let totalEarned = 0;
    let totalMax = tasks.reduce((s, t) => s + (t.points || 10), 0);
    let attemptsMap = {};
    let answeredMap = {};
    let startedAt = Date.now();

    const renderStep = () => {
      const task = tasks[index];
      const pct = Math.round(((index + (answeredMap[task.id] ? 1 : 0)) / tasks.length) * 100);
      const isDone = Boolean(answeredMap[task.id]);

      container.innerHTML = `
        <div class="card quiz-card animate-fade-in">
          <div class="card-header">
            <div>
              <span class="badge badge-primary">Savol ${index + 1} / ${tasks.length}</span>
              <span class="badge badge-purple">${IM.helpers.escapeHtml(task.topic || 'Matematika')}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="badge badge-warning"><i class="fa-solid fa-star"></i> ${task.points || 10} ball</span>
              ${meta.onExit ? `<button type="button" class="btn btn-outline btn-sm" id="quiz-exit-btn"><i class="fa-solid fa-arrow-left"></i> Chiqish</button>` : ''}
            </div>
          </div>

          <div class="progress-track" style="margin-bottom:20px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>

          <div style="padding:18px;background:var(--bg);border-radius:var(--radius-md);margin-bottom:20px;text-align:center;">
            <div class="math-expr">${IM.helpers.escapeHtml(task.question)}</div>
          </div>

          <div id="quiz-input-area">
            ${
              task.type === 'multiple-choice' || (task.options && task.options.length > 0 && task.type !== 'multi-select')
                ? `<div class="grid-2" style="gap:12px;">
                    ${task.options
                      .map(
                        (opt) => `
                      <button type="button" class="quiz-option-btn" data-opt="${IM.helpers.escapeHtml(opt)}" ${isDone ? 'disabled' : ''}>
                        <i class="fa-regular fa-circle"></i>
                        <span>${IM.helpers.escapeHtml(opt)}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>`
                : `<div class="form-group">
                    <label class="form-label" for="quiz-text-input">Javobingizni kiriting:</label>
                    <input id="quiz-text-input" class="form-control" type="text" placeholder="Javob..." ${isDone ? 'disabled' : ''}>
                  </div>
                  <button type="button" id="quiz-submit-text" class="btn btn-primary" ${isDone ? 'disabled' : ''}>
                    <i class="fa-solid fa-circle-check"></i> Javobni yuborish
                  </button>`
            }
          </div>

          <div id="quiz-feedback" style="margin-top:18px;"></div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:22px;padding-top:16px;border-top:1px solid var(--border);">
            <button type="button" id="quiz-help-btn" class="btn btn-outline btn-sm">
              <i class="fa-solid fa-circle-question"></i> Yordam / Izoh
            </button>
            <div style="display:flex;gap:10px;">
              ${index > 0 ? `<button type="button" id="quiz-prev-btn" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-left"></i> Oldingi</button>` : ''}
              <button type="button" id="quiz-next-btn" class="btn btn-primary btn-sm">
                ${index < tasks.length - 1 ? 'Keyingi savol <i class="fa-solid fa-arrow-right"></i>' : '<i class="fa-solid fa-trophy"></i> Yakunlash'}
              </button>
            </div>
          </div>
        </div>
      `;

      const exitBtn = document.getElementById('quiz-exit-btn');
      if (exitBtn && meta.onExit) exitBtn.addEventListener('click', meta.onExit);

      const helpBtn = document.getElementById('quiz-help-btn');
      if (helpBtn) {
        helpBtn.addEventListener('click', () => {
          IM.notifications.showToast(task.explanation || "Ifodani bosqichma-bosqich hisoblab ko'ring.", 'info', 4500);
        });
      }

      const prevBtn = document.getElementById('quiz-prev-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          index -= 1;
          renderStep();
        });
      }

      const nextBtn = document.getElementById('quiz-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (index < tasks.length - 1) {
            index += 1;
            renderStep();
          } else {
            finishQuiz();
          }
        });
      }

      const handleAnswer = (userVal, clickedBtn = null) => {
        attemptsMap[task.id] = (attemptsMap[task.id] || 0) + 1;
        const { isCorrect } = IM.answerValidator.validateAnswer(task, userVal);
        const fb = document.getElementById('quiz-feedback');

        if (isCorrect) {
          IM.helpers.playSound('success');
          const earned = IM.scoring.calculateScore({
            isCorrect: true,
            attempts: attemptsMap[task.id],
            maxScore: task.points || 10
          });
          if (!answeredMap[task.id]) {
            totalEarned += earned;
            answeredMap[task.id] = true;
          }
          if (clickedBtn) clickedBtn.classList.add('correct');
          container.querySelectorAll('.quiz-option-btn').forEach((b) => (b.disabled = true));
          fb.innerHTML = `
            <div class="badge badge-success" style="padding:12px 16px;font-size:0.95rem;width:100%;justify-content:flex-start;">
              <i class="fa-solid fa-circle-check"></i>
              <span>Barakalla! To‘g‘ri javob (+${earned} ball). ${IM.helpers.escapeHtml(task.explanation || '')}</span>
            </div>
          `;
        } else {
          IM.helpers.playSound('error');
          if (clickedBtn) {
            clickedBtn.classList.add('wrong', 'animate-shake');
            setTimeout(() => clickedBtn.classList.remove('animate-shake'), 400);
          }
          fb.innerHTML = `
            <div class="badge badge-danger" style="padding:12px 16px;font-size:0.95rem;width:100%;justify-content:flex-start;">
              <i class="fa-solid fa-circle-xmark"></i>
              <span>Noto‘g‘ri javob. Yana urinib ko‘ring yoki "Yordam" tugmasini bosing!</span>
            </div>
          `;
        }
      };

      container.querySelectorAll('.quiz-option-btn').forEach((btn) => {
        btn.addEventListener('click', () => handleAnswer(btn.dataset.opt, btn));
      });

      const submitText = document.getElementById('quiz-submit-text');
      if (submitText) {
        submitText.addEventListener('click', () => {
          const val = document.getElementById('quiz-text-input').value;
          handleAnswer(val);
        });
      }
    };

    const finishQuiz = async () => {
      const timeSpentSec = Math.round((Date.now() - startedAt) / 1000);
      const pct = IM.calculations.calculatePercentage(totalEarned, totalMax);
      const mastery = IM.calculations.getMasteryLevel(pct);
      const session = IM.state.get().session;

      if (session && session.role === 'student') {
        await IM.scoring.recordResult({
          studentId: session.userId,
          classId: session.classId,
          lessonId: meta.lessonId || null,
          methodId: meta.methodId || 'quiz',
          methodName: meta.title || 'Matematik test',
          topic: tasks[0]?.topic || 'Matematika',
          score: totalEarned,
          maxScore: totalMax,
          timeSpentSec
        });
      }

      container.innerHTML = `
        <div class="card quiz-card animate-pop-in" style="text-align:center;padding:36px 24px;">
          <div class="state-box-icon" style="width:76px;height:76px;font-size:2rem;background:var(--warning-light);color:#B45309;">
            <i class="fa-solid fa-trophy"></i>
          </div>
          <h2>Topshiriq yakunlandi!</h2>
          <p class="page-header-subtitle">Sizning natijangiz saqlandi</p>
          <div style="margin:22px 0;font-size:2.4rem;font-weight:800;color:var(--primary);font-family:var(--font-kids);">
            ${totalEarned} / ${totalMax} ball (${pct}%)
          </div>
          <span class="badge ${mastery.badge}" style="font-size:0.95rem;padding:8px 16px;">${mastery.label}</span>
          <div style="margin-top:26px;display:flex;justify-content:center;gap:12px;">
            <button type="button" class="btn btn-primary" id="quiz-restart-btn"><i class="fa-solid fa-rotate-right"></i> Qayta ishlash</button>
            ${meta.onExit ? `<button type="button" class="btn btn-outline" id="quiz-done-exit"><i class="fa-solid fa-arrow-left"></i> Orqaga</button>` : ''}
          </div>
        </div>
      `;

      document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        index = 0;
        totalEarned = 0;
        attemptsMap = {};
        answeredMap = {};
        startedAt = Date.now();
        renderStep();
      });
      const doneExit = document.getElementById('quiz-done-exit');
      if (doneExit && meta.onExit) doneExit.addEventListener('click', meta.onExit);
    };

    renderStep();
  }

  IM.quizEngine = { renderQuizRunner };
})(window);
