(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});
  const DB_NAME = 'InteraktivMatematikaDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'appData';
  const LS_BACKUP_KEY = 'im_db_backup_v1';
  const LS_SESSION_KEY = 'im_session_v1';
  const LS_SETTINGS_KEY = 'im_settings_v1';

  let idbInstance = null;

  function openIDB() {
    return new Promise((resolve) => {
      if (!global.indexedDB) return resolve(null);
      if (idbInstance) return resolve(idbInstance);
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'key' });
          }
        };
        req.onsuccess = (e) => {
          idbInstance = e.target.result;
          resolve(idbInstance);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function saveDatabase(data) {
    try {
      localStorage.setItem(LS_BACKUP_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('LocalStorage limit oshdi, faqat IndexedDB ishlatiladi:', err);
    }

    const db = await openIDB();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ key: 'main', value: data, updatedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function loadDatabase() {
    const db = await openIDB();
    if (db) {
      const fromIDB = await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get('main');
          req.onsuccess = () => resolve(req.result ? req.result.value : null);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
      if (fromIDB) return fromIDB;
    }

    try {
      const raw = localStorage.getItem(LS_BACKUP_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(LS_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSession(session) {
    try {
      if (!session) localStorage.removeItem(LS_SESSION_KEY);
      else localStorage.setItem(LS_SESSION_KEY, JSON.stringify(session));
    } catch {}
  }

  function getSettings() {
    try {
      const raw = localStorage.getItem(LS_SETTINGS_KEY);
      return raw ? JSON.parse(raw) : { soundEnabled: true, showLeaderboard: true, reducedMotion: false };
    } catch {
      return { soundEnabled: true, showLeaderboard: true, reducedMotion: false };
    }
  }

  function saveSettings(settings) {
    try {
      localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
    } catch {}
  }

  async function clearAll() {
    try {
      localStorage.removeItem(LS_BACKUP_KEY);
      localStorage.removeItem(LS_SESSION_KEY);
    } catch {}
    const db = await openIDB();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  IM.storage = {
    saveDatabase,
    loadDatabase,
    getSession,
    setSession,
    getSettings,
    saveSettings,
    clearAll
  };
})(window);
