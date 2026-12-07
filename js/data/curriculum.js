import { ENGLISH_DATA } from './english.js';
import { ARABIC_DATA } from './arabic.js';
import { JAPANESE_DATA } from './japanese.js';
import { createSrsCard } from '../engines/srs.js';

export const CURRICULUM = {
  en: ENGLISH_DATA,
  ar: ARABIC_DATA,
  ja: JAPANESE_DATA
};

export const LANG_ORDER = ['en', 'ar', 'ja'];

export function seedInitialSrsCards(state) {
  let added = 0;
  for (const lang of LANG_ORDER) {
    const vocabList = CURRICULUM[lang].vocab || [];
    for (const item of vocabList) {
      if (!state.srsCards[item.id]) {
        state.srsCards[item.id] = createSrsCard({
          id: item.id,
          lang,
          front: item.front,
          reading: item.reading || '',
          meaning: item.meaning,
          example: item.example || '',
          notes: item.notes || '',
          tags: ['kurikulum']
        });
        added++;
      }
    }
  }
  return added;
}
