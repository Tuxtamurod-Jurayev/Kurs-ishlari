/**
 * 5-hudud: Fazoviy shakllar laboratoriyasi — 3D aylantirish va elementlarni o‘rganish
 */

const SOLID_MODELS = {
  cube: {
    name: 'Kub',
    faces: 6,
    edges: 12,
    vertices: 8,
    verts: [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],
    lines: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],
  },
  pyramid: {
    name: 'Piramida',
    faces: 5,
    edges: 8,
    vertices: 5,
    verts: [[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1],[0,-1.2,0]],
    lines: [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]],
  },
  parallelepiped: {
    name: 'Parallelepiped',
    faces: 6,
    edges: 12,
    vertices: 8,
    verts: [[-1.4,-0.8,-0.8],[1.4,-0.8,-0.8],[1.4,0.8,-0.8],[-1.4,0.8,-0.8],[-1.4,-0.8,0.8],[1.4,-0.8,0.8],[1.4,0.8,0.8],[-1.4,0.8,0.8]],
    lines: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],
  },
};

export function createInteractiveLab(container, task, onResult) {
  const keys = Object.keys(SOLID_MODELS);
  let activeKey = keys[0];
  let rotY = 0.6;
  let rotX = 0.4;

  container.innerHTML = `
    <div class="constructor-wrap">
      <div class="chip-group" id="solid-tabs">
        ${keys.map((k, i) => `
          <button type="button" class="chip-btn ${i === 0 ? 'is-active' : ''}" data-solid="${k}">
            ${SOLID_MODELS[k].name}
          </button>
        `).join('')}
      </div>
      <svg id="solid-svg" viewBox="0 0 260 200" width="260" height="200" style="cursor:grab;touch-action:none" aria-label="3D fazoviy shakl"></svg>
      <div class="constructor-metrics" id="solid-metrics"></div>
      <input type="range" id="solid-rot" min="0" max="628" value="60" style="width:100%;max-width:280px" aria-label="3D shaklni aylantirish">
    </div>
  `;

  const svg = container.querySelector('#solid-svg');
  const metrics = container.querySelector('#solid-metrics');
  const slider = container.querySelector('#solid-rot');

  function project([x, y, z]) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    const scale = 175 / (4.2 + z2);
    return [130 + x1 * scale, 100 + y2 * scale];
  }

  function render() {
    const model = SOLID_MODELS[activeKey];
    const pts = model.verts.map(project);
    const edgesHtml = model.lines.map(([a, b]) =>
      `<line x1="${pts[a][0].toFixed(1)}" y1="${pts[a][1].toFixed(1)}" x2="${pts[b][0].toFixed(1)}" y2="${pts[b][1].toFixed(1)}" stroke="#0EA5E9" stroke-width="3" stroke-linecap="round"/>`
    ).join('');
    const vertsHtml = pts.map(([px, py]) =>
      `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="#EF476F"/>`
    ).join('');

    svg.innerHTML = edgesHtml + vertsHtml;
    metrics.innerHTML = `
      <span class="metric-pill">Yoqlar: ${model.faces}</span>
      <span class="metric-pill">Qirralar: ${model.edges}</span>
      <span class="metric-pill">Uchlar: ${model.vertices}</span>
    `;
  }

  container.querySelectorAll('[data-solid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeKey = btn.dataset.solid;
      container.querySelectorAll('[data-solid]').forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
      if (onResult) onResult({ valid: true, passive: true });
    });
  });

  slider.addEventListener('input', () => {
    rotY = Number(slider.value) / 100;
    render();
  });

  render();
}
