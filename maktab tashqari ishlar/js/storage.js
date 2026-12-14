window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.Storage = (function () {
  const { STORAGE_KEY, DB_NAME, DB_VERSION, DB_STORE_HISTORY } = window.FaolMaktab.Config;
  let dbInstance = null;

  function openDB() {
    return new Promise((resolve) => {
      if (!('indexedDB' in window)) {
        resolve(null);
        return;
      }
      if (dbInstance) {
        resolve(dbInstance);
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(DB_STORE_HISTORY)) {
          const store = db.createObjectStore(DB_STORE_HISTORY, {
            keyPath: 'id',
            autoIncrement: true
          });
          store.createIndex('timestamp', 'timestamp', { unique: false });
        }
      };
      req.onsuccess = (event) => {
        dbInstance = event.target.result;
        resolve(dbInstance);
      };
      req.onerror = () => resolve(null);
    });
  }

  function saveState(stateObj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // Ignore storage error
    }
  }

  async function addHistoryEntry(entry) {
    const db = await openDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE_HISTORY, 'readwrite');
      const store = tx.objectStore(DB_STORE_HISTORY);
      store.add({
        ...entry,
        timestamp: new Date().toISOString()
      });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function getHistoryEntries(limit = 20) {
    const db = await openDB();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE_HISTORY, 'readonly');
      const store = tx.objectStore(DB_STORE_HISTORY);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? req.result : [];
        resolve(rows.slice(-limit).reverse());
      };
      req.onerror = () => resolve([]);
    });
  }

  async function clearHistory() {
    const db = await openDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE_HISTORY, 'readwrite');
      tx.objectStore(DB_STORE_HISTORY).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  return {
    saveState,
    loadState,
    clearState,
    addHistoryEntry,
    getHistoryEntries,
    clearHistory
  };
})();
