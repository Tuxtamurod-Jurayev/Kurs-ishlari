/**
 * Avtomatik topshiriq generatori va moslashuvchan qiyinlik darajasi (TZ 5.1 & 5.3)
 */

const recentSignatures = [];
const MAX_RECENT = 20;

function rememberSignature(sig) {
  recentSignatures.push(sig);
  if (recentSignatures.length > MAX_RECENT) recentSignatures.shift();
}

export function getAdaptiveDifficulty(accuracyPercent) {
  if (accuracyPercent >= 90) return 'hard';
  if (accuracyPercent >= 70) return 'medium';
  return 'easy';
}

export function generateSquareTask() {
  let side;
  let sig;
  for (let i = 0; i < 10; i++) {
    side = Math.floor(Math.random() * 14) + 2; // 2–15 sm (TZ 5.1)
    sig = `sq-p-${side}`;
    if (!recentSignatures.includes(sig)) break;
  }
  rememberSignature(sig);
  return {
    id: `gen_${Date.now()}_${side}`,
    type: 'number',
    topic: 'square-perimeter',
    difficulty: side > 10 ? 'medium' : 'easy',
    question: `Tomoni ${side} sm bo‘lgan kvadratning perimetrini hisoblang.`,
    side,
    answer: 4 * side,
    unit: 'sm',
    points: 15,
    hint: 'Kvadratning 4 ta teng tomoni bor: P = 4 × a.',
    visual: { shape: 'square', a: side },
  };
}

export function generateRectangleTask(mode = 'area') {
  let a;
  let b;
  let sig;
  for (let i = 0; i < 12; i++) {
    a = Math.floor(Math.random() * 10) + 3;
    b = Math.floor(Math.random() * 10) + 2;
    if (a === b) b += 1;
    sig = `rect-${mode}-${a}-${b}`;
    if (!recentSignatures.includes(sig)) break;
  }
  rememberSignature(sig);

  if (mode === 'perimeter') {
    return {
      id: `gen_${Date.now()}_${a}_${b}`,
      type: 'number',
      topic: 'rect-perimeter',
      difficulty: 'medium',
      question: `Tomonlari ${a} sm va ${b} sm bo‘lgan to‘g‘ri to‘rtburchakning perimetri necha sm?`,
      answer: 2 * (a + b),
      unit: 'sm',
      points: 15,
      hint: 'P = 2 × (a + b).',
      visual: { shape: 'rectangle', a, b },
    };
  }

  return {
    id: `gen_${Date.now()}_${a}_${b}`,
    type: 'number',
    topic: 'rect-area',
    difficulty: 'hard',
    question: `Tomonlari ${a} sm va ${b} sm bo‘lgan to‘g‘ri to‘rtburchakning yuzasi necha sm²?`,
    answer: a * b,
    unit: 'sm²',
    points: 25,
    hint: 'S = a × b.',
    visual: { shape: 'rectangle', a, b },
  };
}

export function selectTasksForWorld(allQuestions, worldId, count = 6, gradeFilter = 'all', targetDifficulty = null) {
  let pool = allQuestions.filter((q) => q.world === worldId);
  if (gradeFilter !== 'all') {
    const g = Number(gradeFilter);
    const filtered = pool.filter((q) => q.grade === g);
    if (filtered.length >= 2) pool = filtered;
  }
  if (targetDifficulty) {
    const byDiff = pool.filter((q) => q.difficulty === targetDifficulty);
    if (byDiff.length >= 2) pool = byDiff;
  }

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
