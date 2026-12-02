window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Modules = window.AlgebraWorld.Modules || {};

window.AlgebraWorld.Modules.Inequalities = {
  describeSign(sign) {
    if (sign === '=') return 'Teng (=) — ikkala tomon qiymati bir xil.';
    if (sign === '>') return 'Katta (>) — chap tomon o‘ng tomondan katta.';
    if (sign === '<') return 'Kichik (<) — chap tomon o‘ng tomondan kichik.';
    return '';
  }
};
