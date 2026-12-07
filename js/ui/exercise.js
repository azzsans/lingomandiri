import { CURRICULUM } from '../data/curriculum.js';
import { recordActivity } from '../db.js';
import { analyzeEnglishAttempt } from '../engines/english.js';
import { normalizeArabic } from '../engines/arabic.js';
import { romajiToHiragana } from '../engines/japanese.js';
import { generateExercisesWithGemini } from '../engines/gemini.js';
import { bindAudioButtons, esc, showToast } from './utils.js';

let currentTypeFilter = 'all';
let currentDiffFilter = 'all';
let currentTrackFilter = 'all';
let currentIndex = 0;
let sessionScore = 0;
let sessionTotal = 0;
let lastLang = null;

export function renderExercise(container, ctx) {
  const { state, persist, navigate } = ctx;
  const lang = state.activeLang;
  if (lastLang && lastLang !== lang) {
    currentTrackFilter = 'all';
    currentDiffFilter = 'all';
    currentIndex = 0;
  }
  lastLang = lang;

  const cur = CURRICULUM[lang];
  const all = [...cur.exercises, ...(state.customExercises[lang] || [])];
  const tracks = Array.from(new Set(all.map((e) => e.examTrack).filter(Boolean)));

  const filtered = all.filter((e) => {
    if (currentTypeFilter !== 'all' && e.type !== currentTypeFilter) return false;
    if (currentDiffFilter !== 'all' && (e.difficulty || 'dasar') !== currentDiffFilter) return false;
    if (currentTrackFilter !== 'all' && (e.examTrack || 'Umum') !== currentTrackFilter) return false;
    return true;
  });

  if (currentIndex >= filtered.length) currentIndex = 0;
  const ex = filtered[currentIndex];

  const typeLabel = {
    all: 'Semua Tipe',
    mcq: 'Pilihan Ganda',
    fill: 'Isian',
    reorder: 'Urutkan Kata',
    translate: 'Terjemahan',
    match: 'Pasangkan'
  };

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Latihan Interaktif (5 Tipe + Multi-Level)</h2>
        <p class="muted">Saring soal berdasarkan tingkat kesulitan, jalur ujian (TOAFL/IELTS/JLPT), atau buat soal baru via Gemini AI.</p>
      </div>
      <div class="flex-wrap">
        <span class="tag tag-primary">Skor Sesi: ${sessionScore}/${sessionTotal}</span>
        <button class="btn btn-accent btn-sm" id="ex-ai-gen">✨ +3 Soal AI (${currentTrackFilter === 'all' ? 'Sesuai Level' : esc(currentTrackFilter)})</button>
      </div>
    </div>

    <div class="card-flat mb-2 flex-wrap">
      <div class="flex">
        <span class="small muted">Kesulitan:</span>
        <select class="select" id="ex-diff-select" style="width:auto;padding:6px 10px;">
          <option value="all" ${currentDiffFilter === 'all' ? 'selected' : ''}>Semua Level</option>
          <option value="dasar" ${currentDiffFilter === 'dasar' ? 'selected' : ''}>Dasar (Pemula)</option>
          <option value="menengah" ${currentDiffFilter === 'menengah' ? 'selected' : ''}>Menengah</option>
          <option value="ujian" ${currentDiffFilter === 'ujian' ? 'selected' : ''}>Persiapan Ujian</option>
        </select>
      </div>
      <div class="flex">
        <span class="small muted">Jalur Ujian:</span>
        <select class="select" id="ex-track-select" style="width:auto;padding:6px 10px;">
          <option value="all" ${currentTrackFilter === 'all' ? 'selected' : ''}>Semua Jalur</option>
          ${tracks.map((t) => `<option value="${esc(t)}" ${currentTrackFilter === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
        </select>
      </div>
      <span class="small muted" style="margin-left:auto;">Tersedia: <strong>${filtered.length}</strong> soal</span>
    </div>

    <div class="tabs">
      ${Object.entries(typeLabel).map(([k, lbl]) => `
        <button class="tab-btn ${currentTypeFilter === k ? 'active' : ''}" data-filter="${k}">${lbl}</button>
      `).join('')}
    </div>

    ${!ex ? `
      <div class="card">
        <p class="muted">Belum ada soal untuk kombinasi filter ini. Ubah filter di atas atau buat soal baru otomatis menggunakan tombol <strong>✨ +3 Soal AI</strong>.</p>
      </div>
    ` : `
      <div class="card" id="ex-card">
        <div class="between flex-wrap mb-2">
          <div class="flex-wrap">
            <span class="tag tag-primary">${typeLabel[ex.type] || ex.type}</span>
            <span class="tag">${esc(ex.examTrack || 'Umum')}</span>
            <span class="tag ${ex.difficulty === 'ujian' ? 'tag-warn' : ''}">${esc(ex.difficulty || 'dasar')}</span>
            <span class="tag">${esc(ex.topic || 'Umum')}</span>
          </div>
          <span class="small muted">Soal ${currentIndex + 1} dari ${filtered.length}</span>
        </div>

        <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:12px;">${esc(ex.prompt)}</h3>

        ${ex.tts ? `
          <div class="mb-2">
            <button class="btn btn-soft btn-sm" data-speak="${esc(ex.tts)}" data-lang="${lang}">🔊 Putar Audio Soal</button>
          </div>
        ` : ''}

        <div id="ex-interactive"></div>
        <div id="ex-feedback"></div>

        <div class="between flex-wrap mt-3">
          <button class="btn btn-outline btn-sm" id="ex-prev">← Sebelumnya</button>
          <button class="btn btn-primary btn-sm" id="ex-next">Soal Berikutnya →</button>
        </div>
      </div>
    `}
  `;

  container.querySelector('#ex-diff-select')?.addEventListener('change', (e) => {
    currentDiffFilter = e.target.value;
    currentIndex = 0;
    renderExercise(container, ctx);
  });

  container.querySelector('#ex-track-select')?.addEventListener('change', (e) => {
    currentTrackFilter = e.target.value;
    currentIndex = 0;
    renderExercise(container, ctx);
  });

  container.querySelectorAll('[data-filter]').forEach((b) => {
    b.addEventListener('click', () => {
      currentTypeFilter = b.getAttribute('data-filter');
      currentIndex = 0;
      renderExercise(container, ctx);
    });
  });

  container.querySelector('#ex-ai-gen')?.addEventListener('click', async () => {
    if (!state.settings.geminiApiKey) {
      showToast('Isi Gemini API Key gratis terlebih dulu di Pengaturan.');
      navigate('settings');
      return;
    }
    const btn = container.querySelector('#ex-ai-gen');
    btn.disabled = true;
    btn.textContent = '⏳ Gemini membuat soal...';
    try {
      const diff = currentDiffFilter === 'all' ? 'ujian' : currentDiffFilter;
      const track = currentTrackFilter === 'all'
        ? (lang === 'ar' ? 'TOAFL' : lang === 'en' ? 'IELTS / TOEFL' : 'JLPT N5-N4')
        : currentTrackFilter;
      const generated = await generateExercisesWithGemini({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        lang,
        difficulty: diff,
        examTrack: track,
        count: 3
      });
      state.customExercises[lang] = [...(state.customExercises[lang] || []), ...generated];
      await persist();
      showToast(`Berhasil menambahkan ${generated.length} soal ${track} baru!`);
      currentTypeFilter = 'all';
      renderExercise(container, ctx);
    } catch (err) {
      showToast(err.message);
      btn.disabled = false;
      btn.textContent = '✨ +3 Soal AI';
    }
  });

  bindAudioButtons(container, lang, state.settings.speechRate);

  if (!ex) return;

  container.querySelector('#ex-prev')?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
    renderExercise(container, ctx);
  });

  container.querySelector('#ex-next')?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % filtered.length;
    renderExercise(container, ctx);
  });

  const mountEl = container.querySelector('#ex-interactive');
  const feedbackEl = container.querySelector('#ex-feedback');

  const showResult = async (isCorrect, extraTips = []) => {
    sessionTotal += 1;
    if (isCorrect) sessionScore += 1;
    recordActivity(state, { exercises: 1 });
    await persist();

    feedbackEl.innerHTML = `
      <div class="feedback-box ${isCorrect ? 'ok' : 'bad'}">
        <div style="font-weight:800;margin-bottom:4px;">
          ${isCorrect ? '✅ Tepat sekali!' : '❌ Belum tepat'}
        </div>
        ${extraTips.length ? `<ul style="padding-left:18px;margin:6px 0;" class="small">${extraTips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        <div class="small"><strong>Pembahasan:</strong> ${esc(ex.explanation)}</div>
      </div>
    `;
  };

  if (ex.type === 'mcq') {
    mountEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${ex.options.map((opt, idx) => `
          <button class="option-btn" data-opt="${idx}">
            <span class="${lang === 'ar' ? 'ar-text' : lang === 'ja' ? 'ja-text' : ''}">${esc(opt)}</span>
          </button>
        `).join('')}
      </div>
    `;
    let locked = false;
    mountEl.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        locked = true;
        const chosen = Number(btn.getAttribute('data-opt'));
        const ok = chosen === ex.answer;
        mountEl.querySelectorAll('[data-opt]').forEach((b, i) => {
          b.disabled = true;
          if (i === ex.answer) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });
        showResult(ok);
      });
    });
  } else if (ex.type === 'fill' || ex.type === 'translate') {
    mountEl.innerHTML = `
      ${ex.hint ? `<p class="small muted mb-1">💡 ${esc(ex.hint)}</p>` : ''}
      <input class="input ${lang === 'ar' ? 'ar-text' : lang === 'ja' ? 'ja-text' : ''}" id="ex-text-input" placeholder="${ex.useRomajiIme ? 'Ketik romaji di sini...' : 'Ketik jawabanmu...'}" />
      ${ex.useRomajiIme ? `<div class="small muted mt-1">Preview Kana otomatis: <strong id="ime-live" class="ja-text">—</strong></div>` : ''}
      <div class="mt-2">
        <button class="btn btn-primary" id="ex-submit-text">Periksa Jawaban</button>
      </div>
    `;
    const input = mountEl.querySelector('#ex-text-input');
    const imeLive = mountEl.querySelector('#ime-live');
    if (ex.useRomajiIme && input) {
      input.addEventListener('input', () => {
        const kana = romajiToHiragana(input.value);
        if (imeLive) imeLive.textContent = kana || '—';
      });
    }
    const submit = () => {
      const raw = input.value.trim();
      if (!raw) {
        showToast('Isi jawaban terlebih dahulu.');
        return;
      }
      if (lang === 'en') {
        const res = analyzeEnglishAttempt(raw, ex.accepted);
        showResult(res.correct, res.correct ? [] : [`Jawaban acuan: "${res.expected}"`, ...res.tips]);
      } else if (lang === 'ar') {
        const normUser = normalizeArabic(raw);
        const ok = ex.accepted.some((a) => normalizeArabic(a) === normUser);
        showResult(ok, ok ? [] : [`Jawaban acuan: ${ex.accepted[0]}`]);
      } else {
        const val = ex.useRomajiIme ? romajiToHiragana(raw).replace(/　/g, '') : raw;
        const ok = ex.accepted.some((a) => a.replace(/\s+/g, '') === val.replace(/\s+/g, ''));
        showResult(ok, ok ? [] : [`Jawaban acuan: ${ex.accepted[0]}`]);
      }
    };
    mountEl.querySelector('#ex-submit-text')?.addEventListener('click', submit);
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit();
    });
  } else if (ex.type === 'reorder') {
    const bank = [...ex.words].sort(() => Math.random() - 0.5);
    const chosen = [];
    const renderReorder = () => {
      mountEl.innerHTML = `
        <div class="small muted mb-1">Area Jawaban (ketuk kata untuk mengembalikan):</div>
        <div class="answer-zone ${lang === 'ar' ? 'ar-text' : ''}" id="reorder-ans">
          ${chosen.length ? chosen.map((w, i) => `<button class="word-chip" data-rm="${i}">${esc(w)}</button>`).join('') : '<span class="muted small">Ketuk kata di bawah secara berurutan...</span>'}
        </div>
        <div class="small muted mt-2 mb-1">Pilihan Kata:</div>
        <div class="word-bank" id="reorder-bank">
          ${bank.map((w, i) => `<button class="word-chip" data-add="${i}">${esc(w)}</button>`).join('')}
        </div>
        <div class="mt-2">
          <button class="btn btn-primary" id="reorder-check">Periksa Susunan</button>
        </div>
      `;
      mountEl.querySelectorAll('[data-add]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-add'));
          chosen.push(bank.splice(i, 1)[0]);
          renderReorder();
        });
      });
      mountEl.querySelectorAll('[data-rm]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-rm'));
          bank.push(chosen.splice(i, 1)[0]);
          renderReorder();
        });
      });
      mountEl.querySelector('#reorder-check')?.addEventListener('click', () => {
        const attempt = chosen.join(' ').trim();
        const ok = attempt === ex.answer.trim();
        showResult(ok, ok ? [] : [`Urutan yang benar: "${ex.answer}"`]);
      });
    };
    renderReorder();
  } else if (ex.type === 'match') {
    const lefts = ex.pairs.map((p, i) => ({ idx: i, text: p.left }));
    const rights = ex.pairs.map((p, i) => ({ idx: i, text: p.right })).sort(() => Math.random() - 0.5);
    let selLeft = null;
    const matched = new Set();

    const renderMatch = () => {
      mountEl.innerHTML = `
        <div class="match-grid">
          <div class="match-col">
            ${lefts.map((item) => `
              <button class="match-item ${matched.has(item.idx) ? 'matched' : selLeft === item.idx ? 'selected' : ''}"
                data-left="${item.idx}" ${matched.has(item.idx) ? 'disabled' : ''}>
                <span class="${lang === 'ar' ? 'ar-text' : lang === 'ja' ? 'ja-text' : ''}">${esc(item.text)}</span>
              </button>
            `).join('')}
          </div>
          <div class="match-col">
            ${rights.map((item) => `
              <button class="match-item ${matched.has(item.idx) ? 'matched' : ''}"
                data-right="${item.idx}" ${matched.has(item.idx) ? 'disabled' : ''}>
                ${esc(item.text)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
      mountEl.querySelectorAll('[data-left]').forEach((b) => {
        b.addEventListener('click', () => {
          selLeft = Number(b.getAttribute('data-left'));
          renderMatch();
        });
      });
      mountEl.querySelectorAll('[data-right]').forEach((b) => {
        b.addEventListener('click', () => {
          if (selLeft === null) {
            showToast('Pilih kata di kolom kiri terlebih dulu.');
            return;
          }
          const rIdx = Number(b.getAttribute('data-right'));
          if (rIdx === selLeft) {
            matched.add(rIdx);
            selLeft = null;
            renderMatch();
            if (matched.size === ex.pairs.length) {
              showResult(true);
            }
          } else {
            b.classList.add('wrong');
            setTimeout(() => b.classList.remove('wrong'), 450);
          }
        });
      });
    };
    renderMatch();
  }
}
