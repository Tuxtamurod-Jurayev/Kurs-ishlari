/* ==========================================================================
   TO‘PLAMLAR OLAMI — INTERAKTIV EYLER-VENN DIAGRAMMASI MODULI (SVG)
   ========================================================================== */

class VennDiagram {
  /**
   * @param {HTMLElement} container
   * @param {Object} options
   *   - labelA: string
   *   - labelB: string
   *   - interactiveZones: boolean (zonalarni bosish mumkinmi)
   *   - onZoneClick: function(zoneName)
   */
  constructor(container, options = {}) {
    this.container = container;
    this.labelA = options.labelA || "To‘plam A";
    this.labelB = options.labelB || "To‘plam B";
    this.interactiveZones = options.interactiveZones !== false;
    this.onZoneClick = options.onZoneClick || null;

    this.items = { onlyA: [], both: [], onlyB: [] };
    this.highlighted = new Set();

    this.render();
  }

  render() {
    // Aniq geometriya: A(205,165,r=115), B(355,165,r=115)
    // Kesishish nuqtalari: T(280, 77.82), B(280, 252.18)
    const pathOnlyA =
      "M 280 77.82 A 115 115 0 1 0 280 252.18 A 115 115 0 0 1 280 77.82 Z";
    const pathBoth =
      "M 280 77.82 A 115 115 0 0 1 280 252.18 A 115 115 0 0 1 280 77.82 Z";
    const pathOnlyB =
      "M 280 77.82 A 115 115 0 1 1 280 252.18 A 115 115 0 0 0 280 77.82 Z";

    this.container.innerHTML = `
      <div class="venn-svg-host">
        <svg viewBox="0 0 560 320" class="venn-svg" xmlns="http://www.w3.org/2000/svg">
          <!-- Zonalar -->
          <path data-zone="onlyA" class="venn-zone-path" d="${pathOnlyA}" fill="rgba(59,130,246,0.14)" stroke="none"/>
          <path data-zone="both"  class="venn-zone-path" d="${pathBoth}"  fill="rgba(16,185,129,0.14)" stroke="none"/>
          <path data-zone="onlyB" class="venn-zone-path" d="${pathOnlyB}" fill="rgba(245,158,11,0.14)" stroke="none"/>

          <!-- Doira chegaralari -->
          <circle cx="205" cy="165" r="115" fill="none" stroke="#3B82F6" stroke-width="4" pointer-events="none"/>
          <circle cx="355" cy="165" r="115" fill="none" stroke="#F59E0B" stroke-width="4" pointer-events="none"/>

          <!-- Sarlavhalar -->
          <text x="150" y="34" text-anchor="middle" font-size="18" font-weight="800" fill="#2563EB">${this.labelA}</text>
          <text x="410" y="34" text-anchor="middle" font-size="18" font-weight="800" fill="#D97706">${this.labelB}</text>
          <text x="280" y="302" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">A ∩ B (Umumiy)</text>

          <!-- Elementlar qatlamlari -->
          <g class="venn-items-layer" data-layer="onlyA" pointer-events="none"></g>
          <g class="venn-items-layer" data-layer="both"  pointer-events="none"></g>
          <g class="venn-items-layer" data-layer="onlyB" pointer-events="none"></g>
        </svg>
      </div>
    `;

    this.svg = this.container.querySelector("svg");
    this.zoneEls = {
      onlyA: this.svg.querySelector('[data-zone="onlyA"]'),
      both: this.svg.querySelector('[data-zone="both"]'),
      onlyB: this.svg.querySelector('[data-zone="onlyB"]')
    };

    if (this.interactiveZones) {
      Object.entries(this.zoneEls).forEach(([zone, el]) => {
        el.addEventListener("click", () => {
          if (this.onZoneClick) this.onZoneClick(zone);
        });
      });
    }

    this.updateVisuals();
  }

  setItems(onlyA = [], both = [], onlyB = []) {
    this.items = { onlyA: [...onlyA], both: [...both], onlyB: [...onlyB] };
    this.renderItems();
  }

