/**
 * IndexedDB boshqaruvchisi (TZ 11)
 * Bajarilgan topshiriqlar, ballar, yulduzlar, mukofotlar, xatolar va progressni saqlaydi.
 */

const DB_NAME = 'geometrik_olam_db';
const DB_VERSION = 1;
const STORE_PROGRESS = 'progress';
const STORE_MISTAKES = 'mistakes';
const STORE_MINIGAMES = 'minigames';

const memoryFallback = {
  progress: {},
  mistakes: [],
  minigames: {},
};

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB mavjud emas'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
        db.createObjectStore(STORE_PROGRESS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_MISTAKES)) {
        db.createObjectStore(STORE_MISTAKES, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(STORE_MINIGAMES)) {
        db.createObjectStore(STORE_MINIGAMES, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getPlayerProgress() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PROGRESS, 'readonly');
      const req = tx.objectStore(STORE_PROGRESS).get('player');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return memoryFallback.progress.player || null;
  }
}

export async function savePlayerProgress(data) {
  const record = { id: 'player', ...data, updatedAt: Date.now() };
  memoryFallback.progress.player = record;
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PROGRESS, 'readwrite');
      tx.objectStore(STORE_PROGRESS).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Fallback ishlatildi
  }
  return record;
}

export async function logMistake(mistake) {
  const entry = { ...mistake, timestamp: Date.now() };
  memoryFallback.mistakes.push(entry);
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MISTAKES, 'readwrite');
      tx.objectStore(STORE_MISTAKES).add(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function saveMiniGameBest(gameId, score) {
  const prev = memoryFallback.minigames[gameId]?.bestScore || 0;
  const record = { id: gameId, bestScore: Math.max(prev, score), lastPlayed: Date.now() };
  memoryFallback.minigames[gameId] = record;
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MINIGAMES, 'readwrite');
      const store = tx.objectStore(STORE_MINIGAMES);
      const getReq = store.get(gameId);
      getReq.onsuccess = () => {
        const existing = getReq.result?.bestScore || 0;
        store.put({ id: gameId, bestScore: Math.max(existing, score), lastPlayed: Date.now() });
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
  return record;
}

export async function clearAllDatabase() {
  memoryFallback.progress = {};
  memoryFallback.mistakes = [];
  memoryFallback.minigames = {};
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_PROGRESS, STORE_MISTAKES, STORE_MINIGAMES], 'readwrite');
      tx.objectStore(STORE_PROGRESS).clear();
      tx.objectStore(STORE_MISTAKES).clear();
      tx.objectStore(STORE_MINIGAMES).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}
