window.GW = window.GW || {};

GW.storage = {
  SETTINGS_KEY: 'gw_settings_v1',
  DB_NAME: 'GeometryWorldDB',
  DB_VERSION: 1,
  STORE_NAME: 'progress',
  db: null,

  loadSettings() {
    try {
      const raw = localStorage.getItem(this.SETTINGS_KEY);
      if (raw) {
        Object.assign(GW.state.settings, JSON.parse(raw));
      }
    } catch (e) {
      console.warn('[Storage] Settings load failed:', e);
    }
    return GW.state.settings;
  },

  saveSettings() {
    try {
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(GW.state.settings));
    } catch (e) {
      console.warn('[Storage] Settings save failed:', e);
    }
  },

  openDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(this.DB_NAME, this.DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.createObjectStore(this.STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = () => resolve(null);
    });
  },

  async loadProgress() {
    await this.openDB();
    if (this.db) {
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction(this.STORE_NAME, 'readonly');
          const store = tx.objectStore(this.STORE_NAME);
          const req = store.get('main');
          req.onsuccess = () => {
            if (req.result && req.result.data) {
              GW.state.progress = this._mergeDefaults(req.result.data);
            }
            resolve(GW.state.progress);
          };
          req.onerror = () => resolve(this._loadLocalFallback());
        } catch {
          resolve(this._loadLocalFallback());
        }
      });
    }
    return this._loadLocalFallback();
  },

  async saveProgress() {
    const payload = JSON.parse(JSON.stringify(GW.state.progress));
    try {
      localStorage.setItem('gw_progress_backup', JSON.stringify(payload));
    } catch {}

    if (!this.db) await this.openDB();
    if (!this.db) return;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(this.STORE_NAME, 'readwrite');
        const store = tx.objectStore(this.STORE_NAME);
        store.put({ id: 'main', data: payload, updatedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  },

  async resetProgress() {
    GW.state.progress = JSON.parse(JSON.stringify(GW.DEFAULT_PROGRESS));
    GW.state.settings.lastWorld = null;
    this.saveSettings();
    try {
      localStorage.removeItem('gw_progress_backup');
    } catch {}
    await this.saveProgress();
  },

  _loadLocalFallback() {
    try {
      const raw = localStorage.getItem('gw_progress_backup');
      if (raw) {
        GW.state.progress = this._mergeDefaults(JSON.parse(raw));
      }
    } catch {}
    return GW.state.progress;
  },

  _mergeDefaults(saved) {
    const base = JSON.parse(JSON.stringify(GW.DEFAULT_PROGRESS));
    return {
      ...base,
      ...saved,
      worldStats: { ...base.worldStats, ...(saved.worldStats || {}) },
      topicStats: { ...base.topicStats, ...(saved.topicStats || {}) }
    };
  }
};
