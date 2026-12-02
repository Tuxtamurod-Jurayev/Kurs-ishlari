/**
 * LocalStorage + IndexedDB Persistence (TZ Section 23)
 */
const LS_KEY = 'masalalar_detektivi_settings_v1';
const DB_NAME = 'MasalalarDetektiviDB';
const DB_VERSION = 1;
const STORE_PROGRESS = 'progress';

export function loadSettings() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {
      soundEnabled: true,
      musicEnabled: false,
      animationsEnabled: true,
      avatar: 'detective',
      nickname: 'Yosh Detektiv',
      grade: 2,
      lastWorld: 'world-1'
    };
  } catch {
    return {
      soundEnabled: true,
      musicEnabled: false,
      animationsEnabled: true,
      avatar: 'detective',
      nickname: 'Yosh Detektiv',
      grade: 2,
      lastWorld: 'world-1'
    };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore quota errors
  }
}

function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB mavjud emas'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
        db.createObjectStore(STORE_PROGRESS, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadProgressFromDB() {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_PROGRESS, 'readonly');
      const store = tx.objectStore(STORE_PROGRESS);
      const req = store.get('player_progress');
      req.onsuccess = () => resolve(req.result?.data || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    try {
      const fallback = localStorage.getItem('masalalar_detektivi_progress_fallback');
      return fallback ? JSON.parse(fallback) : null;
    } catch {
      return null;
    }
  }
}

export async function saveProgressToDB(progressData) {
  try {
    localStorage.setItem('masalalar_detektivi_progress_fallback', JSON.stringify(progressData));
  } catch {
    // Ignore
  }
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PROGRESS, 'readwrite');
      const store = tx.objectStore(STORE_PROGRESS);
      const req = store.put({ id: 'player_progress', data: progressData, updatedAt: Date.now() });
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Fallback already saved to localStorage
  }
}
