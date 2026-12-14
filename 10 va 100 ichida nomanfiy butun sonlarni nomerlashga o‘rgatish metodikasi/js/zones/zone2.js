/* ==========================================================================
   2-ZONA: "SONLAR UYCHASI VA TAROZI" (0–10) — Reja II.b bo'limi
   2.1 Sonlar poyezdi (Natural ketma-ketlik va qo'shni sonlar)
   2.2 Sonlar uychasi (Sonlarning tarkibi)
   2.3 Ochko'z Timsoh / Tarozi (Sonlarni taqqoslash: <, >, =)
   ========================================================================== */

(function (global) {
  const Zone2 = {
    id: 2,
    title: '2-Zona: Sonlar uychasi va Tarozi (0–10)',
    sublevels: [
      { id: '2.1', title: '2.1 Sonlar poyezdi' },
      { id: '2.2', title: '2.2 Sonlar uychasi' },
      { id: '2.3', title: '2.3 Timsoh va Tarozi' }
    ],

    render(stage, subId, App) {
      if (subId === '2.2') return this.renderHouse(stage, App);
      if (subId === '2.3') return this.renderCompare(stage, App);
      return this.renderTrain(stage, App);
    },

    /* ----------------------------------------------------------------------
       2.1: SONLAR POYEZDI (Ketma-ketlik va qo'shni sonlar)
       ---------------------------------------------------------------------- */
    renderTrain(stage, App) {
      const rounds = [
        {
          mode: 'seq',
          prompt: 'Tushib qolgan vagonlarni to‘g‘ri tartibda joyiga qo‘y!',
          wagons: [1, 2, null, 4, 5, null, 7],
          answers: [3, 6],
          choices: [3, 6, 8, 2]
        },
        {
          mode: 'seq',
          prompt: 'Poyezd yo‘lga chiqishi uchun bo‘sh vagonlarni to‘ldir!',
          wagons: [4, null, 6, 7, null, 9, 10],
          answers: [5, 8],
          choices: [5, 8, 3, 1]
        },
        {
          mode: 'neighbor',
          prompt: '6 sonining oldingi va keyingi qo‘shni sonlarini top!',
          center: 6,
          choices: [5, 7, 4, 8]
        },
        {
          mode: 'neighbor',
          prompt: '9 sonining oldingi va keyingi qo‘shni sonlarini ulagin!',
          center: 9,
          choices: [8, 10, 7, 6]
        }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const r = rounds[roundIdx];
        roundWrong = 0;
        App.resetHintPulse();

        let wagonsHtml = '';
        let totalSlots = 0;

        if (r.mode === 'seq') {
          let ansPtr = 0;
          wagonsHtml = r.wagons.map((w, i) => {
            if (w === null) {
              const expected = r.answers[ansPtr++];
              totalSlots++;
              return `<div class="wagon wagon-slot" data-drop-id="slot-${i}" data-expected="${expected}">?</div>`;
            }
            return `<div class="wagon">${w}</div>`;
          }).join('');
        } else {
          totalSlots = 2;
          wagonsHtml = `
            <div class="wagon wagon-slot" data-drop-id="prev" data-expected="${r.center - 1}">
              <span class="wagon-label">Oldingi qo‘shni</span>?
            </div>
            <div class="wagon neighbor-center">${r.center}</div>
            <div class="wagon wagon-slot" data-drop-id="next" data-expected="${r.center + 1}">
              <span class="wagon-label">Keyingi qo‘shni</span>?
            </div>
          `;
        }

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '2.1', roundIdx, rounds.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">${r.prompt}</div>
                <div class="instruction-sub">Vagon raqamini sudrab qo‘y yoki avval raqamni, keyin bo‘sh vagonni bos.</div>
              </div>
            </div>

            <div style="text-align:center;">
              <div id="train-tip" class="click-place-tip hidden">Endi qayerga qo‘yishni bos!</div>
            </div>

            <div id="train-game-area">
              <div class="train-track">
                <div class="train-line">
                  <div class="train-loco">${Icons.locomotive()}</div>
                  ${wagonsHtml}
                </div>
              </div>

              <div class="tray-area">
                ${r.choices.map((c) => `
                  <button class="tile" data-drag-value="${c}" type="button">${c}</button>
                `).join('')}
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '2.1');
        let filledCount = 0;
        const area = stage.querySelector('#train-game-area');
        const tip = stage.querySelector('#train-tip');

        App.registerHint(() => {
          const openSlot = area.querySelector('.wagon-slot:not([data-filled])');
          if (openSlot) {
            openSlot.classList.add('hint-target');
            if (r.mode === 'neighbor') {
              App.showFeedback(`Oldingi qo‘shni 1 ta kichik, keyingi qo‘shni esa 1 ta katta bo‘ladi!`, 'hint');
            } else {
              App.showFeedback(`Sariq yonib turgan vagondan oldingi songa 1 qo‘shib ko‘r!`, 'hint');
            }
          }
        });

        DnD.bind(area, {
          onSelectChange(active) {
            tip.classList.toggle('hidden', !active);
          },
          onDrop(valStr, targetEl, sourceEl) {
            const val = Number(valStr);
            const expected = Number(targetEl.dataset.expected);
            if (val === expected) {
              targetEl.dataset.filled = '1';
              targetEl.classList.remove('wagon-slot', 'hint-target');
              targetEl.classList.add('state-correct');
              const label = targetEl.querySelector('.wagon-label');
              targetEl.innerHTML = (label ? label.outerHTML : '') + val;
              sourceEl.classList.add('placed');
              AudioEngine.correct();
              filledCount++;
              App.showFeedback('Barakalla! Vagon o‘z joyiga ulandi!', 'success');
              if (filledCount === totalSlots) {
                setTimeout(() => {
                  roundIdx++;
                  if (roundIdx < rounds.length) {
                    drawRound();
                  } else {
                    const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                    App.completeSublevel('2.1', stars, '2.2', 2);
                  }
                }, 900);
              }
            } else {
              mistakes++;
              roundWrong++;
              targetEl.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => targetEl.classList.remove('state-wrong'), 450);
              App.showFeedback('Bu raqam boshqa joyga tegishli! Tartib bilan sanab ko‘r.', 'error');
              if (roundWrong >= 2) App.pulseHint();
            }
          }
        });
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       2.2: SONLAR UYCHASI (Son tarkibi)
       ---------------------------------------------------------------------- */
    renderHouse(stage, App) {
      const houses = [
        { roof: 7, floors: [5, 3, 6, 2] },
        { roof: 8, floors: [5, 2, 4, 7] },
        { roof: 10, floors: [6, 3, 5, 8] }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const h = houses[roundIdx];
        roundWrong = 0;
        App.resetHintPulse();

        // Unikal va kerakli sonlardan iborat tray
        const needed = h.floors.map((left) => h.roof - left);
        const trayNums = Array.from(new Set([...needed, 1, Math.max(1, h.roof - 1)])).sort((a, b) => a - b);

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '2.2', roundIdx, houses.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">Tomida <span style="color:#B45309;font-size:1.35rem;">${h.roof}</span> yozilgan son uychasining barcha qavatlarini to‘ldir!</div>
                <div class="instruction-sub">Har bir qavatdagi ikkita deraza yig‘indisi ${h.roof} ga teng bo‘lishi kerak.</div>
              </div>
            </div>

            <div style="text-align:center;">
              <div id="house-tip" class="click-place-tip hidden">Endi bo‘sh derazani bos!</div>
            </div>

            <div class="house-layout" id="house-area">
              <div class="number-house">
                <div class="house-roof">
                  <div class="roof-number">${h.roof}</div>
                </div>
                <div class="house-body">
                  ${h.floors.map((left, idx) => `
                    <div class="house-floor" id="floor-${idx}">
                      <div class="house-window">${left}</div>
                      <span class="house-plus">+</span>
                      <div class="house-window slot" data-drop-id="f-${idx}" data-left="${left}" data-expected="${h.roof - left}" data-floor-idx="${idx}">?</div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="house-side-panel">
                <div class="tray-area">
                  ${trayNums.map((n) => `
                    <button class="tile" data-drag-value="${n}" type="button">${n}</button>
                  `).join('')}
                </div>

                <div class="equations-log">
                  <h4>Yig‘ilgan tarkiblar:</h4>
                  <div id="eq-list"><span style="color:#64748B;font-size:0.9rem;">Qavatlar to‘lganda bu yerda ko‘rinadi...</span></div>
                </div>
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '2.2');
        let completedFloors = 0;
        const area = stage.querySelector('#house-area');
        const tip = stage.querySelector('#house-tip');
        const eqList = stage.querySelector('#eq-list');

        App.registerHint(() => {
          const openWin = area.querySelector('.house-window.slot:not([data-filled])');
          if (openWin) {
            openWin.classList.add('hint-target');
            const left = Number(openWin.dataset.left);
            App.showFeedback(`${left} ga necha qo‘shsak ${h.roof} hosil bo‘ladi? Barmoqlaring bilan sanab ko‘r!`, 'hint');
          }
        });

        DnD.bind(area, {
          onSelectChange(active) {
            tip.classList.toggle('hidden', !active);
          },
          onDrop(valStr, targetEl) {
            const val = Number(valStr);
            const expected = Number(targetEl.dataset.expected);
            const left = Number(targetEl.dataset.left);
            const fIdx = targetEl.dataset.floorIdx;

            if (val === expected) {
              targetEl.dataset.filled = '1';
              targetEl.classList.remove('slot', 'hint-target');
              targetEl.classList.add('state-correct');
              targetEl.textContent = val;

              const floorEl = stage.querySelector(`#floor-${fIdx}`);
              if (floorEl) floorEl.classList.add('lit');

              if (completedFloors === 0) eqList.innerHTML = '';
              const chip = document.createElement('span');
              chip.className = 'eq-chip';
              chip.textContent = `${left} + ${val} = ${h.roof}`;
              eqList.appendChild(chip);

              AudioEngine.correct();
              completedFloors++;
              App.showFeedback(`To‘g‘ri! ${left} + ${val} = ${h.roof}. Derazada chiroq yondi!`, 'success');

              if (completedFloors === h.floors.length) {
                setTimeout(() => {
                  roundIdx++;
                  if (roundIdx < houses.length) {
                    drawRound();
                  } else {
                    const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                    App.completeSublevel('2.2', stars, '2.3', 2);
                  }
                }, 1000);
              }
            } else {
              mistakes++;
              roundWrong++;
              targetEl.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => targetEl.classList.remove('state-wrong'), 450);
              App.showFeedback(`${left} + ${val} = ${left + val}, bizga esa ${h.roof} kerak!`, 'error');
              if (roundWrong >= 2) App.pulseHint();
            }
          }
        });
      };

      drawRound();
    },

    /* ----------------------------------------------------------------------
       2.3: OCHKO'Z TIMSOH / TAROZI (Taqqoslash: <, >, =)
       ---------------------------------------------------------------------- */
    renderCompare(stage, App) {
      const rounds = [
        { left: 7, right: 4, item: 'balloon' },
        { left: 3, right: 8, item: 'apple' },
        { left: 5, right: 5, item: 'star' },
        { left: 9, right: 6, item: 'fish' },
        { left: 0, right: 4, item: 'apple' }
      ];

      let roundIdx = 0;
      let mistakes = 0;
      let roundWrong = 0;

      const drawRound = () => {
        const r = rounds[roundIdx];
        const expected = r.left > r.right ? '>' : r.left < r.right ? '<' : '=';
        const beamClass = r.left > r.right ? 'tilt-left' : r.left < r.right ? 'tilt-right' : 'level';
        const leftClass = r.left > r.right ? 'heavier' : r.left < r.right ? 'lighter' : '';
        const rightClass = r.right > r.left ? 'heavier' : r.right < r.left ? 'lighter' : '';
        roundWrong = 0;
        App.resetHintPulse();

        stage.innerHTML = `
          <div class="game-card">
            ${App.renderZoneHeader(this, '2.3', roundIdx, rounds.length)}
            <div class="instruction-box">
              <div class="instruction-robot">${Icons.robot('happy')}</div>
              <div>
                <div class="instruction-text">Ikki tomonni taqqosla va to‘g‘ri belgini o‘rtadagi katakka qo‘y!</div>
                <div class="instruction-sub">Esda tut: ochko‘z timsoh og‘zi doim KATTA son tomonga ochiladi!</div>
              </div>
            </div>

            <div style="text-align:center;">
              <div id="cmp-tip" class="click-place-tip hidden">Endi o‘rtadagi ? katagini bos!</div>
            </div>

            <div id="cmp-area">
              <div class="scale-stage">
                <div class="compare-arena">
                  <div class="pan-box ${leftClass}">
                    <div class="pan-items">
                      ${r.left === 0 ? '<span style="color:#64748B;font-weight:700;">Bo‘sh</span>' : Array.from({ length: r.left }, () => Icons.object(r.item)).join('')}
                    </div>
                    <div class="pan-number">${r.left}</div>
                  </div>

                  <div class="compare-slot" data-drop-id="sign-slot" data-expected="${expected}">?</div>

                  <div class="pan-box ${rightClass}">
                    <div class="pan-items">
                      ${r.right === 0 ? '<span style="color:#64748B;font-weight:700;">Bo‘sh</span>' : Array.from({ length: r.right }, () => Icons.object(r.item)).join('')}
                    </div>
                    <div class="pan-number">${r.right}</div>
                  </div>
                </div>

                <div class="scale-beam-visual ${beamClass}"></div>
                <div class="scale-pivot"></div>
              </div>

              <div class="tray-area">
                <button class="tile croc-btn" data-drag-value="<" type="button">
                  ${Icons.crocSign('<')}
                  <span class="croc-label">Kichik (&lt;)</span>
                </button>
                <button class="tile croc-btn" data-drag-value="=" type="button">
                  ${Icons.crocSign('=')}
                  <span class="croc-label">Teng (=)</span>
                </button>
                <button class="tile croc-btn" data-drag-value=">" type="button">
                  ${Icons.crocSign('>')}
                  <span class="croc-label">Katta (&gt;)</span>
                </button>
              </div>
            </div>
          </div>
        `;

        App.bindZoneTabs(this, '2.3');
        const area = stage.querySelector('#cmp-area');
        const tip = stage.querySelector('#cmp-tip');

        App.registerHint(() => {
          const slot = area.querySelector('.compare-slot');
          slot.classList.add('hint-target');
          if (r.left === r.right) {
            App.showFeedback('Tarozi tekis turibdi — ikki tomondagi sonlar bir xil!', 'hint');
          } else {
            const biggerSide = r.left > r.right ? 'chap' : 'o‘ng';
            App.showFeedback(`Qara, ${biggerSide} palla og‘irroq! Timsoh og‘zi ${biggerSide} tomonga ochilishi kerak.`, 'hint');
          }
        });

        DnD.bind(area, {
          onSelectChange(active) {
            tip.classList.toggle('hidden', !active);
          },
          onDrop(sign, targetEl) {
            if (sign === expected) {
              targetEl.dataset.filled = '1';
              targetEl.classList.remove('hint-target');
              targetEl.classList.add('state-correct');
              targetEl.innerHTML = Icons.crocSign(sign);
              AudioEngine.correct();
              App.showFeedback(`Barakalla! ${r.left} ${sign} ${r.right} — to‘g‘ri taqqoslading!`, 'success');
              setTimeout(() => {
                roundIdx++;
                if (roundIdx < rounds.length) {
                  drawRound();
                } else {
                  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
                  App.completeSublevel('2.3', stars, null, 2, 3);
                }
              }, 950);
            } else {
              mistakes++;
              roundWrong++;
              targetEl.classList.add('state-wrong');
              AudioEngine.wrong();
              setTimeout(() => targetEl.classList.remove('state-wrong'), 450);
              App.showFeedback('Timsoh og‘zi doim katta son tomonga ochiladi. Qayta urinib ko‘r!', 'error');
              if (roundWrong >= 2) App.pulseHint();
            }
          }
        });
      };

      drawRound();
    }
  };

  global.Zone2 = Zone2;
})(window);
