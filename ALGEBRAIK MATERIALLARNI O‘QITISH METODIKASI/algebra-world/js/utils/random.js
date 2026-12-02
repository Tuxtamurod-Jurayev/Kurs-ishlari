window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Random = {
  int(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  pick(arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  },

  shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  buildDistractorOptions(correct, count = 4, minVal = 0) {
    const set = new Set([correct]);
    const offsets = [-5, -3, -2, -1, 1, 2, 3, 4, 5, 6, 10, -10];
    let guard = 0;
    while (set.size < count && guard < 40) {
      guard++;
      const off = this.pick(offsets);
      const cand = correct + off;
      if (cand >= minVal && cand !== correct) {
        set.add(cand);
      }
    }
    let fallback = minVal + 1;
    while (set.size < count) {
      if (!set.has(fallback)) set.add(fallback);
      fallback++;
    }
    return this.shuffle(Array.from(set));
  }
};
