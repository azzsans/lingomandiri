import { CURRICULUM } from '../data/curriculum.js';
import { esc, openModal, showToast } from './utils.js';

export function renderRoadmap(container, ctx) {
  const { state, persist, navigate } = ctx;
  const lang = state.activeLang;
  const cur = CURRICULUM[lang];
  const completed = state.completedModules[lang] || [];

  container.innerHTML = `
    <div class="between flex-wrap mb-3">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Roadmap Belajar ${esc(cur.name)}</h2>
        <p class="muted">Ikuti modul secara berurutan dari fondasi nol hingga siap ujian & percakapan nyata.</p>
      </div>
      <span class="tag tag-primary">${completed.length} / ${cur.roadmap.length} Modul Selesai</span>
    </div>

    <div style="display:flex;flex-direction:column;gap:14px;">
      ${cur.roadmap.map((mod, idx) => {
        const isDone = completed.includes(mod.id);
        const isFirstTodo = !isDone && cur.roadmap.findIndex((m) => !completed.includes(m.id)) === idx;
        return `
          <div class="card module-card ${isDone ? 'done' : isFirstTodo ? 'current' : ''}">
            <div class="between flex-wrap">
              <div class="flex-wrap">
                <span class="tag ${isDone ? 'tag-success' : isFirstTodo ? 'tag-primary' : ''}">
                  ${isDone ? '✓ Selesai' : isFirstTodo ? '▶ Fokus Saat Ini' : `Modul ${idx + 1}`}
                </span>
                <span class="tag">${esc(mod.level)}</span>
                <span class="tag">⏱️ ${esc(mod.duration)}</span>
              </div>
            </div>
            <h3 style="font-size:1.1rem;font-weight:800;">${esc(mod.title)}</h3>
            <p class="muted">${esc(mod.summary)}</p>
            <div class="flex-wrap">
              ${(mod.keyPoints || []).map((kp) => `<span class="tag">• ${esc(kp)}</span>`).join('')}
            </div>
            <div class="flex-wrap mt-1">
              <button class="btn btn-primary btn-sm" data-open-mod="${mod.id}">📖 Baca Materi</button>
              <button class="btn btn-outline btn-sm" data-toggle-done="${mod.id}">
                ${isDone ? '↺ Tandai Belum Selesai' : '✓ Tandai Selesai'}
              </button>
              <button class="btn btn-soft btn-sm" data-go-ex="1">🎯 Latihan Soal</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-open-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modId = btn.getAttribute('data-open-mod');
      const mod = cur.roadmap.find((m) => m.id === modId);
      if (!mod) return;
      const html = `
        <div class="flex-wrap mb-2">
          <span class="tag tag-primary">${esc(mod.level)}</span>
          <span class="tag">⏱️ ${esc(mod.duration)}</span>
        </div>
        <p class="muted mb-2">${esc(mod.summary)}</p>
        ${mod.lessons.map((l) => `
          <div class="card-flat mb-2">
            <h4 style="font-weight:800;margin-bottom:6px;color:var(--primary)">${esc(l.heading)}</h4>
            <div style="white-space:pre-line;font-size:0.94rem;">${esc(l.body)}</div>
          </div>
        `).join('')}
        <div class="between mt-3">
          <button class="btn btn-primary" id="modal-mark-done">
            ${completed.includes(mod.id) ? '✓ Sudah Selesai' : '✓ Selesai Pelajari Modul Ini'}
          </button>
        </div>
      `;
      openModal(mod.title, html, (bodyEl) => {
        bodyEl.querySelector('#modal-mark-done')?.addEventListener('click', async () => {
          if (!state.completedModules[lang].includes(mod.id)) {
            state.completedModules[lang].push(mod.id);
            await persist();
            showToast(`Modul "${mod.title}" selesai!`);
          }
          document.getElementById('modal-backdrop')?.classList.add('hidden');
          renderRoadmap(container, ctx);
        });
      });
    });
  });

  container.querySelectorAll('[data-toggle-done]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-toggle-done');
      const arr = state.completedModules[lang];
      const idx = arr.indexOf(id);
      if (idx >= 0) {
        arr.splice(idx, 1);
      } else {
        arr.push(id);
      }
      await persist();
      renderRoadmap(container, ctx);
    });
  });

  container.querySelectorAll('[data-go-ex]').forEach((btn) => {
    btn.addEventListener('click', () => navigate('exercise'));
  });
}
