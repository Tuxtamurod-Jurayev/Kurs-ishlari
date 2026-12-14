/* ==========================================================================
   1-ZONA: "SANOQ BOG'I" (0–10) — Reja II.a bo'limi
   1.1 Bosib sana! (Miqdoriy sanoq va 0 tushunchasi)
   1.2 Tartib bo'yicha top! (Tartib sanoq)
   1.3 Raqam va Miqdor juftligi
   ========================================================================== */

(function (global) {
  const Zone1 = {
    id: 1,
    title: '1-Zona: Sanoq bog‘i (0–10)',
    sublevels: [
      { id: '1.1', title: '1.1 Bosib sana!' },
      { id: '1.2', title: '1.2 Tartib sanoq' },
      { id: '1.3', title: '1.3 Raqam va miqdor' }
    ],

    render(stage, subId, App) {
      if (subId === '1.2') return this.renderOrdinal(stage, App);
      if (subId === '1.3') return this.renderMatch(stage, App);
      return this.renderTapCount(stage, App);
    },

    /* ----------------------------------------------------------------------
       1.1: BOSIB SANA! (Tap-to-Count + 0 soni raundi)
       ---------------------------------------------------------------------- */
    renderTapCount(stage, App) {
      const rounds = [
        { count: 4, item: 'apple', name: 'olma', prompt: 'Olmalarni birma-bir bosib sana va nechta ekanini tanla!' },
        { count: 6, item: 'star', name: 'yulduzcha', prompt: 'Yulduzchalarni bosib sana va jami sonini belgilagin!' },
        { count: 0, item: 'apple', name: 'olma', prompt: 'Savatga yaxshilab qara: savatda nechta olma bor?' },
        { count: 8, item: 'balloon', name: 'shar', prompt: 'Sharlarni bosib sana! Jami nechta shar bor?' },
        { count: 10, item: 'fish', name: 'baliqcha', prompt: 'Baliqchalarni sanab chiq va to‘g‘ri raqamni bos!' }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const r = rounds[roundIdx];
        let tappedCount = 0;
        roundWrong = 0;
        App.resetHintPulse();

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '1.1', roundIdx, rounds.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">${r.prompt}</div>
                <div class="instruction-sub">${r.count === 0 ? 'Diqqat: savat bo‘sh bo‘lsa qaysi raqam tanlanadi?' : 'Har bir narsani bosib sanashing mumkin, keyin pastdan raqamni tanla.'}</div>
              </div>
            </div>

            <div class="counting-arena" id="counting-arena">
              ${
                r.count === 0
                  ? `<div class="empty-basket-wrap">
                       ${Icons.basket()}
                       <span>Bo‘sh savat</span>
                     </div>`
                  : Array.from({ length: r.count }, (_, i) => `
                      <button class="count-item" data-idx="${i}" type="button" aria-label="${r.name} ${i + 1}">
                        ${Icons.object(r.item)}
                      </button>
                    `).join('')
              }
            </div>

            <div class="number-bar" id="number-bar">
              ${Array.from({ length: 11 }, (_, n) => `
                <button class="num-btn" data-num="${n}" type="button">${n}</button>
              `).join('')}
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '1.1');

        // Tap-to-count logic
        stage.querySelectorAll('.count-item').forEach((el) => {
          el.addEventListener('click', () => {
            if (el.classList.contains('counted')) return;
            tappedCount++;
            el.classList.add('counted');
            const badge = document.createElement('span');
            badge.className = 'count-badge';
            badge.textContent = tappedCount;
            el.appendChild(badge);
            AudioEngine.count(tappedCount);
          });
        });

        // Hint handler
        App.registerHint(() => {
          if (r.count === 0) {
            App.showFeedback('Savatda hech narsa yo‘q! Hech narsa yo‘qligini eng birinchi raqam bildiradi.', 'hint');
            const btn0 = stage.querySelector('[data-num="0"]');
            if (btn0) btn0.classList.add('hint-target');
          } else {
            const uncounted = stage.querySelector('.count-item:not(.counted)');
            if (uncounted) {
              uncounted.classList.add('hint-target');
              App.showFeedback('Avval barcha narsalarni bosib sanab chiq!', 'hint');
            } else {
              const lower = Math.max(0, r.count - 1);
              const upper = Math.min(10, r.count + 1);
              App.showFeedback(`To‘g‘ri javob ${lower} va ${upper} oralig‘ida! Oxirgi raqamga qara.`, 'hint');
            }
          }
        });

        // Answer buttons
        stage.querySelectorAll('.num-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const val = Number(btn.dataset.num);
            if (val === r.count) {
              btn.classList.add('state-correct');
              AudioEngine.correct();
              if (r.count === 0) {
                App.showFeedback('Barakalla! Nol (0) — hech narsa yo‘q degani!', 'success');
              } else {
                App.showFeedback(`To‘g‘ri topding! Jami ${r.count} ta ${r.name}.`, 'success');
              }
              setTimeout(() => {
                roundIdx++;
                if (roundIdx < rounds.length) {
                  drawRound();
                } else {
                  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                  App.completeSublevel('1.1', stars, '1.2', 1);
                }
              }, 950);
            } else {
              mistakes++;
              roundWrong++;
              btn.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => btn.classList.remove('state-wrong'), 450);
              if (r.count === 0) {
                App.showFeedback('Savat ichiga qara, u bo‘sh! Yana urinib ko‘r.', 'error');
              } else {
                App.showFeedback('Qaytadan sanab ko‘r: har bir narsani bosib sanasang oson bo‘ladi!', 'error');
              }
              if (roundWrong >= 2) App.pulseHint();
            }
          });
        });
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       1.2: TARTIB BO'YICHA TOP! (Tartib sanoq: 1-chi ... 7-chi)
       ---------------------------------------------------------------------- */
    renderOrdinal(stage, App) {
      const animals = [
        { emoji: '🐻', name: 'Ayiqcha' },
        { emoji: '🐰', name: 'Quyoncha' },
        { emoji: '🦊', name: 'Tulkicha' },
        { emoji: '🐼', name: 'Panda' },
        { emoji: '🦁', name: 'Shercha' },
        { emoji: '🐸', name: 'Qurbaqa' },
        { emoji: '🐶', name: 'Kuchukcha' }
      ];

      const targets = [4, 1, 6, 3, 7];
      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const targetPos = targets[roundIdx];
        roundWrong = 0;
        App.resetHintPulse();

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '1.2', roundIdx, targets.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">Chapdan boshlab <span style="color:#7C3AED;font-size:1.35rem;">${targetPos}-chi</span> hayvonchani bos!</div>
                <div class="instruction-sub">Tartib raqamini chapdan o‘ngga qarab sana: 1-chi, 2-chi, 3-chi...</div>
              </div>
            </div>

            <div class="ordinal-row" id="ordinal-row">
              <div class="ordinal-arrow">➡️ Chapdan o‘ngga qarab sanaymiz</div>
              ${animals.map((a, idx) => `
                <button class="animal-card" data-pos="${idx + 1}" type="button">
                  <span class="animal-emoji">${a.emoji}</span>
                  <span class="animal-name">${a.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '1.2');

        App.registerHint(() => {
          stage.querySelectorAll('.animal-card').forEach((card, i) => {
            if (i + 1 < targetPos && !card.querySelector('.ordinal-tag')) {
              const tag = document.createElement('span');
              tag.className = 'ordinal-tag';
              tag.textContent = `${i + 1}-chi`;
              card.appendChild(tag);
            }
          });
          App.showFeedback(`Chapdan sanab keldik: ${targetPos - 1}-chidan keyingi hayvonchani bos!`, 'hint');
        });

        stage.querySelectorAll('.animal-card').forEach((card) => {
          card.addEventListener('click', () => {
            const pos = Number(card.dataset.pos);
            if (!card.querySelector('.ordinal-tag')) {
              const tag = document.createElement('span');
              tag.className = 'ordinal-tag';
              tag.textContent = `${pos}-chi`;
              card.appendChild(tag);
            }

            if (pos === targetPos) {
              card.classList.add('state-correct');
              AudioEngine.correct();
              App.showFeedback(`Barakalla! ${animals[pos - 1].name} chapdan ${pos}-chi o‘rinda turibdi!`, 'success');
              setTimeout(() => {
                roundIdx++;
                if (roundIdx < targets.length) {
                  drawRound();
                } else {
                  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                  App.completeSublevel('1.2', stars, '1.3', 1);
                }
              }, 950);
            } else {
              mistakes++;
              roundWrong++;
              card.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => card.classList.remove('state-wrong'), 450);
              App.showFeedback(`Bu ${pos}-chi hayvoncha. Bizga ${targetPos}-chi kerak!`, 'error');
              if (roundWrong >= 2) App.pulseHint();
            }
          });
        });
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       1.3: RAQAM VA MIQDOR JUFTLIGI
       ---------------------------------------------------------------------- */
    renderMatch(stage, App) {
      const rounds = [
        { pairs: [3, 7, 0, 5], item: 'apple' },
        { pairs: [2, 9, 4, 8], item: 'star' },
        { pairs: [1, 6, 10, 0], item: 'brick' }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const shuffle = (arr) => {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };

      const drawRound = () => {
        const r = rounds[roundIdx];
        const rightOrder = shuffle(r.pairs);
        let selectedNum = null;
        let selectedNumEl = null;
        let matchedCount = 0;
        roundWrong = 0;
        App.resetHintPulse();

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '1.3', roundIdx, rounds.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">Chapdagi raqamni o‘ngdagi mos miqdor kartochkasi bilan juftla!</div>
                <div class="instruction-sub">Avval raqamni bos (yoki sudra), keyin mos rasmni bos.</div>
              </div>
            </div>

            <div style="text-align:center;">
              <div id="match-tip" class="click-place-tip hidden">Endi o‘ng tomondan mos miqdor kartochkasini bos!</div>
            </div>

            <div class="match-grid" id="match-grid">
              <div class="match-col">
                ${r.pairs.map((n) => `
                  <button class="tile match-card" data-drag-value="${n}" data-num-card="${n}" type="button">${n}</button>
                `).join('')}
              </div>
              <div class="match-col">
                ${rightOrder.map((n) => `
                  <button class="tile match-card" data-drop-id="qty-${n}" data-qty-card="${n}" type="button">
                    ${
                      n === 0
                        ? '<span style="font-size:1rem;color:#64748B;">Bo‘sh (0 ta)</span>'
                        : `<div class="dot-cluster">${Array.from({ length: n }, () => `<span class="dot-item">${Icons.object(r.item)}</span>`).join('')}</div>`
                    }
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '1.3');
        const grid = stage.querySelector('#match-grid');
        const tip = stage.querySelector('#match-tip');

        App.registerHint(() => {
          const openNum = stage.querySelector('[data-num-card]:not(.matched)');
          if (openNum) {
            const val = openNum.dataset.numCard;
            openNum.classList.add('hint-target');
            App.showFeedback(`Avval ${val} raqamini tanla va o‘ng tomonda aynan ${val} ta rasm bor kartochkani top!`, 'hint');
          }
        });

        DnD.bind(grid, {
          onSelectChange(active) {
            tip.classList.toggle('hidden', !active);
          },
          onDrop(valStr, targetEl, sourceEl) {
            const num = Number(valStr);
            const qty = Number(targetEl.dataset.qtyCard);
            if (num === qty) {
              sourceEl.classList.add('matched', 'placed', 'state-correct');
              targetEl.classList.add('matched', 'state-correct');
              targetEl.dataset.filled = '1';
              AudioEngine.correct();
              matchedCount++;
              App.showFeedback(`Ajoyib! ${num} raqami ${qty} ta obyektga mos!`, 'success');
              if (matchedCount === r.pairs.length) {
                setTimeout(() => {
                  roundIdx++;
                  if (roundIdx < rounds.length) {
                    drawRound();
                  } else {
                    const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                    App.completeSublevel('1.3', stars, null, 1, 2);
                  }
                }, 850);
              }
            } else {
              mistakes++;
              roundWrong++;
              targetEl.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => targetEl.classList.remove('state-wrong'), 450);
              App.showFeedback('Kartochkadagi narsalarni diqqat bilan sanab ko‘r!', 'error');
              if (roundWrong >= 2) App.pulseHint();
            }
          }
        });
      };

      drawRound();
    }
  };

  global.Zone1 = Zone1;
})(window);
