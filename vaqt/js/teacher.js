/**
 * O‘qituvchi paneli va Interaktiv doska uchun "Jamoaviy o‘yin" rejimi
 */
window.TeacherManager = (function () {
  let teamState = {
    qIndex: 0,
    turn: 0, // 0: Quyosh jamoasi, 1: Yulduz jamoasi
    scores: [0, 0],
    questions: []
  };

  function renderTeacherModal(containerEl, onStartTeamMode) {
    const results = window.GameState.getClassroomResults();
    const rowsHtml =
      results.length === 0
        ? `<tr><td colspan="6" style="text-align:center;color:#64748b;">Hozircha o‘quvchilar natijalari yo‘q.</td></tr>`
        : results
            .map(
              (r) => `
          <tr>
            <td><strong>${r.avatar} ${r.name}</strong></td>
            <td>${r.grade}-sinf (${r.classCode})</td>
            <td>⭐ ${r.stars}</td>
            <td>🪙 ${r.coins}</td>
            <td>🏅 ${r.badgesCount}</td>
            <td>✅ ${r.correctCount} / 🔄 ${r.retryCount}</td>
          </tr>
        `
            )
            .join('');

    containerEl.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
        <button class="btn btn-gold" id="tp-start-team">🏆 Jamoaviy o‘yinni boshlash (Interaktiv doska)</button>
        <button class="btn btn-primary btn-sm" id="tp-export-csv">📥 Natijalarni CSV yuklab olish</button>
        <button class="btn btn-danger btn-sm" id="tp-clear-results">🗑️ Jadvalni tozalash</button>
      </div>

      <h3 style="font-family:var(--font-display); margin-bottom:8px;">📊 Sinf o‘quvchilari natijalari</h3>
      <div style="overflow-x:auto;">
        <table class="teacher-table">
          <thead>
            <tr>
              <th>O‘quvchi</th>
              <th>Sinf</th>
              <th>Yulduzlar</th>
              <th>Tangalar</th>
              <th>Nishonlar</th>
              <th>To‘g‘ri / Urinish</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <p style="font-size:0.85rem; color:#64748b;">
        💡 Eslatma: O‘quvchilar ushbu qurilmada o‘z ismini kiritib o‘ynaganida natijalari avtomatik shu jadvalga saqlanadi.
      </p>
    `;

    containerEl.querySelector('#tp-start-team').addEventListener('click', () => {
      onStartTeamMode();
    });

    containerEl.querySelector('#tp-export-csv').addEventListener('click', () => {
      const list = window.GameState.getClassroomResults();
      const header = 'Ism,Sinf,Sinf kodi,Yulduzlar,Tangalar,Nishonlar,Togri javoblar,Qayta urinishlar\n';
      const body = list
        .map((r) => `"${r.name}",${r.grade},"${r.classCode}",${r.stars},${r.coins},${r.badgesCount},${r.correctCount},${r.retryCount}`)
        .join('\n');
      const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sinf-natijalari.csv';
      a.click();
      URL.revokeObjectURL(url);
    });

    containerEl.querySelector('#tp-clear-results').addEventListener('click', () => {
      if (confirm('Sinf natijalari jadvalini tozalashni xohlaysizmi?')) {
        window.GameState.clearClassroomResults();
        renderTeacherModal(containerEl, onStartTeamMode);
      }
    });
  }

  /* -------------------- JAMOAVIY O‘YIN (2 JAMOA) -------------------- */
  function startTeamGame(containerEl, onCelebrate) {
    teamState = {
      qIndex: 0,
      turn: 0,
      scores: [0, 0],
      questions: [...window.GAME_DATA.finalQuiz]
    };
    renderTeamStage(containerEl, onCelebrate);
  }

  function renderTeamStage(containerEl, onCelebrate) {
    const q = teamState.questions[teamState.qIndex];
    if (!q) {
      const winner =
        teamState.scores[0] > teamState.scores[1]
          ? '☀️ "Quyosh" jamoasi g‘olib!'
          : teamState.scores[1] > teamState.scores[0]
          ? '⭐ "Yulduz" jamoasi g‘olib!'
          : '🤝 Do‘stlik g‘alaba qozondi (Durrang)!';

      window.SoundManager.playFanfare();
      if (onCelebrate) onCelebrate();
      containerEl.innerHTML = `
        <div class="summary-screen">
          <div class="summary-trophy">🏆</div>
          <h2>${winner}</h2>
          <div class="summary-stats">
            <div class="summary-stat-box">
              <span>☀️ Quyosh jamoasi</span>
              <span class="big">${teamState.scores[0]} ball</span>
            </div>
            <div class="summary-stat-box">
              <span>⭐ Yulduz jamoasi</span>
              <span class="big">${teamState.scores[1]} ball</span>
            </div>
          </div>
          <button class="btn btn-gold btn-lg" id="team-play-again">🔄 Yana o‘ynash</button>
        </div>
      `;
      containerEl.querySelector('#team-play-again').addEventListener('click', () => {
        startTeamGame(containerEl, onCelebrate);
      });
      return;
    }

    const activeTeamName = teamState.turn === 0 ? '☀️ Quyosh jamoasi' : '⭐ Yulduz jamoasi';
    let answered = false;

    containerEl.innerHTML = `
      <div class="team-scoreboard">
        <div class="team-card team-sun ${teamState.turn === 0 ? 'active-turn' : ''}">
          <div>
            <strong>☀️ Quyosh jamoasi</strong>
            <div style="font-size:0.82rem;">${teamState.turn === 0 ? '👈 Hozir javob beradi' : 'Kutmoqda...'}</div>
          </div>
          <div class="team-score-num">${teamState.scores[0]}</div>
        </div>
        <div class="team-card team-star ${teamState.turn === 1 ? 'active-turn' : ''}">
          <div>
            <strong>⭐ Yulduz jamoasi</strong>
            <div style="font-size:0.82rem;">${teamState.turn === 1 ? '👈 Hozir javob beradi' : 'Kutmoqda...'}</div>
          </div>
          <div class="team-score-num">${teamState.scores[1]}</div>
        </div>
      </div>

      <div class="question-header">
        <div>
          <span style="display:inline-block; background:#e0f2fe; color:#0369a1; padding:4px 12px; border-radius:999px; font-size:0.85rem; font-weight:800; margin-bottom:6px;">
            ${activeTeamName} navbati • Savol ${teamState.qIndex + 1} / ${teamState.questions.length}
          </span>
          <div class="question-text">${q.question_text}</div>
        </div>
        <button class="btn btn-tts btn-sm" id="team-speak">🔊 Eshitish</button>
      </div>

      <div class="options-grid">
        ${q.options.map((opt) => `<button class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}
      </div>

      <div id="team-feedback" class="feedback-box hidden"></div>
    `;

    containerEl.querySelector('#team-speak').addEventListener('click', () => {
      window.SoundManager.speak(q.question_text);
    });

    const fb = containerEl.querySelector('#team-feedback');
    containerEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const isCorrect = btn.dataset.opt === q.correct_answer;
        if (isCorrect) {
          btn.classList.add('correct');
          teamState.scores[teamState.turn] += 10;
          window.SoundManager.playCorrect();
          fb.className = 'feedback-box success';
          fb.innerHTML = `
            <div class="feedback-icon">🎉</div>
            <div class="feedback-content">
              <h3>Barakalla, ${activeTeamName}! (+10 ball)</h3>
              <p>To‘g‘ri javob: ${q.correct_answer}</p>
            </div>
            <button class="btn btn-primary" id="team-next">Keyingi navbat ➡</button>
          `;
        } else {
          btn.classList.add('wrong');
          window.SoundManager.playHint();
          fb.className = 'feedback-box hint';
          fb.innerHTML = `
            <div class="feedback-icon">💡</div>
            <div class="feedback-content">
              <h3>Afsus, bu safar xato!</h3>
              <p>To‘g‘ri javob: <strong>${q.correct_answer}</strong>. ${q.hint}</p>
            </div>
            <button class="btn btn-primary" id="team-next">Keyingi navbat ➡</button>
          `;
        }

        fb.querySelector('#team-next').addEventListener('click', () => {
          teamState.qIndex += 1;
          teamState.turn = teamState.turn === 0 ? 1 : 0;
          renderTeamStage(containerEl, onCelebrate);
        });
      });
    });
  }

  return {
    renderTeacherModal,
    startTeamGame
  };
})();
