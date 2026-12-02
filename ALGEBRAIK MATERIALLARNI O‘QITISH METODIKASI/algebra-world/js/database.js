window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Database = {
  DB_NAME: 'AlgebraWorldDB',
  DB_VERSION: 1,
  db: null,

  async init() {
    if (this.db) return this.db;
    if (!('indexedDB' in window)) {
      return null;
    }

    return new Promise((resolve) => {
      try {
        const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);
        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains('profiles')) {
            db.createObjectStore('profiles', { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains('results')) {
            const store = db.createObjectStore('results', { keyPath: 'id' });
            store.createIndex('profileId', 'profileId', { unique: false });
          }
          if (!db.objectStoreNames.contains('teacherClasses')) {
            db.createObjectStore('teacherClasses', { keyPath: 'id' });
          }
        };
        request.onsuccess = (event) => {
          this.db = event.target.result;
          resolve(this.db);
        };
        request.onerror = () => {
          resolve(null);
        };
      } catch (e) {
        resolve(null);
      }
    });
  },

  async put(storeName, record) {
    const db = await this.init();
    if (!db) {
      const list = window.AlgebraWorld.Storage.get(`idb_${storeName}`, []);
      const idx = list.findIndex((item) => item.id === record.id);
      if (idx >= 0) list[idx] = record;
      else list.push(record);
      window.AlgebraWorld.Storage.set(`idb_${storeName}`, list);
      return record;
    }

    return new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => resolve(record);
    });
  },

  async getAll(storeName) {
    const db = await this.init();
    if (!db) {
      return window.AlgebraWorld.Storage.get(`idb_${storeName}`, []);
    }

    return new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  },

  async remove(storeName, id) {
    const db = await this.init();
    if (!db) {
      const list = window.AlgebraWorld.Storage.get(`idb_${storeName}`, []);
      window.AlgebraWorld.Storage.set(
        `idb_${storeName}`,
        list.filter((item) => item.id !== id)
      );
      return;
    }

    return new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  },

  async clearStore(storeName) {
    const db = await this.init();
    if (!db) {
      window.AlgebraWorld.Storage.remove(`idb_${storeName}`);
      return;
    }
    return new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }
};
