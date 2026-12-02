/**
 * 3-Stage Help System (TZ Section 16)
 */
export function getHelpForStage(problem, stage, hintsData) {
  const idx = Math.max(0, Math.min(2, stage - 1));
  const stageMeta = hintsData?.stages?.[idx];
  const titles = [
    '1-yordam: Yo‘naltiruvchi savol',
    '2-yordam: Metodik ko‘rsatma',
    '3-yordam: Bosqichli namuna'
  ];

  const problemHint = problem?.hints?.[idx];
  const fallback = stageMeta?.templates?.[problem?.topic] || stageMeta?.templates?.default || 'Masala shartini diqqat bilan qayta o‘qing.';

  return {
    stage,
    title: stageMeta?.title || titles[idx],
    text: problemHint || fallback
  };
}
