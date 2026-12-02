window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['shape-comparison'] = {
  title: 'Ikki shakl siri',
  description: 'Perimetri yoki yuzasi teng, ammo ko‘rinishi turlicha shakllarni toping.',
  icon: 'fa-solid fa-shapes',
  color: '#0D9488',
  createTasks() {
    return GW.modules.comparison.getLabTasks();
  }
};
