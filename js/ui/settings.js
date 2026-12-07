import { createDefaultState, exportBackupPayload, mergeStates } from '../db.js';
import { seedInitialSrsCards } from '../data/curriculum.js';
import { getAvailableVoicesForLang, speakText } from '../engines/audio.js';
import { syncWithGithubGist } from '../sync.js';
import { esc, showToast } from './utils.js';

export function renderSettings(container, ctx) {
  const { state, persist, replaceState } = ctx;
  const s = state.settings;

  const enVoices = getAvailableVoicesForLang('en');
  const arVoices = getAvailableVoicesForLang('ar');
  const jaVoices = getAvailableVoicesForLang('ja');

  container.innerHTML = `
    <div class="mb-2">
      <h2 style="font-size:1.3rem;font-weight:800;">⚙️ Pengaturan, Suara & Sinkronisasi</h2>
      <p class="muted">100% gratis tanpa langganan. Pilih cara sinkronisasi offline (file JSON) atau cloud gratis (GitHub Gist).</p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="section-title">🔊 Audio Bawaan Sistem & Target Harian</h3>
        <label class="small muted">Kecepatan Bicara TTS: <strong id="rate-label">${s.speechRate}x</strong></label>
        <input type="range" min="0.6" max="1.4" step="0.1" value="${s.speechRate}" id="set-rate" style="width:100%;margin:8px 0 14px;" />

        <label class="small muted">Target Aksi Harian (Review SRS + Latihan)</label>
        <input type="number" class="input mt-1 mb-3" id="set-goal" min="5" max="200" value="${s.dailyGoal}" />

        <div class="card-flat small">
          <strong>Status Voice Bawaan Perangkat:</strong>
          <div class="between mt-1">
            <span>🇬🇧 Inggris: ${enVoices.length ? `${enVoices.length} voice siap` : 'Default sistem'}</span>
            <button class="btn btn-outline btn-sm" id="test-en">🔊 Tes</button>
          </div>
          <div class="between mt-1">
            <span>🇸🇦 Arab: ${arVoices.length ? `${arVoices.length} voice siap` : 'Perlu TTS Arab di OS/Android'}</span>
            <button class="btn btn-outline btn-sm" id="test-ar">🔊 Tes</button>
          </div>
          <div class="between mt-1">
            <span>🇯🇵 Jepang: ${jaVoices.length ? `${jaVoices.length} voice siap` : 'Perlu TTS Jepang di OS/Android'}</span>
            <button class="btn btn-outline btn-sm" id="test-ja">🔊 Tes</button>
          </div>
          <p class="muted mt-2" style="font-size:0.76rem;">
            Tips Android: Jika suara Arab/Jepang belum keluar, buka <em>Pengaturan HP → Aksesibilitas / Bahasa → Text-to-speech (Speech Services by Google)</em> lalu unduh paket suara gratisnya.
          </p>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">💾 Backup Offline (HP ↔ PC Tanpa Internet)</h3>
        <p class="muted small mb-2">Simpan seluruh progres modul, riwayat ujian, dan jadwal SRS ke satu file <code>.json</code> untuk dipindahkan antar perangkat.</p>
        <div class="flex-wrap mb-3">
          <button class="btn btn-primary" id="btn-export-json">⬇️ Export Backup (.json)</button>
        </div>

        <label class="small muted">Import / Gabungkan Backup (.json):</label>
        <input type="file" id="btn-import-json" accept=".json,application/json" class="mt-1" />
        <p class="small muted mt-2">Import otomatis menggabungkan (merge) progres terbaru tanpa menghapus kartu yang sudah kamu pelajari.</p>
      </div>

      <div class="card">
        <h3 class="section-title">☁️ Sinkronisasi Cloud Gratis (Opsional · GitHub Gist)</h3>
        <p class="muted small mb-2">
          Ingin progres Android & PC sinkron otomatis tanpa server berbayar? Buat <em>GitHub Personal Access Token (classic)</em> dengan izin <code>gist</code> saja (100% gratis).
        </p>
        <label class="small muted">GitHub Token (disimpan lokal di perangkat ini saja)</label>
        <input type="password" class="input mt-1 mb-2" id="set-gh-token" value="${esc(s.githubToken || '')}" placeholder="ghp_xxxxxxxxxxxx" />

        <label class="small muted">Gist ID (kosongkan saat sync pertama agar dibuat otomatis)</label>
        <input type="text" class="input mt-1 mb-2" id="set-gist-id" value="${esc(s.gistId || '')}" placeholder="Otomatis terisi..." />

        <div class="between flex-wrap mt-2">
          <button class="btn btn-accent" id="btn-sync-now">🔄 Sync Sekarang</button>
          <span class="small muted">${s.lastSyncAt ? `Terakhir: ${new Date(s.lastSyncAt).toLocaleString('id-ID')}` : 'Belum pernah sync'}</span>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">📲 Cara Bawa ke Mana-mana (Android & PC)</h3>
        <ul class="small" style="padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          <li><strong>Di PC/Laptop:</strong> Jalankan <code>python3 start_app.py</code> lalu buka di Chrome/Edge → klik ikon <em>Install App</em> di bilah alamat.</li>
          <li><strong>Di HP Android:</strong> Hosting folder ini gratis di <em>GitHub Pages / Cloudflare Pages / Netlify Drop</em>, buka link-nya di Chrome Android → ketuk menu <strong>⋮ → Install app / Tambahkan ke layar utama</strong>.</li>
          <li><strong>100% Offline:</strong> Setelah dibuka sekali, seluruh aplikasi & data tetap berjalan meski kuota/Wi-Fi dimatikan.</li>
        </ul>
        <div class="mt-3">
          <button class="btn btn-danger btn-sm" id="btn-reset-all">🗑️ Reset Semua Progres Lokal</button>
        </div>
      </div>
    </div>
  `;

  const rateInput = container.querySelector('#set-rate');
  const rateLabel = container.querySelector('#rate-label');
  rateInput?.addEventListener('input', () => {
    rateLabel.textContent = `${rateInput.value}x`;
  });
  rateInput?.addEventListener('change', async () => {
    state.settings.speechRate = Number(rateInput.value);
    await persist();
    showToast('Kecepatan audio disimpan.');
  });

  container.querySelector('#set-goal')?.addEventListener('change', async (e) => {
    state.settings.dailyGoal = Math.max(5, Number(e.target.value) || 20);
    await persist();
    showToast('Target harian diperbarui.');
  });

  container.querySelector('#test-en')?.addEventListener('click', () => speakText('Hello! Consistency beats intensity.', 'en', state.settings.speechRate));
  container.querySelector('#test-ar')?.addEventListener('click', () => speakText('السَّلَامُ عَلَيْكُمْ، أَهْلًا وَسَهْلًا', 'ar', state.settings.speechRate));
  container.querySelector('#test-ja')?.addEventListener('click', () => speakText('こんにちは、日本語を勉強しましょう。', 'ja', state.settings.speechRate));

  container.querySelector('#btn-export-json')?.addEventListener('click', () => {
    const payload = exportBackupPayload(state);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lingomandiri-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File backup berhasil diunduh.');
  });

  container.querySelector('#btn-import-json')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const merged = mergeStates(state, parsed);
      await replaceState(merged);
      showToast('Backup berhasil digabungkan!');
      renderSettings(container, ctx);
    } catch (err) {
      showToast(`File backup tidak valid: ${err.message}`);
    }
  });

  container.querySelector('#btn-sync-now')?.addEventListener('click', async () => {
    state.settings.githubToken = container.querySelector('#set-gh-token').value.trim();
    state.settings.gistId = container.querySelector('#set-gist-id').value.trim();
    await persist();
    try {
      showToast('Menghubungkan ke GitHub Gist...');
      const synced = await syncWithGithubGist(state);
      await replaceState(synced);
      showToast('Sinkronisasi berhasil!');
      renderSettings(container, ctx);
    } catch (err) {
      showToast(err.message);
    }
  });

  container.querySelector('#btn-reset-all')?.addEventListener('click', async () => {
    if (!confirm('Yakin ingin menghapus seluruh progres belajar lokal di perangkat ini?')) return;
    const fresh = createDefaultState();
    seedInitialSrsCards(fresh);
    await replaceState(fresh);
    showToast('Progres direset ke awal.');
    renderSettings(container, ctx);
  });
}
