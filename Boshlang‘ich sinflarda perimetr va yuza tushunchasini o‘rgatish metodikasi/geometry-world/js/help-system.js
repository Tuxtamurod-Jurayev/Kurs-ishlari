window.GW = window.GW || {};

GW.helpSystem = {
  currentHints: [],
  revealedCount: 0,

  setHints(hints = []) {
    this.currentHints = hints.length ? hints : [
      'Shaklning tashqi chegarasi yoki ichki maydoniga e’tibor bering.',
      'Tomonlar uzunligini yoki birlik kataklarni diqqat bilan sanang.',
      'Perimetr — chegaralar yig‘indisi, Yuza — ichki kataklar soni.'
    ];
    this.revealedCount = 0;
  },

  openModal() {
    if (this.revealedCount === 0) this.revealedCount = 1;
    this._render();
    GW.router.openModal('modal-help');
  },

  nextStep() {
    if (this.revealedCount < this.currentHints.length) {
      this.revealedCount++;
      this._render();
    }
  },

  _render() {
    const container = document.getElementById('help-steps-container');
    const nextBtn = document.getElementById('btn-next-help-step');
    if (!container) return;

    const titles = [
      '1-yordam: Yo‘naltiruvchi savol',
      '2-yordam: Metodik ko‘rsatma',
      '3-yordam: Ko‘rgazmali namuna'
    ];

    container.innerHTML = '';
    for (let i = 0; i < this.revealedCount; i++) {
      container.appendChild(GW.helpers.el('div', {
        className: 'help-step',
        html: `<strong>${titles[i] || `${i + 1}-maslahat`}</strong><span>${this.currentHints[i]}</span>`
      }));
    }

    if (nextBtn) {
      nextBtn.style.display = this.revealedCount >= this.currentHints.length ? 'none' : 'inline-flex';
    }
  }
};
