const DAY_MS = 24 * 60 * 60 * 1000;

export function createSrsCard({ id, lang, front, reading = '', meaning, example = '', notes = '', tags = [] }) {
  return {
    id,
    lang,
    front,
    reading,
    meaning,
    example,
    notes,
    tags,
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5,
    dueDate: Date.now(),
    lapses: 0,
    lastReviewed: null
  };
}

/**
 * Standard SM-2 algorithm
 * quality: 0 (Again/Lupa), 3 (Hard/Sulit), 4 (Good/Ingat), 5 (Easy/Mudah)
 */
export function computeSm2(card, quality, now = Date.now()) {
  const next = { ...card };
  let reps = next.repetitions || 0;
  let interval = next.interval || 0;
  let ef = next.easeFactor || 2.5;

  if (quality < 3) {
    reps = 0;
    interval = 0;
    next.lapses = (next.lapses || 0) + 1;
    // Re-queue in 10 minutes
    next.dueDate = now + 10 * 60 * 1000;
  } else {
    if (reps === 0) {
      interval = quality === 5 ? 4 : 1;
    } else if (reps === 1) {
      interval = quality === 5 ? 8 : 6;
    } else {
      const mult = quality === 3 ? 0.85 : quality === 5 ? 1.3 : 1.0;
      interval = Math.max(1, Math.round(interval * ef * mult));
    }
    reps += 1;
    ef = ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (ef < 1.3) ef = 1.3;
    next.dueDate = now + interval * DAY_MS;
  }

  next.repetitions = reps;
  next.interval = interval;
  next.easeFactor = Number(ef.toFixed(2));
  next.lastReviewed = now;
  return next;
}

export function previewIntervalLabel(card, quality) {
  if (quality < 3) return '< 10 mnt';
  const simulated = computeSm2(card, quality, 0);
  const days = simulated.interval;
  if (days <= 1) return '1 hari';
  if (days < 30) return `${days} hari`;
  const months = Math.round(days / 30);
  return `${months} bln`;
}

export function getDueCards(srsCards, lang, now = Date.now()) {
  return Object.values(srsCards)
    .filter((c) => c.lang === lang && (c.dueDate || 0) <= now)
    .sort((a, b) => (a.dueDate || 0) - (b.dueDate || 0));
}

export function getLangCards(srsCards, lang) {
  return Object.values(srsCards).filter((c) => c.lang === lang);
}

/**
 * Parse CSV/TSV or JSON lines into SRS cards.
 * CSV columns: front, reading, meaning, example, notes
 */
export function parseCustomDeck(rawText, lang) {
  const trimmed = (rawText || '').trim();
  if (!trimmed) return [];

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    const arr = Array.isArray(parsed) ? parsed : (parsed.cards || []);
    return arr
      .filter((item) => item.front && item.meaning)
      .map((item, idx) =>
        createSrsCard({
          id: item.id || `custom-${lang}-${Date.now()}-${idx}`,
          lang,
          front: String(item.front).trim(),
          reading: String(item.reading || '').trim(),
          meaning: String(item.meaning).trim(),
          example: String(item.example || '').trim(),
          notes: String(item.notes || '').trim(),
          tags: Array.isArray(item.tags) ? item.tags : ['custom']
        })
      );
  }

  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#'));
  const cards = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const delim = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
    const parts = line.split(delim).map((p) => p.trim().replace(/^"|"$/g, ''));
    if (i === 0 && parts[0]?.toLowerCase() === 'front') continue; // Skip header
    if (parts.length < 2) continue;

    // Support 2 columns (front, meaning) or 3+ (front, reading, meaning, example, notes)
    const front = parts[0];
    const reading = parts.length >= 3 ? parts[1] : '';
    const meaning = parts.length >= 3 ? parts[2] : parts[1];
    const example = parts[3] || '';
    const notes = parts[4] || '';
    if (!front || !meaning) continue;

    cards.push(
      createSrsCard({
        id: `custom-${lang}-${Date.now()}-${i}`,
        lang,
        front,
        reading,
        meaning,
        example,
        notes,
        tags: ['custom']
      })
    );
  }
  return cards;
}
