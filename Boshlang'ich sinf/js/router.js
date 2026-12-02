(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  const TEACHER_ROUTES = ['dashboard', 'classes', 'students', 'lessons', 'methods', 'games', 'assignments', 'results', 'reports', 'settings'];
  const STUDENT_ROUTES = ['dashboard', 'activities', 'methods', 'games', 'progress', 'profile'];

  function navigate(route) {
    const { session } = IM.state.get();
    if (!session) {
      IM.app.showAuth();
      return;
    }

    const allowed = session.role === 'teacher' ? TEACHER_ROUTES : STUDENT_ROUTES;
    const safeRoute = allowed.includes(route) ? route : 'dashboard';
    IM.state.set({ currentRoute: safeRoute });

    renderSidebar();
    renderHeader();
    renderMainContent(safeRoute, session.role);
    closeMobileSidebar();
  }

  function renderSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    const { session, currentRoute, db } = IM.state.get();
    const isTeacher = session.role === 'teacher';

    const teacherMenu = [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'classes', label: 'Sinflar', icon: 'fa-solid fa-school', badge: db.classes.length },
      { id: 'students', label: 'O‘quvchilar', icon: 'fa-solid fa-users', badge: db.students.length },
      { id: 'lessons', label: 'Darslar', icon: 'fa-solid fa-book-open', badge: db.lessons.length },
      { id: 'methods', label: 'Interaktiv metodlar', icon: 'fa-solid fa-lightbulb' },
      { id: 'games', label: 'Didaktik o‘yinlar', icon: 'fa-solid fa-gamepad' },
      { id: 'assignments', label: 'Topshiriqlar', icon: 'fa-solid fa-clipboard-list' },
      { id: 'results', label: 'Natijalar', icon: 'fa-solid fa-chart-column' },
      { id: 'reports', label: 'Hisobotlar', icon: 'fa-solid fa-file-export' },
      { id: 'settings', label: 'Sozlamalar', icon: 'fa-solid fa-gear' }
    ];

    const studentMenu = [
      { id: 'dashboard', label: 'Bosh sahifa', icon: 'fa-solid fa-gauge-high' },
      { id: 'activities', label: 'Topshiriqlar', icon: 'fa-solid fa-clipboard-list', badge: db.assignments.length },
      { id: 'methods', label: 'Interaktiv metodlar', icon: 'fa-solid fa-lightbulb' },
      { id: 'games', label: 'Didaktik o‘yinlar', icon: 'fa-solid fa-gamepad' },
      { id: 'progress', label: 'Natijalarim', icon: 'fa-solid fa-chart-column' },
      { id: 'profile', label: 'Mukofotlar va Profil', icon: 'fa-solid fa-trophy' }
    ];

    const items = isTeacher ? teacherMenu : studentMenu;

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <div class="brand-logo"><i class="fa-solid fa-calculator"></i></div>
        <div class="brand-text">
          <strong>INTERAKTIV MATH</strong>
          <span>${isTeacher ? 'O‘qituvchi paneli' : 'O‘quvchi paneli'}</span>
        </div>
      </div>

      <nav class="sidebar-nav" aria-label="Asosiy menyu">
        <div class="nav-section-label">${isTeacher ? 'Boshqaruv' : 'O‘quv bo‘limi'}</div>
        ${items
          .map(
            (item) => `
          <button type="button" class="nav-item ${currentRoute === item.id ? 'active' : ''}" data-route="${item.id}">
            <i class="${item.icon}"></i>
            <span>${item.label}</span>
            ${item.badge !== undefined ? `<span class="nav-badge">${item.badge}</span>` : ''}
          </button>
        `
          )
          .join('')}
      </nav>

      <div class="sidebar-footer">
        <button type="button" class="nav-item" id="sidebar-logout-btn" style="color:var(--danger);">
          <i class="fa-solid fa-right-from-bracket" style="color:var(--danger);"></i>
          <span>Tizimdan chiqish</span>
        </button>
      </div>
    `;

    sidebar.querySelectorAll('.nav-item[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.route));
    });

    document.getElementById('sidebar-logout-btn').addEventListener('click', IM.auth.logout);
  }

  function renderHeader() {
    const header = document.getElementById('app-header');
    if (!header) return;
    const { session, notifications } = IM.state.get();
    const unread = notifications.filter((n) => !n.read).length;

    header.innerHTML = `
      <div class="header-left">
        <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menyuni ochish">
          <i class="fa-solid fa-bars"></i>
        </button>
        <div class="header-title-wrap">
          <h2>Interaktiv Matematika</h2>
          <p>${session.role === 'teacher' ? '1–4-sinf o‘qituvchi boshqaruv tizimi' : 'Boshlang‘ich sinf o‘quvchi kabineti'}</p>
        </div>
      </div>

      <div class="header-actions">
        <button type="button" class="btn btn-outline btn-icon" id="hdr-notif-btn" aria-label="Bildirishnomalar" style="position:relative;">
          <i class="fa-solid fa-bell"></i>
          ${unread > 0 ? `<span style="position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:var(--danger);"></span>` : ''}
        </button>
        <div class="user-pill">
          <div class="avatar-circle">${IM.helpers.escapeHtml((session.name || 'U')[0].toUpperCase())}</div>
          <span style="font-weight:600;font-size:0.88rem;">${IM.helpers.escapeHtml(session.name)}</span>
        </div>
      </div>
    `;

    document.getElementById('mobile-menu-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('hdr-notif-btn').addEventListener('click', () => {
      const notifs = IM.state.get().notifications;
      IM.modal.open({
        title: 'Bildirishnomalar',
        bodyHtml: notifs.length
          ? notifs
              .map(
                (n) => `
              <div style="padding:10px 12px;border-bottom:1px solid var(--border);">
                <div>${IM.helpers.escapeHtml(n.text)}</div>
                <small style="color:var(--text-muted);">${IM.helpers.escapeHtml(n.time)}</small>
              </div>
            `
              )
              .join('')
          : '<p>Yangi bildirishnomalar yo‘q.</p>'
      });
    });
  }

  function renderMainContent(route, role) {
    const main = document.getElementById('main-content');
    if (!main) return;
    main.innerHTML = '';

    if (role === 'teacher') {
      const map = {
        dashboard: IM.teacher.renderDashboard,
        classes: IM.teacherClasses.renderClasses,
        students: IM.teacherStudents.renderStudents,
        lessons: IM.teacherLessons.renderLessons,
        methods: IM.methodsHub.renderHub,
        games: IM.gamesHub.renderHub,
        assignments: IM.teacherAssignments.renderAssignments,
        results: (c) => IM.teacherReports.renderReports(c, true),
        reports: (c) => IM.teacherReports.renderReports(c, false),
        settings: IM.teacher.renderSettings
      };
      (map[route] || IM.teacher.renderDashboard)(main);
    } else {
      const map = {
        dashboard: IM.student.renderDashboard,
        activities: IM.studentActivities.renderActivities,
        methods: IM.methodsHub.renderHub,
        games: IM.gamesHub.renderHub,
        progress: IM.studentProgress.renderProgress,
        profile: IM.studentProfile.renderProfile
      };
      (map[route] || IM.student.renderDashboard)(main);
    }
  }

  function openMobileSidebar() {
    document.getElementById('sidebar')?.classList.add('open');
    document.getElementById('sidebar-backdrop')?.classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('open');
  }

  IM.router = { navigate, openMobileSidebar, closeMobileSidebar };
})(window);
