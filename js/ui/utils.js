import { speakText } from '../engines/audio.js';

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(msg, duration = 2800) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, duration);
}

export function openModal(title, htmlContent, onMount = null) {
  const backdrop = document.getElementById('modal-backdrop');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  if (!backdrop || !titleEl || !bodyEl) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = htmlContent;
  backdrop.classList.remove('hidden');
  onMount?.(bodyEl);
}

export function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  backdrop?.classList.add('hidden');
}

export function bindAudioButtons(rootEl, defaultLang, speechRate = 1.0) {
  rootEl.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = btn.getAttribute('data-speak') || '';
      const lang = btn.getAttribute('data-lang') || defaultLang;
      const res = speakText(text, lang, speechRate);
      if (!res.ok) showToast(res.reason);
    });
  });
}

export function langTextClass(lang, large = false) {
  if (lang === 'ar') return large ? 'ar-text-lg' : 'ar-text';
  if (lang === 'ja') return large ? 'ja-text-lg' : 'ja-text';
  return '';
}
