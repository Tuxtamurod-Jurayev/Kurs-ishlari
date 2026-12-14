window.FaolMaktab = window.FaolMaktab || {};

(function () {
  const Config = window.FaolMaktab.Config;
  const State = window.FaolMaktab.State;
  const UI = window.FaolMaktab.UI;

  function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    function closeMobileMenu() {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    }

    navItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.view;
        navItems.forEach((n) => n.classList.remove('active'));
        btn.classList.add('active');
        views.forEach((v) => v.classList.remove('active'));
        const activeView = document.getElementById('view-' + target);
        if (activeView) activeView.classList.add('active');
        closeMobileMenu();
      });
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      sidebar.classList.add('open');
      backdrop.classList.add('open');
    });

    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileMenu);
    backdrop.addEventListener('click', closeMobileMenu);
  }

  function initNetworkIndicator() {
    const pill = document.getElementById('networkStatusPill');
    const text = document.getElementById('networkStatusText');

    function updateStatus() {
      if (navigator.onLine) {
        pill.classList.remove('is-offline');
        text.textContent = 'Onlayn';
      } else {
        pill.classList.add('is-offline');
        text.textContent = 'Oflayn (Kesh)';
      }
    }

    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    updateStatus();
  }

  function initActions() {
    // Modal close
    document.getElementById('closeModalBtn').addEventListener('click', UI.closeModal);
    document.getElementById('gameModal').addEventListener('click', (e) => {
      if (e.target.id === 'gameModal') UI.closeModal();
    });

    // Quick random unsolved task
    document.getElementById('quickRandomTaskBtn').addEventListener('click', () => {
      const all = State.getAllTasks();
      const unsolved = all.filter((t) => !State.isTaskCompleted(t.id));
      const pool = unsolved.length > 0 ? unsolved : all;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      UI.openZoneTask(pick.zoneId, pick.id);
    });

    // Event planner form
    document.getElementById('createEventBtn').addEventListener('click', () => {
      document.getElementById('eventTitleInput').focus();
    });

    document.getElementById('eventForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('eventTitleInput').value;
      const zoneId = document.getElementById('eventZoneSelect').value;
      const date = document.getElementById('eventDateInput').value;
      const leadId = document.getElementById('eventLeadSelect').value;
      const priority = document.getElementById('eventPrioritySelect').value;
      const goal = document.getElementById('eventGoalInput').value;

      State.addEvent({ title, zoneId, date, leadId, priority, goal });
      e.target.reset();
      UI.showToast('Yangi tadbir rejalashtirildi! +15 XP');
      UI.renderAll();
    });

    // Evaluate clubs
    document.getElementById('evaluateClubsBtn').addEventListener('click', () => {
      const res = State.evaluateClubAssignments();
      if (res.matchedCount >= 8) {
        UI.showToast(`Ajoyib! ${res.matchedCount}/${res.total} o‘quvchi mos joylashtirildi.${res.bonusXP ? ` +${res.bonusXP} XP!` : ''}`);
      } else {
        UI.showToast(`Hozircha ${res.matchedCount}/${res.total} o‘quvchi qiziqishiga mos. Kamida 8 tasini to‘g‘ri joylashtiring!`, 'warning');
      }
      UI.renderAll();
    });

    // How to play guide
    document.getElementById('howToPlayBtn').addEventListener('click', () => {
      UI.openModal('Qo‘llanma', '«Faol maktab» o‘yini bo‘yicha yo‘riqnoma');
      document.getElementById('modalBody').innerHTML = `
        <div class="stack-form">
          <p><strong>Maqsad:</strong> Maktabda sinfdan tashqari ishlarni tizimli, qiziqarli va pedagogik jihatdan to‘g‘ri tashkil etishni amalda o‘rganish.</p>
          <ul style="padding-left: 20px; margin: 8px 0; display:flex; flex-direction:column; gap:6px;">
            <li><strong>8 ta hudud:</strong> Jami ${State.getAllTasks().length} ta real pedagogik topshiriq va vaziyatlarni hal qiling.</li>
            <li><strong>10 ta mini-o‘yin:</strong> Tadbir konstruktori, to‘garak ustasi, nizo mediatori, xavfsizlik inspektori va boshqa amaliy simulyatsiyalarni o‘ynang.</li>
            <li><strong>Tadbirlar rejasi:</strong> Yangi tadbirlar tuzing, mas’ul sardorlarni tayinlang va bajarilgan tadbirlarni belgilang.</li>
            <li><strong>To‘garaklar:</strong> 10 nafar o‘quvchini qiziqishi va qobiliyatiga mos to‘garaklarga joylashtiring.</li>
            <li><strong>Avtomatik saqlash va Oflayn:</strong> Barcha natijalaringiz LocalStorage va IndexedDB da saqlanadi, internet bo‘lmasa ham ishlaydi.</li>
          </ul>
        </div>
      `;
    });

    // Reset progress
    document.getElementById('resetProgressBtn').addEventListener('click', async () => {
      if (confirm('Haqiqatan ham barcha ballar va natijalarni boshidan boshlamoqchimisiz?')) {
        await State.resetAll();
        UI.showToast('Natijalar boshlang‘ich holatga qaytarildi.', 'warning');
        UI.renderAll();
      }
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // SW registration skipped if unavailable
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initNetworkIndicator();
    initActions();
    registerServiceWorker();
    UI.renderAll();
  });
})();
