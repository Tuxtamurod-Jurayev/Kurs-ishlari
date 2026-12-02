window.GW = window.GW || {};

GW.AVATARS = [
  { id: 'astronaut', icon: 'fa-solid fa-user-astronaut', label: 'Sayyoh' },
  { id: 'helmet', icon: 'fa-solid fa-helmet-safety', label: 'Quruvchi' },
  { id: 'wizard', icon: 'fa-solid fa-wand-magic-sparkles', label: 'Sehrgar' },
  { id: 'gem', icon: 'fa-solid fa-gem', label: 'Olmos' }
];

GW.DEFAULT_PROGRESS = {
  score: 0,
  stars: 0,
  streak: 0,
  bestStreak: 0,
  completedTasks: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  unlockedWorlds: ['shapes'],
  worldStats: {
    shapes: { completed: 0, stars: 0 },
    perimeter: { completed: 0, stars: 0 },
    measurement: { completed: 0, stars: 0 },
    area: { completed: 0, stars: 0 },
    rectangle: { completed: 0, stars: 0 },
    constructor: { completed: 0, stars: 0 },
    'real-world': { completed: 0, stars: 0 },
    championship: { completed: 0, stars: 0 }
  },
  topicStats: {
    shapes: { correct: 0, total: 0 },
    perimeter: { correct: 0, total: 0 },
    measurement: { correct: 0, total: 0 },
    area: { correct: 0, total: 0 },
    rectangle: { correct: 0, total: 0 },
    comparison: { correct: 0, total: 0 },
    'real-world': { correct: 0, total: 0 }
  },
  constructedCount: 0,
  championshipCompleted: 0,
  unlockedBadges: [],
  mistakesHistory: [],
  lastSession: null
};

GW.state = {
  route: 'menu',
  settings: {
    music: false,
    sfx: true,
    reducedMotion: false,
    playerName: 'Sayyoh',
    avatar: 'astronaut',
    lastWorld: null
  },
  progress: JSON.parse(JSON.stringify(GW.DEFAULT_PROGRESS)),
  data: {
    worlds: [],
    shapes: [],
    questions: [],
    rewards: []
  },
  activeSession: null
};
