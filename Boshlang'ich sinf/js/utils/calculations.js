(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function calculatePercentage(earned, max) {
    if (!max || max <= 0) return 0;
    return Math.round((earned / max) * 100);
  }

  function getMasteryLevel(percent) {
    if (percent >= 90) return { label: 'Yuqori', badge: 'badge-success', color: 'success' };
    if (percent >= 75) return { label: 'Yaxshi', badge: 'badge-primary', color: 'primary' };
    if (percent >= 60) return { label: 'Qoniqarli', badge: 'badge-warning', color: 'warning' };
    return { label: "Qo'shimcha mashq zarur", badge: 'badge-danger', color: 'danger' };
  }

  function recommendMethods({ goal, grade, durationMinutes }) {
    const map = {
      'new-topic': ['brainstorming', 'cluster'],
      'connect-concepts': ['cluster', 'bbb'],
      'compare-knowledge': ['bbb', 'insert'],
      'analyze-text': ['insert', 'fishbone'],
      'find-causes': ['fishbone', 'problem-solving'],
      'practice-calc': ['pair-work', 'math-race'],
      'collaborate': ['group-work', 'pair-work'],
      'logical-thinking': ['problem-solving', 'find-error'],
      'reinforce': ['games', 'bingo', 'domino']
    };
    const base = map[goal] || ['brainstorming', 'pair-work'];
    if (durationMinutes && durationMinutes < 35) {
      return base.slice(0, 1);
    }
    if (Number(grade) === 1 && !base.includes('games')) {
      return [...base, 'games'];
    }
    return base;
  }

  function distributeStudentsToGroups(students, groupCount, groupNames = [], mode = 'equal') {
    const count = Math.max(1, Math.min(groupCount, Math.max(1, students.length)));
    const pool = mode === 'random' ? IM.helpers.shuffle(students) : students.slice();
    const groups = Array.from({ length: count }, (_, i) => ({
      id: IM.helpers.uid('grp'),
      name: groupNames[i] || `${i + 1}-guruh`,
      studentIds: [],
      task: '',
      score: 0
    }));

    pool.forEach((student, idx) => {
      groups[idx % count].studentIds.push(student.id);
    });
    return groups;
  }

  function generatePedagogicalAnalysis(db) {
    const results = db.results || [];
    const students = db.students || [];
    if (results.length === 0) {
      return {
        hasData: false,
        summary: "Hali yetarli natija ma'lumotlari to'planmagan. Dars yoki topshiriq bajarilgach tahlil paydo bo'ladi."
      };
    }

    const topicStats = {};
    const methodStats = {};
    const studentScores = {};

    results.forEach((r) => {
      const pct = calculatePercentage(r.score, r.maxScore);
      const topic = r.topic || 'Umumiy matematika';
      if (!topicStats[topic]) topicStats[topic] = { totalPct: 0, count: 0, errors: 0 };
      topicStats[topic].totalPct += pct;
      topicStats[topic].count += 1;
      if (pct < 60) topicStats[topic].errors += 1;

      const method = r.methodName || r.methodId || 'Topshiriq';
      if (!methodStats[method]) methodStats[method] = { totalPct: 0, count: 0 };
      methodStats[method].totalPct += pct;
      methodStats[method].count += 1;

      if (r.studentId) {
        if (!studentScores[r.studentId]) studentScores[r.studentId] = { totalPct: 0, count: 0 };
        studentScores[r.studentId].totalPct += pct;
        studentScores[r.studentId].count += 1;
      }
    });

    const topicsArr = Object.entries(topicStats).map(([name, s]) => ({
      name,
      avg: Math.round(s.totalPct / s.count),
      errors: s.errors
    })).sort((a, b) => a.avg - b.avg);

    const methodsArr = Object.entries(methodStats).map(([name, s]) => ({
      name,
      avg: Math.round(s.totalPct / s.count),
      count: s.count
    })).sort((a, b) => b.avg - a.avg);

    const needHelp = Object.entries(studentScores)
      .map(([id, s]) => {
        const st = students.find((x) => x.id === id);
        return {
          id,
          name: st ? `${st.firstName} ${st.lastName}` : id,
          avg: Math.round(s.totalPct / s.count)
        };
      })
      .filter((x) => x.avg < 65);

    return {
      hasData: true,
      weakestTopic: topicsArr[0] || null,
      strongestMethod: methodsArr[0] || null,
      studentsNeedingHelp: needHelp,
      topicsArr,
      methodsArr
    };
  }

  IM.calculations = {
    calculatePercentage,
    getMasteryLevel,
    recommendMethods,
    distributeStudentsToGroups,
    generatePedagogicalAnalysis
  };
})(window);
