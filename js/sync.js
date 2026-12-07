import { exportBackupPayload, mergeStates } from './db.js';

const GIST_FILENAME = 'lingomandiri-sync.json';

export async function syncWithGithubGist(state) {
  const token = (state.settings?.githubToken || '').trim();
  if (!token) {
    throw new Error('GitHub Token belum diisi di Pengaturan.');
  }

  let gistId = (state.settings?.gistId || '').trim();
  const headers = {
    'Accept': 'application/vnd.github+json',
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };

  let merged = state;

  if (gistId) {
    const res = await fetch(`https://api.github.com/gists/${gistId}`, { headers });
    if (!res.ok) {
      throw new Error(`Gagal mengambil Gist (${res.status}). Periksa Token atau Gist ID.`);
    }
    const gistData = await res.json();
    const file = gistData.files?.[GIST_FILENAME];
    if (file && file.content) {
      try {
        const remoteState = JSON.parse(file.content);
        merged = mergeStates(state, remoteState);
      } catch {
        // Remote file invalid, overwrite with local
      }
    }

    const patchRes = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: {
            content: exportBackupPayload(merged)
          }
        }
      })
    });
    if (!patchRes.ok) {
      throw new Error(`Gagal update Gist (${patchRes.status}).`);
    }
  } else {
    // Create a new private gist
    const createRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        description: 'LingoMandiri Progress & SRS Sync (Gratis)',
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: exportBackupPayload(merged)
          }
        }
      })
    });
    if (!createRes.ok) {
      throw new Error(`Gagal membuat Gist baru (${createRes.status}). Pastikan token punya izin "gist".`);
    }
    const created = await createRes.json();
    gistId = created.id;
  }

  const localGeminiKey = state.settings?.geminiApiKey || '';
  merged.settings.githubToken = token;
  merged.settings.gistId = gistId;
  merged.settings.geminiApiKey = localGeminiKey;
  merged.settings.lastSyncAt = Date.now();
  return merged;
}
