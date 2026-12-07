import { CURRICULUM } from '../data/curriculum.js';
import { createSrsCard } from '../engines/srs.js';
import { formatArabicDisplay } from '../engines/arabic.js';
import { bindAudioButtons, esc, langTextClass, showToast } from './utils.js';

let selectedReadingIdx = 0;

function renderInteractiveParagraph(text, glossary, lang) {
  const words = text.split(/(\s+)/);
  return words
    .map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.replace(/[.,!?;:"'()؟،。]/g, '');
      const key = Object.keys(glossary || {}).find(
        (g) => g.toLowerCase() === clean.toLowerCase() || g === clean
      );
      if (key) {
        return `<span class="reading-token" data-word="${esc(key)}">${esc(tok)}</span>`;
      }
      return esc(tok);
    })
    .join('');
}

export function renderReading(container, ctx) {
  const { state, persist } = ctx;
  const lang = state.activeLang;
  const cur = CURRICULUM[lang];
  const list = cur.readings || [];
  if (selectedReadingIdx >= list.length) selectedReadingIdx = 0;
  const r = list[selectedReadingIdx];

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Bacaan Terkurasi & Audio</h2>
        <p class="muted">Ketuk kata bergaris bawah untuk melihat arti & langsung simpan ke SRS.</p>
      </div>
      ${lang === 'ja' ? `
        <div class="flex-wrap">
          ${['romaji', 'furigana', 'kanji'].map((mode) => `
            <button class="btn btn-sm ${state.settings.jaDisplayMode === mode ? 'btn-primary' : 'btn-outline'}" data-ja-mode="${mode}">
              ${mode === 'romaji' ? 'Romaji' : mode === 'furigana' ? 'Kana / Hiragana' : 'Kanji Asli'}
            </button>
          `).join('')}
        </div>
      ` : lang === 'ar' ? `
        <button class="btn btn-sm ${state.settings.arShowHarakat ? 'btn-primary' : 'btn-outline'}" id="read-ar-harakat">
          ${state.settings.arShowHarakat ? 'Harakat: ON' : 'Harakat: OFF (Teks Gundul)'}
        </button>
      ` : ''}
    </div>

    <div class="tabs">
      ${list.map((item, idx) => `
        <button class="tab-btn ${idx === selectedReadingIdx ? 'active' : ''}" data-read-idx="${idx}">
          ${esc(item.title)}
        </button>
      `).join('')}
    </div>

    ${r ? `
      <div class="grid-2">
        <div class="card">
          <div class="flex-wrap mb-2">
            <span class="tag tag-primary">${esc(r.level)}</span>
            ${r.examTrack ? `<span class="tag">${esc(r.examTrack)}</span>` : ''}
            ${r.difficulty ? `<span class="tag ${r.difficulty === 'ujian' ? 'tag-warn' : ''}">${esc(r.difficulty)}</span>` : ''}
          </div>
          <h3 style="font-size:1.15rem;font-weight:800;margin-bottom:6px;" class="${langTextClass(lang)}">${esc(r.title)}</h3>
          <p class="small muted mb-2">${esc(r.summary)}</p>

          <div style="display:flex;flex-direction:column;gap:14px;">
            ${r.paragraphs.map((p) => {
              let display = '';
              let ttsText = '';
              if (lang === 'ja') {
                const mode = state.settings.jaDisplayMode;
                display = mode === 'romaji' ? p.romaji : mode === 'furigana' ? p.kana : p.kanji;
                ttsText = p.tts || p.kanji;
              } else if (lang === 'ar') {
                display = formatArabicDisplay(p, state.settings.arShowHarakat);
                ttsText = p;
              } else {
                display = p;
                ttsText = p;
              }
              return `
                <div class="card-flat">
                  <p class="${langTextClass(lang)}" style="line-height:1.9;">
                    ${renderInteractiveParagraph(display, r.glossary, lang)}
                  </p>
                  <div class="mt-2">
                    <button class="btn btn-soft btn-sm" data-speak="${esc(ttsText)}" data-lang="${lang}">🔊 Dengar Paragraf</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <h3 class="section-title">🔎 Kamus Mini & Simpan ke SRS</h3>
          <div id="word-inspector" class="card-flat mb-3">
            <p class="muted small">Ketuk kata bergaris bawah di teks bacaan (atau pilih dari daftar kosakata di bawah) untuk melihat detailnya.</p>
          </div>

          <h4 class="small muted mb-1">Kosakata Kunci Bacaan Ini:</h4>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${Object.entries(r.glossary || {}).map(([w, info]) => `
              <div class="card-flat between flex-wrap">
                <div>
                  <strong class="${langTextClass(lang)}">${esc(w)}</strong>
                  <span class="small muted"> (${esc(info.reading)})</span>
                  <div class="small">${esc(info.meaning)}</div>
                </div>
                <div class="flex">
                  <button class="btn btn-outline btn-sm" data-speak="${esc(w)}" data-lang="${lang}">🔊</button>
                  <button class="btn btn-primary btn-sm" data-save-word="${esc(w)}">+ SRS</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    ` : ''}
  `;

  bindAudioButtons(container, lang, state.settings.speechRate);

  container.querySelectorAll('[data-read-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      selectedReadingIdx = Number(b.getAttribute('data-read-idx'));
      renderReading(container, ctx);
    });
  });

  container.querySelectorAll('[data-ja-mode]').forEach((b) => {
    b.addEventListener('click', async () => {
      state.settings.jaDisplayMode = b.getAttribute('data-ja-mode');
      await persist();
      renderReading(container, ctx);
    });
  });

  container.querySelector('#read-ar-harakat')?.addEventListener('click', async () => {
    state.settings.arShowHarakat = !state.settings.arShowHarakat;
    await persist();
    renderReading(container, ctx);
  });

  const saveWordToSrs = async (wordKey) => {
    const info = r?.glossary?.[wordKey];
    if (!info) return;
    const id = `read-${lang}-${wordKey}`;
    state.srsCards[id] = createSrsCard({
      id,
      lang,
      front: wordKey,
      reading: info.reading || '',
      meaning: info.meaning,
      notes: `Dari bacaan: ${r.title}`,
      tags: ['bacaan']
    });
    await persist();
    showToast(`"${wordKey}" disimpan ke antrean SRS!`);
  };

  container.querySelectorAll('[data-save-word]').forEach((b) => {
    b.addEventListener('click', () => saveWordToSrs(b.getAttribute('data-save-word')));
  });

  container.querySelectorAll('.reading-token').forEach((tok) => {
    tok.addEventListener('click', () => {
      const key = tok.getAttribute('data-word');
      const info = r?.glossary?.[key];
      const insp = container.querySelector('#word-inspector');
      if (!info || !insp) return;
      insp.innerHTML = `
        <div class="between flex-wrap">
          <div>
            <div class="${langTextClass(lang, true)}" style="font-weight:800;">${esc(key)}</div>
            <div class="small muted">${esc(info.reading)}</div>
          </div>
          <div class="flex">
            <button class="btn btn-outline btn-sm" data-speak="${esc(key)}" data-lang="${lang}">🔊 Dengar</button>
            <button class="btn btn-primary btn-sm" id="insp-save-srs">+ Simpan ke SRS</button>
          </div>
        </div>
        <div class="mt-2"><strong>Arti:</strong> ${esc(info.meaning)}</div>
      `;
      bindAudioButtons(insp, lang, state.settings.speechRate);
      insp.querySelector('#insp-save-srs')?.addEventListener('click', () => saveWordToSrs(key));
    });
  });
}
