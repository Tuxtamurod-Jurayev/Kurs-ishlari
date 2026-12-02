window.GW = window.GW || {};

GW.math = {
  squarePerimeter(a) {
    if (a <= 0) return 0;
    return 4 * a;
  },

  rectanglePerimeter(a, b) {
    if (a <= 0 || b <= 0) return 0;
    return 2 * (a + b);
  },

  squareArea(a) {
    if (a <= 0) return 0;
    return a * a;
  },

  rectangleArea(a, b) {
    if (a <= 0 || b <= 0) return 0;
    return a * b;
  },

  polygonPerimeter(sides) {
    if (!Array.isArray(sides) || sides.length < 3) return 0;
    if (sides.some((s) => typeof s !== 'number' || s <= 0)) return 0;
    return sides.reduce((sum, s) => sum + s, 0);
  },

  /**
   * Katakli shakl perimetrini hisoblash (TZ 25-bo'lim)
   * Qo‘shni kataklarning umumiy ichki tomonlari tashqi chegaraga kirmaydi.
   */
  calculateGridPerimeter(cells) {
    if (!Array.isArray(cells) || cells.length === 0) return 0;
    const occupied = new Set(cells.map(([x, y]) => `${x},${y}`));
    let perimeter = 0;
    for (const [x, y] of cells) {
      const neighbors = [
        `${x},${y - 1}`,
        `${x + 1},${y}`,
        `${x},${y + 1}`,
        `${x - 1},${y}`
      ];
      for (const neighbor of neighbors) {
        if (!occupied.has(neighbor)) {
          perimeter++;
        }
      }
    }
    return perimeter;
  },

  calculateGridArea(cells) {
    if (!Array.isArray(cells)) return 0;
    const unique = new Set(cells.map(([x, y]) => `${x},${y}`));
    return unique.size;
  },

  convertLength(value, fromUnit, toUnit) {
    const toMm = { mm: 1, sm: 10, dm: 100, m: 1000 };
    if (!toMm[fromUnit] || !toMm[toUnit]) return value;
    return (value * toMm[fromUnit]) / toMm[toUnit];
  }
};
