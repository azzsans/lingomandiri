import { CURRICULUM } from '../data/curriculum.js';
import { recordActivity } from '../db.js';
import {
  computeSm2,
  createSrsCard,
  getDueCards,
  getLangCards,
  parseCustomDeck,
  previewIntervalLabel
} from '../engines/srs.js';
import { formatArabicDisplay } from '../engines/arabic.js';
import { bindAudioButtons, esc, langTextClass, showToast } from './utils.js';

let srsTab = 'review';
let isRevealed = false;
let searchQuery = '';

export function renderSrsView(container, ctx) {
  const { state, persist } = ctx;
  const lang = state.activeLang;
  const cur = CURRICULUM[lang];
  const dueCards = getDueCards(state.srsCards, lang);
  const allCards = getLangCards(state.srsCards, lang);
  const currentCard = dueCards[0] || null;

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Spaced Repetition (SM-2 · Gaya Anki)</h2>
        <p class="muted">Ulang kosakata, kanji, dan akar kata pada jeda waktu optimal agar menempel jangka panjang.</p>
      </div>
      <div class="flex-wrap">
        <span class="tag tag-primary">Jatuh Tempo: ${dueCards.length}</span>
        <span class="tag">Total Dek: ${allCards.length}</span>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${srsTab === 'review' ? 'active' : ''}" data-tab="review">🧠 Review Sekarang (${dueCards.length})</button>
      <button class="tab-btn ${srsTab === 'browse' ? 'active' : ''}" data-tab="browse">📚 Daftar Kartu (${allCards.length})</button>
      <button class="tab-btn ${srsTab === 'import' ? 'active' : ''}" data-tab="import">➕ Tambah / Import Deck (CSV/JSON)</button>
    </div>

    <div id="srs-body"></div>
  `;

  container.querySelectorAll('[data-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      srsTab = b.getAttribute('data-tab');
      isRevealed = false;
      renderSrsView(container, ctx);
    });
  });

  const bodyEl = container.querySelector('#srs-body');

  if (srsTab === 'review') {
    if (!currentCard) {
      bodyEl.innerHTML = `
        <div class="card srs-card">
          <div style="font-size:2.4rem">🎉</div>
          <h3>Semua kartu ${esc(cur.name)} hari ini sudah beres!</h3>
          <p class="muted">Tambahkan kosakata baru dari tab Bacaan, Kanji/Akar Kata, atau import deck CSV Anda sendiri.</p>
          <div class="flex-wrap mt-2">
            <button class="btn btn-outline btn-sm" id="srs-practice-ahead">Latih 1 Kartu Lagi (Mode Bebas)</button>
            <button class="btn btn-primary btn-sm" id="srs-go-import">+ Import / Tambah Kartu</button>
          </div>
        </div>
      `;
      bodyEl.querySelector('#srs-go-import')?.addEventListener('click', () => {
        srsTab = 'import';
        renderSrsView(container, ctx);
      });
      bodyEl.querySelector('#srs-practice-ahead')?.addEventListener('click', async () => {
        if (!allCards.length) return;
        const earliest = [...allCards].sort((a, b) => (a.dueDate || 0) - (b.dueDate || 0))[0];
        earliest.dueDate = Date.now();
        await persist();
        renderSrsView(container, ctx);
      });
      return;
    }

    const frontText = lang === 'ar'
      ? formatArabicDisplay(currentCard.front, state.settings.arShowHarakat)
      : currentCard.front;

    bodyEl.innerHTML = `
      <div class="card srs-card">
        <div class="flex-wrap">
          ${(currentCard.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
          <span class="tag">Interval: ${currentCard.interval || 0} hari · Rep: ${currentCard.repetitions || 0}</span>
        </div>

        <div class="${langTextClass(lang, true)}" style="font-weight:800;margin-top:8px;">
          ${esc(frontText)}
        </div>

        ${currentCard.reading && (lang !== 'ar' || state.settings.arShowTranslit) ? `
          <div class="muted" style="font-size:1rem;">${esc(currentCard.reading)}</div>
        ` : ''}

        <button class="btn btn-soft btn-sm" data-speak="${esc(currentCard.front)}" data-lang="${lang}">🔊 Dengar Pelafalan</button>

        ${!isRevealed ? `
          <div class="mt-3" style="width:100%;max-width:340px;">
            <button class="btn btn-primary btn-lg" style="width:100%;" id="srs-reveal">👁️ Tampilkan Arti & Contoh</button>
          </div>
        ` : `
          <div class="card-flat mt-2" style="width:100%;max-width:560px;text-align:left;">
            <div style="font-size:1.15rem;font-weight:800;color:var(--primary);">${esc(currentCard.meaning)}</div>
            ${currentCard.example ? `
              <div class="mt-2 small">
                <strong>Contoh:</strong> <span class="${langTextClass(lang)}">${esc(currentCard.example)}</span>
                <button class="btn btn-outline btn-sm" style="margin-left:6px;padding:2px 7px;" data-speak="${esc(currentCard.example)}" data-lang="${lang}">🔊</button>
              </div>
            ` : ''}
            ${currentCard.notes ? `<div class="mt-1 small muted">💡 ${esc(currentCard.notes)}</div>` : ''}
          </div>

          <div class="mt-2" style="width:100%;max-width:560px;">
            <div class="small muted mb-1">Seberapa mudah kamu mengingatnya?</div>
            <div class="srs-rating-grid">
              <button class="srs-rate-btn" data-q="0" style="border-color:var(--danger)">
                <span>Lupa</span>
                <span class="sub">${previewIntervalLabel(currentCard, 0)}</span>
              </button>
              <button class="srs-rate-btn" data-q="3" style="border-color:var(--warn)">
                <span>Sulit</span>
                <span class="sub">${previewIntervalLabel(currentCard, 3)}</span>
              </button>
              <button class="srs-rate-btn" data-q="4" style="border-color:var(--primary)">
                <span>Ingat</span>
                <span class="sub">${previewIntervalLabel(currentCard, 4)}</span>
              </button>
              <button class="srs-rate-btn" data-q="5" style="border-color:var(--success)">
                <span>Mudah</span>
                <span class="sub">${previewIntervalLabel(currentCard, 5)}</span>
              </button>
            </div>
          </div>
        `}
      </div>
    `;

    bindAudioButtons(bodyEl, lang, state.settings.speechRate);

    bodyEl.querySelector('#srs-reveal')?.addEventListener('click', () => {
      isRevealed = true;
      renderSrsView(container, ctx);
    });

    bodyEl.querySelectorAll('[data-q]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const q = Number(btn.getAttribute('data-q'));
        state.srsCards[currentCard.id] = computeSm2(currentCard, q);
        recordActivity(state, { reviews: 1 });
        isRevealed = false;
        await persist();
        renderSrsView(container, ctx);
      });
    });
  } else if (srsTab === 'browse') {
    const filtered = allCards.filter((c) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        c.front.toLowerCase().includes(q) ||
        (c.reading || '').toLowerCase().includes(q) ||
        c.meaning.toLowerCase().includes(q)
      );
    });

    bodyEl.innerHTML = `
      <div class="card">
        <input class="input mb-2" id="srs-search" value="${esc(searchQuery)}" placeholder="Cari kata, bacaan, atau arti..." />
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr><th>Depan</th><th>Bacaan</th><th>Arti</th><th>Interval</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${filtered.map((c) => `
                <tr>
                  <td class="${langTextClass(lang)}"><strong>${esc(c.front)}</strong></td>
                  <td class="small muted">${esc(c.reading || '-')}</td>
                  <td>${esc(c.meaning)}</td>
                  <td class="small">${c.interval || 0} hari</td>
                  <td>
                    <button class="btn btn-outline btn-sm" data-speak="${esc(c.front)}" data-lang="${lang}">🔊</button>
                    <button class="btn btn-outline btn-sm" data-del-card="${esc(c.id)}">🗑️</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    bindAudioButtons(bodyEl, lang, state.settings.speechRate);
    const searchEl = bodyEl.querySelector('#srs-search');
    searchEl?.addEventListener('input', () => {
      searchQuery = searchEl.value;
      renderSrsView(container, ctx);
      const nextInput = container.querySelector('#srs-search');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(searchQuery.length, searchQuery.length);
      }
    });
    bodyEl.querySelectorAll('[data-del-card]').forEach((b) => {
      b.addEventListener('click', async () => {
        delete state.srsCards[b.getAttribute('data-del-card')];
        await persist();
        showToast('Kartu dihapus.');
        renderSrsView(container, ctx);
      });
    });
  } else {
    bodyEl.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="section-title">➕ Tambah 1 Kartu Baru (${esc(cur.name)})</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <input class="input" id="add-front" placeholder="Kata / Frasa / Kanji / Arab" />
            <input class="input" id="add-reading" placeholder="Cara baca / Transliterasi (opsional)" />
            <input class="input" id="add-meaning" placeholder="Arti dalam Bahasa Indonesia" />
            <input class="input" id="add-example" placeholder="Contoh kalimat (opsional)" />
            <input class="input" id="add-notes" placeholder="Catatan / Mnemonik / Akar kata (opsional)" />
            <button class="btn btn-primary" id="btn-add-one">Simpan ke Dek SRS</button>
          </div>
        </div>

        <div class="card">
          <h3 class="section-title">📥 Import Massal Deck (CSV / TSV / JSON)</h3>
          <p class="muted small mb-2">
            Format CSV per baris: <code>kata, bacaan, arti, contoh, catatan</code><br/>
            Atau upload file <code>.csv</code> / <code>.txt</code> / <code>.json</code> dari Anki!
          </p>
          <input type="file" id="import-deck-file" accept=".csv,.txt,.tsv,.json" class="mb-2" />
          <textarea class="textarea" id="import-deck-text" rows="6" placeholder="Contoh:\nresilient, /rɪˈzɪl.i.ənt/, tangguh, She is resilient under pressure., IELTS Vocab\nephemeral, /ɪˈfem.ər.əl/, sementara / singkat, Trends are ephemeral.,"></textarea>
          <button class="btn btn-primary mt-2" id="btn-import-deck">Import Semua Kartu</button>
        </div>
      </div>
    `;

    bodyEl.querySelector('#btn-add-one')?.addEventListener('click', async () => {
      const front = bodyEl.querySelector('#add-front').value.trim();
      const reading = bodyEl.querySelector('#add-reading').value.trim();
      const meaning = bodyEl.querySelector('#add-meaning').value.trim();
      const example = bodyEl.querySelector('#add-example').value.trim();
      const notes = bodyEl.querySelector('#add-notes').value.trim();
      if (!front || !meaning) {
        showToast('Kolom kata dan arti wajib diisi.');
        return;
      }
      const id = `manual-${lang}-${Date.now()}`;
      state.srsCards[id] = createSrsCard({
        id, lang, front, reading, meaning, example, notes, tags: ['manual']
      });
      await persist();
      showToast(`Kartu "${front}" berhasil ditambahkan!`);
      srsTab = 'browse';
      renderSrsView(container, ctx);
    });

    bodyEl.querySelector('#import-deck-file')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const text = await file.text();
      bodyEl.querySelector('#import-deck-text').value = text;
    });

    bodyEl.querySelector('#btn-import-deck')?.addEventListener('click', async () => {
      const raw = bodyEl.querySelector('#import-deck-text').value;
      try {
        const cards = parseCustomDeck(raw, lang);
        if (!cards.length) {
          showToast('Tidak ada kartu valid yang terbaca.');
          return;
        }
        for (const c of cards) {
          state.srsCards[c.id] = c;
        }
        await persist();
        showToast(`Berhasil mengimpor ${cards.length} kartu ke SRS ${cur.name}!`);
        srsTab = 'browse';
        renderSrsView(container, ctx);
      } catch (err) {
        showToast(`Gagal parse data: ${err.message}`);
      }
    });
  }
}
