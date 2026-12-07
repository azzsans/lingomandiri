import { CURRICULUM } from '../data/curriculum.js';
import { bindAudioButtons, esc, showToast } from './utils.js';

let examSession = null;
let examTimerId = null;

function clearExamTimer() {
  if (examTimerId) {
    clearInterval(examTimerId);
    examTimerId = null;
  }
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getExamsList(cur) {
  if (Array.isArray(cur.exams) && cur.exams.length) return cur.exams;
  return cur.exam ? [cur.exam] : [];
}

function findExamById(cur, examId) {
  const list = getExamsList(cur);
  return list.find((e) => e.id === examId) || list[0];
}

export function renderExam(container, ctx) {
  const { state } = ctx;
  const lang = state.activeLang;
  const cur = CURRICULUM[lang];
  const exams = getExamsList(cur);

  if (examSession && examSession.lang !== lang) {
    clearExamTimer();
    examSession = null;
  }

  // 1. Intro + Track Picker + History
  if (!examSession) {
    const history = (state.examHistory || []).filter((h) => h.lang === lang);
    container.innerHTML = `
      <div class="mb-2">
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Simulasi Ujian Bertimer (Per Jalur & Kesulitan)</h2>
        <p class="muted">Pilih paket simulasi sesuai target sertifikasi atau tingkat kesulitan belajarmu.</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;" class="mb-3">
        ${exams.map((ex) => `
          <div class="card">
            <div class="between flex-wrap">
              <div style="max-width:680px;">
                <div class="flex-wrap">
                  <span class="tag tag-primary">${esc(ex.examTrack || 'Umum')}</span>
                  <span class="tag ${ex.difficulty === 'ujian' ? 'tag-warn' : ''}">Level: ${esc(ex.difficulty || 'dasar')}</span>
                  <span class="tag">⏱️ ${ex.questions.length} Soal · ${Math.round(ex.durationSeconds / 60)} Menit</span>
                </div>
                <h3 class="mt-1" style="font-size:1.15rem;font-weight:800;">${esc(ex.title)}</h3>
                <p class="muted mt-1 small">${esc(ex.description)}</p>
              </div>
              <button class="btn btn-primary" data-start-exam="${esc(ex.id)}">▶ Mulai Simulasi</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <h3 class="section-title">📊 Riwayat Skor Ujian (${esc(cur.name)})</h3>
        ${!history.length ? `
          <p class="muted small">Belum ada riwayat simulasi untuk bahasa ini.</p>
        ` : `
          <div class="table-wrap">
            <table class="clean-table">
              <thead><tr><th>Tanggal</th><th>Paket Ujian</th><th>Skor</th><th>Estimasi Level</th></tr></thead>
              <tbody>
                ${history.slice(0, 12).map((h) => `
                  <tr>
                    <td class="small">${new Date(h.timestamp).toLocaleString('id-ID')}</td>
                    <td class="small">${esc(h.title || '-')}</td>
                    <td><strong>${h.correct}/${h.total} (${h.pct}%)</strong></td>
                    <td><span class="tag tag-primary">${esc(h.estimate)}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exam = findExamById(cur, btn.getAttribute('data-start-exam'));
        if (!exam) return;
        examSession = {
          lang,
          examId: exam.id,
          idx: 0,
          answers: {},
          flags: new Set(),
          secondsLeft: exam.durationSeconds,
          finished: false
        };
        clearExamTimer();
        examTimerId = setInterval(() => {
          if (!examSession || examSession.finished) return;
          examSession.secondsLeft -= 1;
          const clockEl = document.getElementById('exam-clock-display');
          if (clockEl) clockEl.textContent = formatClock(Math.max(0, examSession.secondsLeft));
          if (examSession.secondsLeft <= 0) {
            finishExam(container, ctx);
          }
        }, 1000);
        renderExam(container, ctx);
      });
    });
    return;
  }

  const exam = findExamById(cur, examSession.examId);

  // 2. Results & Review
  if (examSession.finished) {
    const qs = exam.questions;
    let correct = 0;
    qs.forEach((q, i) => {
      if (examSession.answers[i] === q.answer) correct += 1;
    });
    const pct = Math.round((correct / qs.length) * 100);
    const estimate = getEstimateLabel(lang, exam.examTrack, pct);

    container.innerHTML = `
      <div class="card mb-3">
        <div class="between flex-wrap">
          <div>
            <span class="tag tag-success">Simulasi Selesai · ${esc(exam.examTrack || '')}</span>
            <h2 class="mt-1" style="font-size:1.5rem;font-weight:800;">Skor: ${correct} / ${qs.length} (${pct}%)</h2>
            <p class="muted">Estimasi kesiapan: <strong>${esc(estimate)}</strong></p>
          </div>
          <button class="btn btn-primary" id="exam-done-back">← Pilih Paket Ujian Lain</button>
        </div>
      </div>

      <h3 class="section-title">📝 Pembahasan Lengkap per Nomor</h3>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${qs.map((q, i) => {
          const userAns = examSession.answers[i];
          const ok = userAns === q.answer;
          return `
            <div class="card-flat" style="border-left:4px solid ${ok ? 'var(--success)' : 'var(--danger)'}">
              <div class="between flex-wrap mb-1">
                <span class="tag">${i + 1}. ${esc(q.section)}</span>
                <span class="tag ${ok ? 'tag-success' : 'tag-danger'}">${ok ? '✓ Benar' : '✕ Salah'}</span>
              </div>
              <div style="font-weight:700;margin-bottom:6px;">${esc(q.prompt)}</div>
              <div class="small">Jawaban kamu: <strong>${userAns !== undefined ? esc(q.options[userAns]) : '(Kosong)'}</strong></div>
              <div class="small" style="color:var(--success)">Kunci jawaban: <strong>${esc(q.options[q.answer])}</strong></div>
              <div class="small muted mt-1">💡 ${esc(q.explanation)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.querySelector('#exam-done-back')?.addEventListener('click', () => {
      examSession = null;
      renderExam(container, ctx);
    });
    return;
  }

  // 3. Active Question
  const qs = exam.questions;
  const q = qs[examSession.idx];
  const isFlagged = examSession.flags.has(examSession.idx);

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <strong>${esc(exam.title)}</strong>
        <div class="small muted">Soal ${examSession.idx + 1} dari ${qs.length} · ${esc(q.section)}</div>
      </div>
      <div class="flex">
        <div class="exam-timer" id="exam-clock-display">${formatClock(examSession.secondsLeft)}</div>
        <button class="btn btn-danger btn-sm" id="exam-submit-all">Selesai & Nilai</button>
      </div>
    </div>

    <div class="card mb-2">
      <div class="q-palette mb-3">
        ${qs.map((_, i) => `
          <button class="q-dot ${i === examSession.idx ? 'active' : ''} ${examSession.answers[i] !== undefined ? 'answered' : ''} ${examSession.flags.has(i) ? 'flagged' : ''}" data-qidx="${i}">
            ${i + 1}
          </button>
        `).join('')}
      </div>

      ${q.passage ? `
        <div class="card-flat mb-2 ${lang === 'ar' ? 'ar-text' : lang === 'ja' ? 'ja-text' : 'small'}" style="background:var(--bg);">${esc(q.passage)}</div>
      ` : ''}

      ${q.tts ? `
        <div class="mb-2">
          <button class="btn btn-soft btn-sm" data-speak="${esc(q.tts)}" data-lang="${lang}">🔊 Putar Audio Listening</button>
        </div>
      ` : ''}

      <h3 style="font-size:1.08rem;font-weight:700;margin-bottom:12px;">${esc(q.prompt)}</h3>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${q.options.map((opt, oi) => `
          <button class="option-btn ${examSession.answers[examSession.idx] === oi ? 'selected' : ''}" data-eopt="${oi}">
            <span><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</span>
          </button>
        `).join('')}
      </div>

      <div class="between flex-wrap mt-3">
        <div class="flex">
          <button class="btn btn-outline btn-sm" id="exam-prev" ${examSession.idx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
          <button class="btn btn-outline btn-sm" id="exam-flag">${isFlagged ? '🚩 Hapus Tanda' : '🏳️ Tandai Ragu'}</button>
        </div>
        <button class="btn btn-primary btn-sm" id="exam-next">
          ${examSession.idx === qs.length - 1 ? 'Kumpulkan Ujian →' : 'Berikutnya →'}
        </button>
      </div>
    </div>
  `;

  bindAudioButtons(container, lang, state.settings.speechRate);

  container.querySelectorAll('[data-qidx]').forEach((b) => {
    b.addEventListener('click', () => {
      examSession.idx = Number(b.getAttribute('data-qidx'));
      renderExam(container, ctx);
    });
  });

  container.querySelectorAll('[data-eopt]').forEach((b) => {
    b.addEventListener('click', () => {
      examSession.answers[examSession.idx] = Number(b.getAttribute('data-eopt'));
      renderExam(container, ctx);
    });
  });

  container.querySelector('#exam-prev')?.addEventListener('click', () => {
    if (examSession.idx > 0) examSession.idx -= 1;
    renderExam(container, ctx);
  });

  container.querySelector('#exam-flag')?.addEventListener('click', () => {
    if (examSession.flags.has(examSession.idx)) examSession.flags.delete(examSession.idx);
    else examSession.flags.add(examSession.idx);
    renderExam(container, ctx);
  });

  container.querySelector('#exam-next')?.addEventListener('click', () => {
    if (examSession.idx < qs.length - 1) {
      examSession.idx += 1;
      renderExam(container, ctx);
    } else {
      finishExam(container, ctx);
    }
  });

  container.querySelector('#exam-submit-all')?.addEventListener('click', () => finishExam(container, ctx));
}

function getEstimateLabel(lang, track, pct) {
  if (lang === 'en') {
    if (track === 'IELTS') {
      if (pct >= 85) return 'IELTS Band 7.5–8.5';
      if (pct >= 65) return 'IELTS Band 6.5–7.0';
      return 'IELTS Band 5.0–6.0 (Perlu Penguatan)';
    }
    if (track === 'TOEFL') {
      if (pct >= 85) return 'TOEFL ITP 570+ / iBT 95+';
      if (pct >= 65) return 'TOEFL ITP 500–550';
      return 'TOEFL < 480 (Ulangi Structure)';
    }
    if (pct >= 80) return 'TOEIC 785–900+';
    if (pct >= 60) return 'TOEIC 600–750';
    return 'TOEIC Dasar (< 550)';
  }
  if (lang === 'ar') {
    if (track === 'TOAFL') {
      if (pct >= 85) return 'TOAFL Skor 525–600+ (Mutaqaddim)';
      if (pct >= 62) return 'TOAFL Skor 450–510 (Mutawassith)';
      return 'TOAFL < 440 (Perkuat Nahwu & Qira’ah)';
    }
    if (pct >= 80) return 'Dasar Arab Kuat (Siap TOAFL)';
    if (pct >= 55) return 'Dasar A2';
    return 'Fondasi A1';
  }
  if (track && track.includes('N4')) {
    if (pct >= 80) return 'Siap Lulus JLPT N4 / JFT-Basic';
    if (pct >= 55) return 'JLPT N4 Menengah (Perkuat Keigo)';
    return 'Ulangi Bunpou N4';
  }
  if (pct >= 80) return 'Siap Lulus JLPT N5';
  if (pct >= 55) return 'JLPT N5 Cukup';
  return 'Pemula (Ulangi Kana & Partikel)';
}

async function finishExam(container, ctx) {
  clearExamTimer();
  if (!examSession) return;
  examSession.finished = true;
  const cur = CURRICULUM[examSession.lang];
  const exam = findExamById(cur, examSession.examId);
  let correct = 0;
  exam.questions.forEach((q, i) => {
    if (examSession.answers[i] === q.answer) correct += 1;
  });
  const pct = Math.round((correct / exam.questions.length) * 100);
  const estimate = getEstimateLabel(examSession.lang, exam.examTrack, pct);

  ctx.state.examHistory.unshift({
    id: `exh-${Date.now()}`,
    lang: examSession.lang,
    examId: exam.id,
    title: exam.title,
    correct,
    total: exam.questions.length,
    pct,
    estimate,
    timestamp: Date.now()
  });
  await ctx.persist();
  showToast('Ujian selesai dinilai!');
  renderExam(container, ctx);
}
