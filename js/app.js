import { loadState, saveState } from './db.js';
import { CURRICULUM, LANG_ORDER, seedInitialSrsCards } from './data/curriculum.js';
import { getDueCards } from './engines/srs.js';
import { syncWithGithubGist } from './sync.js';
import { renderDashboard } from './ui/dashboard.js';
import { renderRoadmap } from './ui/roadmap.js';
import { renderScripts } from './ui/scripts.js';
import { renderExercise } from './ui/exercise.js';
import { renderSrsView } from './ui/srsView.js';
import { renderReading } from './ui/reading.js';
import { renderExam } from './ui/exam.js';
import { renderSettings } from './ui/settings.js';
import { closeModal, showToast } from './ui/utils.js';

const NAV_ITEMS = [
  { id: 'dashboard', icon: '🏠', label: 'Beranda', mobile: true },
  { id: 'roadmap', icon: '🗺️', label: 'Roadmap', mobile: true },
  { id: 'scripts', icon: '✍️', label: 'Aksara & Kit', mobile: true },
  { id: 'exercise', icon: '🎯', label: 'Latihan', mobile: true },
  { id: 'srs', icon: '🧠', label: 'SRS (Anki)', mobile: true },
  { id: 'reading', icon: '📖', label: 'Bacaan', mobile: true },
  { id: 'exam', icon: '⏱️', label: 'Ujian', mobile: true },
  { id: 'settings', icon: '⚙️', label: 'Pengaturan', mobile: false }
];

let state = null;
let currentRoute = 'dashboard';
let deferredInstallPrompt = null;

async function persist() {
  await saveState(state);
  renderShell();
}

async function replaceState(newState) {
  state = newState;
  await saveState(state);
  applyTheme();
  renderShell();
  renderCurrentView();
}

function setActiveLang(lang) {
  if (!CURRICULUM[lang]) return;
  state.activeLang = lang;
  persist();
  renderCurrentView();
}

function navigate(route) {
  currentRoute = route;
  window.location.hash = route;
  renderShell();
  renderCurrentView();
  document.getElementById('app-content')?.focus();
}

function applyTheme() {
  const theme = state.theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) btn.textContent = theme === 'light' ? '☀️' : '🌙';
}

function renderLangSwitchers() {
  const html = LANG_ORDER.map((l) => {
    const c = CURRICULUM[l];
    const active = state.activeLang === l;
    return `<button class="lang-pill ${active ? 'active' : ''}" data-lang-pick="${l}" type="button">${c.flag} ${l.toUpperCase()}</button>`;
  }).join('');

  for (const id of ['sidebar-lang-switcher', 'topbar-lang-switcher']) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.innerHTML = html;
    el.querySelectorAll('[data-lang-pick]').forEach((b) => {
      b.addEventListener('click', () => setActiveLang(b.getAttribute('data-lang-pick')));
    });
  }
}

function renderShell() {
  renderLangSwitchers();
  const dueCount = getDueCards(state.srsCards, state.activeLang).length;

  const sideNav = document.getElementById('side-nav');
  if (sideNav) {
    sideNav.innerHTML = NAV_ITEMS.map((item) => `
      <button class="nav-item ${currentRoute === item.id ? 'active' : ''}" data-route="${item.id}" type="button">
        <span>${item.icon}</span>
        <span>${item.label}</span>
        ${item.id === 'srs' && dueCount > 0 ? `<span class="nav-badge">${dueCount}</span>` : ''}
      </button>
    `).join('');
    sideNav.querySelectorAll('[data-route]').forEach((b) => {
      b.addEventListener('click', () => navigate(b.getAttribute('data-route')));
    });
  }

  const bottomNav = document.getElementById('bottom-nav');
  if (bottomNav) {
    bottomNav.innerHTML = NAV_ITEMS.filter((i) => i.mobile).map((item) => `
      <button class="bottom-nav-item ${currentRoute === item.id ? 'active' : ''}" data-route="${item.id}" type="button">
        <span class="b-icon">${item.icon}</span>
        <span>${item.label.split(' ')[0]}</span>
        ${item.id === 'srs' && dueCount > 0 ? `<span class="bottom-badge">${dueCount}</span>` : ''}
      </button>
    `).join('');
    bottomNav.querySelectorAll('[data-route]').forEach((b) => {
      b.addEventListener('click', () => navigate(b.getAttribute('data-route')));
    });
  }

  const pageTitle = document.getElementById('page-title');
  const activeNav = NAV_ITEMS.find((i) => i.id === currentRoute);
  if (pageTitle && activeNav) {
    pageTitle.textContent = `${activeNav.icon} ${activeNav.label}`;
  }
}

function renderCurrentView() {
  const container = document.getElementById('app-content');
  if (!container) return;

  const ctx = {
    get state() { return state; },
    persist,
    replaceState,
    navigate,
    setActiveLang
  };

  switch (currentRoute) {
    case 'roadmap':
      renderRoadmap(container, ctx);
      break;
    case 'scripts':
      renderScripts(container, ctx);
      break;
    case 'exercise':
      renderExercise(container, ctx);
      break;
    case 'srs':
      renderSrsView(container, ctx);
      break;
    case 'reading':
      renderReading(container, ctx);
      break;
    case 'exam':
      renderExam(container, ctx);
      break;
    case 'settings':
      renderSettings(container, ctx);
      break;
    case 'dashboard':
    default:
      renderDashboard(container, ctx);
      break;
  }
}

function updateNetworkBadge() {
  const el = document.getElementById('network-status');
  if (!el) return;
  if (navigator.onLine) {
    el.textContent = '● Online · Cache Offline Siap';
    el.style.color = 'var(--success)';
  } else {
    el.textContent = '● Mode Offline Aktif';
    el.style.color = 'var(--warn)';
  }
}

async function boot() {
  state = await loadState();
  const seeded = seedInitialSrsCards(state);
  if (seeded > 0) {
    await saveState(state);
  }

  const hash = window.location.hash.replace('#', '');
  if (NAV_ITEMS.some((n) => n.id === hash)) {
    currentRoute = hash;
  }

  applyTheme();
  renderShell();
  renderCurrentView();
  updateNetworkBadge();

  window.addEventListener('online', updateNetworkBadge);
  window.addEventListener('offline', updateNetworkBadge);

  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });

  document.getElementById('btn-theme-toggle')?.addEventListener('click', async () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    await persist();
  });

  document.getElementById('btn-settings-quick')?.addEventListener('click', () => navigate('settings'));

  document.getElementById('btn-sync-quick')?.addEventListener('click', async () => {
    if (state.settings.githubToken) {
      try {
        showToast('Sinkronisasi GitHub Gist...');
        const synced = await syncWithGithubGist(state);
        await replaceState(synced);
        showToast('Sinkronisasi selesai!');
      } catch (err) {
        showToast(err.message);
      }
    } else {
      navigate('settings');
      showToast('Gunakan Export/Import JSON atau atur GitHub Gist di sini.');
    }
  });

  // PWA Service Worker & Install Prompt
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const installBtn = document.getElementById('btn-install-pwa');
    installBtn?.classList.remove('hidden');
    installBtn?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.classList.add('hidden');
    }, { once: true });
  });
}

boot();
