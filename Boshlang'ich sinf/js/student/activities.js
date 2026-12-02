(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderActivities(container) {
    const { db } = IM.state.get();
    const st = IM.studentProfile.getCurrentStudent();
    const cls = db.classes.find((c) => c.id === st.classId);
    const gradeTasks = db.assignments.filter((t) => !cls || Number(t.grade) === Number(cls.grade) || true);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-clipboard-list"></i> Mening Topshiriqlarim</h1>
          <p class="page-header-subtitle">Dars topshiriqlarini bajaring yoki tezkor mashq boshlang</p>
        </div>
        <button type="button" class="btn btn-purple" id="st-quick-practice">
          <i class="fa-solid fa-wand-magic-sparkles"></i> Tezkor mashq (5 ta savol)
        </button>
      </div>

      <div class="grid-2">
        ${gradeTasks
          .map(
            (t) => `
          <div class="card card-hover" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-primary">${IM.helpers.escapeHtml(t.topic || 'Matematika')}</span>
              <span class="badge badge-warning"><i class="fa-solid fa-star"></i> ${t.points} ball</span>
            </div>
            <h3 style="margin:4px 0;font-family:var(--font-kids);">${IM.helpers.escapeHtml(t.question)}</h3>
            <button type="button" class="btn btn-primary btn-sm btn-solve-task" data-id="${t.id}" style="margin-top:auto;">
              <i class="fa-solid fa-play"></i> Bajarish
            </button>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    document.getElementById('st-quick-practice').addEventListener('click', () => {
      const generated = IM.questionGenerator.generateSet({ topic: 'addition', difficulty: 'easy', grade: cls?.grade || 3 }, 5);
      IM.quizEngine.renderQuizRunner(container, generated, {
        title: 'Tezkor matematik mashq',
        methodId: 'quiz',
        onExit: () => renderActivities(container)
      });
    });

    container.querySelectorAll('.btn-solve-task').forEach((btn) => {
      btn.addEventListener('click', () => {
        const task = db.assignments.find((t) => t.id === btn.dataset.id);
        if (!task) return;
        IM.quizEngine.renderQuizRunner(container, [task], {
          title: task.topic || 'Topshiriq',
          lessonId: task.lessonId,
          methodId: task.methodId || 'quiz',
          onExit: () => renderActivities(container)
        });
      });
    });
  }

  IM.studentActivities = { renderActivities };
})(window);
