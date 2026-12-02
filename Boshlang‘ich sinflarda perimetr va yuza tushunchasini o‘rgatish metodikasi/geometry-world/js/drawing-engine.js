window.GW = window.GW || {};

GW.drawingEngine = {
  /**
   * Wrapper around gridEngine for free-form shape construction.
   */
  createShapeCanvas(container, opts = {}) {
    const { rows = 7, cols = 9, onChange = null } = opts;
    const toolbar = GW.helpers.el('div', { className: 'ruler-controls' });
    let gridApi = null;

    const clearBtn = GW.helpers.el('button', {
      type: 'button',
      className: 'btn btn--light btn--sm',
      html: '<i class="fa-solid fa-trash"></i> Tozalash',
      onClick: () => {
        if (gridApi) gridApi.clear();
      }
    });
    toolbar.appendChild(clearBtn);
    container.appendChild(toolbar);

    gridApi = GW.gridEngine.createGrid(container, {
      rows,
      cols,
      interactive: true,
      mode: 'paint',
      onChange
    });

    return gridApi;
  }
};
