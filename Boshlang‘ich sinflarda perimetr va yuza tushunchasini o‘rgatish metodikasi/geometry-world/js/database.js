window.GW = window.GW || {};

GW.database = {
  async init() {
    const [worlds, shapes, rewards, questions] = await Promise.all([
      this._fetchJson('data/worlds.json', this._fallbackWorlds()),
      this._fetchJson('data/shapes.json', this._fallbackShapes()),
      this._fetchJson('data/rewards.json', this._fallbackRewards()),
      this._fetchJson('data/questions.json', [])
    ]);

    GW.state.data.worlds = worlds;
    GW.state.data.shapes = shapes;
    GW.state.data.rewards = rewards;
    GW.state.data.questions = questions;
  },

  async _fetchJson(url, fallback) {
    try {
      const res = await fetch(url);
      if (!res.ok) return fallback;
      return await res.json();
    } catch {
      return fallback;
    }
  },

  _fallbackWorlds() {
    return [
      { id: 'shapes', order: 1, name: 'Shakllar qishlog‘i', description: 'Geometrik shakllarni tanish va farqlash.', color: '#4361EE', icon: 'fa-solid fa-shapes', gradeRange: '1-sinf', totalStages: 6, unlockedByDefault: true },
      { id: 'perimeter', order: 2, name: 'Chegaralar shahri', description: 'Perimetr tushunchasi va panjara qurish.', color: '#F59E0B', icon: 'fa-solid fa-draw-polygon', gradeRange: '1–2-sinf', totalStages: 6, unlockedByDefault: false },
      { id: 'measurement', order: 3, name: 'O‘lchovlar laboratoriyasi', description: 'Chizg‘ich bilan o‘lchash va uzunlik birliklari.', color: '#7950D8', icon: 'fa-solid fa-ruler', gradeRange: '2-sinf', totalStages: 6, unlockedByDefault: false },
      { id: 'area', order: 4, name: 'Kataklar mamlakati', description: 'Birlik kvadratlar va yuza tushunchasi.', color: '#22C55E', icon: 'fa-solid fa-table-cells', gradeRange: '2–3-sinf', totalStages: 6, unlockedByDefault: false },
      { id: 'rectangle', order: 5, name: 'To‘g‘ri to‘rtburchak qal’asi', description: 'Kvadrat va to‘g‘ri to‘rtburchak konstruktori.', color: '#0D9488', icon: 'fa-regular fa-square', gradeRange: '3-sinf', totalStages: 6, unlockedByDefault: false },
      { id: 'constructor', order: 6, name: 'Geometrik konstruktor', description: 'Mustaqil shakllar yaratish.', color: '#EC4899', icon: 'fa-solid fa-pen-ruler', gradeRange: '3–4-sinf', totalStages: 6, unlockedByDefault: false },
      { id: 'real-world', order: 7, name: 'Usta quruvchilar shahri', description: 'Hayotiy geometrik masalalar.', color: '#EAB308', icon: 'fa-solid fa-helmet-safety', gradeRange: '4-sinf', totalStages: 6, unlockedByDefault: false },
      { id: 'championship', order: 8, name: 'Geometriya chempionati', description: '15 ta aralash yakuniy sinov.', color: '#4F46E5', icon: 'fa-solid fa-trophy', gradeRange: '1–4-sinf', totalStages: 15, unlockedByDefault: false }
    ];
  },

  _fallbackShapes() {
    return [
      { id: 'square', name: 'Kvadrat', sides: 4, vertices: 4 },
      { id: 'rectangle', name: 'To‘g‘ri to‘rtburchak', sides: 4, vertices: 4 },
      { id: 'triangle', name: 'Uchburchak', sides: 3, vertices: 3 },
      { id: 'pentagon', name: 'Beshburchak', sides: 5, vertices: 5 },
      { id: 'hexagon', name: 'Oltiburchak', sides: 6, vertices: 6 },
      { id: 'circle', name: 'Doira', sides: 0, vertices: 0 }
    ];
  },

  _fallbackRewards() {
    return [
      { id: 'shape_master', name: 'Shakllar bilimdoni', desc: 'Barcha asosiy shakllarni tanish', icon: 'fa-solid fa-shapes' },
      { id: 'fence_master', name: 'Panjara ustasi', desc: '10 ta perimetr topshirig‘ini bajarish', icon: 'fa-solid fa-draw-polygon' },
      { id: 'area_master', name: 'Yuza ustasi', desc: '10 ta yuza topshirig‘ini bajarish', icon: 'fa-solid fa-border-all' },
      { id: 'measure_master', name: 'O‘lchov ustasi', desc: 'O‘lchash bosqichlarini tugatish', icon: 'fa-solid fa-ruler' },
      { id: 'geo_builder', name: 'Geometrik quruvchi', desc: '5 ta mustaqil shakl yaratish', icon: 'fa-solid fa-pen-ruler' },
      { id: 'accurate_calc', name: 'Aniq hisobchi', desc: 'Ketma-ket 10 ta to‘g‘ri javob', icon: 'fa-solid fa-calculator' },
      { id: 'geo_champion', name: 'Geometriya chempioni', desc: 'Yakuniy sinovni bajarish', icon: 'fa-solid fa-trophy' }
    ];
  }
};
