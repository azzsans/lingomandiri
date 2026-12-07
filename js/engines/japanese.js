const ROMAJI_TO_HIRA = {
  // 4-char & 3-char combinations
  ltsu: 'っ', xtsu: 'っ',
  sha: 'しゃ', shi: 'し', shu: 'しゅ', sho: 'しょ',
  cha: 'ちゃ', chi: 'ち', chu: 'ちゅ', cho: 'ちょ',
  tsu: 'つ',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
  tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  // 2-char kana
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
  za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wi: 'ゐ', we: 'ゑ', wo: 'を',
  nn: 'ん', "n'": 'ん',
  // Vowels & small
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ',
  '-': 'ー'
};

const VOWELS = new Set(['a', 'i', 'u', 'e', 'o']);

export function romajiToHiragana(input) {
  const s = (input || '').toLowerCase();
  let out = '';
  let i = 0;

  while (i < s.length) {
    // Handle double consonant sokuon (e.g., kk -> っk, tt -> っt), except n
    if (
      i + 1 < s.length &&
      s[i] === s[i + 1] &&
      /[a-z]/.test(s[i]) &&
      !VOWELS.has(s[i]) &&
      s[i] !== 'n'
    ) {
      out += 'っ';
      i += 1;
      continue;
    }

    // Check longest match (4, 3, 2, 1)
    let matched = false;
    for (const len of [4, 3, 2, 1]) {
      const chunk = s.slice(i, i + len);
      if (ROMAJI_TO_HIRA[chunk]) {
        out += ROMAJI_TO_HIRA[chunk];
        i += len;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Single 'n' followed by non-vowel/non-y/space -> ん
    if (s[i] === 'n') {
      const next = s[i + 1];
      if (!next || (!VOWELS.has(next) && next !== 'y' && next !== 'n')) {
        out += 'ん';
        i += 1;
        continue;
      }
    }

    out += s[i] === ' ' ? '　' : s[i];
    i += 1;
  }

  return out;
}

export function hiraganaToKatakana(str) {
  return (str || '').replace(/[\u3041-\u3096]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60)
  );
}

export function romajiToKatakana(input) {
  return hiraganaToKatakana(romajiToHiragana(input));
}

export function attachKanjiCanvas(canvasEl) {
  if (!canvasEl) return null;
  const ctx = canvasEl.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvasEl.getBoundingClientRect();
  const size = Math.max(220, Math.round(rect.width || 240));
  canvasEl.width = size * dpr;
  canvasEl.height = size * dpr;
  ctx.scale(dpr, dpr);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#14b8a6';

  const strokes = [];
  let currentStroke = null;

  function getPoint(e) {
    const r = canvasEl.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - r.left, y: clientY - r.top };
  }

  function redraw() {
    ctx.clearRect(0, 0, size, size);
    for (const stroke of strokes) {
      if (stroke.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.stroke();
    }
  }

  function start(e) {
    e.preventDefault();
    const pt = getPoint(e);
    currentStroke = [pt];
    strokes.push(currentStroke);
  }

  function move(e) {
    if (!currentStroke) return;
    e.preventDefault();
    currentStroke.push(getPoint(e));
    redraw();
  }

  function end() {
    currentStroke = null;
  }

  canvasEl.addEventListener('pointerdown', start);
  canvasEl.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);

  return {
    clear() {
      strokes.length = 0;
      redraw();
    },
    undo() {
      strokes.pop();
      redraw();
    },
    strokeCount() {
      return strokes.length;
    }
  };
}
