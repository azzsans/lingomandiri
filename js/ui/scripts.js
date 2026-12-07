import { CURRICULUM } from '../data/curriculum.js';
import { createSrsCard } from '../engines/srs.js';
import { attachKanjiCanvas, romajiToHiragana, romajiToKatakana } from '../engines/japanese.js';
import { formatArabicDisplay } from '../engines/arabic.js';
import { isSpeechRecognitionSupported, listenOnce } from '../engines/audio.js';
import { bindAudioButtons, esc, showToast } from './utils.js';

let activeTab = null;
let selectedKanjiIdx = 0;
let selectedRootIdx = 0;
let speakingTimer = null;

export function renderScripts(container, ctx) {
  if (speakingTimer) {
    clearInterval(speakingTimer);
    speakingTimer = null;
  }
  const lang = ctx.state.activeLang;
  if (lang === 'ja') return renderJapaneseKit(container, ctx);
  if (lang === 'ar') return renderArabicKit(container, ctx);
  return renderEnglishKit(container, ctx);
}

/* ==================== JAPANESE KIT ==================== */
function renderJapaneseKit(container, ctx) {
  const data = CURRICULUM.ja;
  const tab = activeTab === 'kana' ? 'kana' : 'kanji';
  const k = data.kanji[selectedKanjiIdx] || data.kanji[0];
  const srsId = `kanji-${k.char}`;
  const inSrs = Boolean(ctx.state.srsCards[srsId]);

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">🇯🇵 Aksara & Kanji Anti-Lupa</h2>
        <p class="muted">Latih urutan goresan, pahami radikal + cerita pengingat, atau pelajari Hiragana & Katakana.</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${tab === 'kanji' ? 'active' : ''}" data-tab="kanji">🈷️ Kanji Anti-Lupa & Kanvas Tulis</button>
      <button class="tab-btn ${tab === 'kana' ? 'active' : ''}" data-tab="kana">あ Hiragana & Katakana + Sandbox IME</button>
    </div>

    ${tab === 'kanji' ? `
      <div class="grid-2">
        <div class="card">
          <div class="between mb-2">
            <strong>Pilih Kanji (${data.kanji.length} Inti N5–N4)</strong>
            <span class="tag tag-primary">${esc(k.level)} · ${k.strokes} goresan</span>
          </div>
          <div class="char-grid">
            ${data.kanji.map((item, i) => `
              <button class="char-tile ${i === selectedKanjiIdx ? 'active' : ''}" data-kanji-idx="${i}">
                <div class="char-glyph ja-text">${esc(item.char)}</div>
                <div class="char-sub">${esc(item.meaning.split('/')[0].trim())}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="between flex-wrap">
            <div class="flex">
              <span class="ja-text-lg">${esc(k.char)}</span>
              <div>
                <div style="font-weight:800;font-size:1.1rem">${esc(k.meaning)}</div>
                <div class="small muted">On: ${esc(k.onyomi)} · Kun: ${esc(k.kunyomi)}</div>
              </div>
            </div>
            <div class="flex-wrap">
              <button class="btn btn-outline btn-sm" data-speak="${esc(k.kunyomi.split('・')[0].replace('.', ''))}" data-lang="ja">🔊 Dengar</button>
              <button class="btn btn-sm ${inSrs ? 'btn-success' : 'btn-primary'}" id="btn-add-kanji-srs">
                ${inSrs ? '✓ Sudah di SRS' : '+ Tambah ke SRS'}
              </button>
            </div>
          </div>

          <div class="card-flat mt-2">
            <div class="small"><strong>🧩 Radikal:</strong> ${esc(k.radicals)}</div>
            <div class="small mt-1"><strong>💡 Cerita Pengingat:</strong> ${esc(k.mnemonic)}</div>
            <div class="small mt-1"><strong>✍️ Urutan Goresan:</strong> ${esc(k.strokeGuide)}</div>
            <div class="small mt-1"><strong>🔗 Jukugo:</strong> ${k.jukugo.map(esc).join(' · ')}</div>
          </div>

          <div class="mt-3">
            <div class="between mb-1">
              <strong class="small">Kanvas Latihan Tulis (Sentuh / Mouse)</strong>
              <label class="small muted flex" style="cursor:pointer;">
                <input type="checkbox" id="toggle-kanji-guide" checked /> Panduan Bayangan
              </label>
            </div>
            <div class="canvas-wrap">
              <div class="canvas-crosshair"></div>
              <div class="canvas-guide" id="kanji-guide-overlay">${esc(k.char)}</div>
              <canvas id="kanji-canvas"></canvas>
            </div>
            <div class="flex-wrap mt-2" style="justify-content:center;">
              <button class="btn btn-outline btn-sm" id="canvas-undo">↩ Undo</button>
              <button class="btn btn-outline btn-sm" id="canvas-clear">🗑️ Bersihkan</button>
              <span class="tag" id="canvas-stroke-counter">Goresan: 0 / ${k.strokes}</span>
            </div>
          </div>
        </div>
      </div>
    ` : `
      <div class="card mb-3">
        <h3 class="section-title">⌨️ Sandbox Ketik Romaji → Kana Otomatis</h3>
        <p class="muted small mb-2">Seperti kotak jawaban di aplikasi Volingo: ketik bunyi Latin (contoh: <code>watashi wa gakusei desu</code> atau <code>koohii</code>).</p>
        <input class="input" id="ime-sandbox-input" placeholder="Ketik romaji di sini..." />
        <div class="grid-2 mt-2">
          <div class="card-flat">
            <div class="small muted">Hiragana</div>
            <div id="ime-hira-out" class="ja-text mt-1" style="min-height:32px;font-weight:700;">—</div>
          </div>
          <div class="card-flat">
            <div class="small muted">Katakana</div>
            <div id="ime-kata-out" class="ja-text mt-1" style="min-height:32px;font-weight:700;">—</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="section-title">Hiragana (46 Dasar) — Ketuk untuk Audio</h3>
          <div class="char-grid">
            ${data.hiragana.map((c) => `
              <button class="char-tile" data-speak="${esc(c.kana)}" data-lang="ja">
                <div class="char-glyph ja-text">${esc(c.kana)}</div>
                <div class="char-sub">${esc(c.romaji)}</div>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <h3 class="section-title">Katakana (46 Dasar) — Ketuk untuk Audio</h3>
          <div class="char-grid">
            ${data.katakana.map((c) => `
              <button class="char-tile" data-speak="${esc(c.kana)}" data-lang="ja">
                <div class="char-glyph ja-text">${esc(c.kana)}</div>
                <div class="char-sub">${esc(c.romaji)}</div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `}
  `;

  container.querySelectorAll('[data-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      activeTab = b.getAttribute('data-tab');
      renderScripts(container, ctx);
    });
  });

  bindAudioButtons(container, 'ja', ctx.state.settings.speechRate);

  if (tab === 'kanji') {
    container.querySelectorAll('[data-kanji-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedKanjiIdx = Number(b.getAttribute('data-kanji-idx'));
        renderScripts(container, ctx);
      });
    });

    const canvasCtrl = attachKanjiCanvas(container.querySelector('#kanji-canvas'));
    const counterEl = container.querySelector('#canvas-stroke-counter');
    const updateCounter = () => {
      if (counterEl && canvasCtrl) {
        counterEl.textContent = `Goresan: ${canvasCtrl.strokeCount()} / ${k.strokes}`;
      }
    };
    container.querySelector('#kanji-canvas')?.addEventListener('pointerup', updateCounter);
    container.querySelector('#canvas-undo')?.addEventListener('click', () => {
      canvasCtrl?.undo();
      updateCounter();
    });
    container.querySelector('#canvas-clear')?.addEventListener('click', () => {
      canvasCtrl?.clear();
      updateCounter();
    });
    container.querySelector('#toggle-kanji-guide')?.addEventListener('change', (e) => {
      const overlay = container.querySelector('#kanji-guide-overlay');
      if (overlay) overlay.style.opacity = e.target.checked ? '1' : '0';
    });

    container.querySelector('#btn-add-kanji-srs')?.addEventListener('click', async () => {
      if (ctx.state.srsCards[srsId]) {
        showToast('Kanji ini sudah ada di antrean SRS.');
        return;
      }
      ctx.state.srsCards[srsId] = createSrsCard({
        id: srsId,
        lang: 'ja',
        front: k.char,
        reading: `On: ${k.onyomi} | Kun: ${k.kunyomi}`,
        meaning: k.meaning,
        example: k.jukugo.join(' · '),
        notes: `Radikal: ${k.radicals}. ${k.mnemonic}`,
        tags: ['kanji', k.level]
      });
      await ctx.persist();
      showToast(`Kanji ${k.char} ditambahkan ke SRS!`);
      renderScripts(container, ctx);
    });
  } else {
    const inp = container.querySelector('#ime-sandbox-input');
    const hOut = container.querySelector('#ime-hira-out');
    const kOut = container.querySelector('#ime-kata-out');
    inp?.addEventListener('input', () => {
      hOut.textContent = romajiToHiragana(inp.value) || '—';
      kOut.textContent = romajiToKatakana(inp.value) || '—';
    });
  }
}

