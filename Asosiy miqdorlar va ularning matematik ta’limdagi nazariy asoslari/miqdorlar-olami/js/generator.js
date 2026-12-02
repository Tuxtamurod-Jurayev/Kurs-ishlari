/**
 * generator.js — Har bir bosqich uchun 180+ noyob topshiriqlar generatori
 */
window.QuestionGenerator = (function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function genMass(idx) {
    const variant = idx % 4;
    if (variant === 0) {
      const kg = randInt(1, 12);
      const ans = window.MathValidator.convertMass(kg, 'kg', 'g');
      return {
        id: `gm_${idx}_${kg}`, difficulty: 'Oson', topic: 'Massa birliklari', inputType: 'numeric', unit: 'g',
        prompt: `${kg} kg necha gramm?`, answer: ans,
        hint: `1 kg = 1000 g. ${kg} × 1000 ni hisoblang.`,
        explanation: `${kg} kg = ${ans} g.`
      };
    }
    if (variant === 1) {
      const sr = randInt(2, 15);
      const ans = window.MathValidator.convertMass(sr, 'sr', 'kg');
      return {
        id: `gm_${idx}_${sr}`, difficulty: 'O‘rta', topic: 'Sentner va kilogramm', inputType: 'numeric', unit: 'kg',
        prompt: `${sr} sentner necha kilogramm?`, answer: ans,
        hint: `1 sentner = 100 kg.`,
        explanation: `${sr} sr = ${sr} × 100 = ${ans} kg.`
      };
    }
    if (variant === 2) {
      const t = randInt(2, 9);
      const extraKg = randInt(1, 8) * 100;
      const ans = t * 1000 + extraKg;
      return {
        id: `gm_${idx}_${t}_${extraKg}`, difficulty: 'Murakkab', topic: 'Tonna va kilogramm', inputType: 'numeric', unit: 'kg',
        prompt: `${t} tonna ${extraKg} kg jami necha kilogramm?`, answer: ans,
        hint: `1 tonna = 1000 kg. ${t * 1000} + ${extraKg} ni qo‘shing.`,
        explanation: `${t} t ${extraKg} kg = ${t * 1000} + ${extraKg} = ${ans} kg.`
      };
    }
    const g1 = randInt(1, 5) * 1000 + randInt(1, 9) * 100;
    const kg2 = Math.floor(g1 / 1000) + 1;
    return {
      id: `gm_${idx}_cmp_${g1}`, difficulty: 'Oson', topic: 'Massa taqqoslash', inputType: 'choice',
      prompt: `${g1} g va ${kg2} kg dan qaysi biri og‘ir?`,
      choices: [`${g1} g`, `${kg2} kg`, 'Ikkalasi teng'],
      answer: `${kg2} kg`,
      hint: `${kg2} kg = ${kg2 * 1000} g.`,
      explanation: `${kg2 * 1000} g > ${g1} g.`
    };
  }

  function genCapacity(idx) {
    const variant = idx % 3;
    if (variant === 0) {
      const l = randInt(2, 15);
      const ans = window.MathValidator.convertCapacity(l, 'l', 'ml');
      return {
        id: `gc_${idx}_${l}`, difficulty: 'Oson', topic: 'Sig‘im birliklari', inputType: 'numeric', unit: 'ml',
        prompt: `${l} litr necha millilitr?`, answer: ans,
        hint: `1 l = 1000 ml.`,
        explanation: `${l} × 1000 = ${ans} ml.`
      };
    }
    if (variant === 1) {
      const count = randInt(3, 8);
      const cup = [200, 250, 500][idx % 3];
      const ans = count * cup;
      return {
        id: `gc_${idx}_cup_${count}_${cup}`, difficulty: 'O‘rta', topic: 'Sig‘im ko‘paytirish', inputType: 'numeric', unit: 'ml',
        prompt: `${count} ta ${cup} ml li idish jami qancha millilitr suv sig‘diradi?`, answer: ans,
        hint: `${count} × ${cup} ni hisoblang.`,
        explanation: `${count} × ${cup} = ${ans} ml.`
      };
    }
    const totalL = randInt(3, 9);
    const usedMl = randInt(1, 2) * 1000 + randInt(1, 8) * 100;
    const ans = totalL * 1000 - usedMl;
    return {
      id: `gc_${idx}_sub_${totalL}`, difficulty: 'Murakkab', topic: 'Sig‘im masalasi', inputType: 'numeric', unit: 'ml',
      prompt: `${totalL} litr suvdan ${usedMl} ml ishlatildi. Qancha millilitr suv qoldi?`, answer: ans,
      hint: `${totalL} litr = ${totalL * 1000} ml.`,
      explanation: `${totalL * 1000} - ${usedMl} = ${ans} ml.`
    };
  }

  function genLength(idx) {
    const variant = idx % 4;
    if (variant === 0) {
      const m = randInt(2, 18);
      const ans = window.MathValidator.convertLength(m, 'm', 'cm');
      return {
        id: `gl_${idx}_${m}`, difficulty: 'Oson', topic: 'Uzunlik birliklari', inputType: 'numeric', unit: 'cm',
        prompt: `${m} metr necha santimetr?`, answer: ans,
        hint: `1 m = 100 cm.`,
        explanation: `${m} × 100 = ${ans} cm.`
      };
    }
    if (variant === 1) {
      const dm = randInt(3, 25);
      const ans = window.MathValidator.convertLength(dm, 'dm', 'cm');
      return {
        id: `gl_${idx}_dm_${dm}`, difficulty: 'O‘rta', topic: 'Detsimetr va santimetr', inputType: 'numeric', unit: 'cm',
        prompt: `${dm} dm necha santimetr?`, answer: ans,
        hint: `1 dm = 10 cm.`,
        explanation: `${dm} × 10 = ${ans} cm.`
      };
    }
    if (variant === 2) {
      const cm = randInt(3, 19);
      const ans = window.MathValidator.convertLength(cm, 'cm', 'mm');
      return {
        id: `gl_${idx}_mm_${cm}`, difficulty: 'Oson', topic: 'Santimetr va millimetr', inputType: 'numeric', unit: 'mm',
        prompt: `${cm} cm necha millimetr?`, answer: ans,
        hint: `1 cm = 10 mm.`,
        explanation: `${cm} × 10 = ${ans} mm.`
      };
    }
    const km = randInt(2, 9);
    const m = randInt(1, 9) * 100;
    const ans = km * 1000 + m;
    return {
      id: `gl_${idx}_km_${km}`, difficulty: 'Murakkab', topic: 'Kilometr va metr', inputType: 'numeric', unit: 'm',
      prompt: `${km} km ${m} m jami necha metr?`, answer: ans,
      hint: `1 km = 1000 m.`,
      explanation: `${km * 1000} + ${m} = ${ans} m.`
    };
  }

  function genDistance(idx) {
    const variant = idx % 3;
    if (variant === 0) {
      const oneWay = randInt(3, 15) * 100;
      const ans = oneWay * 2;
      return {
        id: `gd_${idx}_${oneWay}`, difficulty: 'Oson', topic: 'Borish-qaytish masofasi', inputType: 'numeric', unit: 'm',
        prompt: `Ikki bekat orasidagi masofa ${oneWay} m. Borish va qaytish jami necha metr?`, answer: ans,
        hint: `${oneWay} × 2 ni hisoblang.`,
        explanation: `${oneWay} + ${oneWay} = ${ans} m.`
      };
    }
    if (variant === 1) {
      const km = randInt(2, 7);
      const m = randInt(2, 9) * 100;
      const ans = km * 1000 + m;
      return {
        id: `gd_${idx}_add_${km}_${m}`, difficulty: 'O‘rta', topic: 'Masofalarni qo‘shish', inputType: 'numeric', unit: 'm',
        prompt: `Velosipedchi ${km} km va yana ${m} m yo‘l yurdi. Jami necha metr?`, answer: ans,
        hint: `${km} km = ${km * 1000} m.`,
        explanation: `${km * 1000} + ${m} = ${ans} m.`
      };
    }
    const totalKm = randInt(4, 10);
    const walkedM = randInt(1, 3) * 1000 + randInt(1, 8) * 100;
    const ans = totalKm * 1000 - walkedM;
    return {
      id: `gd_${idx}_rem_${totalKm}`, difficulty: 'Murakkab', topic: 'Qolgan masofa', inputType: 'numeric', unit: 'm',
      prompt: `Manzilgacha masofa ${totalKm} km. ${walkedM} m yo‘l bosilgan bo‘lsa, yana necha metr qoldi?`, answer: ans,
      hint: `${totalKm} km = ${totalKm * 1000} m.`,
      explanation: `${totalKm * 1000} - ${walkedM} = ${ans} m.`
    };
  }

  function genTime(idx) {
    const variant = idx % 4;
    if (variant === 0) {
      const h = randInt(1, 5);
      const min = randInt(1, 5) * 10;
      const ans = h * 60 + min;
      return {
        id: `gt_${idx}_${h}_${min}`, difficulty: 'Oson', topic: 'Soat va minut', inputType: 'numeric', unit: 'minut',
        prompt: `${h} soat ${min} minut necha minut?`, answer: ans,
        hint: `1 soat = 60 minut.`,
        explanation: `${h} × 60 + ${min} = ${ans} minut.`
      };
    }
    if (variant === 1) {
      const min = randInt(2, 8);
      const ans = window.MathValidator.convertTime(min, 'minut', 'sekund');
      return {
        id: `gt_${idx}_sec_${min}`, difficulty: 'O‘rta', topic: 'Minut va sekund', inputType: 'numeric', unit: 'sekund',
        prompt: `${min} minut necha sekund?`, answer: ans,
        hint: `1 minut = 60 sekund.`,
        explanation: `${min} × 60 = ${ans} sekund.`
      };
    }
    if (variant === 2) {
      const days = randInt(2, 5);
      const ans = days * 24;
      return {
        id: `gt_${idx}_day_${days}`, difficulty: 'O‘rta', topic: 'Sutka va soat', inputType: 'numeric', unit: 'soat',
        prompt: `${days} sutka necha soat?`, answer: ans,
        hint: `1 sutka = 24 soat.`,
        explanation: `${days} × 24 = ${ans} soat.`
      };
    }
    const weeks = randInt(2, 6);
    const ans = weeks * 7;
    return {
      id: `gt_${idx}_wk_${weeks}`, difficulty: 'Oson', topic: 'Hafta va kun', inputType: 'numeric', unit: 'kun',
      prompt: `${weeks} hafta necha kun?`, answer: ans,
      hint: `1 hafta = 7 kun.`,
      explanation: `${weeks} × 7 = ${ans} kun.`
    };
  }

  function genArea(idx) {
    const variant = idx % 4;
    if (variant === 0) {
      const w = randInt(3, 12);
      const h = randInt(3, 9);
      const ans = w * h;
      return {
        id: `ga_${idx}_${w}_${h}`, difficulty: 'Oson', topic: 'To‘g‘ri to‘rtburchak yuzi', inputType: 'numeric', unit: 'cm²',
        prompt: `Bo‘yi ${w} cm, eni ${h} cm bo‘lgan to‘g‘ri to‘rtburchak yuzini toping (cm²).`, answer: ans,
        hint: `S = bo‘yi × eni.`,
        explanation: `${w} × ${h} = ${ans} cm².`
      };
    }
    if (variant === 1) {
      const a = randInt(4, 12);
      const ans = a * a;
      return {
        id: `ga_${idx}_sq_${a}`, difficulty: 'Oson', topic: 'Kvadrat yuzi', inputType: 'numeric', unit: 'cm²',
        prompt: `Tomoni ${a} cm bo‘lgan kvadrat yuzini hisoblang (cm²).`, answer: ans,
        hint: `S = ${a} × ${a}.`,
        explanation: `${a} × ${a} = ${ans} cm².`
      };
    }
    if (variant === 2) {
      const dm2 = randInt(2, 15);
      const ans = window.MathValidator.convertArea(dm2, 'dm2', 'cm2');
      return {
        id: `ga_${idx}_dm_${dm2}`, difficulty: 'O‘rta', topic: 'Yuza birliklari', inputType: 'numeric', unit: 'cm²',
        prompt: `${dm2} dm² necha cm²?`, answer: ans,
        hint: `1 dm² = 100 cm².`,
        explanation: `${dm2} × 100 = ${ans} cm².`
      };
    }
    const m2 = randInt(2, 8);
    const ans = window.MathValidator.convertArea(m2, 'm2', 'dm2');
    return {
      id: `ga_${idx}_m2_${m2}`, difficulty: 'Murakkab', topic: 'Yuza birliklari', inputType: 'numeric', unit: 'dm²',
      prompt: `${m2} m² necha dm²?`, answer: ans,
      hint: `1 m² = 100 dm².`,
      explanation: `${m2} × 100 = ${ans} dm².`
    };
  }

  const GENERATORS = {
    mass: genMass,
    capacity: genCapacity,
    length: genLength,
    distance: genDistance,
    time: genTime,
    area: genArea
  };

  function getQuestionsForModule(moduleId, count = 20) {
    const curated = (window.QuestionBank.CURATED[moduleId] || []).map(q => ({ ...q, moduleId }));
    const list = [...curated];
    const seenPrompts = new Set(list.map(q => q.prompt));
    let safety = 0;
    let idx = 1;
    while (list.length < count && safety < 200) {
      safety++;
      const q = GENERATORS[moduleId](idx++);
      q.moduleId = moduleId;
      if (!seenPrompts.has(q.prompt)) {
        seenPrompts.add(q.prompt);
        list.push(q);
      }
    }
    return list.slice(0, count);
  }

  function getQuestionsForStage(stageId, customLimit = null) {
    const stage = window.GameLevels.getStage(stageId);
    if (!stage) return [];
    const targetCount = customLimit || stage.totalTasks;

    if (stage.moduleId === 'mixed' || stage.moduleId === 'final') {
      const modules = ['mass', 'capacity', 'length', 'distance', 'time', 'area'];
      let pool = [];
      modules.forEach(m => {
        pool = pool.concat(getQuestionsForModule(m, 6));
      });
      return shuffle(pool).slice(0, targetCount);
    }

    return getQuestionsForModule(stage.moduleId, targetCount);
  }

  return {
    getQuestionsForModule,
    getQuestionsForStage
  };
})();
