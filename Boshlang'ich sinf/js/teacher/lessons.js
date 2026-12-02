(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  const LESSON_STAGES = [
    { id: 'org', title: 'Tashkiliy qism', desc: 'Davomat va guruhlar', defaultMin: 4 },
    { id: 'review', title: 'Takrorlash', desc: 'Aqliy hujum / Bingo', defaultMin: 5 },
    { id: 'explain', title: 'Yangi mavzu', desc: 'Klaster / Muammoli vaziyat', defaultMin: 10 },
    { id: 'practice', title: 'Amaliy faoliyat', desc: 'Juftlik / Guruh / O‘yin', defaultMin: 12 },
    { id: 'consolidate', title: 'Mustahkamlash', desc: 'INSERT / BBB / Mashq', defaultMin: 5 },
    { id: 'reflect', title: 'Baholash', desc: 'Natijalar va refleksiya', defaultMin: 4 }
  ];

  function renderLessons(container) {
    const { db, liveLessonId, liveStageIndex } = IM.state.get();
    const liveLesson = liveLessonId ? db.lessons.find((l) => l.id === liveLessonId) : null;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-book-open"></i> Darslar va Jonli Boshqaruv</h1>
          <p class="page-header-subtitle">Yangi dars yaratish, metodlarni biriktirish va darsni jonli o‘tkazish</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-create-lesson">
          <i class="fa-solid fa-plus"></i> Yangi dars yaratish
        </button>
      </div>

      ${liveLesson ? renderLivePanel(liveLesson, liveStageIndex, db) : ''}

      <div class="grid-3">
        ${db.lessons
          .map((l) => {
            const cls = db.classes.find((c) => c.id === l.classId);
            const isLive = l.id === liveLessonId;
            return `
              <div class="card card-hover" style="display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-purple">${l.grade}-sinf ${cls ? `(${IM.helpers.escapeHtml(cls.name)})` : ''}</span>
                  <span class="badge ${l.status === 'completed' ? 'badge-success' : isLive ? 'badge-warning' : 'badge-neutral'}">
                    ${isLive ? 'Jonli dars' : l.status === 'completed' ? 'Yakunlangan' : 'Reja'}
                  </span>
                </div>
                <h3 style="margin:0;">${IM.helpers.escapeHtml(l.title)}</h3>
                <p style="font-size:0.86rem;color:var(--text-muted);margin:0;">${IM.helpers.escapeHtml(l.topic)}</p>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <span class="badge badge-primary"><i class="fa-solid fa-clock"></i> ${l.duration} daq</span>
                  ${(l.methods || []).map((m) => `<span class="badge badge-neutral">${IM.helpers.escapeHtml(m)}</span>`).join('')}
                </div>
                <div style="display:flex;gap:8px;margin-top:auto;padding-top:12px;border-top:1px solid var(--border);">
                  <button type="button" class="btn ${isLive ? 'btn-warning' : 'btn-primary'} btn-sm btn-start-live" data-id="${l.id}" style="flex:1;">
                    <i class="fa-solid ${isLive ? 'fa-eye' : 'fa-play'}"></i> ${isLive ? 'Faol dars' : 'Darsni boshlash'}
                  </button>
                  <button type="button" class="btn btn-outline btn-sm btn-del-lesson" data-id="${l.id}" aria-label="Darsni o'chirish">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    document.getElementById('btn-create-lesson').addEventListener('click', openLessonModal);

    container.querySelectorAll('.btn-start-live').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lesson = db.lessons.find((l) => l.id === btn.dataset.id);
        if (!lesson) return;
        IM.state.set({ liveLessonId: lesson.id, liveStageIndex: 0 });
        IM.timer.start(lesson.duration || 40, {
          onTick: updateTimerDisplay,
          onWarning: () => IM.notifications.showToast("Diqqat! Dars yakunlanishiga 2 daqiqa qoldi.", 'warning'),
          onFinish: () => IM.notifications.showToast("Dars vaqti tugadi!", 'info')
        });
        IM.notifications.showToast(`"${lesson.title}" darsi jonli rejimda boshlandi!`, 'success');
        renderLessons(container);
      });
    });

    container.querySelectorAll('.btn-del-lesson').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        await IM.state.updateDB((d) => {
          d.lessons = d.lessons.filter((l) => l.id !== id);
        });
        if (IM.state.get().liveLessonId === id) {
          IM.timer.reset();
          IM.state.set({ liveLessonId: null });
        }
        renderLessons(container);
      });
    });

    if (liveLesson) {
      bindLiveControls(container, liveLesson);
    }
  }

  function renderLivePanel(lesson, stageIdx, db) {
    const rem = IM.timer.getRemainingSeconds();
    const isPaused = IM.timer.state.status === 'paused';
    const classStudents = db.students.filter((s) => s.classId === lesson.classId).length;
    return `
      <div class="live-lesson-banner animate-fade-in">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <span class="badge badge-warning" style="margin-bottom:8px;"><i class="fa-solid fa-tower-broadcast"></i> JONLI DARS BOSHQARUVI</span>
            <h2 style="margin:0;">${IM.helpers.escapeHtml(lesson.title)} (${lesson.grade}-sinf)</h2>
            <p style="margin:4px 0 0;opacity:0.82;font-size:0.9rem;">
              <i class="fa-solid fa-users"></i> Ishtirokchilar: ${classStudents} nafar &nbsp;|&nbsp;
              <i class="fa-solid fa-lightbulb"></i> Bosqich: ${LESSON_STAGES[stageIdx]?.title || ''}
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="live-timer-box" id="live-timer-display">
              <i class="fa-solid fa-clock"></i>
              <span>${IM.helpers.formatSeconds(rem)}</span>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="live-pause-btn" style="color:#fff;border-color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.1);">
              <i class="fa-solid ${isPaused ? 'fa-play' : 'fa-pause'}"></i> ${isPaused ? 'Davom' : 'Pauza'}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="live-add-5m" style="color:#fff;border-color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.1);">
              +5 daq
            </button>
            <button type="button" class="btn btn-success btn-sm" id="live-finish-btn">
              <i class="fa-solid fa-flag-checkered"></i> Darsni yakunlash
            </button>
          </div>
        </div>

        <div class="stage-stepper">
          ${LESSON_STAGES.map(
            (st, i) => `
            <button type="button" class="stage-step ${i === stageIdx ? 'active' : i < stageIdx ? 'done' : ''}" data-stage="${i}">
              <div style="font-size:0.75rem;opacity:0.8;">${i + 1}-bosqich • ${st.defaultMin} daq</div>
              <div style="font-weight:700;font-size:0.88rem;margin-top:2px;">${st.title}</div>
            </button>
          `
          ).join('')}
        </div>
      </div>
    `;
  }

  function updateTimerDisplay(rem) {
    const el = document.querySelector('#live-timer-display span');
    if (el) el.textContent = IM.helpers.formatSeconds(rem);
  }

  function bindLiveControls(container, lesson) {
    if (IM.timer.state.status === 'running') {
      IM.timer.resume({ onTick: updateTimerDisplay });
    }

    document.getElementById('live-pause-btn').addEventListener('click', () => {
      if (IM.timer.state.status === 'running') {
        IM.timer.pause();
      } else {
        IM.timer.resume({ onTick: updateTimerDisplay });
      }
      renderLessons(container);
    });

    document.getElementById('live-add-5m').addEventListener('click', () => {
      IM.timer.adjustMinutes(5);
      IM.notifications.showToast("Dars vaqtiga +5 daqiqa qo'shildi.", 'info');
    });

    document.getElementById('live-finish-btn').addEventListener('click', async () => {
      IM.timer.finish();
      await IM.state.updateDB((d) => {
        const target = d.lessons.find((l) => l.id === lesson.id);
        if (target) target.status = 'completed';
      });
      IM.state.set({ liveLessonId: null, liveStageIndex: 0 });
      IM.notifications.showToast("Dars muvaffaqiyatli yakunlandi!", 'success');
      renderLessons(container);
    });

    container.querySelectorAll('.stage-step').forEach((btn) => {
      btn.addEventListener('click', () => {
        IM.state.set({ liveStageIndex: Number(btn.dataset.stage) });
        renderLessons(container);
      });
    });
  }

  function openLessonModal() {
    const { db } = IM.state.get();
    IM.modal.open({
      title: 'Yangi interaktiv dars yaratish',
      large: true,
      bodyHtml: `
        <form id="lesson-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="ls-title">Dars nomi</label>
              <input id="ls-title" class="form-control" type="text" placeholder="Masalan: Natural sonlar" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="ls-class">Sinf</label>
              <select id="ls-class" class="form-control">
                ${db.classes.map((c) => `<option value="${c.id}" data-grade="${c.grade}">${IM.helpers.escapeHtml(c.name)} (${c.grade}-sinf)</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="ls-topic">Dars mavzusi</label>
              <input id="ls-topic" class="form-control" type="text" placeholder="Masalan: Ko'p xonali sonlarni taqqoslash" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="ls-duration">Davomiyligi (daqiqa)</label>
              <select id="ls-duration" class="form-control">
                ${[30, 35, 40, 45].map((d) => `<option value="${d}" ${d === 40 ? 'selected' : ''}>${d} daqiqa</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="ls-goal-type">Pedagogik maqsad (avto-tavsiya uchun)</label>
              <select id="ls-goal-type" class="form-control">
                <option value="new-topic">Yangi mavzuni ochish</option>
                <option value="connect-concepts">Tushunchalarni bog‘lash</option>
                <option value="compare-knowledge">Avvalgi va yangi bilimni solishtirish</option>
                <option value="find-causes">Muammo sabablarini aniqlash</option>
                <option value="collaborate">Hamkorlikda yechim topish</option>
                <option value="logical-thinking">Mantiqiy fikrlash</option>
                <option value="reinforce">Bilimni mustahkamlash</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="ls-format">Dars shakli</label>
              <select id="ls-format" class="form-control">
                <option value="group">Guruhli</option>
                <option value="pair">Juftlik</option>
                <option value="individual">Individual</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Tavsiya etilgan va tanlangan interaktiv metodlar</label>
            <div id="ls-recommended-box" style="display:flex;gap:8px;flex-wrap:wrap;padding:12px;background:var(--bg);border-radius:var(--radius-sm);border:1px solid var(--border);"></div>
          </div>
          <div id="ls-error" class="form-error hidden"></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" onclick="IM.modal.close()">Bekor qilish</button>
        <button type="button" class="btn btn-primary" id="ls-save-btn"><i class="fa-solid fa-floppy-disk"></i> Darsni saqlash</button>
      `,
      onMount: () => {
        const allMethods = [
          { id: 'brainstorming', name: 'Aqliy hujum' },
          { id: 'cluster', name: 'Klaster' },
          { id: 'bbb', name: 'BBB' },
          { id: 'insert', name: 'INSERT' },
          { id: 'fishbone', name: 'Baliq skeleti' },
          { id: 'pair-work', name: 'Juftlik' },
          { id: 'group-work', name: 'Guruhli ish' },
          { id: 'problem-solving', name: 'Muammoli vaziyat' },
          { id: 'games', name: 'Didaktik o‘yinlar' }
        ];

        const updateRecs = () => {
          const goal = document.getElementById('ls-goal-type').value;
          const dur = Number(document.getElementById('ls-duration').value);
          const sel = document.getElementById('ls-class');
          const grade = sel.options[sel.selectedIndex]?.dataset.grade || 3;
          const rec = IM.calculations.recommendMethods({ goal, grade, durationMinutes: dur });
          const box = document.getElementById('ls-recommended-box');
          box.innerHTML = allMethods
            .map(
              (m) => `
              <label class="badge ${rec.includes(m.id) ? 'badge-primary' : 'badge-neutral'}" style="cursor:pointer;padding:8px 12px;">
                <input type="checkbox" name="ls-method" value="${m.id}" ${rec.includes(m.id) ? 'checked' : ''} style="margin-right:4px;">
                ${m.name} ${rec.includes(m.id) ? '★' : ''}
              </label>
            `
            )
            .join('');
        };

        updateRecs();
        document.getElementById('ls-goal-type').addEventListener('change', updateRecs);
        document.getElementById('ls-duration').addEventListener('change', updateRecs);

        document.getElementById('ls-save-btn').addEventListener('click', async () => {
          const title = document.getElementById('ls-title').value.trim();
          const topic = document.getElementById('ls-topic').value.trim();
          const classId = document.getElementById('ls-class').value;
          const sel = document.getElementById('ls-class');
          const grade = Number(sel.options[sel.selectedIndex]?.dataset.grade || 3);
          const duration = Number(document.getElementById('ls-duration').value);
          const format = document.getElementById('ls-format').value;
          const methods = Array.from(document.querySelectorAll('input[name="ls-method"]:checked')).map((i) => i.value);

          const errEl = document.getElementById('ls-error');
          if (!title || !topic) {
            errEl.textContent = "Dars nomi va mavzusi kiritilishi shart.";
            errEl.classList.remove('hidden');
            return;
          }

          await IM.state.updateDB((d) => {
            d.lessons.unshift({
              id: IM.helpers.uid('lesson'),
              title,
              topic,
              classId,
              grade,
              duration,
              format,
              methods,
              status: 'draft',
              avgScore: 0,
              createdAt: new Date().toISOString().slice(0, 10),
              isDemo: false
            });
          });
          IM.modal.close();
          IM.notifications.showToast("Yangi dars yaratildi!", 'success');
          IM.router.navigate('lessons');
        });
      }
    });
  }

  IM.teacherLessons = { renderLessons };
})(window);
