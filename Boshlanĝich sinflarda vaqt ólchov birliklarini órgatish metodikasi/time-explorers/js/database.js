/**
 * IndexedDB ma’lumotlar bazasi (TZ §12)
 * O‘yin progressi, bajarilgan topshiriqlar, ball, yulduzlar, mukofotlar va natijalar tarixi.
 */
import { loadFallbackProgress, saveFallbackProgress } from './storage.js';

const DB_NAME = 'vaqt_sayohatchilari_db';
const DB_VERSION = 1;
const STORE_PROGRESS = 'progress';
const STORE_HISTORY = 'history';

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
          db.createObjectStore(STORE_PROGRESS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_HISTORY)) {
          db.createObjectStore(STORE_HISTORY, { keyPath: 'id', autoIncrement: true });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

export async function loadProgressFromDB() {
  const db = await openDB();
  if (!db) {
    return loadFallbackProgress();
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_PROGRESS, 'readonly');
      const store = tx.objectStore(STORE_PROGRESS);
      const req = store.get('player');
      req.onsuccess = () => {
        resolve(req.result ? req.result.data : loadFallbackProgress());
      };
      req.onerror = () => resolve(loadFallbackProgress());
    } catch {
      resolve(loadFallbackProgress());
    }
  });
}

export async function saveProgressToDB(progressData) {
  saveFallbackProgress(progressData);
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_PROGRESS, 'readwrite');
      const store = tx.objectStore(STORE_PROGRESS);
      store.put({ id: 'player', data: progressData, updatedAt: Date.now() });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function addHistoryRecord(record) {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_HISTORY, 'readwrite');
      tx.objectStore(STORE_HISTORY).add({ ...record, timestamp: Date.now() });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function clearAllDB() {
  saveFallbackProgress(null);
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction([STORE_PROGRESS, STORE_HISTORY], 'readwrite');
      tx.objectStore(STORE_PROGRESS).clear();
      tx.objectStore(STORE_HISTORY).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}
