window.AlgebraWorld = window.AlgebraWorld || {};

document.addEventListener('DOMContentLoaded', async () => {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }

  await window.AlgebraWorld.State.init();
  window.AlgebraWorld.Router.navigate('menu');
});
