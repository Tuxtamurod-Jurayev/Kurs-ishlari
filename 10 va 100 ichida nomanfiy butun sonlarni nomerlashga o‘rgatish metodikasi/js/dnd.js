/* ==========================================================================
   DUAL INPUT HELPER: POINTER EVENTS DRAG-AND-DROP + CLICK-TO-PLACE
   ========================================================================== */

(function (global) {
  const DnD = {
    selectedEl: null,
    selectedValue: null,
    onPlaceCallback: null,

    reset() {
      if (this.selectedEl) {
        this.selectedEl.classList.remove('is-selected');
      }
      this.selectedEl = null;
      this.selectedValue = null;
      this.onPlaceCallback = null;
      document.querySelectorAll('.drop-zone-active').forEach((z) => z.classList.remove('drop-zone-active'));
    },

    /**
     * Bitta konteyner ichidagi .draggable-item va .drop-target elementlarini
     * ham sudrash (Pointer Events), ham bosib-qo'yish (Click-to-Place) rejimida ulaydi.
     */
    bind(container, { onDrop, onSelectChange }) {
      this.reset();
      this.onPlaceCallback = onDrop;

      const items = container.querySelectorAll('[data-drag-value]');
      const targets = container.querySelectorAll('[data-drop-id]');

      const highlightTargets = (active) => {
        targets.forEach((t) => {
          if (!t.dataset.filled) {
            t.classList.toggle('drop-zone-active', active);
          }
        });
      };

      const clearSelection = () => {
        if (this.selectedEl) {
          this.selectedEl.classList.remove('is-selected');
        }
        this.selectedEl = null;
        this.selectedValue = null;
        highlightTargets(false);
        if (onSelectChange) onSelectChange(false);
      };

      items.forEach((item) => {
        item.addEventListener('pointerdown', (e) => {
          if (item.classList.contains('placed')) return;
          e.preventDefault();
          global.AudioEngine && global.AudioEngine.click();

          const startX = e.clientX;
          const startY = e.clientY;
          let dragging = false;
          let ghost = null;

          const onMove = (ev) => {
            const dx = ev.clientX - startX;
            const dy = ev.clientY - startY;
            if (!dragging && Math.hypot(dx, dy) > 8) {
              dragging = true;
              clearSelection();
              highlightTargets(true);
              ghost = item.cloneNode(true);
              ghost.className = item.className + ' drag-ghost';
              ghost.style.width = item.offsetWidth + 'px';
              ghost.style.height = item.offsetHeight + 'px';
              document.body.appendChild(ghost);
              item.style.opacity = '0.4';
            }
            if (dragging && ghost) {
              ghost.style.left = ev.clientX + 'px';
              ghost.style.top = ev.clientY + 'px';
            }
          };

          const onUp = (ev) => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);

            if (dragging) {
              if (ghost) ghost.remove();
              item.style.opacity = '';
              highlightTargets(false);

              const hit = document.elementFromPoint(ev.clientX, ev.clientY);
              const target = hit ? hit.closest('[data-drop-id]') : null;
              if (target && !target.dataset.filled && onDrop) {
                onDrop(item.dataset.dragValue, target, item);
              }
            } else {
              // Click-to-Place rejimi
              if (this.selectedEl === item) {
                clearSelection();
              } else {
                clearSelection();
                this.selectedEl = item;
                this.selectedValue = item.dataset.dragValue;
                item.classList.add('is-selected');
                highlightTargets(true);
                if (onSelectChange) onSelectChange(true);
              }
            }
          };

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        });
      });

      targets.forEach((target) => {
        target.addEventListener('click', () => {
          if (target.dataset.filled) return;
          if (this.selectedValue !== null && this.selectedEl) {
            const val = this.selectedValue;
            const el = this.selectedEl;
            clearSelection();
            if (onDrop) onDrop(val, target, el);
          }
        });
      });
    }
  };

  global.DnD = DnD;
})(window);
