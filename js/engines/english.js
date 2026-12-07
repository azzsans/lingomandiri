const ARTICLES = new Set(['a', 'an', 'the']);
const BE_VERBS = new Set(['is', 'am', 'are', 'was', 'were', 'be', 'been']);
const PREPS = new Set(['in', 'on', 'at']);

function cleanWords(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Evaluates an English translation/sentence attempt and detects common Indonesian learner traps.
 */
export function analyzeEnglishAttempt(userInput, acceptedAnswers) {
  const userNorm = cleanWords(userInput).join(' ');
  const list = Array.isArray(acceptedAnswers) ? acceptedAnswers : [acceptedAnswers];

  for (const ans of list) {
    if (cleanWords(ans).join(' ') === userNorm) {
      return {
        correct: true,
        tips: [],
        expected: list[0]
      };
    }
  }

  const target = list[0] || '';
  const uWords = cleanWords(userInput);
  const tWords = cleanWords(target);
  const tips = [];

  // Check missing or mismatched articles (a/an/the)
  const targetArticles = tWords.filter((w) => ARTICLES.has(w));
  const userArticles = uWords.filter((w) => ARTICLES.has(w));
  if (targetArticles.length > userArticles.length) {
    tips.push(
      `Jebakan Artikel (a/an/the): Dalam bahasa Indonesia tidak ada kata sandang, tapi di Inggris kata benda tunggal butuh "${targetArticles[0]}".`
    );
  }

  // Check missing to-be (is/am/are/was/were)
  const targetBe = tWords.filter((w) => BE_VERBS.has(w));
  const userBe = uWords.filter((w) => BE_VERBS.has(w));
  if (targetBe.length > userBe.length) {
    tips.push(
      `Jebakan To-Be (is/am/are): Bahasa Indonesia langsung menyambung subjek + kata sifat/benda, sedangkan Inggris wajib memakai "${targetBe[0]}".`
    );
  }

  // Check preposition traps (in/on/at)
  const targetPrep = tWords.filter((w) => PREPS.has(w));
  const userPrep = uWords.filter((w) => PREPS.has(w));
  if (targetPrep.length > 0 && targetPrep.join(',') !== userPrep.join(',')) {
    tips.push(
      `Jebakan Preposisi (in/on/at): Perhatikan penggunaan "${targetPrep.join(', ')}" — ingat: AT untuk titik/jam, ON untuk hari/permukaan, IN untuk bulan/ruang.`
    );
  }

  // Check plural -s or verb -s
  if (uWords.length === tWords.length) {
    for (let i = 0; i < tWords.length; i++) {
      if (tWords[i] !== uWords[i] && tWords[i] === uWords[i] + 's') {
        tips.push(`Perhatikan akhiran "-s" pada "${tWords[i]}" (jamak atau orang ketiga tunggal he/she/it).`);
        break;
      }
    }
  }

  if (tips.length === 0) {
    tips.push('Periksa kembali urutan kata, tenses (V1/V2/V3), atau pilihan kosakata.');
  }

  return {
    correct: false,
    tips,
    expected: target
  };
}
