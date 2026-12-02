/**
 * LocalStorage boshqaruvchisi (TZ 11)
 * Ovoz, musiqa, oxirgi hudud, qahramon va interfeys sozlamalarini saqlaydi.
 */

const STORAGE_KEY = 'geometrik_olam_settings_v1';

export const DEFAULT_SETTINGS = Object.freeze({
  soundEnabled: true,
  musicEnabled: false,
  lastWorldId: 'world_1',
  character: 'bilimdon',
  gradeFilter: 'all',
  reducedMotion: false,
});

export function loadSettings() {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_SETTINGS };
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(partial) {
  const next = { ...loadSettings(), ...partial };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Storage to‘lgan yoki cheklangan bo‘lsa jim o‘tadi
  }
  return next;
}

export function resetSettings() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_SETTINGS };
}
