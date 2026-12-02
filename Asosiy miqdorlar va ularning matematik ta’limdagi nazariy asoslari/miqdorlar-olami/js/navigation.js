/**
 * navigation.js — Ekranlar va modallar orasida navigatsiya
 */
window.Navigation = (function () {
  const SCREENS = ['home', 'map', 'lesson', 'game', 'results', 'teacher'];

  function showScreen(name) {
    if (!SCREENS.includes(name)) return;
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    const target = document.getElementById(`screen-${name}`);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  return { showScreen, openModal, closeModal };
})();
