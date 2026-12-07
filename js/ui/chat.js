import { CURRICULUM } from '../data/curriculum.js';
import { createSrsCard } from '../engines/srs.js';
import { isSpeechRecognitionSupported, listenOnce, speakText } from '../engines/audio.js';
import { evaluateWritingWithGemini, sendTutorChat } from '../engines/gemini.js';
import { bindAudioButtons, esc, langTextClass, showToast } from './utils.js';

const SCENARIOS = {
  en: [
    'IELTS Speaking Part 1 & 3 Examiner (Academic Interview)',
    'TOEIC Job Interview & Office Meeting',
    'Daily Conversation at a Coffee Shop / Travel'
  ],
  ar: [
    'Diskusi Akademik & Tanya Jawab Gaya TOAFL (Fusha)',
    'Percakapan Sehari-hari di Kampus & Perpustakaan (Fusha)',
    'Obrolan Santai Dialek Mesir (Amiyah)'
  ],
  ja: [
    'Wawancara Kerja JFT-Basic / Tokutei Ginou (Keigo)',
    'Memesan Makanan & Belanja di Tokyo (JLPT N5–N4)',
    'Obrolan Santai Hobi & Anime dengan Teman Jepang'
  ]
};

let chatTab = 'roleplay';
let autoSpeak = true;
const chatState = {
  en: { scenarioIdx: 0, difficulty: 'Menengah (B1)', interactionId: null, messages: [] },
  ar: { scenarioIdx: 0, difficulty: 'Menengah / Persiapan TOAFL', interactionId: null, messages: [] },
  ja: { scenarioIdx: 0, difficulty: 'Dasar–Menengah (JLPT N5–N4)', interactionId: null, messages: [] }
};

