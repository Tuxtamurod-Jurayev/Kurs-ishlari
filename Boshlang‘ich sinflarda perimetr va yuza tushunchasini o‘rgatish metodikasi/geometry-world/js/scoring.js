window.GW = window.GW || {};

GW.scoring = {
  POINTS: {
    shapes: 10,
    sides: 10,
    measurement: 15,
    perimeter: 20,
    area: 20,
    rectangle: 20,
    comparison: 15,
    'real-world': 20,
    constructor: 20
  },

  getPointsForTopic(topic) {
    return this.POINTS[topic] || 15;
  },

  calculateStars(correctCount, totalCount) {
    if (!totalCount) return 0;
    const pct = (correctCount / totalCount) * 100;
    if (pct >= 90) return 3;
    if (pct >= 70) return 2;
    if (pct >= 50) return 1;
    return 0;
  }
};
