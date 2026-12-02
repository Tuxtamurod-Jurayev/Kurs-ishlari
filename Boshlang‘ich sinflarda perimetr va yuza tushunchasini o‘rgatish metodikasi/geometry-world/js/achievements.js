window.GW = window.GW || {};

GW.achievements = {
  checkAll() {
    const p = GW.state.progress;
    const newlyUnlocked = [];

    const rules = [
      { id: 'shape_master', ok: (p.topicStats.shapes?.correct || 0) >= 5 },
      { id: 'fence_master', ok: (p.topicStats.perimeter?.correct || 0) >= 10 },
      { id: 'area_master', ok: (p.topicStats.area?.correct || 0) >= 10 },
      { id: 'measure_master', ok: (p.topicStats.measurement?.correct || 0) >= 5 },
      { id: 'geo_builder', ok: (p.constructedCount || 0) >= 5 },
      { id: 'accurate_calc', ok: (p.bestStreak || 0) >= 10 },
      { id: 'geo_champion', ok: (p.championshipCompleted || 0) >= 1 }
    ];

    rules.forEach((rule) => {
      if (rule.ok && !p.unlockedBadges.includes(rule.id)) {
        p.unlockedBadges.push(rule.id);
        const info = GW.state.data.rewards.find((r) => r.id === rule.id);
        newlyUnlocked.push(info ? info.name : rule.id);
      }
    });

    newlyUnlocked.forEach((name) => {
      GW.helpers.toast(`Yangi mukofot ochildi: ${name}!`, 'reward');
    });
  },

  renderScreen() {
    const p = GW.state.progress;
    const summaryGrid = document.getElementById('stats-summary-grid');
    if (summaryGrid) {
      summaryGrid.innerHTML = '';
      const tiles = [
        { label: 'Umumiy ball', val: p.score, icon: 'fa-gem', color: '#4361EE' },
        { label: 'Yulduzlar', val: p.stars, icon: 'fa-star', color: '#F59E0B' },
        { label: 'To‘g‘ri javoblar', val: p.correctAnswers, icon: 'fa-circle-check', color: '#22C55E' },
        { label: 'Xato javoblar', val: p.wrongAnswers, icon: 'fa-triangle-exclamation', color: '#EF476F' },
        { label: 'Ochilgan hududlar', val: `${p.unlockedWorlds.length} / 8`, icon: 'fa-map', color: '#7950D8' }
      ];
      tiles.forEach((t) => {
        summaryGrid.appendChild(GW.helpers.el('div', {
          className: 'summary-tile',
          html: `
            <div class="summary-tile__icon" style="background:${t.color}"><i class="fa-solid ${t.icon}"></i></div>
            <div><span class="summary-tile__val">${t.val}</span><span class="summary-tile__label">${t.label}</span></div>
          `
        }));
      });
    }

    // Topic stats + recommendations
    const topicLabels = {
      shapes: 'Geometrik shakllar',
      perimeter: 'Perimetr',
      measurement: 'Uzunlikni o‘lchash',
      area: 'Yuza',
      rectangle: 'Kvadrat va to‘g‘ri to‘rtburchak',
      comparison: 'Perimetr va yuzani taqqoslash',
      'real-world': 'Hayotiy masalalar'
    };

    const topicList = document.getElementById('topic-stats-list');
    const weakTopics = [];
    if (topicList) {
      topicList.innerHTML = '';
      Object.entries(topicLabels).forEach(([key, label]) => {
        const st = p.topicStats[key] || { correct: 0, total: 0 };
        const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
        if (st.total > 0 && pct < 75) weakTopics.push({ key, label, pct });

        topicList.appendChild(GW.helpers.el('div', {
          className: 'topic-stat-row',
          html: `
            <div class="topic-stat-row__top"><span>${label}</span><span>${pct}% (${st.correct}/${st.total})</span></div>
            <div class="topic-stat-bar"><div class="topic-stat-bar__fill" style="width:${pct}%"></div></div>
          `
        }));
      });
    }

    const recBox = document.getElementById('recommendations-box');
    if (recBox) {
      if (weakTopics.length > 0) {
        recBox.innerHTML = `<strong><i class="fa-solid fa-wand-magic-sparkles"></i> Tavsiya etilgan mashqlar:</strong><p style="margin-top:0.35rem">${weakTopics.map((w) => `${w.label} (${w.pct}%)`).join(', ')} mavzularida qo‘shimcha mashq qilishni tavsiya qilamiz.</p>`;
      } else {
        recBox.innerHTML = `<strong><i class="fa-solid fa-star"></i> Ajoyib natija!</strong><p style="margin-top:0.35rem">Barcha mavzularda yaxshi ketyapsiz. Yangi hududlarni ochishda davom eting!</p>`;
      }
    }

    // Badges
    const badgesGrid = document.getElementById('badges-grid');
    if (badgesGrid) {
      badgesGrid.innerHTML = '';
      GW.state.data.rewards.forEach((r) => {
        const unlocked = p.unlockedBadges.includes(r.id);
        badgesGrid.appendChild(GW.helpers.el('div', {
          className: `reward-card ${unlocked ? 'reward-card--unlocked' : 'reward-card--locked'}`,
          html: `
            <div class="reward-card__icon"><i class="${r.icon}"></i></div>
            <strong>${r.name}</strong>
            <small>${r.desc}</small>
          `
        }));
      });
    }
  }
};
