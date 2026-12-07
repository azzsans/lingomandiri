import { CURRICULUM, LANG_ORDER } from '../data/curriculum.js';
import { getDueCards, getLangCards } from '../engines/srs.js';
import { todayKey } from '../db.js';
import { esc } from './utils.js';

export function renderDashboard(container, ctx) {
  const { state, navigate, setActiveLang } = ctx;
  const lang = state.activeLang;
  const cur = CURRICULUM[lang];
  const due = getDueCards(state.srsCards, lang);
  const totalCards = getLangCards(state.srsCards, lang).length;
  const completedCount = state.completedModules[lang]?.length || 0;
  const totalModules = cur.roadmap.length;
  const roadmapPct = totalModules ? Math.round((completedCount / totalModules) * 100) : 0;

  const today = state.dailyActivity[todayKey()] || { reviews: 0, exercises: 0 };
  const dailyDone = (today.reviews || 0) + (today.exercises || 0);
  const dailyGoal = state.settings.dailyGoal || 20;
  const dailyPct = Math.min(100, Math.round((dailyDone / dailyGoal) * 100));

  const nextModule =
    cur.roadmap.find((m) => !state.completedModules[lang].includes(m.id)) || cur.roadmap[0];

  container.innerHTML = `
    <div class="hero-banner">
      <div class="between flex-wrap">
        <div>
          <span class="tag tag-primary">${cur.flag} ${esc(cur.name)} · ${esc(cur.nativeName)}</span>
          <h2 class="mt-1" style="font-size:1.35rem;font-weight:800;">${esc(cur.tagline)}</h2>
          <p class="muted mt-1">Belajar mandiri terstruktur 15–20 menit/hari tanpa candu streak palsu, gratis selamanya & jalan offline.</p>
        </div>
        <div class="flex-wrap">
          <button class="btn btn-primary" id="dash-go-srs">🧠 Review SRS (${due.length})</button>
          <button class="btn btn-outline" id="dash-go-roadmap">🗺️ Lanjut Modul</button>
        </div>
      </div>
    </div>

    <div class="grid-3 mb-3">
      <div class="card">
        <div class="muted small">Target Harian (Micro-Habit)</div>
        <div class="between mt-1">
          <div class="stat-value">${dailyDone} <span class="muted" style="font-size:0.95rem">/ ${dailyGoal} aksi</span></div>
          <span class="tag ${dailyPct >= 100 ? 'tag-success' : 'tag-primary'}">${dailyPct}%</span>
        </div>
        <div class="progress-track mt-2"><div class="progress-fill" style="width:${dailyPct}%"></div></div>
        <div class="muted small mt-1">${today.reviews} review SRS · ${today.exercises} latihan soal hari ini</div>
      </div>

      <div class="card">
        <div class="muted small">Antrean SRS (${esc(cur.name)})</div>
        <div class="between mt-1">
          <div class="stat-value">${due.length} <span class="muted" style="font-size:0.95rem">jatuh tempo</span></div>
          <span class="tag">${totalCards} total kartu</span>
        </div>
        <p class="muted small mt-2">Algoritma SM-2 menjadwalkan ulang kata tepat sebelum kamu lupa.</p>
      </div>

      <div class="card">
        <div class="muted small">Progres Roadmap (${esc(cur.name)})</div>
        <div class="between mt-1">
          <div class="stat-value">${completedCount} / ${totalModules} <span class="muted" style="font-size:0.95rem">modul</span></div>
          <span class="tag tag-success">${roadmapPct}%</span>
        </div>
        <div class="progress-track mt-2"><div class="progress-fill" style="width:${roadmapPct}%"></div></div>
        <div class="muted small mt-1">Berikutnya: ${esc(nextModule.title)}</div>
      </div>
    </div>

    <h3 class="section-title">⚡ Menu Cepat Belajar Terstruktur</h3>
    <div class="grid-auto mb-3">
      <button class="card-flat" data-nav="scripts" style="text-align:left;cursor:pointer;">
        <div style="font-size:1.4rem">✍️</div>
        <div style="font-weight:800;margin-top:6px">${lang === 'en' ? 'Blueprint IELTS & Speaking' : lang === 'ar' ? 'Hijaiyah, Akar Kata & Ibadah' : 'Kana & Kanji Anti-Lupa'}</div>
        <div class="muted small mt-1">${lang === 'en' ? 'Template esai Band 8+ & timer Speaking Part 2' : lang === 'ar' ? '28 huruf sambung, 6 akar kata, bedah Al-Fatihah' : 'Kanvas tulis goresan & cerita radikal kanji'}</div>
      </button>

      <button class="card-flat" data-nav="exercise" style="text-align:left;cursor:pointer;">
        <div style="font-size:1.4rem">🎯</div>
        <div style="font-weight:800;margin-top:6px">5 Tipe Latihan Interaktif</div>
        <div class="muted small mt-1">Pilihan ganda, isian, urutkan kata, terjemahan & pasangkan + pembahasan otomatis.</div>
      </button>

      <button class="card-flat" data-nav="reading" style="text-align:left;cursor:pointer;">
        <div style="font-size:1.4rem">📖</div>
        <div style="font-weight:800;margin-top:6px">Bacaan Terkurasi + Audio</div>
        <div class="muted small mt-1">Ketuk kata untuk arti, atur bantu baca (Harakat/Furigana), & simpan ke SRS.</div>
      </button>

      <button class="card-flat" data-nav="exam" style="text-align:left;cursor:pointer;">
        <div style="font-size:1.4rem">⏱️</div>
        <div style="font-weight:800;margin-top:6px">Simulasi Ujian Bertimer</div>
        <div class="muted small mt-1">${lang === 'en' ? 'Simulasi IELTS/TOEFL/TOEIC + audio' : lang === 'ar' ? 'Simulasi Arab + Teks Gundul' : 'Simulasi JLPT N5–N4 & JFT-Basic'}</div>
      </button>
    </div>

    <h3 class="section-title">🌍 Ringkasan 3 Bahasa Aktif</h3>
    <div class="grid-3">
      ${LANG_ORDER.map((l) => {
        const d = CURRICULUM[l];
        const done = state.completedModules[l]?.length || 0;
        const tot = d.roadmap.length;
        const lDue = getDueCards(state.srsCards, l).length;
        return `
          <div class="card-flat">
            <div class="between">
              <strong>${d.flag} ${esc(d.name)}</strong>
              <span class="tag">${done}/${tot} modul</span>
            </div>
            <p class="muted small mt-1">${esc(d.tagline)}</p>
            <div class="between mt-2">
              <span class="small muted">Due SRS: <strong>${lDue}</strong></span>
              <button class="btn btn-sm ${l === lang ? 'btn-primary' : 'btn-outline'}" data-switch-lang="${l}">
                ${l === lang ? 'Sedang Aktif' : 'Pilih Bahasa'}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelector('#dash-go-srs')?.addEventListener('click', () => navigate('srs'));
  container.querySelector('#dash-go-roadmap')?.addEventListener('click', () => navigate('roadmap'));
  container.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => navigate(el.getAttribute('data-nav')));
  });
  container.querySelectorAll('[data-switch-lang]').forEach((el) => {
    el.addEventListener('click', () => setActiveLang(el.getAttribute('data-switch-lang')));
  });
}