export function renderChat(container, ctx) {
  const { state, persist, navigate } = ctx;
  const lang = state.activeLang;
  const cur = CURRICULUM[lang];
  const hasKey = Boolean((state.settings.geminiApiKey || '').trim());
  const session = chatState[lang];
  const scenarios = SCENARIOS[lang] || [];

  if (!hasKey) {
    container.innerHTML = `
      <div class="mb-2">
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Ngobrol AI Interaktif (Gemini)</h2>
        <p class="muted">Latihan ngobrol langsung, koreksi grammar otomatis, dan penilai esai dengan Gemini AI gratis.</p>
      </div>
      <div class="card">
        <h3 class="section-title">🔑 Aktifkan Tutor Gemini AI (Gratis dengan API Key Sendiri)</h3>
        <p class="muted small mb-2">
          Agar tetap <strong>100% gratis tanpa langganan bulanan</strong>, LingoMandiri memakai sistem <em>Bring Your Own Key</em> dari Google AI Studio (memiliki kuota gratis harian yang luas).
        </p>
        <ol class="small" style="padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          <li>Buka <strong>aistudio.google.com</strong> lalu login dengan akun Google.</li>
          <li>Klik <strong>Get API Key → Create API Key</strong> (gratis).</li>
          <li>Tempelkan API Key tersebut di bawah ini atau di menu Pengaturan.</li>
        </ol>
        <div class="flex-wrap mt-3">
          <input type="password" class="input" id="quick-gemini-key" style="max-width:340px;" placeholder="Tempel AIzaSy... di sini" />
          <button class="btn btn-primary" id="btn-save-quick-key">Simpan & Mulai Ngobrol</button>
          <button class="btn btn-outline" id="btn-go-settings">Buka Pengaturan Lengkap</button>
        </div>
      </div>
    `;
    container.querySelector('#btn-go-settings')?.addEventListener('click', () => navigate('settings'));
    container.querySelector('#btn-save-quick-key')?.addEventListener('click', async () => {
      const k = container.querySelector('#quick-gemini-key')?.value.trim();
      if (!k) {
        showToast('Masukkan Gemini API Key terlebih dulu.');
        return;
      }
      state.settings.geminiApiKey = k;
      await persist();
      showToast('Gemini API Key disimpan!');
      renderChat(container, ctx);
    });
    return;
  }

  container.innerHTML = `
    <div class="between flex-wrap mb-2">
      <div>
        <h2 style="font-size:1.3rem;font-weight:800;">${cur.flag} Tutor AI Interaktif (${esc(state.settings.geminiModel)})</h2>
        <p class="muted">Ngobrol dua arah dengan koreksi tata bahasa otomatis & simpan frasa baru ke SRS.</p>
      </div>
      <div class="flex-wrap">
        <label class="small muted flex" style="cursor:pointer;">
          <input type="checkbox" id="chat-autospeak" ${autoSpeak ? 'checked' : ''} /> Auto-Suara Balasan
        </label>
        <button class="btn btn-outline btn-sm" id="chat-reset-session">🔄 Reset Obrolan</button>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${chatTab === 'roleplay' ? 'active' : ''}" data-ctab="roleplay">💬 Ngobrol Roleplay + Koreksi</button>
      <button class="tab-btn ${chatTab === 'writing' ? 'active' : ''}" data-ctab="writing">📝 Koreksi Esai / Tulisan (IELTS · TOAFL)</button>
    </div>

    ${chatTab === 'roleplay' ? `
      <div class="card-flat mb-2 flex-wrap">
        <div class="flex" style="flex:1;min-width:220px;">
          <span class="small muted">Skenario:</span>
          <select class="select" id="chat-scenario" style="padding:7px 10px;">
            ${scenarios.map((sc, i) => `<option value="${i}" ${session.scenarioIdx === i ? 'selected' : ''}>${esc(sc)}</option>`).join('')}
          </select>
        </div>
        <div class="flex">
          <span class="small muted">Level:</span>
          <select class="select" id="chat-diff" style="width:auto;padding:7px 10px;">
            ${['Pemula (A1 / N5)', 'Menengah (B1 / N4)', 'Ujian (IELTS / TOAFL / JLPT)'].map((d) => `
              <option value="${esc(d)}" ${session.difficulty === d ? 'selected' : ''}>${esc(d)}</option>
            `).join('')}
          </select>
        </div>
      </div>

      <div class="card mb-2">
        <div class="chat-feed" id="chat-feed">
          ${!session.messages.length ? `
            <div class="card-flat muted small" style="text-align:center;">
              Mulai obrolan dengan menyapa AI dalam ${esc(cur.name)} (atau klik tombol <strong>🎙️ Bicara</strong> / <strong>⚡ Sapa AI Duluan</strong>).
              <div class="mt-2">
                <button class="btn btn-soft btn-sm" id="chat-starter-btn">⚡ Minta AI Menyapa Duluan</button>
              </div>
            </div>
          ` : session.messages.map((m, idx) => {
            if (m.role === 'user') {
              return `
                <div class="chat-bubble user">
                  <div class="small muted" style="margin-bottom:2px;">Kamu</div>
                  <div class="${langTextClass(lang)}">${esc(m.text)}</div>
                </div>
              `;
            }
            return `
              <div class="chat-bubble ai">
                <div class="between flex-wrap mb-1">
                  <span class="tag tag-primary">Tutor Gemini</span>
                  <button class="btn btn-outline btn-sm" data-speak="${esc(m.reply)}" data-lang="${lang}">🔊 Dengar</button>
                </div>
                <div class="${langTextClass(lang)}" style="font-weight:700;">${esc(m.reply)}</div>
                ${m.replyReading ? `<div class="small muted mt-1">${esc(m.replyReading)}</div>` : ''}
                ${m.replyTranslation ? `<div class="small mt-1">🇮🇩 ${esc(m.replyTranslation)}</div>` : ''}
                ${m.correction || m.explanation ? `
                  <div class="card-flat mt-2 small" style="background:var(--bg);">
                    ${m.correction ? `<div><strong>✏️ Koreksi:</strong> <span style="color:var(--warn)">${esc(m.correction)}</span></div>` : ''}
                    ${m.explanation ? `<div class="muted mt-1">💡 ${esc(m.explanation)}</div>` : ''}
                  </div>
                ` : ''}
                ${m.usefulPhrase && m.usefulPhrase.front ? `
                  <div class="between flex-wrap mt-2 small">
                    <span>📌 Frasa layak hafal: <strong>${esc(m.usefulPhrase.front)}</strong> (${esc(m.usefulPhrase.meaning || '')})</span>
                    <button class="btn btn-soft btn-sm" data-save-phrase="${idx}">+ Simpan ke SRS</button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex-wrap mt-3">
          <input class="input ${lang === 'ar' ? 'ar-text' : lang === 'ja' ? 'ja-text' : ''}" id="chat-input" style="flex:1;min-width:200px;" placeholder="Ketik pesanmu dalam ${esc(cur.name)}..." />
          <button class="btn btn-outline" id="chat-mic-btn" ${isSpeechRecognitionSupported() ? '' : 'disabled'} title="Bicara dengan mikrofon">🎙️</button>
          <button class="btn btn-primary" id="chat-send-btn">Kirim ➤</button>
        </div>
      </div>
    ` : `
      <div class="card">
        <h3 class="section-title">📝 Evaluasi Esai / Tulisan oleh Gemini AI</h3>
        <p class="muted small mb-2">Tulis paragraf latihan IELTS Writing, terjemahan/Insya' Arab (TOAFL), atau Sakubun Jepang untuk dikoreksi dan dinilai.</p>
        <div class="flex-wrap mb-2">
          <select class="select" id="eval-track" style="width:auto;">
            ${lang === 'en' ? `
              <option value="IELTS Writing Task 2">IELTS Writing Task 2 (Estimasi Band)</option>
              <option value="TOEFL Essay">TOEFL Independent/Academic Writing</option>
              <option value="TOEIC Business Email">TOEIC Business Email</option>
            ` : lang === 'ar' ? `
              <option value="TOAFL Insya’ & Qawaid Nahwu">TOAFL Insya’ & Kaidah Nahwu-Sharaf</option>
              <option value="Kalimat Arab Sehari-hari">Kalimat Arab Sehari-hari (Fusha)</option>
            ` : `
              <option value="JLPT N5-N4 Sakubun">JLPT N5–N4 Sakubun (Karangan Singkat)</option>
              <option value="JFT-Basic Keigo / Email Kerja">JFT-Basic Bahasa Kerja & Keigo</option>
            `}
          </select>
        </div>
        <input class="input mb-2" id="eval-prompt" placeholder="Topik / Soal (opsional, misal: Advantages of remote work)..." />
        <textarea class="textarea ${lang === 'ar' ? 'ar-text' : lang === 'ja' ? 'ja-text' : ''}" id="eval-text" rows="5" placeholder="Tulis paragraf atau jawabanmu di sini..."></textarea>
        <div class="mt-2">
          <button class="btn btn-primary" id="btn-run-eval">✨ Nilai & Koreksi Tulisan</button>
        </div>
        <div id="eval-result" class="mt-3"></div>
      </div>
    `}
  `;

  bindAudioButtons(container, lang, state.settings.speechRate);

  container.querySelectorAll('[data-ctab]').forEach((b) => {
    b.addEventListener('click', () => {
      chatTab = b.getAttribute('data-ctab');
      renderChat(container, ctx);
    });
  });

  container.querySelector('#chat-autospeak')?.addEventListener('change', (e) => {
    autoSpeak = e.target.checked;
  });

  container.querySelector('#chat-reset-session')?.addEventListener('click', () => {
    session.interactionId = null;
    session.messages = [];
    renderChat(container, ctx);
    showToast('Sesi obrolan dimulai ulang.');
  });

  if (chatTab === 'roleplay') {
    container.querySelector('#chat-scenario')?.addEventListener('change', (e) => {
      session.scenarioIdx = Number(e.target.value);
      session.interactionId = null;
    });
    container.querySelector('#chat-diff')?.addEventListener('change', (e) => {
      session.difficulty = e.target.value;
      session.interactionId = null;
    });

    const handleSend = async (customText = null) => {
      const inp = container.querySelector('#chat-input');
      const text = (customText ?? inp?.value ?? '').trim();
      if (!text) return;
      if (inp && !customText) inp.value = '';

      session.messages.push({ role: 'user', text });
      renderChat(container, ctx);

      const sendBtn = container.querySelector('#chat-send-btn');
      if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.textContent = '⏳...';
      }

      try {
        const res = await sendTutorChat({
          apiKey: state.settings.geminiApiKey,
          model: state.settings.geminiModel,
          lang,
          scenario: scenarios[session.scenarioIdx] || scenarios[0],
          difficulty: session.difficulty,
          userMessage: text,
          previousInteractionId: session.interactionId
        });
        session.interactionId = res.interactionId || session.interactionId;
        session.messages.push({ role: 'ai', ...res });
        renderChat(container, ctx);
        const feed = container.querySelector('#chat-feed');
        if (feed) feed.scrollTop = feed.scrollHeight;
        if (autoSpeak && res.reply) {
          speakText(res.reply, lang, state.settings.speechRate);
        }
      } catch (err) {
        showToast(err.message);
        renderChat(container, ctx);
      }
    };

    container.querySelector('#chat-send-btn')?.addEventListener('click', () => handleSend());
    container.querySelector('#chat-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSend();
    });
    container.querySelector('#chat-starter-btn')?.addEventListener('click', () => {
      handleSend('Please start our roleplay conversation with a greeting and one simple opening question.');
    });

    container.querySelector('#chat-mic-btn')?.addEventListener('click', () => {
      showToast(`Silakan bicara dalam ${cur.name}...`);
      listenOnce(
        lang,
        (spoken) => {
          const inp = container.querySelector('#chat-input');
          if (inp) inp.value = spoken;
          handleSend(spoken);
        },
        (err) => showToast(`Info mic: ${err}`)
      );
    });

    container.querySelectorAll('[data-save-phrase]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const m = session.messages[Number(btn.getAttribute('data-save-phrase'))];
        const p = m?.usefulPhrase;
        if (!p?.front) return;
        const id = `ai-phrase-${lang}-${Date.now()}`;
        state.srsCards[id] = createSrsCard({
          id,
          lang,
          front: p.front,
          reading: p.reading || '',
          meaning: p.meaning || '',
          example: m.reply || '',
          notes: 'Disimpan dari Ngobrol AI Gemini',
          tags: ['ngobrol-ai']
        });
        await persist();
        showToast(`"${p.front}" masuk ke antrean SRS!`);
      });
    });
  } else {
    container.querySelector('#btn-run-eval')?.addEventListener('click', async () => {
      const track = container.querySelector('#eval-track').value;
      const prompt = container.querySelector('#eval-prompt').value.trim();
      const userText = container.querySelector('#eval-text').value.trim();
      const outEl = container.querySelector('#eval-result');
      if (!userText) {
        showToast('Tulis teks yang ingin dinilai terlebih dulu.');
        return;
      }
      outEl.innerHTML = '<div class="card-flat muted">⏳ Gemini sedang memeriksa tulisanmu...</div>';
      try {
        const feedback = await evaluateWritingWithGemini({
          apiKey: state.settings.geminiApiKey,
          model: state.settings.geminiModel,
          lang,
          examTrack: track,
          prompt,
          userText
        });
        outEl.innerHTML = `
          <div class="card-flat" style="white-space:pre-wrap;line-height:1.65;">${esc(feedback)}</div>
        `;
      } catch (err) {
        outEl.innerHTML = `<div class="feedback-box bad">${esc(err.message)}</div>`;
      }
    });
  }
}
