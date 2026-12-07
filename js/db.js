const DB_NAME = 'LingoMandiriDB';
const DB_VERSION = 1;
const STORE_NAME = 'state';
const STATE_KEY = 'user_state';
const LS_FALLBACK_KEY = 'lingomandiri_state_v1';

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState() {
  return {
    version: 1,
    updatedAt: Date.now(),
    activeLang: 'en',
    theme: 'dark',
    settings: {
      speechRate: 1.0,
      dailyGoal: 20,
      jaDisplayMode: 'furigana', // 'romaji' | 'furigana' | 'kanji'
      arShowHarakat: true,
      arShowTranslit: true,
      githubToken: '',
      gistId: '',
      lastSyncAt: null,
      geminiApiKey: '',
      geminiModel: 'gemini-4-hydrogen',
      difficultyFilter: 'all',
      examTrackFilter: 'all'
    },
    completedModules: {
      en: [],
      ar: [],
      ja: []
    },
    srsCards: {},
    customExercises: {
      en: [],
      ar: [],
      ja: []
    },
    examHistory: [],
    dailyActivity: {}
  };
}

function openIndexedDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadState() {
  const fallback = createDefaultState();
  try {
    const db = await openIndexedDB();
    const loaded = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (loaded) return mergeWithDefaults(fallback, loaded);
  } catch {
    // Fallback to localStorage below
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) return mergeWithDefaults(fallback, JSON.parse(raw));
  } catch {
    // Ignore parse error
  }
  return fallback;
}

export async function saveState(state) {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }

  try {
    const db = await openIndexedDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Saved in localStorage already
  }
}

function mergeWithDefaults(defaults, incoming) {
  return {
    ...defaults,
    ...incoming,
    settings: { ...defaults.settings, ...(incoming.settings || {}) },
    completedModules: {
      en: Array.isArray(incoming?.completedModules?.en) ? incoming.completedModules.en : [],
      ar: Array.isArray(incoming?.completedModules?.ar) ? incoming.completedModules.ar : [],
      ja: Array.isArray(incoming?.completedModules?.ja) ? incoming.completedModules.ja : []
    },
    srsCards: incoming?.srsCards || {},
    customExercises: {
      en: Array.isArray(incoming?.customExercises?.en) ? incoming.customExercises.en : [],
      ar: Array.isArray(incoming?.customExercises?.ar) ? incoming.customExercises.ar : [],
      ja: Array.isArray(incoming?.customExercises?.ja) ? incoming.customExercises.ja : []
    },
    examHistory: Array.isArray(incoming?.examHistory) ? incoming.examHistory : [],
    dailyActivity: incoming?.dailyActivity || {}
  };
}

export function mergeStates(localState, remoteState) {
  const merged = mergeWithDefaults(createDefaultState(), localState);
  const remote = mergeWithDefaults(createDefaultState(), remoteState);

  for (const lang of ['en', 'ar', 'ja']) {
    merged.completedModules[lang] = Array.from(
      new Set([...merged.completedModules[lang], ...remote.completedModules[lang]])
    );
    const exMap = new Map();
    for (const ex of [...merged.customExercises[lang], ...remote.customExercises[lang]]) {
      exMap.set(ex.id, ex);
    }
    merged.customExercises[lang] = Array.from(exMap.values());
  }

  // Merge SRS cards keeping the one reviewed more recently
  const allIds = new Set([...Object.keys(merged.srsCards), ...Object.keys(remote.srsCards)]);
  for (const id of allIds) {
    const a = merged.srsCards[id];
    const b = remote.srsCards[id];
    if (!a) {
      merged.srsCards[id] = b;
    } else if (b && (b.lastReviewed || 0) > (a.lastReviewed || 0)) {
      merged.srsCards[id] = b;
    }
  }

  // Merge daily activity by taking max per day
  for (const [day, act] of Object.entries(remote.dailyActivity)) {
    const cur = merged.dailyActivity[day] || { reviews: 0, exercises: 0 };
    merged.dailyActivity[day] = {
      reviews: Math.max(cur.reviews || 0, act.reviews || 0),
      exercises: Math.max(cur.exercises || 0, act.exercises || 0)
    };
  }

  // Merge exam history deduplicated by id
  const examMap = new Map();
  for (const item of [...merged.examHistory, ...remote.examHistory]) {
    examMap.set(item.id, item);
  }
  merged.examHistory = Array.from(examMap.values()).sort((a, b) => b.timestamp - a.timestamp);
  merged.updatedAt = Math.max(merged.updatedAt || 0, remote.updatedAt || 0);
  return merged;
}

export function recordActivity(state, { reviews = 0, exercises = 0 }) {
  const key = todayKey();
  if (!state.dailyActivity[key]) {
    state.dailyActivity[key] = { reviews: 0, exercises: 0 };
  }
  state.dailyActivity[key].reviews += reviews;
  state.dailyActivity[key].exercises += exercises;
}

export function exportBackupPayload(state) {
  // Exclude sensitive API tokens when exporting portable backup file
  const safe = JSON.parse(JSON.stringify(state));
  if (safe.settings) {
    safe.settings.githubToken = '';
    safe.settings.geminiApiKey = '';
  }
  return JSON.stringify(safe, null, 2);
}
