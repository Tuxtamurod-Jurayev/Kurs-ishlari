window.GW = window.GW || {};

GW.measurementEngine = {
  /**
   * Renders a segment/shape and a draggable virtual ruler (1 virtual sm = 28px).
   */
  renderRulerStage(container, opts = {}) {
    const { lengthCm = 6, label = 'AB kesma' } = opts;
    const pxPerCm = 28;
    const targetPx = lengthCm * pxPerCm;

    const stage = GW.helpers.el('div', { className: 'ruler-stage' });
    const info = GW.helpers.el('p', {
      className: 'badge badge--purple',
      html: `<i class="fa-solid fa-ruler-horizontal"></i> Chizg‘ichni sudrab, ${label} uzunligini o‘lchang (1 bo‘linma = 1 sm)`
    });

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 360 110');
    svg.setAttribute('class', 'geometry-svg');

    const startX = 40;
    const y = 55;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', startX);
    line.setAttribute('y1', y);
    line.setAttribute('x2', startX + targetPx);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', '#4361EE');
    line.setAttribute('stroke-width', '8');
    line.setAttribute('stroke-linecap', 'round');
    svg.appendChild(line);

    [startX, startX + targetPx].forEach((cx) => {
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', y);
      dot.setAttribute('r', '7');
      dot.setAttribute('fill', '#EF476F');
      svg.appendChild(dot);
    });

    // Virtual draggable ruler (0 to 10 sm)
    const ruler = GW.helpers.el('div', { className: 'virtual-ruler' });
    ruler.style.width = `${11 * pxPerCm}px`;
    for (let i = 0; i <= 10; i++) {
      const tick = GW.helpers.el('div', { className: 'ruler-tick', text: String(i) });
      tick.style.width = `${pxPerCm}px`;
      ruler.appendChild(tick);
    }

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    const onStart = (e) => {
      isDragging = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const rect = ruler.getBoundingClientRect();
      offsetX = clientX - rect.left;
      offsetY = clientY - rect.top;
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const stageRect = stage.getBoundingClientRect();
      const x = Math.max(0, Math.min(stageRect.width - 80, clientX - stageRect.left - offsetX));
      const yPos = Math.max(0, Math.min(stageRect.height - 56, clientY - stageRect.top - offsetY));
      ruler.style.left = `${x}px`;
      ruler.style.top = `${yPos}px`;
      ruler.style.bottom = 'auto';
    };

    const onEnd = () => { isDragging = false; };

    ruler.addEventListener('mousedown', onStart);
    ruler.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchend', onEnd);

    stage.appendChild(info);
    stage.appendChild(svg);
    stage.appendChild(ruler);
    container.appendChild(stage);
  }
};
