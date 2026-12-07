const INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';

function extractInteractionText(data) {
  if (!data) return '';
  if (typeof data.output_text === 'string' && data.output_text) {
    return data.output_text;
  }
  const steps = Array.isArray(data.steps) ? data.steps : Array.isArray(data.outputs) ? data.outputs : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === 'model_output' || Array.isArray(step?.content)) {
      const parts = Array.isArray(step.content) ? step.content : [];
      const texts = parts
        .filter((p) => p?.type === 'text' && typeof p.text === 'string')
        .map((p) => p.text);
      if (texts.length) return texts.join('');
    }
    if (typeof step?.text === 'string' && step.text) {
      return step.text;
    }
  }
  return '';
}

function parseJsonLoose(text) {
  const cleaned = (text || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

async function callInteractions({ apiKey, model = 'gemini-4-hydrogen', input, systemInstruction, previousInteractionId, maxOutputTokens = 900 }) {
  const key = (apiKey || '').trim();
  if (!key) {
    throw new Error('Gemini API Key belum diisi di Pengaturan.');
  }

  const body = {
    model,
    input,
    generation_config: {
      max_output_tokens: maxOutputTokens
    }
  };
  if (systemInstruction) body.system_instruction = systemInstruction;
  if (previousInteractionId) body.previous_interaction_id = previousInteractionId;

  const res = await fetch(INTERACTIONS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': key
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    let detail = '';
    try {
      const errJson = await res.json();
      detail = errJson?.error?.message || JSON.stringify(errJson);
    } catch {
      detail = await res.text();
    }
    throw new Error(`Gemini API Error (${res.status}): ${detail || 'Periksa API Key atau kuota.'}`);
  }

  const data = await res.json();
  return {
    id: data.id || null,
    text: extractInteractionText(data),
    raw: data
  };
}

export async function testGeminiConnection({ apiKey, model }) {
  const res = await callInteractions({
    apiKey,
    model,
    input: 'Balas singkat tepat satu kata: "Siap!"',
    maxOutputTokens: 30
  });
  return res.text || 'Terhubung!';
}

const LANG_DESC = {
  en: 'Bahasa Inggris (English)',
  ar: 'Bahasa Arab (Arabic Fusha/TOAFL atau sesuai skenario)',
  ja: 'Bahasa Jepang (Japanese, gunakan kana/kanji wajar sesuai level)'
};

export async function sendTutorChat({ apiKey, model, lang, scenario, difficulty, userMessage, previousInteractionId }) {
  const systemInstruction = `Kamu adalah tutor bahasa interaktif pribadi untuk pelajar Indonesia.
Bahasa target: ${LANG_DESC[lang] || lang}.
Level kesulitan: ${difficulty}.
Skenario roleplay: ${scenario}.

Tugasmu pada setiap giliran:
1. Balas percakapan pengguna dalam bahasa target secara natural sesuai skenario & level, lalu ajukan 1 pertanyaan lanjutan agar percakapan terus hidup.
2. Evaluasi pesan terakhir pengguna (jika ada kesalahan grammar, partikel, i'rab/gender, atau pilihan kata khas orang Indonesia), jelaskan dengan ramah dalam Bahasa Indonesia. Jika sudah benar, beri pujian singkat.
3. Berikan 1 frasa/kosakata kunci dari balasanmu yang layak dihafal ke SRS.

WAJIB balas HANYA dalam format JSON valid (tanpa teks tambahan di luar JSON):
{
  "reply": "Balasan dalam bahasa target",
  "replyReading": "Cara baca/romaji/transliterasi Latin jika bahasa Arab atau Jepang, kosongkan jika Inggris",
  "replyTranslation": "Terjemahan balasanmu dalam Bahasa Indonesia",
  "correction": "Koreksi kalimat pengguna jika ada yang perlu diperbaiki, atau kosong string jika sudah tepat",
  "explanation": "Penjelasan singkat dalam Bahasa Indonesia",
  "usefulPhrase": {
    "front": "kata/frasa kunci dari balasanmu",
    "reading": "cara baca",
    "meaning": "arti Bahasa Indonesia"
  }
}`;

  const res = await callInteractions({
    apiKey,
    model,
    input: userMessage,
    systemInstruction,
    previousInteractionId,
    maxOutputTokens: 900
  });

  try {
    const parsed = parseJsonLoose(res.text);
    return {
      interactionId: res.id,
      reply: parsed.reply || res.text,
      replyReading: parsed.replyReading || '',
      replyTranslation: parsed.replyTranslation || '',
      correction: parsed.correction || '',
      explanation: parsed.explanation || '',
      usefulPhrase: parsed.usefulPhrase || null
    };
  } catch {
    return {
      interactionId: res.id,
      reply: res.text,
      replyReading: '',
      replyTranslation: '',
      correction: '',
      explanation: '',
      usefulPhrase: null
    };
  }
}

export async function evaluateWritingWithGemini({ apiKey, model, lang, examTrack, prompt, userText }) {
  const systemInstruction = `Kamu adalah penguji resmi dan tutor untuk pelajar Indonesia.
Bahasa: ${LANG_DESC[lang] || lang}.
Fokus Ujian / Jalur: ${examTrack}.
Tugas: Nilai tulisan pengguna secara objektif, berikan estimasi skor/band/level, bedah kesalahan tata bahasa/kosakata khas orang Indonesia dalam Bahasa Indonesia, dan berikan versi perbaikan tulisan yang lebih tinggi nilainya.`;

  const res = await callInteractions({
    apiKey,
    model,
    input: `Topik/Soal:\n${prompt || '(Tulisan bebas)'}\n\nJawaban Pengguna:\n${userText}`,
    systemInstruction,
    maxOutputTokens: 1200
  });

  return res.text;
}

export async function generateExercisesWithGemini({ apiKey, model, lang, difficulty, examTrack, count = 3 }) {
  const systemInstruction = `Kamu adalah pembuat bank soal profesional untuk pelajar Indonesia.
Bahasa target: ${LANG_DESC[lang] || lang}.
Tingkat kesulitan: ${difficulty}.
Jalur ujian: ${examTrack}.

Buat tepat ${count} soal pilihan ganda ("mcq") berkualitas tinggi sesuai jalur ujian tersebut (misal jika TOAFL: fokus Nahwu/I'rab, Sharaf, atau Qira'ah gundul; jika IELTS/TOEFL: Structure/Academic Vocab; jika JLPT: Kanji/Partikel/Bunpou).
WAJIB balas HANYA berupa JSON array valid tanpa markdown di luar JSON, dengan skema tiap objek:
[
  {
    "topic": "nama topik singkat",
    "prompt": "pertanyaan soal (boleh campur instruksi Indonesia + kalimat target)",
    "options": ["opsi A", "opsi B", "opsi C", "opsi D"],
    "answer": 0,
    "explanation": "pembahasan jelas dalam Bahasa Indonesia"
  }
]`;

  const res = await callInteractions({
    apiKey,
    model,
    input: `Buatkan ${count} soal ${examTrack} level ${difficulty} untuk ${LANG_DESC[lang]}.`,
    systemInstruction,
    maxOutputTokens: 1400
  });

  const parsed = parseJsonLoose(res.text);
  if (!Array.isArray(parsed)) {
    throw new Error('Respons Gemini bukan daftar soal yang valid.');
  }

  return parsed
    .filter((q) => q.prompt && Array.isArray(q.options) && q.options.length >= 2 && Number.isInteger(q.answer))
    .map((q, idx) => ({
      id: `ai-${lang}-${Date.now()}-${idx}`,
      type: 'mcq',
      difficulty,
      examTrack,
      topic: `${q.topic || examTrack} (AI)`,
      prompt: String(q.prompt),
      options: q.options.map(String),
      answer: q.answer,
      explanation: String(q.explanation || 'Dibuat oleh Gemini AI Tutor.')
    }));
}
