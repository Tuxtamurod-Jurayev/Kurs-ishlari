import { escapeHtml, getIllustrationSvg } from '../utils/helpers.js';
import { shuffle } from '../utils/random.js';
import { audio } from '../audio.js';

/**
 * 2-HUDUD: MA'LUMOTLAR LABORATORIYASI (TZ Section 7)
 * Sort data cards into "Berilgan", "Noma'lum", and "Ortiqcha ma'lumot".
 */
export function renderDataSelection({ problem, container, onSolved, onWrong }) {
  const cards = shuffle([
    ...problem.knownValues.map((text, i) => ({ id: `k_${i}`, text, role: 'known' })),
    { id: 'u_0', text: problem.unknown, role: 'unknown' },
    ...(problem.distractors || ['Ortiqcha: Havo harorati 20°']).slice(0, 2).map((text, i) => ({ id: `d_${i}`, text, role: 'distractor' }))
  ]);

  const placements = {}; // cardId -> zone
  let activeCardId = null;

  container.innerHTML = `
    <div class="gameplay-shell">
      <div class="problem-card">
        <div class="problem-meta">
          <span class="badge badge-primary"><i class="fa-solid fa-flask"></i> ${problem.grade}-sinf • Ma’lumotlar</span>
          <button type="button" class="btn btn-ghost btn-speak" style="min-height:44px;padding:6px 14px;">
            <i class="fa-solid fa-volume-high"></i> Tinglash
          </button>
        </div>
        <div class="problem-illustration">${getIllustrationSvg(problem.illustration)}</div>
        <p class="problem-text">${escapeHtml(problem.text)}</p>
      </div>

      <div class="workspace-panel">
        <h3><i class="fa-solid fa-database"></i> Kartochkalarni mos qutilarga joylashtiring</h3>
        <p style="font-size:0.9rem;color:var(--color-text-muted);font-weight:600;">
          Kartochkani bosing (yoki sudrang), so‘ng kerakli qutini tanlang.
        </p>

        <div id="ds-pool" class="data-chip-pool">
          ${cards.map((c) => `
            <button type="button" class="data-chip" draggable="true" data-card="${c.id}">
              <i class="fa-solid fa-tag"></i> ${escapeHtml(c.text)}
            </button>
          `).join('')}
        </div>

        <div class="dropzone-grid">
          <div class="dropzone-box" data-zone="known">
            <div class="dropzone-title"><i class="fa-solid fa-circle-check"></i> Berilgan miqdorlar</div>
            <div class="zone-items data-chip-pool"></div>
          </div>
          <div class="dropzone-box" data-zone="unknown">
            <div class="dropzone-title"><i class="fa-solid fa-question"></i> Noma’lum miqdor</div>
            <div class="zone-items data-chip-pool"></div>
          </div>
          <div class="dropzone-box" data-zone="distractor">
            <div class="dropzone-title"><i class="fa-solid fa-ban"></i> Ortiqcha ma’lumot</div>
            <div class="zone-items data-chip-pool"></div>
          </div>
        </div>

        <div id="ds-feedback"></div>

        <div class="controls-group">
          <button type="button" id="ds-clear-btn" class="btn btn-ghost">
            <i class="fa-solid fa-rotate-right"></i> Tozalash
          </button>
          <button type="button" id="ds-check-btn" class="btn btn-success" disabled>
            <i class="fa-solid fa-circle-check"></i> Tekshirish
          </button>
        </div>
      </div>
    </div>
  `;

  const checkBtn = container.querySelector('#ds-check-btn');
  const fbBox = container.querySelector('#ds-feedback');

  container.querySelector('.btn-speak').addEventListener('click', () => audio.speakText(problem.text));

  function renderZones() {
    const pool = container.querySelector('#ds-pool');
    pool.innerHTML = '';
    container.querySelectorAll('.dropzone-box .zone-items').forEach((z) => (z.innerHTML = ''));

    for (const c of cards) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `data-chip ${activeCardId === c.id ? 'assigned' : ''}`;
      btn.draggable = true;
      btn.dataset.card = c.id;
      btn.innerHTML = `<i class="fa-solid fa-tag"></i> ${escapeHtml(c.text)}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        audio.playClick();
        activeCardId = activeCardId === c.id ? null : c.id;
        renderZones();
      });
      btn.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', c.id);
        activeCardId = c.id;
      });

      const zName = placements[c.id];
      if (zName) {
        container.querySelector(`.dropzone-box[data-zone="${zName}"] .zone-items`).appendChild(btn);
      } else {
        pool.appendChild(btn);
      }
    }

    checkBtn.disabled = Object.keys(placements).length < cards.length;
  }

  container.querySelectorAll('.dropzone-box').forEach((zone) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      const cid = e.dataTransfer.getData('text/plain') || activeCardId;
      if (cid) {
        placements[cid] = zone.dataset.zone;
        activeCardId = null;
        audio.playClick();
        renderZones();
      }
    });
    zone.addEventListener('click', () => {
      if (activeCardId) {
        placements[activeCardId] = zone.dataset.zone;
        activeCardId = null;
        audio.playClick();
        renderZones();
      }
    });
  });

  container.querySelector('#ds-clear-btn').addEventListener('click', () => {
    Object.keys(placements).forEach((k) => delete placements[k]);
    activeCardId = null;
    fbBox.innerHTML = '';
    renderZones();
  });

  checkBtn.addEventListener('click', () => {
    const mistakes = cards.filter((c) => placements[c.id] !== c.role);
    if (mistakes.length === 0) {
      fbBox.innerHTML = `<div class="feedback-banner success"><i class="fa-solid fa-circle-check"></i><div>Zo‘r! Ma’lumotlar va ortiqcha chalg‘ituvchilar to‘g‘ri ajratildi.</div></div>`;
      onSolved({ method: 'analysis', detail: 'Ma’lumotlar ajratildi' });
    } else {
      const msg = `${mistakes.length} ta kartochka noto‘g‘ri qutiga tushdi. Masalani qayta ko‘rib chiqing.`;
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${msg}</div></div>`;
      onWrong(msg);
    }
  });

  renderZones();
}
