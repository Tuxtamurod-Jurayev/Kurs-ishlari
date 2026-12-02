import { escapeHtml, getIllustrationSvg } from '../utils/helpers.js';
import { renderTableMethod } from './table-method.js';
import { renderEquationMethod } from './equation-method.js';
import { audio } from '../audio.js';

/**
 * 5-HUDUD: YECHIMLAR KO'PRIGI (TZ Section 10)
 * Solve the SAME problem using BOTH Table Method AND Equation Method ("Ikki xil yo'l")
 * to unlock bridge segments and compare results.
 */
export function renderSolutionMethod({ problem, tablesData, container, onSolved, onWrong }) {
  let tableDone = false;
  let equationDone = false;

  container.innerHTML = `
    <div class="problem-card" style="margin-bottom:16px;">
      <div class="problem-meta">
        <span class="badge badge-warning"><i class="fa-solid fa-bridge"></i> Ikki xil yo‘l: Jadval + Tenglama</span>
        <button type="button" class="btn btn-ghost btn-speak" style="min-height:44px;padding:6px 14px;">
          <i class="fa-solid fa-volume-high"></i> Tinglash
        </button>
      </div>
      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
        <div class="problem-illustration" style="min-height:86px;padding:10px;">${getIllustrationSvg(problem.illustration)}</div>
        <p class="problem-text" style="flex:1;min-width:220px;">${escapeHtml(problem.text)}</p>
      </div>

      <div class="step-pills" id="bridge-steps">
        <span class="step-pill ${tableDone ? 'done' : 'active'}" id="bridge-pill-1">
          <i class="fa-solid fa-table-cells-large"></i> 1-yo‘l: Jadval usuli
        </span>
        <span class="step-pill" id="bridge-pill-2">
          <i class="fa-solid fa-equals"></i> 2-yo‘l: Tenglama usuli
        </span>
        <span class="step-pill" id="bridge-pill-3">
          <i class="fa-solid fa-bridge"></i> Ko‘prik ochildi!
        </span>
      </div>
    </div>

    <div id="bridge-stage-body"></div>
  `;

  container.querySelector('.btn-speak').addEventListener('click', () => audio.speakText(problem.text));
  const stageBody = container.querySelector('#bridge-stage-body');

  function startTableStage() {
    renderTableMethod({
      problem,
      tablesData,
      container: stageBody,
      compact: true,
      onWrong,
      onSolved: () => {
        tableDone = true;
        container.querySelector('#bridge-pill-1').className = 'step-pill done';
        container.querySelector('#bridge-pill-2').className = 'step-pill active';
        setTimeout(startEquationStage, 650);
      }
    });
  }

  function startEquationStage() {
    renderEquationMethod({
      problem,
      container: stageBody,
      compact: true,
      onWrong,
      onSolved: () => {
        equationDone = true;
        container.querySelector('#bridge-pill-2').className = 'step-pill done';
        container.querySelector('#bridge-pill-3').className = 'step-pill done';
        stageBody.innerHTML = `
          <div class="feedback-banner success">
            <i class="fa-solid fa-bridge"></i>
            <div>
              <strong>Ko‘prik muvaffaqiyatli ochildi!</strong><br>
              Har ikkala usulda ham bir xil natija olindi: <strong>${problem.answer} ${escapeHtml(problem.unit)}</strong>.<br>
              Izoh: ${escapeHtml(problem.explanation)}
            </div>
          </div>
        `;
        onSolved({ method: 'both', detail: `Jadval + Tenglama = ${problem.answer}` });
      }
    });
  }

  startTableStage();
}