/* ==================== ARABIC KIT ==================== */
function renderArabicKit(container, ctx) {
  const data = CURRICULUM.ar;
  const tab = ['hijaiyah', 'roots', 'ibadah'].includes(activeTab) ? activeTab : 'hijaiyah';
  const showHarakat = ctx.state.settings.arShowHarakat;
  const showTranslit = ctx.state.settings.arShowTranslit;
  const rootObj = data.roots[selectedRootIdx] || data.roots[0];

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">🇸🇦 Hijaiyah, Akar Kata & Makna Ibadah</h2>
        <p class="muted">Latih bentuk huruf sambung, pahami akar kata 3 huruf, dan bedah bacaan shalat kata per kata.</p>
      </div>
      <div class="flex-wrap">
        <button class="btn btn-sm ${showHarakat ? 'btn-primary' : 'btn-outline'}" id="ar-toggle-harakat">
          ${showHarakat ? 'Harakat: ON' : 'Harakat: OFF (Teks Gundul)'}
        </button>
        <button class="btn btn-sm ${showTranslit ? 'btn-primary' : 'btn-outline'}" id="ar-toggle-translit">
          ${showTranslit ? 'Latin: ON' : 'Latin: OFF'}
        </button>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${tab === 'hijaiyah' ? 'active' : ''}" data-tab="hijaiyah">ا ب ت 28 Hijaiyah & Sambung</button>
      <button class="tab-btn ${tab === 'roots' ? 'active' : ''}" data-tab="roots">🌳 Sistem Akar Kata (Wazan)</button>
      <button class="tab-btn ${tab === 'ibadah' ? 'active' : ''}" data-tab="ibadah">🤲 Ibadah Kata per Kata</button>
    </div>

    ${tab === 'hijaiyah' ? `
      <div class="card">
        <p class="muted small mb-2">Ketuk huruf untuk mendengar pelafalan dan melihat bentuk tunggal, awal, tengah, serta akhir.</p>
        <div class="char-grid">
          ${data.hijaiyah.map((h) => `
            <button class="char-tile" data-speak="${esc(h.char)}" data-lang="ar" title="${esc(h.note)}">
              <div class="char-glyph ar-text">${esc(h.char)}</div>
              <div class="char-sub"><strong>${esc(h.name)}</strong> (${esc(h.latin)})</div>
              <div class="ar-text" style="font-size:1rem;color:var(--primary)">${esc(h.forms)}</div>
              <div class="small muted" style="font-size:0.68rem">${esc(h.note)}</div>
            </button>
          `).join('')}
        </div>
      </div>
    ` : tab === 'roots' ? `
      <div class="flex-wrap mb-2">
        ${data.roots.map((r, i) => `
          <button class="btn btn-sm ${i === selectedRootIdx ? 'btn-primary' : 'btn-outline'}" data-root-idx="${i}">
            <span class="ar-text" style="font-size:1.1rem">${esc(r.root)}</span> (${esc(r.coreMeaning)})
          </button>
        `).join('')}
      </div>
      <div class="card">
        <div class="between flex-wrap mb-2">
          <div>
            <div class="ar-text-lg">${esc(rootObj.root)}</div>
            <div class="muted">Makna inti akar: <strong>${esc(rootObj.coreMeaning)}</strong></div>
          </div>
        </div>
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr><th>Kata Turunan</th><th>Pola (Wazan)</th><th>Arti</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${rootObj.derivatives.map((d, idx) => `
                <tr>
                  <td>
                    <span class="ar-text">${esc(formatArabicDisplay(d.word, showHarakat))}</span>
                    ${showTranslit ? `<div class="small muted">${esc(d.translit)}</div>` : ''}
                  </td>
                  <td><span class="tag">${esc(d.pattern)}</span></td>
                  <td>${esc(d.meaning)}</td>
                  <td>
                    <button class="btn btn-outline btn-sm" data-speak="${esc(d.word)}" data-lang="ar">🔊</button>
                    <button class="btn btn-soft btn-sm" data-add-root-srs="${selectedRootIdx}-${idx}">+ SRS</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : `
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${data.ibadah.map((sec) => `
          <div class="card">
            <h3 class="section-title">${esc(sec.title)}</h3>
            <div class="grid-auto">
              ${sec.items.map((it) => `
                <div class="card-flat" style="text-align:center;">
                  <div class="ar-text-lg">${esc(formatArabicDisplay(it.ar, showHarakat))}</div>
                  ${showTranslit ? `<div class="small" style="color:var(--primary);font-weight:700">${esc(it.tr)}</div>` : ''}
                  <div class="small mt-1">${esc(it.meaning)}</div>
                  <button class="btn btn-outline btn-sm mt-2" data-speak="${esc(it.ar)}" data-lang="ar">🔊 Dengar</button>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;

  container.querySelectorAll('[data-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      activeTab = b.getAttribute('data-tab');
      renderScripts(container, ctx);
    });
  });

  container.querySelector('#ar-toggle-harakat')?.addEventListener('click', async () => {
    ctx.state.settings.arShowHarakat = !ctx.state.settings.arShowHarakat;
    await ctx.persist();
    renderScripts(container, ctx);
  });

  container.querySelector('#ar-toggle-translit')?.addEventListener('click', async () => {
    ctx.state.settings.arShowTranslit = !ctx.state.settings.arShowTranslit;
    await ctx.persist();
    renderScripts(container, ctx);
  });

  container.querySelectorAll('[data-root-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      selectedRootIdx = Number(b.getAttribute('data-root-idx'));
      renderScripts(container, ctx);
    });
  });

  container.querySelectorAll('[data-add-root-srs]').forEach((b) => {
    b.addEventListener('click', async () => {
      const [ri, di] = b.getAttribute('data-add-root-srs').split('-').map(Number);
      const r = data.roots[ri];
      const d = r.derivatives[di];
      const id = `ar-root-${ri}-${di}`;
      ctx.state.srsCards[id] = createSrsCard({
        id,
        lang: 'ar',
        front: d.word,
        reading: d.translit,
        meaning: d.meaning,
        notes: `Akar: ${r.root} (${r.coreMeaning}) · Pola: ${d.pattern}`,
        tags: ['akar-kata']
      });
      await ctx.persist();
      showToast(`"${d.word}" masuk ke antrean SRS!`);
    });
  });

  bindAudioButtons(container, 'ar', ctx.state.settings.speechRate);
}

/* ==================== ENGLISH KIT ==================== */
function renderEnglishKit(container, ctx) {
  const bp = CURRICULUM.en.blueprints;
  const tab = activeTab === 'speaking' ? 'speaking' : 'writing';

  container.innerHTML = `
    <div class="mb-2">
      <h2 style="font-size:1.3rem;font-weight:800;">🇬🇧 IELTS / TOEFL / TOEIC Blueprint Kit</h2>
      <p class="muted">Template esai terstruktur, bedah contoh esai Band 8.5, dan latihan Speaking Part 2 bertimer.</p>
    </div>

    <div class="tabs">
      <button class="tab-btn ${tab === 'writing' ? 'active' : ''}" data-tab="writing">✍️ IELTS Writing Blueprint (Task 1 & 2)</button>
      <button class="tab-btn ${tab === 'speaking' ? 'active' : ''}" data-tab="speaking">🎙️ IELTS Speaking Part 2 Timer</button>
    </div>

    ${tab === 'writing' ? `
      <div class="card mb-3">
        <h3 class="section-title">${esc(bp.writingTask1.title)}</h3>
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          ${bp.writingTask1.structure.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ul>
        <div class="flex-wrap mt-2">
          ${bp.writingTask1.vocabBoost.map((v) => `<span class="tag tag-primary">${esc(v)}</span>`).join('')}
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">${esc(bp.writingTask2.title)}</h3>
        <div class="card-flat mb-2"><strong>Soal:</strong> ${esc(bp.writingTask2.prompt)}</div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${bp.writingTask2.sampleEssay.map((sec) => `
            <div class="card-flat">
              <div class="between flex-wrap mb-1">
                <strong style="color:var(--primary)">${esc(sec.part)}</strong>
                <button class="btn btn-outline btn-sm" data-speak="${esc(sec.text)}" data-lang="en">🔊 Dengar</button>
              </div>
              <p>${esc(sec.text)}</p>
              <p class="small muted mt-1">💡 <strong>Bedah:</strong> ${esc(sec.analysis)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    ` : `
      <div class="grid-2">
        <div class="card">
          <h3 class="section-title">⏱️ Simulator Timer Speaking Part 2</h3>
          <p class="muted small mb-2">Aturan resmi IELTS: 1 menit persiapan catatan, lalu bicara non-stop 2 menit.</p>
          <div class="card-flat" style="text-align:center;">
            <div class="small muted" id="sp-phase">Siap Mulai</div>
            <div class="stat-value mt-1" id="sp-clock" style="font-size:2.5rem;">01:00</div>
            <div class="flex-wrap mt-2" style="justify-content:center;">
              <button class="btn btn-warn btn-sm" id="sp-start-prep">1. Mulai Prep (1 mnt)</button>
              <button class="btn btn-primary btn-sm" id="sp-start-talk">2. Mulai Bicara (2 mnt)</button>
              <button class="btn btn-outline btn-sm" id="sp-stop">⏹ Stop</button>
            </div>
          </div>

          <div class="mt-3">
            <div class="between mb-1">
              <strong class="small">Latihan Suara (Speech-to-Text Bawaan Browser)</strong>
              <button class="btn btn-soft btn-sm" id="sp-mic-btn" ${isSpeechRecognitionSupported() ? '' : 'disabled'}>
                🎙️ Rekam Jawaban
              </button>
            </div>
            <textarea class="textarea" id="sp-transcript" rows="4" placeholder="Klik Rekam Jawaban (Chrome) atau ketik skrip latihanmu di sini..."></textarea>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          ${bp.speakingPart2.map((c) => `
            <div class="card">
              <div class="between">
                <span class="tag tag-primary">Cue Card</span>
                <button class="btn btn-outline btn-sm" data-speak="${esc(c.topic)}" data-lang="en">🔊 Baca Soal</button>
              </div>
              <h4 class="mt-1" style="font-weight:800;">${esc(c.topic)}</h4>
              <ul style="padding-left:18px;margin-top:8px;" class="small">
                ${c.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
              </ul>
              <div class="card-flat mt-2 small">
                <strong>Kerangka Jawaban (P.R.E.P):</strong><br/>${esc(c.modelOutline)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `}
  `;

  container.querySelectorAll('[data-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      activeTab = b.getAttribute('data-tab');
      renderScripts(container, ctx);
    });
  });

  bindAudioButtons(container, 'en', ctx.state.settings.speechRate);

  if (tab === 'speaking') {
    const phaseEl = container.querySelector('#sp-phase');
    const clockEl = container.querySelector('#sp-clock');
    const runTimer = (seconds, label) => {
      if (speakingTimer) clearInterval(speakingTimer);
      let left = seconds;
      const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      phaseEl.textContent = label;
      clockEl.textContent = fmt(left);
      speakingTimer = setInterval(() => {
        left -= 1;
        clockEl.textContent = fmt(Math.max(0, left));
        if (left <= 0) {
          clearInterval(speakingTimer);
          speakingTimer = null;
          phaseEl.textContent = `${label} — Waktu Habis!`;
          showToast(`${label} selesai!`);
        }
      }, 1000);
    };
    container.querySelector('#sp-start-prep')?.addEventListener('click', () => runTimer(60, 'Fase Persiapan (1 Menit)'));
    container.querySelector('#sp-start-talk')?.addEventListener('click', () => runTimer(120, 'Fase Bicara (2 Menit)'));
    container.querySelector('#sp-stop')?.addEventListener('click', () => {
      if (speakingTimer) clearInterval(speakingTimer);
      speakingTimer = null;
      phaseEl.textContent = 'Dihentikan';
    });

    container.querySelector('#sp-mic-btn')?.addEventListener('click', () => {
      showToast('Silakan bicara dalam bahasa Inggris...');
      listenOnce(
        'en',
        (txt) => {
          const box = container.querySelector('#sp-transcript');
          if (box) box.value = (box.value ? box.value + ' ' : '') + txt;
          showToast('Suara berhasil dicatat.');
        },
        (err) => showToast(`Info mic: ${err}`)
      );
    });
  }
}
