/**
 * Interaktiv sekundomer moduli (TZ §4, 4-hudud)
 */
export function createStopwatch(container, { onStop = null } = {}) {
  let startTime = 0;
  let elapsedMs = 0;
  let timerId = null;
  let running = false;

  const card = document.createElement('div');
  card.className = 'stopwatch-card';
  card.innerHTML = `
    <div class="stopwatch-display" id="sw-display">0.0 s</div>
    <div class="clock-controls-bar">
      <button type="button" class="btn btn--success" id="sw-start">
        <i class="fa-solid fa-play"></i> Boshlash
      </button>
      <button type="button" class="btn btn--danger" id="sw-stop" disabled>
        <i class="fa-solid fa-stop"></i> To‘xtatish
      </button>
      <button type="button" class="btn btn--secondary" id="sw-reset">
        <i class="fa-solid fa-rotate-right"></i> Nolga
      </button>
    </div>
  `;
  container.appendChild(card);

  const display = card.querySelector('#sw-display');
  const btnStart = card.querySelector('#sw-start');
  const btnStop = card.querySelector('#sw-stop');
  const btnReset = card.querySelector('#sw-reset');

  function updateDisplay() {
    display.textContent = `${(elapsedMs / 1000).toFixed(1)} s`;
  }

  btnStart.addEventListener('click', () => {
    if (running) return;
    running = true;
    startTime = performance.now() - elapsedMs;
    btnStart.disabled = true;
    btnStop.disabled = false;
    timerId = setInterval(() => {
      elapsedMs = performance.now() - startTime;
      updateDisplay();
    }, 50);
  });

  btnStop.addEventListener('click', () => {
    if (!running) return;
    running = false;
    clearInterval(timerId);
    elapsedMs = performance.now() - startTime;
    updateDisplay();
    btnStart.disabled = false;
    btnStop.disabled = true;
    if (onStop) onStop(Number((elapsedMs / 1000).toFixed(1)));
  });

  btnReset.addEventListener('click', () => {
    running = false;
    clearInterval(timerId);
    elapsedMs = 0;
    updateDisplay();
    btnStart.disabled = false;
    btnStop.disabled = true;
    if (onStop) onStop(0);
  });

  return {
    getValue: () => Number((elapsedMs / 1000).toFixed(1)),
    destroy: () => clearInterval(timerId)
  };
}
