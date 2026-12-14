/**
 * Hodisalar ketma-ketligi va vaqt chizig‘i moduli (TZ §4, 1-hudud)
 * Ham drag-and-drop, ham mobil/klaviatura uchun yuqori/pastga tugmalarini qo‘llab-quvvatlaydi.
 */
export function createSequenceBoard(container, items, { onChange = null } = {}) {
  // Shuffle deterministically or randomly while avoiding already-sorted order
  let current = [...items];
  for (let i = current.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [current[i], current[j]] = [current[j], current[i]];
  }
  if (current.every((v, idx) => v === items[idx]) && current.length > 1) {
    [current[0], current[1]] = [current[1], current[0]];
  }

  const board = document.createElement('div');
  board.className = 'sequence-board';
  container.appendChild(board);

  let dragIdx = null;

  function move(from, to) {
    if (to < 0 || to >= current.length) return;
    const [moved] = current.splice(from, 1);
    current.splice(to, 0, moved);
    render();
  }

  function render() {
    board.innerHTML = '';
    current.forEach((label, idx) => {
      const row = document.createElement('div');
      row.className = 'sequence-item';
      row.draggable = true;
      row.innerHTML = `
        <span class="sequence-item__order">${idx + 1}</span>
        <span class="sequence-item__label">${label}</span>
        <div class="sequence-item__btns">
          <button type="button" class="btn-icon" data-dir="up" aria-label="Yuqoriga" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-arrow-up"></i>
          </button>
          <button type="button" class="btn-icon" data-dir="down" aria-label="Pastga" ${idx === current.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-arrow-down"></i>
          </button>
        </div>
      `;

      row.addEventListener('dragstart', () => { dragIdx = idx; });
      row.addEventListener('dragover', (e) => e.preventDefault());
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        if (dragIdx !== null && dragIdx !== idx) {
          move(dragIdx, idx);
        }
        dragIdx = null;
      });

      row.querySelector('[data-dir="up"]').addEventListener('click', () => move(idx, idx - 1));
      row.querySelector('[data-dir="down"]').addEventListener('click', () => move(idx, idx + 1));

      board.appendChild(row);
    });
    if (onChange) onChange([...current]);
  }

  render();

  return {
    getValue: () => [...current]
  };
}
