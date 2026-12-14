/**
 * LocalStorage boshqaruvi (TZ §12)
 * Ovoz, musiqa, qahramon tanlovi, oxirgi hudud va interfeys sozlamalari.
 */

const KEYS = {
  SETTINGS: 'te_settings_v1',
  FALLBACK_PROGRESS: 'te_progress_fallback_v1'
};

const DEFAULT_SETTINGS = {
  soundEnabled: true,
  musicEnabled: false,
  avatar: 'astronaut',
  lastWorldId: 1,
  reducedMotion: false
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveFallbackProgress(data) {
  try {
    localStorage.setItem(KEYS.FALLBACK_PROGRESS, JSON.stringify(data));
  } catch {
    // Ignore
  }
}

export function loadFallbackProgress() {
  try {
    const raw = localStorage.getItem(KEYS.FALLBACK_PROGRESS);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
