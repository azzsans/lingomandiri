const HARAKAT_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function stripHarakat(text) {
  return (text || '').replace(HARAKAT_REGEX, '');
}

export function normalizeArabic(text) {
  return stripHarakat(text)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatArabicDisplay(text, showHarakat = true) {
  return showHarakat ? (text || '') : stripHarakat(text || '');
}
