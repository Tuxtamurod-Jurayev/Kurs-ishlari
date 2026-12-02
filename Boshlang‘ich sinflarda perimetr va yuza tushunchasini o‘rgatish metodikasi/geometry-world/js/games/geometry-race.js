window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['geometry-race'] = {
  title: 'Geometriya poygasi',
  description: 'Tezkor savollarni to‘g‘ri yechib, qahramonni marraga olib boring!',
  icon: 'fa-solid fa-trophy',
  color: '#4361EE',
  createTasks() {
    return [1, 2, 3, 4].map((i) => GW.questionGenerator.generate({ grade: i, topic: 'all' }));
  }
};
