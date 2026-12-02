/**
 * distance.js — 4. Masofa moduli («Sayohatchi» xaritasi)
 */
window.DistanceModule = (function () {
  function renderMap(container, options = {}) {
    const isTask = Boolean(options.routeOptionA && options.routeOptionB);
    const routeA = options.routeOptionA || { label: 'Uy → Bog‘ → Kutubxona', seg1: 600, seg2: 700 };
    const routeB = options.routeOptionB || { label: 'Uy → Maktab → Kutubxona', seg1: 450, seg2: 500 };

    const totalA = routeA.seg1 + routeA.seg2;
    const totalB = routeB.seg1 + routeB.seg2;
    let selectedRoute = null;

    container.innerHTML = `
      <div class="distance-map">
        <svg class="map-nodes-svg" viewBox="0 0 560 220" aria-label="Manzillar xaritasi">
          <!-- Route A (Top) -->
          <path d="M 70 110 Q 280 20 490 110" fill="none" stroke="#8B5CF6" stroke-width="6" stroke-dasharray="10 6"/>
          <!-- Route B (Bottom) -->
          <path d="M 70 110 Q 280 200 490 110" fill="none" stroke="#22C55E" stroke-width="6"/>

          <!-- Nodes -->
          <circle cx="70" cy="110" r="24" fill="#4361EE"/>
          <text x="70" y="115" text-anchor="middle" fill="#fff" font-weight="bold" font-size="13">Uy</text>

          <circle cx="280" cy="48" r="22" fill="#8B5CF6"/>
          <text x="280" y="53" text-anchor="middle" fill="#fff" font-weight="bold" font-size="12">Bog‘</text>

          <circle cx="280" cy="172" r="22" fill="#22C55E"/>
          <text x="280" y="177" text-anchor="middle" fill="#fff" font-weight="bold" font-size="12">Maktab</text>

          <circle cx="490" cy="110" r="26" fill="#D97706"/>
          <text x="490" y="114" text-anchor="middle" fill="#fff" font-weight="bold" font-size="11">Kutubxona</text>

          <!-- Distance Labels -->
          <rect x="145" y="42" width="66" height="24" rx="8" fill="#fff" stroke="#8B5CF6"/>
          <text x="178" y="58" text-anchor="middle" font-size="12" font-weight="bold">${routeA.seg1} m</text>

          <rect x="345" y="42" width="66" height="24" rx="8" fill="#fff" stroke="#8B5CF6"/>
          <text x="378" y="58" text-anchor="middle" font-size="12" font-weight="bold">${routeA.seg2} m</text>

          <rect x="145" y="152" width="66" height="24" rx="8" fill="#fff" stroke="#22C55E"/>
          <text x="178" y="168" text-anchor="middle" font-size="12" font-weight="bold">${routeB.seg1} m</text>

          <rect x="345" y="152" width="66" height="24" rx="8" fill="#fff" stroke="#22C55E"/>
          <text x="378" y="168" text-anchor="middle" font-size="12" font-weight="bold">${routeB.seg2} m</text>
        </svg>

        <div class="choices-grid" style="margin-top:12px;">
          <button type="button" class="choice-btn dist-route-btn" data-total="${totalA}">
            <i class="fa-solid fa-route" style="color:#8B5CF6"></i> ${routeA.label}
          </button>
          <button type="button" class="choice-btn dist-route-btn" data-total="${totalB}">
            <i class="fa-solid fa-route" style="color:#22C55E"></i> ${routeB.label}
          </button>
        </div>

        <div id="dist-result-box" style="margin-top:12px;text-align:center;font-weight:800;"></div>
      </div>
    `;

    const resBox = container.querySelector('#dist-result-box');
    container.querySelectorAll('.dist-route-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioManager.click();
        container.querySelectorAll('.dist-route-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedRoute = Number(btn.dataset.total);
        if (!isTask) {
          resBox.innerHTML = `<span class="badge badge-blue">Tanlangan yo‘l uzunligi: ${selectedRoute} m (${(selectedRoute / 1000).toFixed(2)} km)</span>`;
        } else if (options.onSubmit) {
          const minTotal = Math.min(totalA, totalB);
          options.onSubmit({ isCorrect: selectedRoute === minTotal, value: selectedRoute });
        }
      });
    });
  }

  return {
    renderLab: (container) => renderMap(container, {}),
    renderTask: (container, question, onSubmit) => renderMap(container, {
      routeOptionA: question.routeOptionA,
      routeOptionB: question.routeOptionB,
      onSubmit
    })
  };
})();
