window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Teacher = window.AlgebraWorld.Teacher || {};

window.AlgebraWorld.Teacher.Classes = {
  async getAll() {
    return await window.AlgebraWorld.Database.getAll('teacherClasses');
  },

  generateClassCode() {
    const num = Math.floor(100 + Math.random() * 900);
    return `ALG-${num}`;
  },

  async createClass(name, grade, topicId, durationMinutes = 15) {
    const cleanName = window.AlgebraWorld.Validation.sanitizeName(name, 40) || 'Yangi sinf';
    const cls = {
      id: window.AlgebraWorld.Helpers.uid('cls'),
      name: cleanName,
      grade: Number(grade) || 1,
      topicId: topicId || 'numbers-town',
      durationMinutes: Number(durationMinutes) || 15,
      code: this.generateClassCode(),
      students: [],
      createdAt: new Date().toISOString()
    };
    await window.AlgebraWorld.Database.put('teacherClasses', cls);
    return cls;
  },

  async addStudentToClass(classId, studentName) {
    const classes = await this.getAll();
    const cls = classes.find((c) => c.id === classId);
    if (!cls) return null;
    const clean = window.AlgebraWorld.Validation.sanitizeName(studentName, 30);
    if (!clean) return cls;
    cls.students.push({
      id: window.AlgebraWorld.Helpers.uid('stu'),
      name: clean,
      score: 0
    });
    await window.AlgebraWorld.Database.put('teacherClasses', cls);
    return cls;
  }
};
