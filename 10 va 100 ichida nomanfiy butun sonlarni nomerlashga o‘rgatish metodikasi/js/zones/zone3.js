/* ==========================================================================
   3-ZONA: "O'NLIKLAR FABRIKASI" (10–100) — Reja II.c bo'limi
   3.1 Bloklardan son yasa! (Base-10 modeli)
   3.2 Sehrli Cho't (Abakus) — O'qish va Yig'ish rejimlari
   3.3 100 lik jadvalda yashiringan son
   3.4 Tezkor Do'kon (10 so'mlik va 1 so'mlik tangalar)
   ========================================================================== */

(function (global) {
  const Zone3 = {
    id: 3,
    title: '3-Zona: O‘nliklar fabrikasi (10–100)',
    sublevels: [
      { id: '3.1', title: '3.1 Base-10 bloklar' },
      { id: '3.2', title: '3.2 Sehrli Cho‘t' },
      { id: '3.3', title: '3.3 100 lik jadval' },
      { id: '3.4', title: '3.4 Tezkor Do‘kon' }
    ],

    render(stage, subId, App) {
      if (subId === '3.2') return this.renderAbacus(stage, App);
      if (subId === '3.3') return this.renderChart100(stage, App);
      if (subId === '3.4') return this.renderShop(stage, App);
      return this.renderBase10(stage, App);
    },

    /* ----------------------------------------------------------------------
       3.1: BLOKLARDAN SON YASA! (Base-10 ko'rgazmali modeli)
       ---------------------------------------------------------------------- */
    renderBase10(stage, App) {
      const targets = [34, 50, 27, 68, 100];
      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const target = targets[roundIdx];
        let tens = 0;
        let ones = 0;
        roundWrong = 0;
        App.resetHintPulse();

        const updateView = () => {
          const total = tens * 10 + ones;
          const tensHolder = stage.querySelector('#tens-holder');
          const onesHolder = stage.querySelector('#ones-holder');
          const formula = stage.querySelector('#base10-formula');

          if (tens === 10 && ones === 0) {
            tensHolder.innerHTML = `
              <div class="placed-block" data-remove="ten" title="Olib tashlash uchun bos" style="display:flex;flex-direction:column;align-items:center;gap:4px;">
                ${Icons.hundredFlat(108)}
                <span style="font-size:0.78rem;font-weight:800;color:#6D28D9;">10 ta o‘nlik = 1 yuzlik (100)</span>
              </div>`;
          } else {
            tensHolder.innerHTML = Array.from({ length: tens }, () => `
              <div class="placed-block" data-remove="ten" title="Olib tashlash uchun bos">${Icons.tenRod(102)}</div>
            `).join('') || '<span style="color:#94A3B8;font-weight:700;">O‘nlik qo‘shing</span>';
          }

          onesHolder.innerHTML = Array.from({ length: ones }, () => `
            <div class="placed-block" data-remove="one" title="Olib tashlash uchun bos">${Icons.oneCube(30)}</div>
          `).join('') || '<span style="color:#94A3B8;font-weight:700;">Birlik qo‘shing</span>';

          formula.textContent = `${tens} o‘nlik + ${ones} birlik = ${total}`;

          tensHolder.querySelectorAll('[data-remove="ten"]').forEach((el) => {
            el.addEventListener('click', () => {
              if (tens > 0) {
                tens--;
                AudioEngine.click();
                updateView();
              }
            });
          });
          onesHolder.querySelectorAll('[data-remove="one"]').forEach((el) => {
            el.addEventListener('click', () => {
              if (ones > 0) {
                ones--;
                AudioEngine.click();
                updateView();
              }
            });
          });
        };

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '3.1', roundIdx, targets.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">Bloklardan <span style="color:#1D4ED8;font-size:1.5rem;">${target}</span> sonini yig‘!</div>
                <div class="instruction-sub">Chapdagi qutilardan o‘nlik va birlik bloklarni bosib qo‘sh. Ortiqcha blokni olib tashlash uchun ustiga bos.</div>
              </div>
            </div>

            <div class="base10-layout">
              <div class="base10-palette">
                <button class="btn palette-item" id="add-ten-btn" type="button">
                  ${Icons.tenRod(76)}
                  <span style="color:#15803D;">+ 1 ta O‘nlik (10)</span>
                </button>
                <button class="btn palette-item" id="add-one-btn" type="button">
                  ${Icons.oneCube(38)}
                  <span style="color:#B45309;">+ 1 ta Birlik (1)</span>
                </button>
                <button class="btn btn-secondary" id="clear-base10-btn" type="button">Tozalash</button>
              </div>

              <div class="base10-workspace">
                <div class="workspace-columns">
                  <div class="place-col tens">
                    <div class="place-col-title">O‘nliklar (10 talik ustun)</div>
                    <div class="blocks-holder" id="tens-holder"></div>
                  </div>
                  <div class="place-col ones">
                    <div class="place-col-title">Birliklar (1 talik kubcha)</div>
                    <div class="blocks-holder" id="ones-holder"></div>
                  </div>
                </div>

                <div class="base10-counter-bar">
                  <div class="counter-formula" id="base10-formula">0 o‘nlik + 0 birlik = 0</div>
                  <button class="btn btn-success" id="check-base10-btn" type="button">Tekshirish ✅</button>
                </div>
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '3.1');
        updateView();

        stage.querySelector('#add-ten-btn').addEventListener('click', () => {
          if (tens < 10) {
            tens++;
            AudioEngine.pop();
            updateView();
          }
        });

        stage.querySelector('#add-one-btn').addEventListener('click', () => {
          if (ones < 9) {
            ones++;
            AudioEngine.pop();
            updateView();
          } else {
            App.showFeedback('10 ta birlik 1 ta o‘nlikka aylanadi! Yashil o‘nlik ustunchadan foydalan.', 'hint');
          }
        });

        stage.querySelector('#clear-base10-btn').addEventListener('click', () => {
          tens = 0;
          ones = 0;
          AudioEngine.click();
          updateView();
        });

        App.registerHint(() => {
          const needTens = Math.floor(target / 10);
          const needOnes = target % 10;
          if (tens !== needTens) {
            stage.querySelector('#add-ten-btn').classList.add('hint-target');
            App.showFeedback(`${target} sonida nechta o‘nlik bor? Chapdagi raqamga qara!`, 'hint');
          } else if (ones !== needOnes) {
            stage.querySelector('#add-one-btn').classList.add('hint-target');
            App.showFeedback(`O‘nliklar to‘g‘ri! Endi ${target} sonining birliklar qismiga qara.`, 'hint');
          }
        });

        stage.querySelector('#check-base10-btn').addEventListener('click', () => {
          const total = tens * 10 + ones;
          if (total === target) {
            AudioEngine.correct();
            App.showFeedback(`Barakalla! ${target} = ${tens} o‘nlik va ${ones} birlik!`, 'success');
            setTimeout(() => {
              roundIdx++;
              if (roundIdx < targets.length) {
                drawRound();
              } else {
                const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                App.completeSublevel('3.1', stars, '3.2', 3);
              }
            }, 950);
          } else {
            mistakes++;
            roundWrong++;
            AudioEngine.wrong();
            const bar = stage.querySelector('.base10-counter-bar');
            bar.classList.add('state-wrong');
            setTimeout(() => bar.classList.remove('state-wrong'), 450);
            App.showFeedback(`Hozir ${total} yig‘ildi, bizga esa ${target} kerak!`, 'error');
            if (roundWrong >= 2) App.pulseHint();
          }
        });
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       3.2: SEHRLI CHO'T (ABAKUS) — O'qish va Yig'ish rejimlari
       ---------------------------------------------------------------------- */
    renderAbacus(stage, App) {
      const rounds = [
        { mode: 'read', number: 52, prompt: 'Cho‘tdagi munchoqlarni sana va qaysi son hosil bo‘lganini ter!' },
        { mode: 'build', number: 48, prompt: 'Cho‘tda 48 sonini yig‘! O‘nlik va birlik ustunlariga munchoq qo‘sh.' },
        { mode: 'read', number: 30, prompt: 'Diqqat! Birlik ustuni bo‘sh. Cho‘tda qaysi son ko‘rsatilgan?' },
        { mode: 'build', number: 70, prompt: 'Cho‘tda 70 sonini yig‘!' }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const r = rounds[roundIdx];
        let tens = r.mode === 'read' ? Math.floor(r.number / 10) : 0;
        let ones = r.mode === 'read' ? r.number % 10 : 0;
        let typed = '';
        roundWrong = 0;
        App.resetHintPulse();

        const renderBeads = () => {
          const tRod = stage.querySelector('#rod-tens');
          const oRod = stage.querySelector('#rod-ones');
          tRod.innerHTML = Array.from({ length: tens }, () => '<div class="abacus-bead tens"></div>').join('');
          oRod.innerHTML = Array.from({ length: ones }, () => '<div class="abacus-bead ones"></div>').join('');
          const liveRead = stage.querySelector('#abacus-live-val');
          if (liveRead) liveRead.textContent = `${tens} o‘nlik, ${ones} birlik`;
        };

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '3.2', roundIdx, rounds.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">${r.prompt}</div>
                <div class="instruction-sub">${r.mode === 'read' ? '1-rejim (O‘qish): chap ustun — O‘nlik, o‘ng ustun — Birlik.' : '2-rejim (Yig‘ish): + va − tugmalari orqali (yoki ustunni bosib) munchoq qo‘sh.'}</div>
              </div>
            </div>

            <div class="abacus-layout">
              <div class="abacus-frame">
                <div class="abacus-rod-col">
                  <div class="abacus-rod" id="rod-tens" title="O‘nlik ustuni"></div>
                  <div class="abacus-rod-label">O‘nlik</div>
                  ${r.mode === 'build' ? `
                    <div class="abacus-controls">
                      <button class="btn" id="tens-minus" type="button">−</button>
                      <button class="btn" id="tens-plus" type="button">+</button>
                    </div>` : ''}
                </div>
                <div class="abacus-rod-col">
                  <div class="abacus-rod" id="rod-ones" title="Birlik ustuni"></div>
                  <div class="abacus-rod-label">Birlik</div>
                  ${r.mode === 'build' ? `
                    <div class="abacus-controls">
                      <button class="btn" id="ones-minus" type="button">−</button>
                      <button class="btn" id="ones-plus" type="button">+</button>
                    </div>` : ''}
                </div>
              </div>

              <div class="abacus-panel">
                ${
                  r.mode === 'read'
                    ? `
                      <div class="numpad-display" id="numpad-display">__</div>
                      <div class="numpad-grid">
                        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button class="num-btn" data-digit="${d}" type="button">${d}</button>`).join('')}
                        <button class="num-btn" id="pad-clear" type="button" style="font-size:1rem;">⌫</button>
                        <button class="num-btn" data-digit="0" type="button">0</button>
                        <button class="btn btn-success" id="pad-ok" type="button" style="height:54px;padding:0;">OK</button>
                      </div>
                    `
                    : `
                      <div style="font-size:1.1rem;font-weight:800;color:#64748B;">Maqsadli son:</div>
                      <div class="numpad-display">${r.number}</div>
                      <div id="abacus-live-val" style="font-weight:800;color:#15803D;">0 o‘nlik, 0 birlik</div>
                      <button class="btn btn-success" id="abacus-check-btn" type="button">Tekshirish ✅</button>
                    `
                }
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '3.2');
        renderBeads();

        const handleSuccess = () => {
          AudioEngine.correct();
          App.showFeedback(`Barakalla! ${r.number} soni — ${Math.floor(r.number / 10)} o‘nlik va ${r.number % 10} birlik!`, 'success');
          setTimeout(() => {
            roundIdx++;
            if (roundIdx < rounds.length) {
              drawRound();
            } else {
              const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
              App.completeSublevel('3.2', stars, '3.3', 3);
            }
          }, 950);
        };

        const handleWrong = (msg) => {
          mistakes++;
          roundWrong++;
          AudioEngine.wrong();
          App.showFeedback(msg, 'error');
          if (roundWrong >= 2) App.pulseHint();
        };

        App.registerHint(() => {
          if (r.mode === 'read') {
            App.showFeedback(`Avval chapdagi yashil munchoqlarni sana (o‘nlik), keyin o‘ngdagi sariq munchoqlarni (birlik)!`, 'hint');
          } else {
            App.showFeedback(`${r.number} sonining chap raqami — O‘nlik ustuniga, o‘ng raqami — Birlik ustuniga mos!`, 'hint');
          }
        });

        if (r.mode === 'read') {
          const disp = stage.querySelector('#numpad-display');
          stage.querySelectorAll('[data-digit]').forEach((btn) => {
            btn.addEventListener('click', () => {
              if (typed.length < 2) {
                typed += btn.dataset.digit;
                disp.textContent = typed;
                AudioEngine.click();
              }
            });
          });
          stage.querySelector('#pad-clear').addEventListener('click', () => {
            typed = typed.slice(0, -1);
            disp.textContent = typed || '__';
            AudioEngine.click();
          });
          stage.querySelector('#pad-ok').addEventListener('click', () => {
            if (Number(typed) === r.number && typed.length > 0) {
              disp.classList.add('state-correct');
              handleSuccess();
            } else {
              disp.classList.add('state-wrong');
              setTimeout(() => disp.classList.remove('state-wrong'), 450);
              handleWrong('Munchoqlarni qaytadan sana! O‘nlik va birlik xonasiga e’tibor ber.');
            }
          });
        } else {
          const addTen = () => { if (tens < 9) { tens++; AudioEngine.pop(); renderBeads(); } };
          const subTen = () => { if (tens > 0) { tens--; AudioEngine.click(); renderBeads(); } };
          const addOne = () => { if (ones < 9) { ones++; AudioEngine.pop(); renderBeads(); } };
          const subOne = () => { if (ones > 0) { ones--; AudioEngine.click(); renderBeads(); } };

          stage.querySelector('#tens-plus').addEventListener('click', addTen);
          stage.querySelector('#tens-minus').addEventListener('click', subTen);
          stage.querySelector('#ones-plus').addEventListener('click', addOne);
          stage.querySelector('#ones-minus').addEventListener('click', subOne);
          stage.querySelector('#rod-tens').addEventListener('click', addTen);
          stage.querySelector('#rod-ones').addEventListener('click', addOne);

          stage.querySelector('#abacus-check-btn').addEventListener('click', () => {
            if (tens * 10 + ones === r.number) {
              handleSuccess();
            } else {
              handleWrong(`Hozir cho‘tda ${tens * 10 + ones} turibdi, bizga ${r.number} kerak!`);
            }
          });
        }
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       3.3: 100 LIK JADVALDA YASHIRINGAN SON (Didaktik o'yin)
       ---------------------------------------------------------------------- */
    renderChart100(stage, App) {
      const quests = [
        { anchor: 45, answer: 46, prompt: '45 dan 1 ta katta sonni top! (O‘ng tomondagi qo‘shnisi)' },
        { anchor: 32, answer: 42, prompt: '32 dan 1 ta o‘nlik katta sonni top! (Bir qator pastda)' },
        { anchor: 60, answer: 59, prompt: '60 dan 1 ta kichik sonni top!' },
        { anchor: 78, answer: 68, prompt: '78 dan 1 ta o‘nlik kichik sonni top! (Bir qator yuqorida)' },
        { anchor: 99, answer: 100, prompt: '99 dan 1 ta katta eng katta sonni top!' }
      ];

      const hiddenPool = new Set([46, 42, 59, 68, 100, 14, 25, 37, 51, 73, 84, 92]);
      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const q = quests[roundIdx];
        roundWrong = 0;
        App.resetHintPulse();

        let cellsHtml = '';
        for (let n = 1; n <= 100; n++) {
          const isMystery = hiddenPool.has(n);
          const isAnchor = n === q.anchor;
          cellsHtml += `<button class="chart-cell ${isMystery ? 'mystery' : ''} ${isAnchor ? 'anchor' : ''}" data-n="${n}" type="button">${isMystery ? '?' : n}</button>`;
        }

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '3.3', roundIdx, quests.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">${q.prompt}</div>
                <div class="instruction-sub">Ko‘k katak (${q.anchor}) — tayanch son. Yashiringan (?) katakni topib bos!</div>
              </div>
            </div>

            <div class="chart100-grid" id="chart100-grid">
              ${cellsHtml}
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '3.3');

        App.registerHint(() => {
          const anchorEl = stage.querySelector(`[data-n="${q.anchor}"]`);
          if (anchorEl) anchorEl.classList.add('hint-target');
          const diff = q.answer - q.anchor;
          const dir = diff === 1 ? 'o‘ngdagi' : diff === -1 ? 'chapdagi' : diff === 10 ? 'pastdagi' : 'yuqoridagi';
          App.showFeedback(`${q.anchor} katagidan ${dir} qo‘shni katakka qara!`, 'hint');
        });

        stage.querySelectorAll('.chart-cell').forEach((cell) => {
          cell.addEventListener('click', () => {
            const val = Number(cell.dataset.n);
            if (val === q.answer) {
              cell.classList.remove('mystery');
              cell.classList.add('found', 'state-correct');
              cell.innerHTML = `⭐${val}`;
              hiddenPool.delete(val);
              AudioEngine.correct();
              App.showFeedback(`Barakalla! Yashiringan son ${val} edi!`, 'success');
              setTimeout(() => {
                roundIdx++;
                if (roundIdx < quests.length) {
                  drawRound();
                } else {
                  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                  App.completeSublevel('3.3', stars, '3.4', 3);
                }
              }, 950);
            } else {
              mistakes++;
              roundWrong++;
              cell.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => cell.classList.remove('state-wrong'), 450);
              App.showFeedback(`Bu ${val} katagi. Tayanch son (${q.anchor}) atrofini tekshir!`, 'error');
              if (roundWrong >= 2) App.pulseHint();
            }
          });
        });
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       3.4: TEZKOR DO'KON (Interaktiv didaktik o'yin)
       ---------------------------------------------------------------------- */
    renderShop(stage, App) {
      const toys = [
        { emoji: '🚗', name: 'Poyga mashinasi', price: 65 },
        { emoji: '🧸', name: 'Yumshoq ayiqcha', price: 43 },
        { emoji: '🚀', name: 'Kosmik raketa', price: 80 },
        { emoji: '⚽', name: 'Futbol to‘pi', price: 29 }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const toy = toys[roundIdx];
        let coins10 = 0;
        let coins1 = 0;
        roundWrong = 0;
        App.resetHintPulse();

        const updateRegister = () => {
          const sum = coins10 * 10 + coins1;
          const tray = stage.querySelector('#register-tray');
          const sumLabel = stage.querySelector('#register-sum');

          let html = '';
          for (let i = 0; i < coins10; i++) {
            html += `<div class="coin-visual coin-10 tray-coin" data-rem="10" title="Olib tashlash">10</div>`;
          }
          for (let i = 0; i < coins1; i++) {
            html += `<div class="coin-visual coin-1 tray-coin" data-rem="1" title="Olib tashlash">1</div>`;
          }
          tray.innerHTML = html || '<span style="color:#94A3B8;font-weight:700;">Tangalarni kassaga tashlang...</span>';
          sumLabel.textContent = `Kassada: ${sum} so‘m (${coins10} ta 10 so‘mlik, ${coins1} ta 1 so‘mlik)`;

          tray.querySelectorAll('[data-rem]').forEach((el) => {
            el.addEventListener('click', () => {
              if (el.dataset.rem === '10' && coins10 > 0) coins10--;
              if (el.dataset.rem === '1' && coins1 > 0) coins1--;
              AudioEngine.click();
              updateRegister();
            });
          });
        };

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '3.4', roundIdx, toys.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">"${toy.name}" o‘yinchog‘ini sotib olish uchun aniq <span style="color:#B91C1C;">${toy.price} so‘m</span> to‘la!</div>
                <div class="instruction-sub">10 so‘mlik va 1 so‘mlik tangalarni bosib kassaga tashla.</div>
              </div>
            </div>

            <div class="shop-layout">
              <div class="shop-shelf">
                <div class="toy-display">${toy.emoji}</div>
                <div class="toy-name">${toy.name}</div>
                <div class="price-tag">${toy.price} so‘m</div>
              </div>

              <div class="shop-register">
                <div class="coin-wallet">
                  <button class="btn coin-btn" id="btn-coin-10" type="button">
                    <div class="coin-visual coin-10">10</div>
                    <span>10 so‘mlik</span>
                  </button>
                  <button class="btn coin-btn" id="btn-coin-1" type="button">
                    <div class="coin-visual coin-1">1</div>
                    <span>1 so‘mlik</span>
                  </button>
                </div>

                <div class="register-tray" id="register-tray"></div>

                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                  <div id="register-sum" style="font-weight:800;color:#1E293B;">Kassada: 0 so‘m</div>
                  <div style="display:flex;gap:8px;">
                    <button class="btn btn-secondary" id="shop-clear" type="button">Tozalash</button>
                    <button class="btn btn-success" id="shop-buy" type="button">Sotib olish 🛒</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '3.4');
        updateRegister();

        stage.querySelector('#btn-coin-10').addEventListener('click', () => {
          if (coins10 < 10) {
            coins10++;
            AudioEngine.coin();
            updateRegister();
          }
        });

        stage.querySelector('#btn-coin-1').addEventListener('click', () => {
          if (coins1 < 15) {
            coins1++;
            AudioEngine.coin();
            updateRegister();
          }
        });

        stage.querySelector('#shop-clear').addEventListener('click', () => {
          coins10 = 0;
          coins1 = 0;
          AudioEngine.click();
          updateRegister();
        });

        App.registerHint(() => {
          const need10 = Math.floor(toy.price / 10);
          const need1 = toy.price % 10;
          if (coins10 !== need10) {
            stage.querySelector('#btn-coin-10').classList.add('hint-target');
            App.showFeedback(`${toy.price} so‘m uchun nechta 10 so‘mlik tanga kerak? O‘nliklar xonasiga qara!`, 'hint');
          } else {
            stage.querySelector('#btn-coin-1').classList.add('hint-target');
            App.showFeedback(`10 so‘mliklar to‘g‘ri! Endi ${need1} ta 1 so‘mlik tanga qo‘sh.`, 'hint');
          }
        });

        stage.querySelector('#shop-buy').addEventListener('click', () => {
          const sum = coins10 * 10 + coins1;
          if (sum === toy.price) {
            AudioEngine.correct();
            App.showFeedback(`Ajoyib! ${toy.name} sotib olindi! (${toy.price} so‘m)`, 'success');
            setTimeout(() => {
              roundIdx++;
              if (roundIdx < toys.length) {
                drawRound();
              } else {
                const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                App.completeSublevel('3.4', stars, null, 3, 4);
              }
            }, 950);
          } else {
            mistakes++;
            roundWrong++;
            AudioEngine.wrong();
            const tray = stage.querySelector('#register-tray');
            tray.classList.add('state-wrong');
            setTimeout(() => tray.classList.remove('state-wrong'), 450);
            const diffMsg = sum < toy.price ? 'Pul yetmadi' : 'Pul ortiqcha bo‘lib ketdi';
            App.showFeedback(`${diffMsg}! Kassada ${sum} so‘m bor, narxi esa ${toy.price} so‘m.`, 'error');
            if (roundWrong >= 2) App.pulseHint();
          }
        });
      };

      drawRound();
    }
  };

  global.Zone3 = Zone3;
})(window);
