(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderAuthView() {
    const container = document.getElementById('auth-view');
    if (!container) return;

    let activeRole = 'teacher';

    const renderForm = () => {
      container.innerHTML = `
        <div class="auth-card">
          <div class="auth-hero">
            <div>
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">
                <div class="brand-logo" style="background:rgba(255,255,255,0.2);box-shadow:none;">
                  <i class="fa-solid fa-calculator"></i>
                </div>
                <div>
                  <strong style="font-size:1.15rem;display:block;">INTERAKTIV MATEMATIKA</strong>
                  <span style="font-size:0.82rem;opacity:0.85;">1–4-sinf ta’lim platformasi</span>
                </div>
              </div>
              <h1>Matematikani o‘yin va hamkorlik orqali o‘rganing!</h1>
              <p>9 ta interaktiv pedagogik metod, 5+ didaktik o‘yin va jonli dars boshqaruvi — barchasi bitta offline-tayyor tizimda.</p>
              <ul class="auth-features">
                <li><i class="fa-solid fa-chalkboard-user"></i> O‘qituvchi uchun to‘liq dars va guruh boshqaruvi</li>
                <li><i class="fa-solid fa-brain"></i> Aqliy hujum, Klaster, BBB, INSERT, Baliq skeleti</li>
                <li><i class="fa-solid fa-gamepad"></i> Domino, Bingo, Xatoni top, Geometriya va Poyga</li>
                <li><i class="fa-solid fa-chart-column"></i> Avtomatik tahlil va CSV hisobot eksporti</li>
              </ul>
            </div>
            <div style="font-size:0.8rem;opacity:0.78;margin-top:24px;">
              <i class="fa-solid fa-shield-halved"></i> Lokal saqlash rejimi: barcha ma’lumotlar qurilmangizda xavfsiz saqlanadi.
            </div>
          </div>

          <div class="auth-form-panel">
            <h2 style="margin-bottom:6px;">Platformaga kirish</h2>
            <p class="page-header-subtitle" style="margin-bottom:20px;">Davom etish uchun foydalanuvchi rolini tanlang</p>

            <div class="role-tabs" role="tablist">
              <button type="button" class="role-tab ${activeRole === 'teacher' ? 'active' : ''}" data-role="teacher" role="tab" aria-selected="${activeRole === 'teacher'}">
                <i class="fa-solid fa-chalkboard-user"></i> O‘qituvchi
              </button>
              <button type="button" class="role-tab ${activeRole === 'student' ? 'active' : ''}" data-role="student" role="tab" aria-selected="${activeRole === 'student'}">
                <i class="fa-solid fa-users"></i> O‘quvchi
              </button>
            </div>

            <form id="auth-form" novalidate>
              ${
                activeRole === 'teacher'
                  ? `
                <div class="form-group">
                  <label class="form-label" for="auth-login">Login</label>
                  <input id="auth-login" class="form-control" type="text" value="teacher" required autocomplete="username">
                </div>
                <div class="form-group">
                  <label class="form-label" for="auth-password">Parol</label>
                  <input id="auth-password" class="form-control" type="password" value="123" required autocomplete="current-password">
                </div>
                `
                  : `
                <div class="form-group">
                  <label class="form-label" for="auth-class-code">Sinf kodi</label>
                  <input id="auth-class-code" class="form-control" type="text" value="MATH3A" placeholder="Masalan: MATH3A" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="auth-student-code">O‘quvchi kodi yoki ismi</label>
                  <input id="auth-student-code" class="form-control" type="text" value="101" placeholder="Masalan: 101 yoki Ali" required>
                </div>
                `
              }
              <div id="auth-error" class="form-error hidden" role="alert"></div>
              <button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px;">
                <i class="fa-solid fa-right-to-bracket"></i> Tizimga kirish
              </button>
            </form>

            <div class="demo-hint">
              <strong><i class="fa-solid fa-circle-info"></i> Demo kirish ma’lumotlari:</strong><br>
              ${
                activeRole === 'teacher'
                  ? 'Login: <code>teacher</code> &nbsp;|&nbsp; Parol: <code>123</code>'
                  : 'Sinf kodi: <code>MATH3A</code> &nbsp;|&nbsp; O‘quvchi kodi: <code>101</code> (Ali) yoki <code>102</code> (Madina)'
              }
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('.role-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeRole = btn.dataset.role;
          renderForm();
        });
      });

      const form = document.getElementById('auth-form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const errEl = document.getElementById('auth-error');
        const db = IM.state.get().db;

        if (activeRole === 'teacher') {
          const login = document.getElementById('auth-login').value.trim();
          const pass = document.getElementById('auth-password').value.trim();
          const teacher = db.teachers.find((t) => t.login === login && t.password === pass);
          if (!teacher) {
            errEl.textContent = "Login yoki parol noto'g'ri! (Demo: teacher / 123)";
            errEl.classList.remove('hidden');
            return;
          }
          loginSuccess({ role: 'teacher', userId: teacher.id, name: teacher.name });
        } else {
          const classCode = document.getElementById('auth-class-code').value.trim().toUpperCase();
          const studentInput = document.getElementById('auth-student-code').value.trim().toLowerCase();
          const cls = db.classes.find((c) => c.code.toUpperCase() === classCode);
          if (!cls) {
            errEl.textContent = "Bunday sinf kodi topilmadi! (Demo: MATH3A)";
            errEl.classList.remove('hidden');
            return;
          }
          const student = db.students.find(
            (s) =>
              s.classId === cls.id &&
              (s.studentCode.toLowerCase() === studentInput || s.firstName.toLowerCase() === studentInput)
          );
          if (!student) {
            errEl.textContent = "Ushbu sinfda bunday o'quvchi topilmadi! (Demo: 101)";
            errEl.classList.remove('hidden');
            return;
          }
          loginSuccess({
            role: 'student',
            userId: student.id,
            classId: cls.id,
            name: `${student.firstName} ${student.lastName}`
          });
        }
      });
    };

    renderForm();
  }

  function loginSuccess(session) {
    IM.storage.setSession(session);
    IM.state.set({ session, currentRoute: 'dashboard' });
    IM.notifications.showToast(`Xush kelibsiz, ${session.name}!`, 'success');
    IM.app.showShell();
  }

  function logout() {
    IM.timer.pause();
    IM.storage.setSession(null);
    IM.state.set({ session: null, currentRoute: 'dashboard' });
    IM.app.showAuth();
  }

  IM.auth = { renderAuthView, logout };
})(window);