  addItem(zone, label) {
    if (!this.items[zone]) return;
    if (!this.items[zone].includes(label)) {
      this.items[zone].push(label);
      this.renderItems();
    }
  }

  setHighlighted(zones = []) {
    this.highlighted = new Set(zones);
    this.updateVisuals();
  }

  toggleHighlight(zone) {
    if (this.highlighted.has(zone)) {
      this.highlighted.delete(zone);
    } else {
      this.highlighted.add(zone);
    }
    this.updateVisuals();
  }

  getHighlighted() {
    return Array.from(this.highlighted);
  }

  updateVisuals() {
    const baseFill = {
      onlyA: "rgba(59,130,246,0.14)",
      both: "rgba(16,185,129,0.14)",
      onlyB: "rgba(245,158,11,0.14)"
    };
    const activeFill = {
      onlyA: "rgba(59,130,246,0.52)",
      both: "rgba(16,185,129,0.62)",
      onlyB: "rgba(245,158,11,0.52)"
    };

    Object.entries(this.zoneEls).forEach(([zone, el]) => {
      const isHi = this.highlighted.has(zone);
      el.setAttribute("fill", isHi ? activeFill[zone] : baseFill[zone]);
      el.classList.toggle("anim-venn-glow", isHi);
    });
  }

  renderItems() {
    const centers = {
      onlyA: { cx: 158, cy: 165, cols: 2, dx: 42, dy: 40 },
      both:  { cx: 280, cy: 165, cols: 1, dx: 36, dy: 38 },
      onlyB: { cx: 402, cy: 165, cols: 2, dx: 42, dy: 40 }
    };

    Object.keys(centers).forEach((zone) => {
      const layer = this.svg.querySelector(`[data-layer="${zone}"]`);
      if (!layer) return;
      layer.innerHTML = "";

      const list = this.items[zone] || [];
      const cfg = centers[zone];
      const cols = list.length > 4 && zone === "both" ? 2 : cfg.cols;
      const rows = Math.ceil(list.length / cols);

      list.forEach((txt, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const rowCount = Math.min(cols, list.length - row * cols);
        const x = cfg.cx + (col - (rowCount - 1) / 2) * cfg.dx;
        const y = cfg.cy + (row - (rows - 1) / 2) * cfg.dy;

        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const bg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bg.setAttribute("cx", x);
        bg.setAttribute("cy", y);
        bg.setAttribute("r", "18");
        bg.setAttribute("fill", "#FFFFFF");
        bg.setAttribute("stroke", zone === "onlyA" ? "#3B82F6" : zone === "both" ? "#10B981" : "#F59E0B");
        bg.setAttribute("stroke-width", "2.5");

        const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
        t.setAttribute("x", x);
        t.setAttribute("y", y + 6);
        t.setAttribute("text-anchor", "middle");
        t.setAttribute("font-size", "17");
        t.setAttribute("font-weight", "800");
        t.setAttribute("fill", "#1E293B");
        t.textContent = txt;

        g.appendChild(bg);
        g.appendChild(t);
        layer.appendChild(g);
      });
    });
  }

  /**
   * Ekran koordinatasidan (clientX, clientY) qaysi Venn zonasiga tushganini aniqlaydi
   */
  getZoneAtPoint(clientX, clientY) {
    const rect = this.svg.getBoundingClientRect();
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return null;
    }
    const sx = ((clientX - rect.left) / rect.width) * 560;
    const sy = ((clientY - rect.top) / rect.height) * 320;

    const inA = Math.hypot(sx - 205, sy - 165) <= 115;
    const inB = Math.hypot(sx - 355, sy - 165) <= 115;

    if (inA && inB) return "both";
    if (inA) return "onlyA";
    if (inB) return "onlyB";
    return null;
  }

  setDropHover(zoneName) {
    Object.entries(this.zoneEls).forEach(([z, el]) => {
      el.classList.toggle("zone-drop-hover", z === zoneName);
    });
  }
}
