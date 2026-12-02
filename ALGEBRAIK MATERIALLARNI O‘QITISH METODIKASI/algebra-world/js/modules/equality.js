window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Modules = window.AlgebraWorld.Modules || {};

window.AlgebraWorld.Modules.Equality = {
  renderVisualHelper(question) {
    return `
      <div class="feedback-banner info" style="margin-bottom:14px;">
        <i class="fa-solid fa-scale-balanced"></i>
        <span><strong>Taqqoslash:</strong> Avval chap ifodani, keyin o‘ng ifodani hisoblang va mos belgini (=, &gt;, &lt;) tanlang.</span>
      </div>
    `;
  }
};
