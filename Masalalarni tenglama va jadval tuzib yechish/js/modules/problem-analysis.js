import { escapeHtml, getIllustrationSvg } from '../utils/helpers.js';
import { extractNumbers } from '../utils/math.js';
import { shuffle } from '../utils/random.js';
import { audio } from '../audio.js';

/**
 * 1-HUDUD: MASALALAR SHAHARCHASI (TZ Section 6)
 * Interactive reading, clicking numbers in problem text, and identifying the question.
 */
export function renderProblemAnalysis({ problem, container, onSolved, onWrong }) {
  const numbersInText = extractNumbers(problem.text);
  const selectedNums = new Set();
  let selectedAsk = null;

  const distractAsks = [
    'Buyumlarning rangi qanday?',
    'Bu voqea qaysi kunda bo‘lgan?',
    'Qahramonning yoshi nechada?'
  ];
  const askOptions = shuffle([problem.ask, ...distractAsks.slice(0, 2)]);

  const tokens = problem.text.split(/(\s+)/).map((part, idx) => {
    const cleanNum = part.replace(/[^\d]/g, '');
    if (cleanNum && /^\d+$/.test(cleanNum)) {
      return `<button type="button" class="word-token clickable" data-num="${cleanNum}" data-idx="${idx}">${escapeHtml(part)}</button>`;
    }
    return `<span>${escapeHtml(part)}</span>`;
  }).join('');

  container.innerHTML = `
    <div class="gameplay-shell">
      <div class="problem-card">
        <div class="problem-meta">
          <span class="badge badge-primary"><i class="fa-solid fa-book-open"></i> ${problem.grade}-sinf • Tahlil</span>
          <button type="button" class="btn btn-ghost btn-speak" style="min-height:44px;padding:6px 14px;">
            <i class="fa-solid fa-volume-high"></i> Ovozli o‘qish
          </button>
        </div>
        <div class="problem-illustration">${getIllustrationSvg(problem.illustration)}</div>
        <p class="problem-text" id="pa-text">${tokens}</p>
        <p style="font-size:0.9rem;color:var(--color-text-muted);font-weight:700;">
          <i class="fa-solid fa-highlighter"></i> Masala matnidagi barcha sonlarni bosib belgilang!
        </p>
      </div>

      <div class="workspace-panel">
        <h3><i class="fa-solid fa-magnifying-glass"></i> 1-qadam: Ma’lumot va savolni aniqlang</h3>
        <div>
          <p style="font-weight:700;margin-bottom:8px;">Belgilangan sonlar:</p>
          <div id="pa-selected-nums" class="data-chip-pool" style="min-height:44px;">
            <span style="color:var(--color-text-muted);font-size:0.9rem;">Matndagi sonlarni bosing...</span>
          </div>
        </div>

        <div>
          <p style="font-weight:700;margin-bottom:8px;">Masala nimani so‘rayapti?</p>
          <div class="choice-grid" id="pa-ask-choices">
            ${askOptions.map((opt) => `
              <button type="button" class="choice-btn" data-ask="${escapeHtml(opt)}">
                <i class="fa-regular fa-circle-question"></i>
                <span>${escapeHtml(opt)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div id="pa-feedback"></div>

        <button type="button" id="pa-check-btn" class="btn btn-success" disabled>
          <i class="fa-solid fa-circle-check"></i> Tekshirish
        </button>
      </div>
    </div>
  `;

  const checkBtn = container.querySelector('#pa-check-btn');
  const selBox = container.querySelector('#pa-selected-nums');
  const fbBox = container.querySelector('#pa-feedback');

  function updateReady() {
    checkBtn.disabled = !(selectedNums.size > 0 && selectedAsk);
  }

  container.querySelector('.btn-speak').addEventListener('click', () => {
    audio.speakText(problem.text);
  });

  container.querySelectorAll('.word-token.clickable').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      const val = Number(btn.dataset.num);
      if (selectedNums.has(val)) {
        selectedNums.delete(val);
        btn.classList.remove('highlighted-num');
      } else {
        selectedNums.add(val);
        btn.classList.add('highlighted-num');
      }
      selBox.innerHTML = selectedNums.size
        ? [...selectedNums].map((n) => `<span class="badge badge-warning"><i class="fa-solid fa-hashtag"></i> ${n}</span>`).join('')
        : '<span style="color:var(--color-text-muted);font-size:0.9rem;">Matndagi sonlarni bosing...</span>';
      updateReady();
    });
  });

  container.querySelectorAll('#pa-ask-choices .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      container.querySelectorAll('#pa-ask-choices .choice-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedAsk = btn.dataset.ask;
      updateReady();
    });
  });

  checkBtn.addEventListener('click', () => {
    const uniqueExpected = new Set(numbersInText);
    const allNumsFound = [...uniqueExpected].every((n) => selectedNums.has(n));
    const askCorrect = selectedAsk === problem.ask;

    if (allNumsFound && askCorrect) {
      fbBox.innerHTML = `<div class="feedback-banner success"><i class="fa-solid fa-circle-check"></i><div>Ajoyib! Siz masaladagi barcha sonlarni va asosiy savolni to‘g‘ri aniqladingiz.</div></div>`;
      onSolved({ method: 'analysis', detail: 'Tahlil to‘g‘ri' });
    } else {
      const msg = !allNumsFound
        ? 'Matndagi barcha sonlarni belgilang.'
        : 'Masala nimani so‘rayotganini qayta o‘ylab ko‘ring.';
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${msg}</div></div>`;
      onWrong(msg);
    }
  });
}
