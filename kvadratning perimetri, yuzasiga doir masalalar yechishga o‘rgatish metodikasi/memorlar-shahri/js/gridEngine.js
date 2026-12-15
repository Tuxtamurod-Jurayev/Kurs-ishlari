/* ==========================================================================
   gridEngine.js — Interaktiv SVG katakli to'r (Tracing, Tiling, Builder, L-Shape, Diagrams)
   Dual Input: sichqoncha va sensorli ekran (Pointer Events) to'liq qo'llab-quvvatlanadi.
   ========================================================================== */

const GridEngine = (() => {
  const NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs = {}, text = '') {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (text) node.textContent = text;
    return node;
  }

  /* ------------------------------------------------------------------------
     1. TRACING GRID (1.1 — Bog'ni o'ra! Perimetr chegarasini chizish)
     ------------------------------------------------------------------------ */
  function createTracingGrid(container, opts) {
    const { cols, rows, unit = 'sm', onEdgeTraced } = opts;
    const cell = 48;
    const pad = 46;
    const w = cols * cell + pad * 2;
    const h = rows * cell + pad * 2;

    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, width: Math.min(w, 460) });
    const traced = new Set();

    // Katakli fon (grid cells)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        svg.appendChild(el('rect', {
          x: pad + c * cell,
          y: pad + r * cell,
          width: cell,
          height: cell,
          fill: '#ECFDF5',
          stroke: '#CBD5E1',
          'stroke-width': 1.5
        }));
      }
    }

    // 90° to'g'ri burchak belgilari
    const x0 = pad, y0 = pad, x1 = pad + cols * cell, y1 = pad + rows * cell;
    const sq = 12;
    [
      `M ${x0} ${y0 + sq} L ${x0 + sq} ${y0 + sq} L ${x0 + sq} ${y0}`,
      `M ${x1 - sq} ${y0} L ${x1 - sq} ${y0 + sq} L ${x1} ${y0 + sq}`,
      `M ${x0} ${y1 - sq} L ${x0 + sq} ${y1 - sq} L ${x0 + sq} ${y1}`,
      `M ${x1 - sq} ${y1} L ${x1 - sq} ${y1 - sq} L ${x1} ${y1 - sq}`
    ].forEach(d => {
      svg.appendChild(el('path', { d, fill: 'none', stroke: '#94A3B8', 'stroke-width': 1.5 }));
    });

    // 4 ta tomon (edges)
    const edges = [
      { id: 'top', x1: x0, y1: y0, x2: x1, y2: y0, len: cols, lx: (x0 + x1) / 2, ly: y0 - 16 },
      { id: 'right', x1: x1, y1: y0, x2: x1, y2: y1, len: rows, lx: x1 + 24, ly: (y0 + y1) / 2 + 5 },
      { id: 'bottom', x1: x1, y1: y1, x2: x0, y2: y1, len: cols, lx: (x0 + x1) / 2, ly: y1 + 26 },
      { id: 'left', x1: x0, y1: y1, x2: x0, y2: y0, len: rows, lx: x0 - 24, ly: (y0 + y1) / 2 + 5 }
    ];

    let isPointerDown = false;
    svg.addEventListener('pointerdown', () => { isPointerDown = true; });
    window.addEventListener('pointerup', () => { isPointerDown = false; });

    edges.forEach(edge => {
      // Asosiy uzuq chiziq (yo'naltiruvchi)
      const baseLine = el('line', {
        x1: edge.x1, y1: edge.y1, x2: edge.x2, y2: edge.y2,
        stroke: '#94A3B8', 'stroke-width': 6, 'stroke-dasharray': '10 6', 'stroke-linecap': 'round'
      });
      svg.appendChild(baseLine);

      // Chizilgan panjara chizig'i (dastlab ko'rinmas)
      const activeLine = el('line', {
        x1: edge.x1, y1: edge.y1, x2: edge.x2, y2: edge.y2,
        stroke: '#F59E0B', 'stroke-width': 9, 'stroke-linecap': 'round',
        opacity: 0
      });
      svg.appendChild(activeLine);

      // Uzunlik yozuvi (bosilganda chiqadi)
      const label = el('text', {
        x: edge.lx, y: edge.ly,
        'text-anchor': 'middle',
        'font-size': '15',
        'font-weight': '800',
        fill: '#B45309',
        opacity: 0
      }, `${edge.len} ${unit}`);
      svg.appendChild(label);

      // Katta sensorli bosish sohasi (hit target)
      const hit = el('line', {
        x1: edge.x1, y1: edge.y1, x2: edge.x2, y2: edge.y2,
        stroke: 'transparent', 'stroke-width': 32,
        style: 'cursor: pointer;',
        'data-edge-id': edge.id
      });

      const activateEdge = () => {
        if (traced.has(edge.id)) return;
        traced.add(edge.id);
        activeLine.setAttribute('opacity', '1');
        activeLine.classList.add('edge-traced');
        label.setAttribute('opacity', '1');
        SoundFX.playFence();
        if (onEdgeTraced) {
          onEdgeTraced(edge, traced.size, edges.length);
        }
      };

      hit.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        isPointerDown = true;
        activateEdge();
      });
      hit.addEventListener('pointerenter', () => {
        if (isPointerDown) activateEdge();
      });
      svg.appendChild(hit);
    });

    // Touch move qo'llab-quvvatlash
    svg.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (target && target.dataset && target.dataset.edgeId) {
        const eid = target.dataset.edgeId;
        if (!traced.has(eid)) {
          target.dispatchEvent(new Event('pointerenter'));
        }
      }
    });

    container.innerHTML = '';
    container.appendChild(svg);
  }

  /* ------------------------------------------------------------------------
     2. TILING GRID (2.1 — Polga plitka ter! Yuza kataklarini to'ldirish)
     ------------------------------------------------------------------------ */
  function createTilingGrid(container, opts) {
    const { cols, rows, unit = 'sm²', onTileChange } = opts;
    const cell = 54;
    const pad = 36;
    const w = cols * cell + pad * 2;
    const h = rows * cell + pad * 2;

    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, width: Math.min(w, 420) });
    const filled = new Set();
    const cellNodes = [];

    // O'lcham yozuvlari
    svg.appendChild(el('text', {
      x: pad + (cols * cell) / 2, y: pad - 12,
      'text-anchor': 'middle', 'font-size': '15', 'font-weight': '800', fill: '#0F172A'
    }, `a = ${cols} sm`));
    svg.appendChild(el('text', {
      x: pad - 16, y: pad + (rows * cell) / 2 + 5,
      'text-anchor': 'middle', 'font-size': '15', 'font-weight': '800', fill: '#0F172A',
      transform: `rotate(-90 ${pad - 16} ${pad + (rows * cell) / 2})`
    }, `b = ${rows} sm`));

    let isDown = false;
    window.addEventListener('pointerup', () => { isDown = false; });

    function fillCell(key, rect, txt) {
      if (filled.has(key)) return;
      filled.add(key);
      rect.setAttribute('fill', '#10B981');
      rect.setAttribute('stroke', '#047857');
      rect.classList.add('tile-filled');
      txt.setAttribute('opacity', '1');
      SoundFX.playTile();
      if (onTileChange) onTileChange(filled.size, cols * rows);
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const key = `${r}-${c}`;
        const x = pad + c * cell;
        const y = pad + r * cell;

        const rect = el('rect', {
          x, y, width: cell, height: cell,
          fill: '#FFFFFF', stroke: '#94A3B8', 'stroke-width': 2,
          style: 'cursor: pointer;',
          'data-tile-key': key
        });
        const txt = el('text', {
          x: x + cell / 2, y: y + cell / 2 + 4,
          'text-anchor': 'middle', 'font-size': '11', 'font-weight': '800',
          fill: '#FFFFFF', opacity: 0, style: 'pointer-events:none;'
        }, `1 ${unit}`);

        rect.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          isDown = true;
          fillCell(key, rect, txt);
        });
        rect.addEventListener('pointerenter', () => {
          if (isDown) fillCell(key, rect, txt);
        });

        cellNodes.push({ key, rect, txt });
        svg.appendChild(rect);
        svg.appendChild(txt);
      }
    }

    svg.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const t = document.elementFromPoint(e.clientX, e.clientY);
      if (t && t.dataset && t.dataset.tileKey) {
        const found = cellNodes.find(n => n.key === t.dataset.tileKey);
        if (found) fillCell(found.key, found.rect, found.txt);
      }
    });

    // Tashqi ramka
    svg.appendChild(el('rect', {
      x: pad, y: pad, width: cols * cell, height: rows * cell,
      fill: 'none', stroke: '#0F172A', 'stroke-width': 3, style: 'pointer-events:none;'
    }));

    container.innerHTML = '';
    container.appendChild(svg);

    return {
      fillAll() {
        cellNodes.forEach((n, idx) => {
          setTimeout(() => fillCell(n.key, n.rect, n.txt), idx * 35);
        });
      }
    };
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE SHAPE BUILDER (2.3 Task 1 — Perimetri 16 sm, yuzasi har xil)
     ------------------------------------------------------------------------ */
  function createRectBuilderGrid(container, opts) {
    const { maxCols = 7, maxRows = 6, initW = 2, initH = 2, color = '#10B981', onChange } = opts;
    const cell = 38;
    const pad = 26;
    const w = maxCols * cell + pad * 2;
    const h = maxRows * cell + pad * 2;

    let curW = initW;
    let curH = initH;

    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, width: Math.min(w, 330) });
    const cells = [];

    for (let r = 0; r < maxRows; r++) {
      for (let c = 0; c < maxCols; c++) {
        const rect = el('rect', {
          x: pad + c * cell, y: pad + r * cell,
          width: cell, height: cell,
          fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': 1.5,
          style: 'cursor: pointer;'
        });
        rect.addEventListener('pointerdown', () => {
          curW = c + 1;
          curH = r + 1;
          SoundFX.playClick();
          renderSelection();
        });
        cells.push({ r, c, rect });
        svg.appendChild(rect);
      }
    }

    const outline = el('rect', {
      x: pad, y: pad, width: curW * cell, height: curH * cell,
      fill: 'none', stroke: '#F59E0B', 'stroke-width': 4, style: 'pointer-events:none;'
    });
    svg.appendChild(outline);

    const dimTop = el('text', {
      x: pad + (curW * cell) / 2, y: pad - 8,
      'text-anchor': 'middle', 'font-size': '13', 'font-weight': '800', fill: '#B45309'
    });
    const dimLeft = el('text', {
      x: pad - 12, y: pad + (curH * cell) / 2 + 4,
      'text-anchor': 'middle', 'font-size': '13', 'font-weight': '800', fill: '#B45309'
    });
    svg.appendChild(dimTop);
    svg.appendChild(dimLeft);

    function renderSelection() {
      cells.forEach(({ r, c, rect }) => {
        const active = c < curW && r < curH;
        rect.setAttribute('fill', active ? color : '#FFFFFF');
        rect.setAttribute('fill-opacity', active ? '0.85' : '1');
      });
      outline.setAttribute('width', curW * cell);
      outline.setAttribute('height', curH * cell);
      dimTop.setAttribute('x', pad + (curW * cell) / 2);
      dimTop.textContent = `${curW} sm`;
      dimLeft.setAttribute('y', pad + (curH * cell) / 2 + 4);
      dimLeft.textContent = `${curH}`;
      if (onChange) {
        onChange({ w: curW, h: curH, p: (curW + curH) * 2, s: curW * curH });
      }
    }

    container.innerHTML = '';
    container.appendChild(svg);
    renderSelection();
  }

  /* ------------------------------------------------------------------------
     4. COMPOSITE L-SHAPE GRID (2.3 Task 2 — Tarkibli shakl)
     Total 6x5 with top-right 3x2 cutout => Total area = 24 sm²
     ------------------------------------------------------------------------ */
  function createLShapeGrid(container, opts) {
    const { splitMode = 'none', onSplitClick } = opts;
    const cell = 42;
    const pad = 38;
    const cols = 6, rows = 5;
    const w = cols * cell + pad * 2;
    const h = rows * cell + pad * 2;
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, width: Math.min(w, 360) });

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Top-right 3x2 cutout: r < 2 && c >= 3
        if (r < 2 && c >= 3) continue;
        let fill = '#E2E8F0';
        if (splitMode === 'horizontal') {
          fill = r < 2 ? '#34D399' : '#A78BFA';
        } else if (splitMode === 'vertical') {
          fill = c < 3 ? '#34D399' : '#A78BFA';
        }
        svg.appendChild(el('rect', {
          x: pad + c * cell, y: pad + r * cell,
          width: cell, height: cell,
          fill, stroke: '#FFFFFF', 'stroke-width': 2
        }));
      }
    }

    // L-shakl tashqi konturi
    const x0 = pad, y0 = pad;
    const pts = [
      `${x0},${y0}`,
      `${x0 + 3 * cell},${y0}`,
      `${x0 + 3 * cell},${y0 + 2 * cell}`,
      `${x0 + 6 * cell},${y0 + 2 * cell}`,
      `${x0 + 6 * cell},${y0 + 5 * cell}`,
      `${x0},${y0 + 5 * cell}`
    ].join(' ');
    svg.appendChild(el('polygon', {
      points: pts, fill: 'none', stroke: '#0F172A', 'stroke-width': 3.5, 'stroke-linejoin': 'round'
    }));

    // Bo'lish chizig'i
    if (splitMode === 'horizontal') {
      svg.appendChild(el('line', {
        x1: x0, y1: y0 + 2 * cell, x2: x0 + 3 * cell, y2: y0 + 2 * cell,
        stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '8 4'
      }));
      svg.appendChild(el('text', { x: x0 + 1.5 * cell, y: y0 + cell + 5, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '15', fill: '#064E3B' }, 'S₁ (3×2)'));
      svg.appendChild(el('text', { x: x0 + 3 * cell, y: y0 + 3.5 * cell + 5, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '15', fill: '#4C1D95' }, 'S₂ (6×3)'));
    } else if (splitMode === 'vertical') {
      svg.appendChild(el('line', {
        x1: x0 + 3 * cell, y1: y0 + 2 * cell, x2: x0 + 3 * cell, y2: y0 + 5 * cell,
        stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '8 4'
      }));
      svg.appendChild(el('text', { x: x0 + 1.5 * cell, y: y0 + 2.5 * cell + 5, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '15', fill: '#064E3B' }, 'S₁ (3×5)'));
      svg.appendChild(el('text', { x: x0 + 4.5 * cell, y: y0 + 3.5 * cell + 5, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '15', fill: '#4C1D95' }, 'S₂ (3×3)'));
    } else if (onSplitClick) {
      // Interaktiv kesish chizig'i (bosish uchun)
      const hCut = el('line', {
        x1: x0, y1: y0 + 2 * cell, x2: x0 + 3 * cell, y2: y0 + 2 * cell,
        stroke: '#EF4444', 'stroke-width': 5, 'stroke-dasharray': '6 6', style: 'cursor:pointer;'
      });
      hCut.addEventListener('click', () => onSplitClick('horizontal'));
      svg.appendChild(hCut);
    }

    // O'lcham yozuvlari
    svg.appendChild(el('text', { x: x0 + 1.5 * cell, y: y0 - 10, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '14', fill: '#0F172A' }, '3 sm'));
    svg.appendChild(el('text', { x: x0 - 20, y: y0 + 2.5 * cell + 5, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '14', fill: '#0F172A' }, '5 sm'));
    svg.appendChild(el('text', { x: x0 + 3 * cell, y: y0 + 5 * cell + 22, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '14', fill: '#0F172A' }, '6 sm'));
    svg.appendChild(el('text', { x: x0 + 6 * cell + 20, y: y0 + 3.5 * cell + 5, 'text-anchor': 'middle', 'font-weight': '800', 'font-size': '14', fill: '#0F172A' }, '3 sm'));

    container.innerHTML = '';
    container.appendChild(svg);
  }

  /* ------------------------------------------------------------------------
     5. PROPORTIONAL DIAGRAM RENDERER (Masalalar, Jadval, Detektiv va Test uchun)
     ------------------------------------------------------------------------ */
  function renderDiagramSVG(spec) {
    if (!spec) return '';
    if (spec.type === 'compare-4x4-6x2') {
      return `<svg viewBox="0 0 340 130" width="320">
        <rect x="20" y="25" width="76" height="76" fill="#D1FAE5" stroke="#F59E0B" stroke-width="4" rx="3"/>
        <text x="58" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">4 sm</text>
        <text x="58" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">4×4</text>
        <rect x="145" y="44" width="144" height="38" fill="#D1FAE5" stroke="#F59E0B" stroke-width="4" rx="3"/>
        <text x="217" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">6 sm</text>
        <text x="310" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">2 sm</text>
        <text x="217" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">6×2</text>
      </svg>`;
    }

    const isSquare = spec.type === 'square';
    const numA = typeof spec.a === 'number' ? spec.a : (isSquare ? 5 : 7);
    const numB = typeof spec.b === 'number' ? spec.b : (isSquare ? 5 : 4);
    const maxDim = Math.max(numA, numB, 1);
    const scale = 140 / maxDim;
    const rw = Math.max(60, Math.min(180, numA * scale));
    const rh = Math.max(50, Math.min(130, numB * scale));
    const x = (280 - rw) / 2;
    const y = (180 - rh) / 2;

    const fill = spec.highlight === 'area' ? '#D1FAE5' : '#FEF3C7';
    const stroke = spec.highlight === 'area' ? '#10B981' : '#F59E0B';
    const aText = spec.aLabel || `${spec.a}${spec.unit ? ' ' + spec.unit : ''}`;
    const bText = spec.bLabel || `${spec.b}${spec.unit ? ' ' + spec.unit : ''}`;

    let body = '';
    if (spec.type === 'rect-half') {
      // Faqat 2 tomon yopilgan, 2 tomon ochiq
      body = `
        <rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="6 4"/>
        <polyline points="${x},${y + rh} ${x},${y} ${x + rw},${y}" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="${x + rw / 2}" y="${y + rh / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#EF4444">2 tomon ochiq!</text>
      `;
    } else {
      body = `
        <rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${fill}" stroke="${stroke}" stroke-width="5" rx="3"/>
        <path d="M ${x} ${y + 12} L ${x + 12} ${y + 12} L ${x + 12} ${y}" fill="none" stroke="#64748B" stroke-width="1.5"/>
        ${spec.extra ? `<text x="${x + rw / 2}" y="${y + rh / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">${spec.extra}</text>` : ''}
      `;
    }

    return `<svg viewBox="0 0 280 180" width="260">
      ${body}
      <text x="${x + rw / 2}" y="${y - 10}" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">${aText}</text>
      <text x="${x - 28}" y="${y + rh / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">${bText}</text>
    </svg>`;
  }

  return {
    createTracingGrid,
    createTilingGrid,
    createRectBuilderGrid,
    createLShapeGrid,
    renderDiagramSVG
  };
})();
