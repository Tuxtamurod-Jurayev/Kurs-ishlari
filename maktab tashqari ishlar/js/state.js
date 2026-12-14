window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.State = (function () {
  const Config = window.FaolMaktab.Config;
  const Storage = window.FaolMaktab.Storage;
  const StudentsData = window.FaolMaktab.StudentsData;

  function createDefaultState() {
    return {
      score: 0,
      completedTaskIds: [],
      completedMinigames: {},
      unlockedBadges: [],
      clubAssignments: {},
      events: [
        {
          id: 'ev_init_1',
          title: '“Kitob — ma’naviyat chirog‘i” haftaligi',
          zoneId: 'kutubxona',
          date: '2026-12-10',
          leadId: 'st2',
          priority: 'Yuqori',
          goal: 'O‘quvchilarda mutolaa madaniyati va tahliliy fikrlashni rivojlantirish',
          completed: false
        },
        {
          id: 'ev_init_2',
          title: '“Yashil maktab” ekologik aksiyasi',
          zoneId: 'ekologiya',
          date: '2026-12-15',
          leadId: 'st5',
          priority: 'O‘rta',
          goal: 'Maktab hovlisini ko‘kalamzorlashtirish va ekologik mas’uliyatni oshirish',
          completed: false
        }
      ],
      clubEvaluatedRewarded: false
    };
  }

  let state = loadInitialState();

  function loadInitialState() {
    const saved = Storage.loadState();
    if (!saved || typeof saved !== 'object') {
      return createDefaultState();
    }
    return {
      ...createDefaultState(),
      ...saved,
      completedTaskIds: Array.isArray(saved.completedTaskIds) ? saved.completedTaskIds : [],
      completedMinigames: saved.completedMinigames && typeof saved.completedMinigames === 'object' ? saved.completedMinigames : {},
      unlockedBadges: Array.isArray(saved.unlockedBadges) ? saved.unlockedBadges : [],
      clubAssignments: saved.clubAssignments && typeof saved.clubAssignments === 'object' ? saved.clubAssignments : {},
      events: Array.isArray(saved.events) ? saved.events : createDefaultState().events
    };
  }

  function persist() {
    evaluateBadges();
    Storage.saveState(state);
  }

  function getState() {
    return state;
  }

  function getAllTasks() {
    const core = window.FaolMaktab.TasksCore || [];
    const extra = window.FaolMaktab.TasksExtra || [];
    return core.concat(extra);
  }

  function getLevelInfo() {
    let current = Config.LEVELS[0];
    for (const lvl of Config.LEVELS) {
      if (state.score >= lvl.minXP) {
        current = lvl;
      }
    }
    return current;
  }

  function isTaskCompleted(taskId) {
    return state.completedTaskIds.includes(taskId);
  }

  function completeTask(task, isCorrect) {
    const firstTime = !isTaskCompleted(task.id);
    let earnedXP = 0;

    if (isCorrect && firstTime) {
      state.completedTaskIds.push(task.id);
      earnedXP = task.xp || 10;
      state.score += earnedXP;
      Storage.addHistoryEntry({
        type: 'task',
        title: `${task.zoneTitle || task.zoneId}: ${task.question.slice(0, 60)}...`,
        xp: earnedXP
      });
    } else if (isCorrect && !firstTime) {
      earnedXP = 0;
    }

    persist();
    return { firstTime, earnedXP };
  }

  function completeMinigame(gameId, earnedXP, summaryText) {
    const prevCount = state.completedMinigames[gameId] || 0;
    state.completedMinigames[gameId] = prevCount + 1;
    const actualXP = prevCount === 0 ? earnedXP : Math.round(earnedXP * 0.4);
    state.score += actualXP;

    Storage.addHistoryEntry({
      type: 'minigame',
      title: summaryText,
      xp: actualXP
    });
    persist();
    return actualXP;
  }

  function addEvent(eventData) {
    const newEvent = {
      id: 'ev_' + Date.now(),
      title: eventData.title.trim(),
      zoneId: eventData.zoneId,
      date: eventData.date,
      leadId: eventData.leadId,
      priority: eventData.priority,
      goal: eventData.goal.trim(),
      completed: false
    };
    state.events.unshift(newEvent);
    state.score += 15;
    Storage.addHistoryEntry({
      type: 'planner',
      title: `Yangi tadbir: ${newEvent.title}`,
      xp: 15
    });
    persist();
    return newEvent;
  }

  function toggleEventComplete(eventId) {
    const ev = state.events.find((item) => item.id === eventId);
    if (!ev) return null;
    ev.completed = !ev.completed;
    if (ev.completed) {
      state.score += 20;
      Storage.addHistoryEntry({
        type: 'planner',
        title: `Tadbir yakunlandi: ${ev.title}`,
        xp: 20
      });
    }
    persist();
    return ev;
  }

  function deleteEvent(eventId) {
    state.events = state.events.filter((item) => item.id !== eventId);
    persist();
  }

  function assignStudentToClub(studentId, clubId) {
    if (!clubId) {
      delete state.clubAssignments[studentId];
    } else {
      state.clubAssignments[studentId] = clubId;
    }
    persist();
  }

  function evaluateClubAssignments() {
    const students = StudentsData.STUDENTS;
    let assignedCount = 0;
    let matchedCount = 0;

    for (const st of students) {
      const assigned = state.clubAssignments[st.id];
      if (assigned) {
        assignedCount += 1;
        if (assigned === st.idealClub) {
          matchedCount += 1;
        }
      }
    }

    let bonusXP = 0;
    if (matchedCount >= 8 && !state.clubEvaluatedRewarded) {
      bonusXP = 50;
      state.score += bonusXP;
      state.clubEvaluatedRewarded = true;
      Storage.addHistoryEntry({
        type: 'clubs',
        title: `To‘garaklarga mos joylashtirish (${matchedCount}/${students.length})`,
        xp: bonusXP
      });
    }

    persist();
    return {
      total: students.length,
      assignedCount,
      matchedCount,
      bonusXP
    };
  }

  function evaluateBadges() {
    const allTasks = getAllTasks();
    const completedSet = new Set(state.completedTaskIds);
    const completedZones = new Set();
    for (const t of allTasks) {
      if (completedSet.has(t.id)) {
        completedZones.add(t.zoneId);
      }
    }

    const rules = {
      first_step: state.completedTaskIds.length >= 1,
      planner_pro: state.events.length >= 4,
      club_guru: Object.keys(state.clubAssignments).length >= 6,
      minigame_fan: Object.keys(state.completedMinigames).length >= 5,
      all_zones: completedZones.size >= Config.ZONES.length,
      fifty_tasks: state.completedTaskIds.length >= 50,
      hundred_tasks: state.completedTaskIds.length >= 100,
      master_200: state.completedTaskIds.length >= 200
    };

    for (const [badgeId, met] of Object.entries(rules)) {
      if (met && !state.unlockedBadges.includes(badgeId)) {
        state.unlockedBadges.push(badgeId);
      }
    }
  }

  function getZoneProgress(zoneId) {
    const tasks = getAllTasks().filter((t) => t.zoneId === zoneId);
    const done = tasks.filter((t) => isTaskCompleted(t.id)).length;
    return { done, total: tasks.length };
  }

  async function resetAll() {
    state = createDefaultState();
    Storage.clearState();
    await Storage.clearHistory();
    persist();
  }

  return {
    getState,
    getAllTasks,
    getLevelInfo,
    isTaskCompleted,
    completeTask,
    completeMinigame,
    addEvent,
    toggleEventComplete,
    deleteEvent,
    assignStudentToClub,
    evaluateClubAssignments,
    getZoneProgress,
    resetAll
  };
})();
