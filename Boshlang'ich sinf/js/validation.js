(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function isNonEmpty(val) {
    return typeof val === 'string' ? val.trim().length > 0 : val !== null && val !== undefined;
  }

  function validateClassInput({ name, grade, code }, existingClasses = [], ignoreId = null) {
    const errors = [];
    if (!isNonEmpty(name)) errors.push("Sinf nomi kiritilishi shart.");
    const g = Number(grade);
    if (![1, 2, 3, 4].includes(g)) errors.push("Sinf darajasi 1 dan 4 gacha bo'lishi kerak.");
    if (!isNonEmpty(code) || code.trim().length < 3) errors.push("Sinf kodi kamida 3 ta belgidan iborat bo'lishi kerak.");
    const duplicate = existingClasses.some(
      (c) => c.id !== ignoreId && c.code.toUpperCase() === code.trim().toUpperCase()
    );
    if (duplicate) errors.push("Bu sinf kodi allaqachon mavjud. Boshqa kod tanlang.");
    return { valid: errors.length === 0, errors };
  }

  function validateStudentInput({ firstName, lastName, classId, studentCode }, existingStudents = [], ignoreId = null) {
    const errors = [];
    if (!isNonEmpty(firstName)) errors.push("O'quvchi ismi kiritilishi shart.");
    if (!isNonEmpty(lastName)) errors.push("O'quvchi familiyasi kiritilishi shart.");
    if (!isNonEmpty(classId)) errors.push("Sinf tanlanishi shart.");
    if (!isNonEmpty(studentCode)) errors.push("O'quvchi kodi kiritilishi shart.");
    const duplicate = existingStudents.some(
      (s) => s.id !== ignoreId && s.studentCode.toUpperCase() === studentCode.trim().toUpperCase()
    );
    if (duplicate) errors.push("Bu o'quvchi kodi allaqachon band.");
    return { valid: errors.length === 0, errors };
  }

  function parseStudentsCSV(csvText, defaultClassId) {
    const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const parsed = [];
    const errors = [];
    lines.forEach((line, idx) => {
      if (idx === 0 && /ism|firstName/i.test(line)) return;
      const parts = line.split(/[,;]/).map((p) => p.trim());
      if (parts.length < 2) {
        errors.push(`${idx + 1}-qator: Kamida Ism va Familiya bo'lishi kerak.`);
        return;
      }
      parsed.push({
        firstName: parts[0],
        lastName: parts[1],
        studentCode: parts[2] || `OQV-${Math.floor(100 + Math.random() * 900)}`,
        classId: defaultClassId
      });
    });
    return { parsed, errors };
  }

  IM.validation = {
    isNonEmpty,
    validateClassInput,
    validateStudentInput,
    parseStudentsCSV
  };
})(window);
