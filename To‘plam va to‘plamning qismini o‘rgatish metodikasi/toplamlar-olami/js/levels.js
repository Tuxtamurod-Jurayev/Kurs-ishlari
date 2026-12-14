/* ==========================================================================
   TO‘PLAMLAR OLAMI — A–G BO‘LIMLAR O‘YIN MEXANIKALARI (LEVELS ENGINE)
   ========================================================================== */

const LevelEngine = (() => {
  let activeCleanup = null;

  function clearActiveCleanup() {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function randomPraise() {
    const list = GAME_DATA.praiseMessages;
    return list[Math.floor(Math.random() * list.length)];
  }

  /**
   * Universal Pointer Events Drag-and-Drop + Click-to-Move boshqaruvchisi
   * Mobil va kompyuterda 100% ishlaydi.
   */
  function attachDragAndClick({
    stage,
    itemSelector,
    dropZoneSelector,
    vennInstance = null,
    onDrop
  }) {
    let selectedEl = null;
    let draggingEl = null;
    let ghostEl = null;
    let startX = 0;
    let startY = 0;
    let isDragging = false;
    let activePointerId = null;

    function clearSelection() {
      if (selectedEl) {
        selectedEl.classList.remove("selected-item");
        selectedEl = null;
      }
    }

    function getDropTargetAt(x, y) {
      if (vennInstance) {
        const z = vennInstance.getZoneAtPoint(x, y);
        if (z) return { zoneId: z, element: null };
      }
      if (dropZoneSelector) {
        const zones = stage.querySelectorAll(dropZoneSelector);
        for (const zEl of zones) {
          const r = zEl.getBoundingClientRect();
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
            return { zoneId: zEl.dataset.dropZone, element: zEl };
          }
        }
      }
      return null;
    }

    function clearHoverStates() {
      if (vennInstance) vennInstance.setDropHover(null);
      if (dropZoneSelector) {
        stage.querySelectorAll(dropZoneSelector).forEach((z) => z.classList.remove("drop-hover"));
      }
    }

    function onPointerDown(e) {
      const item = e.target.closest(itemSelector);
      if (!item || !stage.contains(item) || item.dataset.locked === "true") return;

      e.preventDefault();
      activePointerId = e.pointerId;
      draggingEl = item;
      startX = e.clientX;
      startY = e.clientY;
      isDragging = false;

      window.addEventListener("pointermove", onPointerMove, { passive: false });
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    }

    function onPointerMove(e) {
      if (e.pointerId !== activePointerId || !draggingEl) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!isDragging && Math.hypot(dx, dy) > 6) {
        isDragging = true;
        clearSelection();
        ghostEl = draggingEl.cloneNode(true);
        ghostEl.classList.add("drag-ghost");
        ghostEl.style.width = `${draggingEl.offsetWidth}px`;
        document.body.appendChild(ghostEl);
        draggingEl.classList.add("dragging-source");
      }

      if (isDragging && ghostEl) {
        e.preventDefault();
        ghostEl.style.left = `${e.clientX}px`;
        ghostEl.style.top = `${e.clientY}px`;

        clearHoverStates();
        const hit = getDropTargetAt(e.clientX, e.clientY);
        if (hit) {
          if (vennInstance && !hit.element) {
            vennInstance.setDropHover(hit.zoneId);
          } else if (hit.element) {
            hit.element.classList.add("drop-hover");
          }
        }
      }
    }

    function onPointerUp(e) {
      if (e.pointerId !== activePointerId) return;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);

      const item = draggingEl;
      draggingEl = null;
      activePointerId = null;

      if (ghostEl) {
        ghostEl.remove();
        ghostEl = null;
      }
      if (item) item.classList.remove("dragging-source");
      clearHoverStates();

      if (isDragging && item) {
        const hit = getDropTargetAt(e.clientX, e.clientY);
        if (hit) {
          onDrop(item, hit.zoneId, hit.element);
        }
      } else if (item) {
        // Click-to-Move tanlash rejimi
        SoundFX.click();
        if (selectedEl === item) {
          clearSelection();
        } else {
          clearSelection();
          selectedEl = item;
          selectedEl.classList.add("selected-item");
        }
      }
      isDragging = false;
    }

    function onZoneClick(e) {
      if (!selectedEl || !dropZoneSelector) return;
      const zoneEl = e.target.closest(dropZoneSelector);
      if (!zoneEl || !stage.contains(zoneEl)) return;
      const item = selectedEl;
      clearSelection();
      onDrop(item, zoneEl.dataset.dropZone, zoneEl);
    }

    stage.addEventListener("pointerdown", onPointerDown);
    if (dropZoneSelector) {
      stage.addEventListener("click", onZoneClick);
    }

    const handleVennClick = (zoneId) => {
      if (!selectedEl) return false;
      const item = selectedEl;
      clearSelection();
      onDrop(item, zoneId, null);
      return true;
    };

    const cleanup = () => {
      stage.removeEventListener("pointerdown", onPointerDown);
      if (dropZoneSelector) stage.removeEventListener("click", onZoneClick);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      if (ghostEl) ghostEl.remove();
    };

    return { cleanup, handleVennClick, clearSelection };
  }

  /* ========================================================================
     1-BOSQICH (A): SARALASH LABORATORIYASI
     ======================================================================== */
  function renderSortRound(stage, round, ctx) {
    const targetItems = round.items.filter((i) => i.target !== null);
    let placedCount = 0;

    stage.innerHTML = `
      <p class="stage-prompt">${round.prompt}</p>
      <p class="stage-subprompt">Elementni sudrab savatga tashla yoki ustiga bosib, keyin savatni tanla.</p>
      <div class="buckets-grid">
        ${round.buckets
          .map(
            (b) => `
          <div class="bucket-zone" data-drop-zone="${b.id}" style="border-color:${b.color}">
            <div class="bucket-header" style="background:${b.color}">${b.label}</div>
            <div class="bucket-items" data-bucket-list="${b.id}"></div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="items-tray" id="sort-tray">
        ${round.items
          .map(
            (it) => `
          <div class="drag-item" data-item-id="${it.id}">
            <span class="item-icon">${it.icon}</span>
            <span class="item-name">${it.name}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    ctx.setHint(() => {
      const remaining = targetItems.find(
        (it) => stage.querySelector(`[data-item-id="${it.id}"]`) !== null
      );
      if (!remaining) return;
      const bucket = round.buckets.find((b) => b.id === remaining.target);
      ctx.speak(`Maslahat 💡: "${remaining.name}" (${remaining.icon}) elementini "${bucket.label}" savatiga joylashtir!`, "hint");
    });

    const controller = attachDragAndClick({
      stage,
      itemSelector: ".drag-item",
      dropZoneSelector: ".bucket-zone",
      onDrop: (itemEl, zoneId, zoneEl) => {
        const itemData = round.items.find((x) => x.id === itemEl.dataset.itemId);
        if (!itemData) return;

        if (itemData.target === zoneId) {
          SoundFX.correct();
          placedCount++;
          itemEl.remove();

          const list = stage.querySelector(`[data-bucket-list="${zoneId}"]`);
          const chip = document.createElement("div");
          chip.className = "placed-chip anim-bounce";
          chip.innerHTML = `<span>${itemData.icon}</span><span>${itemData.name}</span>`;
          list.appendChild(chip);

          ctx.speak(randomPraise(), "correct");

          if (placedCount >= targetItems.length) {
            ctx.speak("Zo‘r! Barcha mos elementlar joylandi, begona narsalar chetda qoldi!", "correct");
            setTimeout(() => ctx.nextRound(), 950);
          }
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          itemEl.classList.remove("anim-shake");
          void itemEl.offsetWidth;
          itemEl.classList.add("anim-shake");
          if (zoneEl) {
            zoneEl.classList.remove("anim-shake");
            void zoneEl.offsetWidth;
            zoneEl.classList.add("anim-shake");
          }
          ctx.speak(itemData.wrongMsg || "Bu element ushbu to‘plamga kirmaydi!", "wrong");
        }
      }
    });

    activeCleanup = controller.cleanup;
  }

  /* ========================================================================
     2-BOSQICH (B): ELEMENTLAR VA BELGILAR USTAXONASI
     ======================================================================== */
  function renderElementsRound(stage, round, ctx) {
    if (round.mode === "belong") {
      let solved = 0;
      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="set-display-wrap">
          <div class="set-display-card">
            <span>${round.setName} = { ${round.setItems.join(" , ")} }</span>
          </div>
        </div>
        <div class="belong-rows">
          ${round.statements
            .map(
              (st, idx) => `
            <div class="belong-row">
              <span>${st.item}</span>
              <div class="symbol-slot" data-drop-zone="slot_${idx}" data-expected="${st.expected}">?</div>
              <span>${round.setName}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="symbol-bank">
          <div class="symbol-card drag-sym" data-sym="∈">
            <span class="math-sym">∈</span>
            <small>Tegishli</small>
          </div>
          <div class="symbol-card drag-sym" data-sym="∉">
            <span class="math-sym">∉</span>
            <small>Tegishli emas</small>
          </div>
        </div>
      `;

      ctx.setHint(() => {
        const unsolvedIdx = round.statements.findIndex(
          (_, i) => !stage.querySelector(`[data-drop-zone="slot_${i}"]`).classList.contains("filled-correct")
        );
        if (unsolvedIdx >= 0) {
          ctx.speak(`Maslahat 💡: ${round.statements[unsolvedIdx].hint}`, "hint");
        }
      });

      const controller = attachDragAndClick({
        stage,
        itemSelector: ".drag-sym",
        dropZoneSelector: ".symbol-slot",
        onDrop: (symEl, zoneId, slotEl) => {
          if (!slotEl || slotEl.classList.contains("filled-correct")) return;
          const sym = symEl.dataset.sym;
          const idx = Number(zoneId.split("_")[1]);
          const st = round.statements[idx];

          if (sym === st.expected) {
            SoundFX.correct();
            slotEl.textContent = sym;
            slotEl.classList.add("filled-correct", "anim-bounce");
            solved++;
            ctx.speak(randomPraise(), "correct");
            if (solved >= round.statements.length) {
              setTimeout(() => ctx.nextRound(), 900);
            }
          } else {
            SoundFX.wrong();
            ctx.recordMistake();
            slotEl.classList.remove("anim-shake");
            void slotEl.offsetWidth;
            slotEl.classList.add("anim-shake");
            ctx.speak(st.hint, "wrong");
          }
        }
      });
      activeCleanup = controller.cleanup;
      return;
    }

    if (round.mode === "dedup") {
      let current = round.elements.map((val, idx) => ({ id: idx, val, removed: false }));

      function hasDuplicates() {
        const active = current.filter((c) => !c.removed).map((c) => c.val);
        return new Set(active).size !== active.length;
      }

      function countOf(val) {
        return current.filter((c) => !c.removed && c.val === val).length;
      }

      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="dedup-set-box" id="dedup-box">
          <span class="math-sym">${round.setName} =</span>
          <span class="brace">{</span>
          <div id="dedup-items" style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;"></div>
          <span class="brace">}</span>
        </div>
      `;

      const itemsHost = stage.querySelector("#dedup-items");

      function drawChips() {
        itemsHost.innerHTML = current
          .filter((c) => !c.removed)
          .map(
            (c) => `<button type="button" class="dedup-chip" data-cid="${c.id}">${c.val}</button>`
          )
          .join("");
      }
      drawChips();

      ctx.setHint(() => {
        ctx.speak(`Maslahat 💡: ${round.hint}`, "hint");
      });

      const onClick = (e) => {
        const btn = e.target.closest(".dedup-chip");
        if (!btn) return;
        const cid = Number(btn.dataset.cid);
        const entry = current.find((c) => c.id === cid);
        if (!entry || entry.removed) return;

        if (countOf(entry.val) > 1) {
          SoundFX.pop();
          entry.removed = true;
          btn.classList.add("anim-pop-out");
          ctx.speak(`Ajoyib! Ortiqcha "${entry.val}" elementi olib tashlandi!`, "correct");
          setTimeout(() => {
            drawChips();
            if (!hasDuplicates()) {
              SoundFX.correct();
              ctx.speak("Barakalla! Endi to‘plamdagi barcha elementlar yagona va takrorlanmas!", "correct");
              setTimeout(() => ctx.nextRound(), 950);
            }
          }, 320);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          btn.classList.remove("anim-shake");
          void btn.offsetWidth;
          btn.classList.add("anim-shake");
          ctx.speak(`"${entry.val}" elementi to‘plamda faqat bir marta bor! Uni o‘chirma.`, "wrong");
        }
      };

      itemsHost.addEventListener("click", onClick);
      activeCleanup = () => itemsHost.removeEventListener("click", onClick);
      return;
    }

    if (round.mode === "order") {
      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="set-display-wrap" style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-bottom:18px;">
          <div class="set-display-card" style="margin:0;">${round.setLeft}</div>
          <div class="set-display-card" style="margin:0;border-color:var(--accent-b);">${round.setRight}</div>
        </div>
        <p class="stage-prompt" style="font-size:1.1rem;">${round.question}</p>
        <div class="choice-grid">
          ${round.options
            .map(
              (op, idx) => `
            <button type="button" class="choice-btn" data-opt="${idx}">${op.text}</button>
          `
            )
            .join("")}
        </div>
      `;

      ctx.setHint(() => {
        ctx.speak("Maslahat 💡: Ikkala to‘plamda ham aynan 1, 2 va 3 sonlari bor. Faqat joyi almashgan!", "hint");
      });

      const onChoice = (e) => {
        const btn = e.target.closest(".choice-btn");
        if (!btn) return;
        const opt = round.options[Number(btn.dataset.opt)];
        if (opt.correct) {
          SoundFX.correct();
          btn.classList.add("correct-choice", "anim-bounce");
          ctx.speak(round.explanation, "correct");
          stage.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
          setTimeout(() => ctx.nextRound(), 1100);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          btn.classList.add("wrong-choice", "anim-shake");
          ctx.speak("O‘ylab ko‘r! Elementlar o‘rni almashsa ham, to‘plamning tarkibi o‘zgarmaydi.", "wrong");
        }
      };
      stage.addEventListener("click", onChoice);
      activeCleanup = () => stage.removeEventListener("click", onChoice);
    }
  }

  /* ========================================================================
     3-BOSQICH (C): ICHMA-ICH OLAM (QISM TO‘PLAM ⊂ / ⊄)
     ======================================================================== */
  function renderSubsetRound(stage, round, ctx) {
    if (round.mode === "nested") {
      const expectedItems = round.items.filter((i) => i.inInner);
      let placed = 0;

      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="nested-venn-wrap">
          <div class="outer-set-circle">
            <div class="outer-set-label">${round.outerLabel}</div>
            <div class="outer-set-items" id="outer-items">
              ${round.items
                .map(
                  (it) => `
                <div class="drag-item" data-item-id="${it.id}">
                  <span class="item-icon">${it.icon}</span>
                  <span class="item-name">${it.name}</span>
                </div>
              `
                )
                .join("")}
            </div>

            <div class="inner-set-circle" data-drop-zone="inner">
              <div class="inner-set-label">${round.innerLabel}</div>
              <div class="bucket-items" id="inner-placed"></div>
            </div>
          </div>
          <div id="subset-banner" class="subset-reveal-banner hidden"></div>
        </div>
      `;

      ctx.setHint(() => {
        const nextItem = expectedItems.find((it) => stage.querySelector(`[data-item-id="${it.id}"]`));
        if (nextItem) {
          ctx.speak(`Maslahat 💡: "${nextItem.name}" (${nextItem.icon}) ichki ${round.innerName} doirasiga kiradi!`, "hint");
        }
      });

      const controller = attachDragAndClick({
        stage,
        itemSelector: ".drag-item",
        dropZoneSelector: ".inner-set-circle",
        onDrop: (itemEl, zoneId, zoneEl) => {
          const itemData = round.items.find((x) => x.id === itemEl.dataset.itemId);
          if (!itemData) return;

          if (itemData.inInner) {
            SoundFX.correct();
            placed++;
            itemEl.remove();

            const chip = document.createElement("div");
            chip.className = "placed-chip anim-bounce";
            chip.innerHTML = `<span>${itemData.icon}</span><span>${itemData.name}</span>`;
            stage.querySelector("#inner-placed").appendChild(chip);

            ctx.speak(randomPraise(), "correct");

            if (placed >= expectedItems.length) {
              const banner = stage.querySelector("#subset-banner");
              banner.textContent = `🎉 ${round.successText}`;
              banner.classList.remove("hidden");
              banner.classList.add("animate-pop-in");
              ctx.speak(round.successText, "correct");
              setTimeout(() => ctx.nextRound(), 1600);
            }
          } else {
            SoundFX.wrong();
            ctx.recordMistake();
            itemEl.classList.remove("anim-shake");
            void itemEl.offsetWidth;
            itemEl.classList.add("anim-shake");
            if (zoneEl) zoneEl.classList.add("anim-shake");
            ctx.speak(itemData.wrongMsg || "Bu element ichki qism to‘plamga kirmaydi!", "wrong");
          }
        }
      });
      activeCleanup = controller.cleanup;
      return;
    }

    if (round.mode === "symbol") {
      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="set-display-wrap" style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin:20px 0;">
          <div class="set-display-card" style="margin:0;">${round.leftSet}</div>
          <div class="symbol-slot" id="subset-slot">?</div>
          <div class="set-display-card" style="margin:0;border-color:var(--accent-b);">${round.rightSet}</div>
        </div>
        <div class="symbol-bank">
          <button type="button" class="choice-btn" data-sym="⊂" style="min-width:160px;">
            <span class="math-sym">⊂</span><br/><small>Qism to‘plam</small>
          </button>
          <button type="button" class="choice-btn" data-sym="⊄" style="min-width:160px;">
            <span class="math-sym">⊄</span><br/><small>Qism to‘plam emas</small>
          </button>
        </div>
      `;

      ctx.setHint(() => ctx.speak(`Maslahat 💡: ${round.hint}`, "hint"));

      const onClick = (e) => {
        const btn = e.target.closest("[data-sym]");
        if (!btn) return;
        const sym = btn.dataset.sym;
        const slot = stage.querySelector("#subset-slot");

        if (sym === round.expected) {
          SoundFX.correct();
          slot.textContent = sym;
          slot.classList.add("filled-correct", "anim-bounce");
          btn.classList.add("correct-choice");
          stage.querySelectorAll("[data-sym]").forEach((b) => (b.disabled = true));
          ctx.speak(round.successText, "correct");
          setTimeout(() => ctx.nextRound(), 1100);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          btn.classList.add("wrong-choice", "anim-shake");
          ctx.speak(round.hint, "wrong");
        }
      };
      stage.addEventListener("click", onClick);
      activeCleanup = () => stage.removeEventListener("click", onClick);
    }
  }

  /* ========================================================================
     4-BOSQICH (D): TAROZI VA BO‘SH QUTI
     ======================================================================== */
  function renderEqualEmptyRound(stage, round, ctx) {
    if (round.mode === "scale") {
      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="scale-scene">
          <div class="scale-beam-wrap">
            <div class="scale-beam" id="scale-beam">
              <div class="scale-pan left-pan">${round.leftLabel}</div>
              <div class="scale-pan right-pan" id="right-pan">?</div>
            </div>
          </div>
          <div class="scale-pillar"></div>
          <div class="scale-base"></div>
        </div>
        <div class="choice-grid">
          ${round.options
            .map(
              (op, idx) => `
            <button type="button" class="choice-btn" data-idx="${idx}">${op.label}</button>
          `
            )
            .join("")}
        </div>
      `;

      ctx.setHint(() => {
        ctx.speak("Maslahat 💡: Ikkala to‘plamda ham aynan bir xil elementlar bo‘lishi kerak (tartib muhim emas)!", "hint");
      });

      const onClick = (e) => {
        const btn = e.target.closest(".choice-btn");
        if (!btn) return;
        const op = round.options[Number(btn.dataset.idx)];
        const beam = stage.querySelector("#scale-beam");
        const rightPan = stage.querySelector("#right-pan");

        if (op.correct) {
          SoundFX.correct();
          rightPan.textContent = op.label;
          beam.classList.add("balanced");
          btn.classList.add("correct-choice", "anim-bounce");
          stage.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
          ctx.speak(op.msg, "correct");
          setTimeout(() => ctx.nextRound(), 1200);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          btn.classList.add("wrong-choice", "anim-shake");
          ctx.speak(op.msg, "wrong");
        }
      };

      stage.addEventListener("click", onClick);
      activeCleanup = () => stage.removeEventListener("click", onClick);
      return;
    }

    if (round.mode === "empty") {
      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="riddle-box">🔎 "${round.riddle}"</div>
        <div class="choice-grid">
          ${round.options
            .map(
              (op, idx) => `
            <button type="button" class="choice-btn ${op.isEmptyBtn ? "empty-set-btn" : ""}" data-idx="${idx}">
              ${op.label}
            </button>
          `
            )
            .join("")}
        </div>
      `;

      ctx.setHint(() => {
        ctx.speak("Maslahat 💡: O‘ylab ko‘r, bunday narsa hayotda yoki matematikada mavjudmi? Agar yo‘q bo‘lsa — bu ∅!", "hint");
      });

      const onClick = (e) => {
        const btn = e.target.closest(".choice-btn");
        if (!btn) return;
        const op = round.options[Number(btn.dataset.idx)];
        if (op.correct) {
          SoundFX.correct();
          btn.classList.add("correct-choice", "anim-bounce");
          stage.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
          ctx.speak(op.msg, "correct");
          setTimeout(() => ctx.nextRound(), 1200);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          btn.classList.add("wrong-choice", "anim-shake");
          ctx.speak(op.msg, "wrong");
        }
      };

      stage.addEventListener("click", onClick);
      activeCleanup = () => stage.removeEventListener("click", onClick);
    }
  }

  /* ========================================================================
     5-BOSQICH (E): SEHRLI VENN DOIRALARI (∪, ∩, \)
     ======================================================================== */
  function renderVennOpsRound(stage, round, ctx) {
    if (round.mode === "venn_intersect") {
      let step = 1;
      let placed = 0;

      stage.innerHTML = `
        <p class="stage-prompt" id="venn-prompt">${round.prompt}</p>
        <div class="venn-wrapper">
          <div id="venn-host" style="width:100%;"></div>
          <div id="venn-result" class="venn-result-bar hidden"></div>
          <div class="items-tray" id="venn-tray">
            ${round.items
              .map(
                (it) => `
              <div class="drag-item" data-vid="${it.id}">
                <span class="item-icon" style="font-size:1.6rem;font-weight:900;">${it.label}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      let controller = null;
      const venn = new VennDiagram(stage.querySelector("#venn-host"), {
        labelA: `A = {${round.setA.join(", ")}}`,
        labelB: `B = {${round.setB.join(", ")}}`,
        onZoneClick: (zoneId) => {
          if (step === 1) {
            if (controller) controller.handleVennClick(zoneId);
            return;
          }
          if (step === 2) {
            if (zoneId === "both") {
              SoundFX.correct();
              venn.setHighlighted(["both"]);
              const res = stage.querySelector("#venn-result");
              res.textContent = `🎉 ${round.resultFormula}`;
              res.classList.remove("hidden");
              res.classList.add("animate-pop-in");
              ctx.speak(`Barakalla! Umumiy elementlar kesishmani hosil qiladi: ${round.resultFormula}`, "correct");
              step = 3;
              setTimeout(() => ctx.nextRound(), 1400);
            } else {
              SoundFX.wrong();
              ctx.recordMistake();
              ctx.speak("O‘rtadagi ikkala doira kesishgan hududni (A ∩ B) bos!", "wrong");
            }
          }
        }
      });

      ctx.setHint(() => {
        if (step === 1) {
          const rem = round.items.find((i) => stage.querySelector(`[data-vid="${i.id}"]`));
          if (rem) {
            const zText = rem.zone === "both" ? "o‘rtadagi umumiy (A ∩ B)" : rem.zone === "onlyA" ? "chap (Faqat A)" : "o‘ng (Faqat B)";
            ctx.speak(`Maslahat 💡: "${rem.label}" sonini ${zText} hududiga joylashtir!`, "hint");
          }
        } else {
          ctx.speak("Maslahat 💡: Ikkala doiraning o‘rtadagi kesishgan yashil qismini bos!", "hint");
        }
      });

      controller = attachDragAndClick({
        stage,
        itemSelector: ".drag-item",
        vennInstance: venn,
        onDrop: (itemEl, zoneId) => {
          const item = round.items.find((x) => x.id === itemEl.dataset.vid);
          if (!item) return;

          if (item.zone === zoneId) {
            SoundFX.correct();
            itemEl.remove();
            venn.addItem(zoneId, item.label);
            placed++;
            ctx.speak(randomPraise(), "correct");

            if (placed >= round.items.length) {
              step = 2;
              stage.querySelector("#venn-tray").classList.add("hidden");
              stage.querySelector("#venn-prompt").textContent = round.step2Prompt;
              ctx.speak(round.step2Prompt, "hint");
            }
          } else {
            SoundFX.wrong();
            ctx.recordMistake();
            itemEl.classList.remove("anim-shake");
            void itemEl.offsetWidth;
            itemEl.classList.add("anim-shake");
            ctx.speak(`Diqqat! "${item.label}" qaysi to‘plamlarga tegishli ekanini tekshir!`, "wrong");
          }
        }
      });

      activeCleanup = controller.cleanup;
      return;
    }

    if (round.mode === "venn_union") {
      const unionSet = new Set();
      const allSource = [...round.setA.map((v, i) => ({ id: `a_${i}`, val: v, src: "A" })), ...round.setB.map((v, i) => ({ id: `b_${i}`, val: v, src: "B" }))];

      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="buckets-grid" style="margin-bottom:14px;">
          <div class="set-display-card" style="margin:0;width:100%;">A = { ${round.setA.join(" , ")} }</div>
          <div class="set-display-card" style="margin:0;width:100%;border-color:var(--accent-b);">B = { ${round.setB.join(" , ")} }</div>
        </div>
        <div class="bucket-zone" data-drop-zone="union" style="border-color:var(--accent-intersect);min-height:140px;margin-bottom:16px;">
          <div class="bucket-header" style="background:var(--accent-intersect)">Birlashma savati: A ∪ B</div>
          <div class="bucket-items" id="union-items"></div>
        </div>
        <div class="items-tray" id="union-tray">
          ${allSource
            .map(
              (it) => `
            <div class="drag-item" data-uid="${it.id}" data-val="${it.val}">
              <span class="item-icon">${it.val}</span>
              <span class="item-name">${it.src} dan</span>
            </div>
          `
            )
            .join("")}
        </div>
        <div id="union-res" class="venn-result-bar hidden" style="margin-top:14px;"></div>
      `;

      ctx.setHint(() => {
        ctx.speak("Maslahat 💡: Barcha elementlarni savatga tashla! Bir xil meva (🍌) avtomatik bitta bo‘lib birlashadi!", "hint");
      });

      const controller = attachDragAndClick({
        stage,
        itemSelector: ".drag-item",
        dropZoneSelector: ".bucket-zone",
        onDrop: (itemEl) => {
          const val = itemEl.dataset.val;
          itemEl.remove();

          if (unionSet.has(val)) {
            SoundFX.pop();
            ctx.speak(`"${val}" savatda allaqachon bor edi, shuning uchun takrorlanmasdan birlashdi!`, "correct");
          } else {
            SoundFX.correct();
            unionSet.add(val);
            const chip = document.createElement("div");
            chip.className = "placed-chip anim-bounce";
            chip.innerHTML = `<span style="font-size:1.5rem;">${val}</span>`;
            stage.querySelector("#union-items").appendChild(chip);
            ctx.speak(randomPraise(), "correct");
          }

          if (unionSet.size >= round.expectedUnion.length) {
            stage.querySelector("#union-tray").innerHTML = "";
            const res = stage.querySelector("#union-res");
            res.textContent = `🎉 ${round.resultFormula}`;
            res.classList.remove("hidden");
            res.classList.add("animate-pop-in");
            ctx.speak(`Ajoyib! Birlashma tayyor: ${round.resultFormula}`, "correct");
            setTimeout(() => ctx.nextRound(), 1350);
          }
        }
      });
      activeCleanup = controller.cleanup;
      return;
    }

    if (round.mode === "venn_diff") {
      let removedCount = 0;
      stage.innerHTML = `
        <p class="stage-prompt">${round.prompt}</p>
        <div class="set-display-wrap" style="margin-bottom:18px;">
          <div class="set-display-card" style="border-color:var(--accent-b);">B = { ${round.setB.join(" , ")} }</div>
        </div>
        <div class="dedup-set-box" style="border-color:var(--accent-a);">
          <span class="math-sym">A =</span>
          <span class="brace" style="color:var(--accent-a);">{</span>
          <div id="diff-chips" style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;">
            ${round.setA
              .map(
                (val) => `<button type="button" class="subtract-chip" data-val="${val}">${val}</button>`
              )
              .join("")}
          </div>
          <span class="brace" style="color:var(--accent-a);">}</span>
        </div>
        <div id="diff-res" class="venn-result-bar hidden" style="margin-top:16px;"></div>
      `;

      ctx.setHint(() => {
        ctx.speak(`Maslahat 💡: B to‘plamida ham bor bo‘lgan sonlarni (${round.toRemove.join(" va ")}) bosib olib tashla!`, "hint");
      });

      const host = stage.querySelector("#diff-chips");
      const onClick = (e) => {
        const btn = e.target.closest(".subtract-chip");
        if (!btn || btn.disabled) return;
        const val = btn.dataset.val;

        if (round.toRemove.includes(val)) {
          SoundFX.pop();
          btn.disabled = true;
          btn.classList.add("anim-fly-away");
          removedCount++;
          ctx.speak(`To‘g‘ri! ${val} soni B da ham bor edi, uni ayirib tashladik!`, "correct");

          if (removedCount >= round.toRemove.length) {
            setTimeout(() => {
              SoundFX.correct();
              const res = stage.querySelector("#diff-res");
              res.textContent = `🎉 ${round.resultFormula}`;
              res.classList.remove("hidden");
              res.classList.add("animate-pop-in");
              ctx.speak(`Barakalla! Faqat A ga tegishli qism qoldi: ${round.resultFormula}`, "correct");
              setTimeout(() => ctx.nextRound(), 1300);
            }, 420);
          }
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          btn.classList.remove("anim-shake");
          void btn.offsetWidth;
          btn.classList.add("anim-shake");
          ctx.speak(`${val} soni B to‘plamida yo‘q! Uni A \\ B da qoldirish kerak.`, "wrong");
        }
      };

      host.addEventListener("click", onClick);
      activeCleanup = () => host.removeEventListener("click", onClick);
      return;
    }

    if (round.mode === "venn_paint") {
      stage.innerHTML = `
        <p class="stage-prompt">${round.targetDesc}</p>
        <div class="venn-wrapper">
          <div id="paint-venn-host" style="width:100%;"></div>
          <button type="button" class="btn btn-primary" id="btn-check-paint">✅ Tekshirish</button>
          <div id="paint-res" class="venn-result-bar hidden"></div>
        </div>
      `;

      const venn = new VennDiagram(stage.querySelector("#paint-venn-host"), {
        labelA: "To‘plam A",
        labelB: "To‘plam B",
        onZoneClick: (z) => {
          SoundFX.click();
          venn.toggleHighlight(z);
        }
      });
      venn.setItems(round.items.onlyA, round.items.both, round.items.onlyB);

      ctx.setHint(() => {
        ctx.speak("Maslahat 💡: Faqat chapdagi A doirasining o‘rtadan tashqari qismini (1 va 2 turgan joyni) bosib bo‘ya!", "hint");
      });

      const checkBtn = stage.querySelector("#btn-check-paint");
      const onCheck = () => {
        const picked = venn.getHighlighted().sort().join(",");
        const expected = [...round.expectedZones].sort().join(",");
        if (picked === expected) {
          SoundFX.correct();
          checkBtn.disabled = true;
          const res = stage.querySelector("#paint-res");
          res.textContent = `🎉 ${round.resultFormula}`;
          res.classList.remove("hidden");
          ctx.speak(round.resultFormula, "correct");
          setTimeout(() => ctx.nextRound(), 1300);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          ctx.speak("Hali aniq emas! Faqat A ga tegishli chap hududni tanla va boshqa joylarni o‘chir.", "wrong");
        }
      };
      checkBtn.addEventListener("click", onCheck);
      activeCleanup = () => checkBtn.removeEventListener("click", onCheck);
    }
  }

  /* ========================================================================
     6-BOSQICH (F): DIDAKTIK MINI-O‘YINLAR & VENN SANDBOX
     ======================================================================== */
  function renderDidacticSandbox(stage, level, ctx) {
    let activeTab = "odd";
    let timerId = null;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function drawShell() {
      stopTimer();
      stage.innerHTML = `
        <div class="mode-tabs">
          <button type="button" class="tab-btn ${activeTab === "odd" ? "active" : ""}" data-tab="odd">⚡ Ortiqchasini top! (45s)</button>
          <button type="button" class="tab-btn ${activeTab === "sandbox" ? "active" : ""}" data-tab="sandbox">🧪 Venn Konstruktori (Sandbox)</button>
        </div>
        <div id="f-body"></div>
      `;

      stage.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          SoundFX.click();
          activeTab = btn.dataset.tab;
          drawShell();
        });
      });

      if (activeTab === "odd") {
        mountOddGame(stage.querySelector("#f-body"));
      } else {
        mountSandbox(stage.querySelector("#f-body"));
      }
    }

    function mountOddGame(host) {
      let timeLeft = 45;
      let score = 0;
      let streak = 0;
      let qIndex = 0;
      const questions = [...level.oddQuestions].sort(() => Math.random() - 0.5);
      let running = false;

      function renderStart() {
        host.innerHTML = `
          <div style="text-align:center;padding:18px 8px;">
            <p class="stage-prompt">45 soniya ichida to‘plamga kirmaydigan ORTIQCHA elementni tezda top!</p>
            <p class="muted" style="margin-bottom:20px;">Har bir to‘g‘ri javob +10 ball beradi. Ketma-ket to‘g‘ri topsang — kombo (x2, x3) yonadi! Kamida 50 ball to‘plab bosqichni yakunla.</p>
            <button type="button" class="btn btn-primary btn-lg" id="btn-odd-start">▶️ Boshlash (45 soniya)</button>
          </div>
        `;
        host.querySelector("#btn-odd-start").addEventListener("click", () => {
          SoundFX.click();
          startOddRound();
        });
      }

      function startOddRound() {
        running = true;
        timeLeft = 45;
        score = 0;
        streak = 0;
        qIndex = 0;

        host.innerHTML = `
          <div class="speed-hud">
            <div class="hud-box">⏱️ Vaqt: <span id="odd-time">45</span>s</div>
            <div class="hud-box">🏆 Ball: <span id="odd-score">0</span></div>
            <div class="hud-box">🔥 Kombo: <span id="odd-combo">x1</span></div>
          </div>
          <p class="stage-prompt">Qaysi biri bu to‘plamga KIRMAYDI?</p>
          <div class="odd-grid" id="odd-grid"></div>
        `;

        showQuestion();

        timerId = setInterval(() => {
          timeLeft--;
          const tEl = host.querySelector("#odd-time");
          if (tEl) tEl.textContent = timeLeft;
          if (timeLeft <= 5 && timeLeft > 0) SoundFX.tick();
          if (timeLeft <= 0) {
            stopTimer();
            running = false;
            finishOdd();
          }
        }, 1000);
      }

      function showQuestion() {
        const q = questions[qIndex % questions.length];
        const grid = host.querySelector("#odd-grid");
        if (!grid) return;

        grid.innerHTML = q.items
          .map(
            (it, idx) => `
          <button type="button" class="odd-card animate-pop-in" data-oidx="${idx}">
            <span class="odd-emoji">${it.i}</span>
            <span class="odd-label">${it.n}</span>
          </button>
        `
          )
          .join("");

        ctx.setHint(() => {
          ctx.speak(`Maslahat 💡: ${q.why}`, "hint");
        });

        grid.onclick = (e) => {
          if (!running) return;
          const card = e.target.closest(".odd-card");
          if (!card) return;
          const idx = Number(card.dataset.oidx);

          if (idx === q.oddIndex) {
            SoundFX.correct();
            streak++;
            const mult = streak >= 5 ? 3 : streak >= 3 ? 2 : 1;
            score += 10 * mult;
            host.querySelector("#odd-score").textContent = score;
            host.querySelector("#odd-combo").textContent = `x${mult}`;
            ctx.speak(`${randomPraise()} (+${10 * mult} ball)`, "correct");
            qIndex++;
            showQuestion();
          } else {
            SoundFX.wrong();
            streak = 0;
            ctx.recordMistake();
            host.querySelector("#odd-combo").textContent = "x1";
            card.classList.add("anim-shake");
            ctx.speak(`Bu to‘plam a’zosi! ${q.why}`, "wrong");
          }
        };
      }

      function finishOdd() {
        SoundFX.fanfare();
        const passed = score >= 40;
        host.innerHTML = `
          <div style="text-align:center;padding:20px;">
            <h3>⏱️ Vaqt tugadi!</h3>
            <p class="stage-prompt">Sening natijang: <strong>${score} ball</strong></p>
            <p class="muted" style="margin-bottom:18px;">${
              passed
                ? "Ajoyib tezlik va mantiq! Endi bosqichni yakunlashing yoki Venn Konstruktorida tajriba qilishing mumkin."
                : "Yaxshi harakat! Yana bir marta urinib ko‘r yoki Venn Konstruktorini sinab ko‘r."
            }</p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
              <button type="button" class="btn btn-soft" id="btn-odd-retry">🔄 Qayta o‘ynash</button>
              <button type="button" class="btn btn-primary" id="btn-f-finish">✅ Bosqichni yakunlash</button>
            </div>
          </div>
        `;
        host.querySelector("#btn-odd-retry").addEventListener("click", startOddRound);
        host.querySelector("#btn-f-finish").addEventListener("click", () => ctx.completeLevel());
      }

      renderStart();
    }

    function mountSandbox(host) {
      const setA = new Set(["🍎", "🍌", "1", "2"]);
      const setB = new Set(["🍌", "🍇", "2", "3"]);
      let addTarget = "A";

      host.innerHTML = `
        <p class="stage-prompt">🧪 Erkin Venn Konstruktori — istalgan elementlarni qo‘sh va natijani real vaqtda ko‘r!</p>
        <div class="sandbox-layout">
          <div class="sandbox-controls">
            <div>
              <strong>1. Qaysi to‘plamga qo‘shamiz?</strong>
              <div class="sandbox-target-btns" style="margin-top:8px;">
                <button type="button" class="btn btn-sm btn-primary" data-starget="A">To‘plam A</button>
                <button type="button" class="btn btn-sm btn-outline" data-starget="B">To‘plam B</button>
                <button type="button" class="btn btn-sm btn-outline" data-starget="BOTH">Ikkalasiga (A ∩ B)</button>
              </div>
            </div>
            <div>
              <strong>2. Element tanla (qo‘shish / o‘chirish uchun bos):</strong>
              <div class="palette-grid" id="sb-palette" style="margin-top:8px;">
                ${level.sandboxPalette
                  .map((p) => `<button type="button" class="palette-btn" data-pval="${p}">${p}</button>`)
                  .join("")}
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-danger-outline" id="sb-clear">🗑️ Tozalash</button>
              <button type="button" class="btn btn-sm btn-success" id="sb-done">✅ Bosqichni yakunlash</button>
            </div>
          </div>

          <div>
            <div id="sb-venn-host"></div>
            <div class="sandbox-formulas" id="sb-formulas"></div>
          </div>
        </div>
      `;

      const venn = new VennDiagram(host.querySelector("#sb-venn-host"), {
        labelA: "To‘plam A",
        labelB: "To‘plam B",
        onZoneClick: (z) => {
          SoundFX.click();
          venn.toggleHighlight(z);
        }
      });

      function updateSandbox() {
        const onlyA = [...setA].filter((x) => !setB.has(x));
        const both = [...setA].filter((x) => setB.has(x));
        const onlyB = [...setB].filter((x) => !setA.has(x));
        const union = [...new Set([...setA, ...setB])];

        venn.setItems(onlyA, both, onlyB);

        const fmt = (arr) => (arr.length ? `{ ${arr.join(", ")} }` : "∅");
        const fHost = host.querySelector("#sb-formulas");
        fHost.innerHTML = `
          <div class="formula-card" data-hi="onlyA,both"><strong>A</strong> = ${fmt([...setA])} <span class="muted">(n=${setA.size})</span></div>
          <div class="formula-card" data-hi="onlyB,both"><strong>B</strong> = ${fmt([...setB])} <span class="muted">(n=${setB.size})</span></div>
          <div class="formula-card" data-hi="onlyA,both,onlyB"><strong>A ∪ B</strong> = ${fmt(union)} <span class="muted">(n=${union.length})</span></div>
          <div class="formula-card" data-hi="both"><strong>A ∩ B</strong> = ${fmt(both)} <span class="muted">(n=${both.length})</span></div>
          <div class="formula-card" data-hi="onlyA"><strong>A \\ B</strong> = ${fmt(onlyA)}</div>
          <div class="formula-card" data-hi="onlyB"><strong>B \\ A</strong> = ${fmt(onlyB)}</div>
        `;

        fHost.querySelectorAll(".formula-card").forEach((card) => {
          card.addEventListener("click", () => {
            SoundFX.click();
            venn.setHighlighted(card.dataset.hi.split(","));
          });
        });
      }

      host.querySelectorAll("[data-starget]").forEach((btn) => {
        btn.addEventListener("click", () => {
          SoundFX.click();
          addTarget = btn.dataset.starget;
          host.querySelectorAll("[data-starget]").forEach((b) => {
            b.className = b === btn ? "btn btn-sm btn-primary" : "btn btn-sm btn-outline";
          });
        });
      });

      host.querySelector("#sb-palette").addEventListener("click", (e) => {
        const btn = e.target.closest(".palette-btn");
        if (!btn) return;
        SoundFX.pop();
        const val = btn.dataset.pval;
        if (addTarget === "A") {
          setA.has(val) ? setA.delete(val) : setA.add(val);
        } else if (addTarget === "B") {
          setB.has(val) ? setB.delete(val) : setB.add(val);
        } else {
          if (setA.has(val) && setB.has(val)) {
            setA.delete(val);
            setB.delete(val);
          } else {
            setA.add(val);
            setB.add(val);
          }
        }
        updateSandbox();
      });

      host.querySelector("#sb-clear").addEventListener("click", () => {
        SoundFX.click();
        setA.clear();
        setB.clear();
        venn.setHighlighted([]);
        updateSandbox();
      });

      host.querySelector("#sb-done").addEventListener("click", () => ctx.completeLevel());

      ctx.setHint(() => {
        ctx.speak("Maslahat 💡: Pastdagi formulalardan birini bossang, Venn doirasida o‘sha hudud yonib ko‘rinadi!", "hint");
      });

      updateSandbox();
    }

    drawShell();
    activeCleanup = stopTimer;
  }

  /* ========================================================================
     7-BOSQICH (G): MANTIQIY MASALALAR VA 12 SAVOLLIK YAKUNIY SINOV
     ======================================================================== */
  function renderFinalExam(stage, level, ctx) {
    let phase = "problems"; // "problems" -> "quiz" -> "result"
    let probIdx = 0;

    const quizQuestions = [...level.quizBank].sort(() => Math.random() - 0.5);
    let qIdx = 0;
    let quizCorrect = 0;
    const missedSections = new Set();

    function renderWordProblem() {
      const p = level.wordProblems[probIdx];
      ctx.updateRoundIndicator(probIdx + 1, level.wordProblems.length + 1);

      stage.innerHTML = `
        <p class="stage-prompt">${p.title}</p>
        <div class="word-problem-card">📖 ${p.text}</div>
        <div id="prob-venn-host"></div>
        <div class="problem-inputs-grid">
          <div class="problem-input-box">
            <label for="in-both">1. Ikkalasi (o‘rta):</label>
            <input type="number" id="in-both" min="0" max="99" placeholder="?" />
          </div>
          <div class="problem-input-box">
            <label for="in-onlyA">2. Faqat ${p.labelA}:</label>
            <input type="number" id="in-onlyA" min="0" max="99" placeholder="?" />
          </div>
          <div class="problem-input-box">
            <label for="in-onlyB">3. Faqat ${p.labelB}:</label>
            <input type="number" id="in-onlyB" min="0" max="99" placeholder="?" />
          </div>
          <div class="problem-input-box">
            <label for="in-total">4. Jami (A ∪ B):</label>
            <input type="number" id="in-total" min="0" max="99" placeholder="?" />
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="btn btn-primary btn-lg" id="btn-check-prob">✅ Javobni tekshirish</button>
        </div>
      `;

      const venn = new VennDiagram(stage.querySelector("#prob-venn-host"), {
        labelA: p.labelA,
        labelB: p.labelB,
        interactiveZones: false
      });

      const inBoth = stage.querySelector("#in-both");
      const inOnlyA = stage.querySelector("#in-onlyA");
      const inOnlyB = stage.querySelector("#in-onlyB");
      const inTotal = stage.querySelector("#in-total");

      const syncVenn = () => {
        venn.setItems(
          inOnlyA.value ? [inOnlyA.value] : ["?"],
          inBoth.value ? [inBoth.value] : ["?"],
          inOnlyB.value ? [inOnlyB.value] : ["?"]
        );
      };
      [inBoth, inOnlyA, inOnlyB].forEach((el) => el.addEventListener("input", syncVenn));
      syncVenn();

      ctx.setHint(() => ctx.speak(`Maslahat 💡: ${p.hint}`, "hint"));

      stage.querySelector("#btn-check-prob").addEventListener("click", () => {
        const checks = [
          { el: inBoth, exp: p.both },
          { el: inOnlyA, exp: p.onlyA },
          { el: inOnlyB, exp: p.onlyB },
          { el: inTotal, exp: p.total }
        ];
        let allOk = true;
        checks.forEach(({ el, exp }) => {
          const ok = Number(el.value) === exp;
          el.classList.toggle("input-ok", ok);
          el.classList.toggle("input-err", !ok);
          if (!ok) allOk = false;
        });

        if (allOk) {
          SoundFX.correct();
          venn.setHighlighted(["onlyA", "both", "onlyB"]);
          ctx.speak("Barakalla! Masalani Venn doirasi yordamida mukammal yechding!", "correct");
          setTimeout(() => {
            probIdx++;
            if (probIdx < level.wordProblems.length) {
              renderWordProblem();
            } else {
              phase = "quiz";
              ctx.speak("Endi 12 savollik yakuniy sinov! Barcha A–G mavzulardan bilimingni ko‘rsat!", "hint");
              renderQuiz();
            }
          }, 1200);
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          ctx.speak("Qizil kataklarni qayta hisobla! Avval o‘rtadagi umumiy sonni ayirib top.", "wrong");
        }
      });
    }

    function renderQuiz() {
      const q = quizQuestions[qIdx];
      ctx.updateRoundIndicator(qIdx + 1, quizQuestions.length);

      stage.innerHTML = `
        <div class="quiz-card animate-pop-in">
          <div style="text-align:center;margin-bottom:10px;">
            <span class="badge-pill">Yakuniy sinov • Savol ${qIdx + 1} / ${quizQuestions.length} (${q.section} bo‘lim)</span>
          </div>
          <div class="quiz-question">${q.q}</div>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt, idx) => `
              <button type="button" class="choice-btn" data-qopt="${idx}">${opt}</button>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      ctx.setHint(() => {
        ctx.speak(`Maslahat 💡: Bu savol "${q.section}" bo‘lim qoidalariga oid. E’tibor bilan o‘ylab ko‘r!`, "hint");
      });

      stage.querySelector(".quiz-options").addEventListener("click", (e) => {
        const btn = e.target.closest(".choice-btn");
        if (!btn) return;
        const chosen = Number(btn.dataset.qopt);
        const allBtns = stage.querySelectorAll(".choice-btn");
        allBtns.forEach((b) => (b.disabled = true));

        if (chosen === q.answer) {
          SoundFX.correct();
          quizCorrect++;
          btn.classList.add("correct-choice", "anim-bounce");
          ctx.speak(randomPraise(), "correct");
        } else {
          SoundFX.wrong();
          ctx.recordMistake();
          missedSections.add(q.section);
          btn.classList.add("wrong-choice", "anim-shake");
          allBtns[q.answer].classList.add("correct-choice");
          ctx.speak(`To‘g‘ri javob: "${q.options[q.answer]}" edi.`, "wrong");
        }

        setTimeout(() => {
          qIdx++;
          if (qIdx < quizQuestions.length) {
            renderQuiz();
          } else {
            renderFinalResult();
          }
        }, 1050);
      });
    }

    function renderFinalResult() {
      const percent = Math.round((quizCorrect / quizQuestions.length) * 100);
      let gradeText = "Qayta urinib ko‘r!";
      let trophy = "📘";
      let rank = "To‘plamlar izlanuvchisi";
      let stars = 1;

      if (percent >= 90) {
        gradeText = '"5" (A’lo)';
        trophy = "🏆";
        rank = '"To‘plamlar Akademigi"';
        stars = 3;
      } else if (percent >= 70) {
        gradeText = '"4" (Yaxshi)';
        trophy = "🥈";
        rank = '"To‘plamlar Bilimdoni"';
        stars = 3;
      } else if (percent >= 50) {
        gradeText = '"3" (Qoniqarli)';
        trophy = "🥉";
        rank = '"To‘plamlar Tadqiqotchisi"';
        stars = 2;
      }

      if (percent >= 50) {
        SoundFX.fanfare();
        ctx.saveExamResult({ percent, gradeText, trophy, rank, stars });
      }

      const missedList = Array.from(missedSections);
      stage.innerHTML = `
        <div style="text-align:center;padding:18px 10px;" class="animate-pop-in">
          <div style="font-size:4rem;margin-bottom:8px;">${trophy}</div>
          <h2 style="margin:0 0 8px;">Yakuniy Sinov Natijasi: ${percent}%</h2>
          <p class="stage-prompt" style="margin-bottom:10px;">Baho: <strong>${gradeText}</strong> (${quizCorrect} / ${quizQuestions.length} to‘g‘ri)</p>
          ${
            percent >= 50
              ? `<p class="muted" style="margin-bottom:20px;">Tabriklaymiz! Sen ${rank} unvoniga sazovor bo‘lding!</p>
                 <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
                   <button type="button" class="btn btn-primary btn-lg" id="btn-open-diploma">🎓 Diplomni ko‘rish va chop etish</button>
                   <button type="button" class="btn btn-outline" id="btn-back-map">🗺️ Xaritaga qaytish</button>
                 </div>`
              : `<p class="muted" style="margin-bottom:16px;">Natija 50% dan past. Quyidagi mavzularni qayta mashq qilib, yana sinab ko‘r!</p>
                 <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
                   ${missedList
                     .map((sec) => `<button type="button" class="btn btn-soft btn-sm" data-jump-sec="${sec}">📚 ${sec} bo‘limni takrorlash</button>`)
                     .join("")}
                 </div>
                 <button type="button" class="btn btn-primary" id="btn-retry-exam">🔄 Testni qayta topshirish</button>`
          }
        </div>
      `;

      const dipBtn = stage.querySelector("#btn-open-diploma");
      if (dipBtn) {
        dipBtn.addEventListener("click", () => ctx.showDiploma({ percent, gradeText, trophy, rank }));
      }
      const mapBtn = stage.querySelector("#btn-back-map");
      if (mapBtn) {
        mapBtn.addEventListener("click", () => ctx.goToMap());
      }
      const retryBtn = stage.querySelector("#btn-retry-exam");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          qIdx = 0;
          quizCorrect = 0;
          missedSections.clear();
          renderQuiz();
        });
      }
      stage.querySelectorAll("[data-jump-sec]").forEach((btn) => {
        btn.addEventListener("click", () => ctx.jumpToSection(btn.dataset.jumpSec));
      });
    }

    renderWordProblem();
  }

  return {
    cleanup: clearActiveCleanup,
    renderRound(stage, level, roundIndex, ctx) {
      clearActiveCleanup();
      switch (level.type) {
        case "sort":
          renderSortRound(stage, level.rounds[roundIndex], ctx);
          break;
        case "elements":
          renderElementsRound(stage, level.rounds[roundIndex], ctx);
          break;
        case "subset":
          renderSubsetRound(stage, level.rounds[roundIndex], ctx);
          break;
        case "equal_empty":
          renderEqualEmptyRound(stage, level.rounds[roundIndex], ctx);
          break;
        case "venn_ops":
          renderVennOpsRound(stage, level.rounds[roundIndex], ctx);
          break;
        case "didactic_sandbox":
          renderDidacticSandbox(stage, level, ctx);
          break;
        case "final_exam":
          renderFinalExam(stage, level, ctx);
          break;
      }
    }
  };
})();
