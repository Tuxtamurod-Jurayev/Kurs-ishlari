import { escapeHtml } from '../utils/helpers.js';
import { extractNumbers } from '../utils/math.js';
import { shuffle, pickRandom } from '../utils/random.js';
import { audio } from '../audio.js';

export function runMysteryNumbers({ problems, container, onFinish }) {
  let round = 0;
  const totalRounds = 4;
  let score = 0;
  let lastId = null;

  function renderRound() {
    if (round >= totalRounds) {
      onFinish({ title: 'Sirli raqamlar', score, maxScore: totalRounds * 25 });
      return;
    }
    const prob = pickRandom(problems, lastId);
    lastId = prob.id;
    const realNums = [...new Set(extractNumbers(prob.text))];
    const fakeNums = [99, 105, 77, 33].filter((n) => !realNums.includes(n)).slice(0, 2);
    const pool = shuffle([...realNums, ...fakeNums]);
    const picked = new Set();

    container.innerHTML = `
      <div class="card anim-pop" style="max-width:760px;margin:0 auto;">
        <div class="problem-meta" style="margin-bottom:12px;">
          <span class="badge badge-primary"><i class="fa-solid fa-hashtag"></i> Sirli raqamlar (${round + 1}/${totalRounds})</span>
          <span class="badge badge-warning">Ball: ${score}</span>
        </div>
        <p class="problem-text" style="margin-bottom:16px;">${escapeHtml(prob.text)}</p>
        <p style="font-weight:700;color:var(--color-text-muted);margin-bottom:10px;">
          Faqat masalada ishtirok etgan haqiqiy sonlarni tanlang (ortiqchasini belgilamang):
        </p>
        <div class="data-chip-pool" id="mn-pool" style="margin-bottom:16px;">
          ${pool.map((n) => `<button type="button" class="data-chip" data-n="${n}">${n}</button>`).join('')}
        </div>
        <div id="mn-fb" style="margin-bottom:12px;"></div>
        <button type="button" id="mn-check" class="btn btn-success"><i class="fa-solid fa-circle-check"></i> Tekshirish</button>
      </div>
    `;

    container.querySelectorAll('#mn-pool .data-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        const n = Number(btn.dataset.n);
        if (picked.has(n)) {
          picked.delete(n);
          btn.classList.remove('assigned');
        } else {
          picked.add(n);
          btn.classList.add('assigned');
        }
      });
    });

    container.querySelector('#mn-check').addEventListener('click', () => {
      const ok = realNums.every((n) => picked.has(n)) && picked.size === realNums.length;
      if (ok) {
        audio.playCorrect();
        score += 25;
        round++;
        renderRound();
      } else {
        audio.playWrong();
        container.querySelector('#mn-fb').innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>Masaladagi haqiqiy sonlarni diqqat bilan tekshiring!</div></div>`;
      }
    });
  }

  renderRound();
}
