window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.shapes = {
  getTasks() {
    return [
      {
        grade: 1,
        topic: 'shapes',
        difficulty: 'easy',
        text: 'Kvadratning barcha 4 ta tomonini bosib belgilang!',
        hints: ['Shaklning tashqi chiziqlarini bosing.', 'Kvadratda 4 ta tomon bor.', 'Barcha 4 tomon qizil rangga kirgach, Tekshirishni bosing.'],
        render(container) {
          let clickedCount = 0;
          const stage = GW.helpers.el('div', { className: 'geometry-stage' });
          const counter = GW.helpers.el('span', { className: 'badge badge--blue', text: 'Belgilangan tomonlar: 0 / 4' });
          GW.geometryEngine.renderShape(stage, {
            shape: 'square',
            interactiveEdges: true,
            showLabels: false,
            onEdgeClick: (_idx, total) => {
              clickedCount = total;
              GW.audio.play('click');
              counter.textContent = `Belgilangan tomonlar: ${total} / 4`;
            }
          });
          stage.appendChild(counter);
          container.appendChild(stage);
          return {
            validate: () => ({
              valid: true,
              correct: clickedCount === 4,
              message: clickedCount === 4 ? 'Ajoyib! Kvadratning 4 ta tomonini to‘g‘ri belgiladingiz.' : `Siz ${clickedCount} ta tomon belgiladingiz, kvadratda 4 ta tomon bor.`
            })
          };
        }
      },
      {
        grade: 1,
        topic: 'shapes',
        difficulty: 'easy',
        text: 'Uchburchakning barcha uchlarini (burchaklarini) bosib belgilang!',
        hints: ['Ikki tomon tutashgan nuqtalar — uchlar.', 'Uchburchakda 3 ta uch bor.', '3 ta oq doirachani bosing.'],
        render(container) {
          let verts = 0;
          const stage = GW.helpers.el('div', { className: 'geometry-stage' });
          const counter = GW.helpers.el('span', { className: 'badge badge--purple', text: 'Belgilangan uchlar: 0 / 3' });
          GW.geometryEngine.renderShape(stage, {
            shape: 'triangle',
            interactiveVertices: true,
            showLabels: false,
            onVertexClick: (_idx, total) => {
              verts = total;
              GW.audio.play('click');
              counter.textContent = `Belgilangan uchlar: ${total} / 3`;
            }
          });
          stage.appendChild(counter);
          container.appendChild(stage);
          return {
            validate: () => ({
              valid: true,
              correct: verts === 3,
              message: verts === 3 ? 'To‘g‘ri! Uchburchakning 3 ta uchi bor.' : `Hozir ${verts} ta uch belgilandi, yana tekshiring.`
            })
          };
        }
      }
    ];
  }
};
