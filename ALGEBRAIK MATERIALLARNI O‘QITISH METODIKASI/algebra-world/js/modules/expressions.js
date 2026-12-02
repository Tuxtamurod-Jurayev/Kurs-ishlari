window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Modules = window.AlgebraWorld.Modules || {};

window.AlgebraWorld.Modules.Expressions = {
  renderVisualHelper(question) {
    const expr = String(question.expression || '');
    const hasParens = expr.includes('(');
    const hasMulDiv = expr.includes('×') || expr.includes('÷');

    let tip = 'Amallarni chapdan o‘ngga bajaring.';
    if (hasParens) {
      tip = '1-qadam: Avval qavs ichidagi amalni bajaring!';
    } else if (hasMulDiv) {
      tip = '1-qadam: Avval ko‘paytirish (×) yoki bo‘lish (÷), so‘ng qo‘shish (+) va ayirish (−)!';
    }

    return `
      <div class="feedback-banner info" style="margin-bottom:14px;">
        <i class="fa-solid fa-layer-group"></i>
        <span><strong>Amallar tartibi:</strong> ${window.AlgebraWorld.Helpers.escapeHTML(tip)}</span>
      </div>
    `;
  }
};
