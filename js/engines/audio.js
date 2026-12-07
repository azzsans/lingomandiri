const LANG_BCP47 = {
  en: ['en-US', 'en-GB', 'en'],
  ar: ['ar-SA', 'ar-EG', 'ar'],
  ja: ['ja-JP', 'ja']
};

let cachedVoices = [];

function refreshVoices() {
  if (!('speechSynthesis' in window)) return [];
  cachedVoices = window.speechSynthesis.getVoices() || [];
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
}

export function getAvailableVoicesForLang(lang) {
  const voices = cachedVoices.length ? cachedVoices : refreshVoices();
  const prefs = LANG_BCP47[lang] || [lang];
  return voices.filter((v) =>
    prefs.some((prefix) => v.lang.toLowerCase().startsWith(prefix.toLowerCase()))
  );
}

export function pickBestVoice(lang) {
  const matches = getAvailableVoicesForLang(lang);
  if (!matches.length) return null;
  const prefs = LANG_BCP47[lang] || [lang];
  for (const p of prefs) {
    const exact = matches.find((v) => v.lang.toLowerCase() === p.toLowerCase());
    if (exact) return exact;
  }
  return matches[0];
}

export function speakText(text, lang, rate = 1.0, onEnd = null) {
  if (!('speechSynthesis' in window)) {
    return { ok: false, reason: 'Browser tidak mendukung Web Speech API.' };
  }
  if (!text || !text.trim()) return { ok: false, reason: 'Teks kosong.' };

  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickBestVoice(lang);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = (LANG_BCP47[lang] && LANG_BCP47[lang][0]) || 'en-US';
  }
  utter.rate = Math.max(0.5, Math.min(1.6, Number(rate) || 1.0));

  if (typeof onEnd === 'function') {
    utter.onend = onEnd;
    utter.onerror = onEnd;
  }

  window.speechSynthesis.speak(utter);
  return { ok: true, voiceName: voice ? voice.name : utter.lang };
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function listenOnce(lang, onResult, onError) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    onError?.('Pengenalan suara tidak didukung browser ini (gunakan Chrome di Android/PC).');
    return null;
  }
  const rec = new SR();
  rec.lang = (LANG_BCP47[lang] && LANG_BCP47[lang][0]) || 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  rec.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || '';
    onResult?.(transcript);
  };
  rec.onerror = (event) => {
    onError?.(event.error || 'Gagal mendengarkan suara.');
  };
  rec.start();
  return rec;
}
