window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Modules = window.AlgebraWorld.Modules || {};

window.AlgebraWorld.Modules.UnknownNumber = {
  renderVisualHelper() {
    return `
      <div class="feedback-banner info" style="margin-bottom:14px;">
        <i class="fa-solid fa-puzzle-piece"></i>
        <span><strong>Sirli son:</strong> Bo‘sh katak (□) o‘rnidagi sonni topish uchun teskari amaldan (qo‘shish ↔ ayirish, ko‘paytirish ↔ bo‘lish) foydalaning.</span>
      </div>
    `;
  }
};
