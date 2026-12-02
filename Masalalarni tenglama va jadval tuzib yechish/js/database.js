/**
 * JSON Data Loader & In-Memory Cache
 */
class GameDatabase {
  constructor() {
    this.worlds = [];
    this.problems = [];
    this.tables = {};
    this.equations = {};
    this.hints = {};
    this.rewards = [];
    this.curriculum = {};
    this.loaded = false;
  }

  async loadAll() {
    if (this.loaded) return;
    const [worlds, problems, tables, equations, hints, rewards, curriculum] = await Promise.all([
      fetch('data/worlds.json').then((r) => r.json()),
      fetch('data/problems.json').then((r) => r.json()),
      fetch('data/tables.json').then((r) => r.json()),
      fetch('data/equations.json').then((r) => r.json()),
      fetch('data/hints.json').then((r) => r.json()),
      fetch('data/rewards.json').then((r) => r.json()),
      fetch('data/curriculum.json').then((r) => r.json())
    ]);
    this.worlds = worlds;
    this.problems = problems;
    this.tables = tables;
    this.equations = equations;
    this.hints = hints;
    this.rewards = rewards;
    this.curriculum = curriculum;
    this.loaded = true;
  }

  getProblemsByFilter({ grade = null, topic = null, difficulty = null } = {}) {
    return this.problems.filter((p) => {
      if (grade && p.grade !== Number(grade)) return false;
      if (topic && p.topic !== topic) return false;
      if (difficulty && p.difficulty !== difficulty) return false;
      return true;
    });
  }
}

export const db = new GameDatabase();
