/**
 * 6-hudud: O‘lchovlar laboratoriyasi — Virtual chizg‘ich moduli
 */

export function createInteractiveLab(container, task, onResult) {
  const targetCm = Math.floor(Math.random() * 8) + 3; // 3–10 sm
  const pxPerCm = 32;
  const segWidth = targetCm * pxPerCm;
  let rulerX = 16;

  container.innerHTML = `
    <div class="ruler-wrap">
      <p class="badge badge-purple" style="margin-bottom:10px">
        <i class="fa-solid fa-ruler" aria-hidden="true"></i>
        Chizg‘ichni surib kesma uzunligini o‘lchang va qiymatni kiriting
      </p>
      <svg viewBox="0 0 420 56" width="100%" height="56" aria-label="O‘lchanadigan kesma">
        <line x1="40" y1="28" x2="${40 + segWidth}" y2="28" stroke="#4361EE" stroke-width="5" stroke-linecap="round"/>
        <circle cx="40" cy="28" r="6" fill="#EF476F"/>
        <circle cx="${40 + segWidth}" cy="28" r="6" fill="#EF476F"/>
      </svg>
      <div style="position:relative;height:66px;overflow:hidden">
        <div id="v-ruler" class="virtual-ruler" style="width:390px;transform:translateX(${rulerX}px)">
          <svg viewBox="0 0 390 50" width="390" height="50" aria-hidden="true">
            ${Array.from({ length: 121 }, (_, mm) => {
              const x = 10 + mm * (pxPerCm / 10);
              const isCm = mm % 10 === 0;
              const isHalf = mm % 5 === 0;
              const h = isCm ? 20 : isHalf ? 14 : 8;
              return `<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${h}" stroke="#1F2937" stroke-width="${isCm ? 1.8 : 1}"/>` +
                (isCm ? `<text x="${x - 3}" y="35" font-size="11" font-weight="700" fill="#1F2937">${mm / 10}</text>` : '');
            }).join('')}
          </svg>
        </div>
      </div>
      <div class="answer-input-row" style="margin-top:10px">
        <input type="number" id="ruler-answer" class="answer-input" min="1" max="15" placeholder="sm" aria-label="Kesma uzunligi sm">
        <span style="font-weight:700">sm</span>
        <button type="button" class="btn btn-success btn-sm" id="ruler-check">
          <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Tekshirish
        </button>
      </div>
    </div>
  `;

  const ruler = container.querySelector('#v-ruler');
  let dragging = false;
  let startX = 0;
  let baseX = rulerX;

  ruler.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    baseX = rulerX;
    ruler.setPointerCapture(e.pointerId);
  });

  ruler.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    rulerX = Math.max(-40, Math.min(120, baseX + (e.clientX - startX)));
    ruler.style.transform = `translateX(${rulerX}px)`;
  });

  ruler.addEventListener('pointerup', () => {
    dragging = false;
  });

  container.querySelector('#ruler-check').addEventListener('click', () => {
    const val = Number(container.querySelector('#ruler-answer').value);
    const ok = val === targetCm;
    onResult({ valid: ok, reason: ok ? '' : `Chizg‘ichning 0 belgisini chap qizil nuqtaga to‘g‘rilab qayta o‘lchang.` });
  });
}
