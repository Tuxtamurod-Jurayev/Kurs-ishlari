window.GW = window.GW || {};

GW.geometryEngine = {
  /**
   * Renders an interactive SVG shape into container.
   * @param {HTMLElement} container
   * @param {Object} opts { shape, sides, showLabels, showArea, showPerimeter, interactiveEdges, interactiveVertices, onEdgeClick, onVertexClick }
   */
  renderShape(container, opts = {}) {
    const {
      shape = 'square',
      sides = [],
      showLabels = true,
      showArea = true,
      showPerimeter = true,
      interactiveEdges = false,
      interactiveVertices = false,
      unit = 'sm',
      onEdgeClick = null,
      onVertexClick = null
    } = opts;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 360 240');
    svg.setAttribute('class', 'geometry-svg');

    if (shape === 'circle') {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '180');
      c.setAttribute('cy', '120');
      c.setAttribute('r', '74');
      c.setAttribute('fill', showArea ? 'rgba(34, 197, 94, 0.25)' : '#EEF2FF');
      c.setAttribute('stroke', showPerimeter ? '#EF476F' : '#4361EE');
      c.setAttribute('stroke-width', '6');
      svg.appendChild(c);
      container.appendChild(svg);
      return svg;
    }

    const pts = this._getPolygonPoints(shape, sides);
    const poly = document.createElementNS(svgNS, 'polygon');
    poly.setAttribute('points', pts.map((p) => `${p[0]},${p[1]}`).join(' '));
    poly.setAttribute('fill', showArea ? 'rgba(34, 197, 94, 0.24)' : 'rgba(67, 97, 238, 0.12)');
    poly.setAttribute('stroke', 'none');
    svg.appendChild(poly);

    // Draw edges
    const activeEdges = new Set();
    pts.forEach((p1, idx) => {
      const p2 = pts[(idx + 1) % pts.length];
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', p1[0]);
      line.setAttribute('y1', p1[1]);
      line.setAttribute('x2', p2[0]);
      line.setAttribute('y2', p2[1]);
      line.setAttribute('class', 'geo-edge');
      if (!showPerimeter && !interactiveEdges) {
        line.style.stroke = '#4361EE';
      } else if (showPerimeter && !interactiveEdges) {
        line.style.stroke = '#EF476F';
      }

      if (interactiveEdges) {
        line.addEventListener('click', () => {
          if (activeEdges.has(idx)) {
            activeEdges.delete(idx);
            line.classList.remove('geo-edge--active');
          } else {
            activeEdges.add(idx);
            line.classList.add('geo-edge--active');
          }
          if (onEdgeClick) onEdgeClick(idx, activeEdges.size, Array.from(activeEdges));
        });
      }
      svg.appendChild(line);

      if (showLabels && sides[idx] !== undefined) {
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        // Outward normal offset (assuming clockwise/counterclockwise)
        const ox = (dy / len) * 18;
        const oy = (-dx / len) * 18;

        const txt = document.createElementNS(svgNS, 'text');
        txt.setAttribute('x', mx + ox);
        txt.setAttribute('y', my + oy);
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('dominant-baseline', 'middle');
        txt.setAttribute('class', 'geo-label');
        txt.textContent = `${sides[idx]} ${unit}`;
        svg.appendChild(txt);
      }
    });

    // Draw vertices
    const activeVerts = new Set();
    pts.forEach((p, idx) => {
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', p[0]);
      dot.setAttribute('cy', p[1]);
      dot.setAttribute('r', interactiveVertices ? '10' : '6');
      dot.setAttribute('class', 'geo-vertex');
      if (interactiveVertices) {
        dot.addEventListener('click', () => {
          if (activeVerts.has(idx)) {
            activeVerts.delete(idx);
            dot.classList.remove('geo-vertex--active');
          } else {
            activeVerts.add(idx);
            dot.classList.add('geo-vertex--active');
          }
          if (onVertexClick) onVertexClick(idx, activeVerts.size);
        });
      }
      svg.appendChild(dot);
    });

    container.appendChild(svg);
    return svg;
  },

  _getPolygonPoints(shape, sides) {
    if (shape === 'square') {
      return [[110, 50], [250, 50], [250, 190], [110, 190]];
    }
    if (shape === 'rectangle') {
      const w = sides[0] || 6;
      const h = sides[1] || 3;
      const ratio = Math.min(Math.max(w / Math.max(h, 1), 1.2), 2.4);
      const pxW = Math.min(240, 110 * ratio);
      const pxH = pxW / ratio;
      const x0 = (360 - pxW) / 2;
      const y0 = (240 - pxH) / 2;
      return [[x0, y0], [x0 + pxW, y0], [x0 + pxW, y0 + pxH], [x0, y0 + pxH]];
    }
    if (shape === 'triangle') {
      return [[180, 42], [270, 194], [90, 194]];
    }
    if (shape === 'pentagon') {
      return this._regularPolygon(180, 125, 78, 5);
    }
    if (shape === 'hexagon') {
      return this._regularPolygon(180, 120, 78, 6);
    }
    return [[110, 50], [250, 50], [250, 190], [110, 190]];
  },

  _regularPolygon(cx, cy, r, n) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      pts.push([Math.round(cx + r * Math.cos(angle)), Math.round(cy + r * Math.sin(angle))]);
    }
    return pts;
  }
};
