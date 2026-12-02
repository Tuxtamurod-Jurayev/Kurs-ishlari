(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});
  const listeners = new Set();

  let state = {
    db: null,
    session: null,
    settings: IM.storage.getSettings(),
    currentRoute: 'dashboard',
    activeMethodId: 'brainstorming',
    activeGameId: 'domino',
    liveLessonId: null,
    liveStageIndex: 0,
    notifications: [
      { id: 'n1', text: 'Platformaga xush kelibsiz! Offline rejim faol.', time: 'Hozir', read: false }
    ]
  };

  function get() {
    return state;
  }

  function set(partial) {
    state = { ...state, ...partial };
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch (err) {
        console.error('State listener xatosi:', err);
      }
    });
  }

  async function updateDB(mutator) {
    const dbCopy = JSON.parse(JSON.stringify(state.db));
    mutator(dbCopy);
    state = { ...state, db: dbCopy };
    await IM.database.persist(dbCopy);
    listeners.forEach((fn) => fn(state));
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  IM.state = { get, set, updateDB, subscribe };
})(window);
