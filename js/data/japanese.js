export const JAPANESE_DATA = {
  id: 'ja',
  name: 'Bahasa Jepang',
  nativeName: '日本語',
  flag: '🇯🇵',
  tagline: 'Hiragana/Katakana Starter · Kanji Anti-Lupa (Radikal & Goresan) · JLPT & JFT-Basic',
  roadmap: [
    {
      id: 'ja-m1',
      level: 'Writing Starter (2–3 Hari)',
      title: 'Hiragana & Katakana Mastery',
      summary: 'Fondasi wajib sebelum masuk materi JLPT agar tidak tergantung romaji. Dilengkapi bunyi dakuten (゛), handakuten (゜), dan sokuon (っ).',
      duration: '15–20 mnt',
      lessons: [
        {
          heading: '1. Kapan Pakai Hiragana vs Katakana?',
          body: '• Hiragana (あいうえお): kata asli Jepang, partikel (は・を・に), dan akhiran tata bahasa kata kerja.\n• Katakana (アイウエオ): kata serapan asing (コーヒー koohii = kopi, スマホ sumaho = smartphone), nama negara/orang asing, dan penekanan suara.\n• Kanji (日本): mewakili makna inti kata benda/kerja/sifat agar teks lebih cepat dibaca.'
        },
        {
          heading: '2. Aturan Bunyi Penting',
          body: '• Dakuten (゛) mengubah bunyi: k→g (か ka → が ga), s→z (さ sa → ざ za), t→d, h→b.\n• Handakuten (゜) pada baris H: h→p (は ha → ぱ pa).\n• Tsu kecil (っ) menggandakan konsonan berikutnya: きって (kitte = perangko).\n• Partikel は dibaca "wa", を dibaca "o", へ dibaca "e".'
        }
      ],
      keyPoints: ['Hiragana = kata asli & partikel', 'Katakana = kata serapan asing', 'っ menggandakan konsonan']
    },
    {
      id: 'ja-m2',
      level: 'JLPT N5',
      title: 'Struktur Kalimat SOV & Partikel Inti',
      summary: 'Bahasa Jepang memakai urutan Subjek–Objek–Predikat (kata kerja selalu di paling belakang!) dan ditandai oleh partikel.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. Pola Dasar: Topik は Predikat です',
          body: 'Contoh: わたしは がくせい です。(Watashi wa gakusei desu = Saya adalah pelajar.)\nNegatif sopan: じゃありません / ではありません (bukan).\nKalimat tanya: cukup tambah か (ka) di akhir kalimat!'
        },
        {
          heading: '2. 5 Partikel Paling Sering Keluar',
          body: '• は (wa): penanda topik pembicaraan.\n• が (ga): penanda subjek spesifik / kata sifat (すきです suka, あります ada).\n• を (o): penanda objek langsung kata kerja (すしを たべます makan sushi).\n• に (ni): waktu spesifik (7時に jam 7), tujuan arah, atau lokasi keberadaan benda.\n• で (de): tempat melakukan aksi (うちで べんきょうします belajar di rumah) atau alat (バスで naik bus).'
        }
      ],
      keyPoints: ['Kata kerja selalu di akhir kalimat', 'に = lokasi ada / waktu | で = tempat aksi', 'Tambah か di akhir untuk bertanya']
    },
    {
      id: 'ja-m3',
      level: 'JLPT N5',
      title: 'Kata Kerja Bentuk ます & Bentuk て (Te-Form)',
      summary: 'Menguasai konjugasi kata kerja sopan (kini, lampau, negatif) serta Te-form untuk meminta tolong (〜てください) dan menyambung aksi.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. 4 Bentuk Sopan Wajib (ます)',
          body: 'Contoh たべます (tabemasu = makan):\n• Kini/Akan: たべます (makan)\n• Negatif: たべません (tidak makan)\n• Lampau: たべました (sudah makan)\n• Negatif Lampau: たべませんでした (tidak makan tadi)'
        },
        {
          heading: '2. Fungsi Ajaib Bentuk て (Te-Form)',
          body: '• Meminta tolong sopan: 〜てください (kudasai) → みてください (Tolong lihat).\n• Sedang berlangsung: 〜ています (te imasu) → べんきょうしています (Sedang belajar).\n• Boleh / Izin: 〜てもいいですか → しゃしんを とってもいいですか (Boleh foto?).'
        }
      ],
      keyPoints: ['ません = tidak | ました = sudah', '〜てください = tolong lakukan', '〜ています = sedang berlangsung']
    },
    {
      id: 'ja-m4',
      level: 'Anti-Lupa System',
      title: 'Kanji Anti-Lupa: Radikal, Cerita & Urutan Goresan',
      summary: 'Jangan menghafal kanji sebagai gambar acak! Pecah kanji menjadi radikal penyusunnya dan latih urutan goresan yang benar.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. 3 Aturan Emas Urutan Goresan (Kakijun)',
          body: '1) Dari ATAS ke BAWAH (contoh: 三 ditulis garis atas → tengah → bawah).\n2) Dari KIRI ke KANAN (contoh: 川 ditulis kiri → tengah → kanan).\n3) Garis HORIZONTAL lebih dulu sebelum VERTIKAL yang memotongnya (contoh: 十 ditulis 一 dulu baru │).'
        },
        {
          heading: '2. Teknik Radikal + Cerita (Contoh: 休 = Istirahat)',
          body: 'Kanji 休 (yasumu = istirahat) terdiri dari 2 radikal: 亻 (orang) + 木 (pohon).\nCerita: "ORANG bersandar di bawah POHON untuk ISTIRAHAT." Sekali paham ceritanya, kanji menempel permanen!'
        }
      ],
      keyPoints: ['Atas → Bawah, Kiri → Kanan', 'Horizontal dulu baru Vertikal', 'Gabungkan radikal menjadi cerita']
    },
    {
      id: 'ja-m5',
      level: 'JLPT N4',
      title: 'Kata Sifat (い / な), Bentuk Kamus & Niat (〜たい)',
      summary: 'Naik dari N5 ke N4 dengan pembeda dua jenis kata sifat Jepang, ekspresi keinginan, dan bentuk kasual.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. Kata Sifat-い vs Kata Sifat-な',
          body: '• Sifat-い (berakhiran い): たかい (mahal/tinggi). Negatifnya い berubah jadi くない → たかくない (tidak mahal).\n• Sifat-な: しずか (tenang), げんき (sehat). Saat menerangkan kata benda wajib sisip な → しずかな まち (kota yang tenang). Negatif: しずかじゃありません.'
        },
        {
          heading: '2. Menyatakan Keinginan (〜たいです)',
          body: 'Ganti ます menjadi たいです:\n• いきます (pergi) → いきたいです (ingin pergi)\n• にほんへ いきたいです (Saya ingin pergi ke Jepang).'
        }
      ],
      keyPoints: ['Sifat-い negatif → くない', 'Sifat-な + kata benda → sisip な', 'Akar ます + たい = ingin']
    },
    {
      id: 'ja-m6',
      level: 'JFT-Basic & Karir',
      title: 'JFT-Basic (Tokutei Ginou) & Keigo Dasar Kerja',
      summary: 'Persiapan bahasa kerja di Jepang (visa Tokutei Ginou) dan ungkapan sopan/Keigo wajib di tempat kerja.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. Ungkapan Kerja Harian (Horenso)',
          body: '• おはようございます (Selamat pagi - selalu dipakai saat baru masuk kerja meski siang)\n• おつかれさまです (Terima kasih atas kerja kerasnya - salam saat berpapasan/pulang)\n• おさきに しつれいします (Permisi saya pulang duluan)\n• かしこまりました (Baik, saya mengerti dengan hormat — pengganti wakarimashita kepada atasan/tamu).'
        },
        {
          heading: '2. Bentuk Hormat (Sonkeigo & Kenjougo Dasar)',
          body: '• みる (lihat) → ごらんになる (hormat) / はいけんする (merendah)\n• いく・くる (pergi/datang) → いらっしゃる (hormat) / まいる (merendah)'
        }
      ],
      keyPoints: ['おつかれさまです wajib di kantor', 'かしこまりました = baik, dimengerti (sopan)', 'Horenso = lapor, kontak, konsultasi']
    }
  ],
  hiragana: [
    { kana: 'あ', romaji: 'a' }, { kana: 'い', romaji: 'i' }, { kana: 'う', romaji: 'u' }, { kana: 'え', romaji: 'e' }, { kana: 'お', romaji: 'o' },
    { kana: 'か', romaji: 'ka' }, { kana: 'き', romaji: 'ki' }, { kana: 'く', romaji: 'ku' }, { kana: 'け', romaji: 'ke' }, { kana: 'こ', romaji: 'ko' },
    { kana: 'さ', romaji: 'sa' }, { kana: 'し', romaji: 'shi' }, { kana: 'す', romaji: 'su' }, { kana: 'せ', romaji: 'se' }, { kana: 'そ', romaji: 'so' },
    { kana: 'た', romaji: 'ta' }, { kana: 'ち', romaji: 'chi' }, { kana: 'つ', romaji: 'tsu' }, { kana: 'て', romaji: 'te' }, { kana: 'と', romaji: 'to' },
    { kana: 'な', romaji: 'na' }, { kana: 'に', romaji: 'ni' }, { kana: 'ぬ', romaji: 'nu' }, { kana: 'ね', romaji: 'ne' }, { kana: 'の', romaji: 'no' },
    { kana: 'は', romaji: 'ha' }, { kana: 'ひ', romaji: 'hi' }, { kana: 'ふ', romaji: 'fu' }, { kana: 'へ', romaji: 'he' }, { kana: 'ほ', romaji: 'ho' },
    { kana: 'ま', romaji: 'ma' }, { kana: 'み', romaji: 'mi' }, { kana: 'む', romaji: 'mu' }, { kana: 'め', romaji: 'me' }, { kana: 'も', romaji: 'mo' },
    { kana: 'や', romaji: 'ya' }, { kana: 'ゆ', romaji: 'yu' }, { kana: 'よ', romaji: 'yo' },
    { kana: 'ら', romaji: 'ra' }, { kana: 'り', romaji: 'ri' }, { kana: 'る', romaji: 'ru' }, { kana: 'れ', romaji: 're' }, { kana: 'ろ', romaji: 'ro' },
    { kana: 'わ', romaji: 'wa' }, { kana: 'を', romaji: 'wo' }, { kana: 'ん', romaji: 'n' }
  ],
  katakana: [
    { kana: 'ア', romaji: 'a' }, { kana: 'イ', romaji: 'i' }, { kana: 'ウ', romaji: 'u' }, { kana: 'エ', romaji: 'e' }, { kana: 'オ', romaji: 'o' },
    { kana: 'カ', romaji: 'ka' }, { kana: 'キ', romaji: 'ki' }, { kana: 'ク', romaji: 'ku' }, { kana: 'ケ', romaji: 'ke' }, { kana: 'コ', romaji: 'ko' },
    { kana: 'サ', romaji: 'sa' }, { kana: 'シ', romaji: 'shi' }, { kana: 'ス', romaji: 'su' }, { kana: 'セ', romaji: 'se' }, { kana: 'ソ', romaji: 'so' },
    { kana: 'タ', romaji: 'ta' }, { kana: 'チ', romaji: 'chi' }, { kana: 'ツ', romaji: 'tsu' }, { kana: 'テ', romaji: 'te' }, { kana: 'ト', romaji: 'to' },
    { kana: 'ナ', romaji: 'na' }, { kana: 'ニ', romaji: 'ni' }, { kana: 'ヌ', romaji: 'nu' }, { kana: 'ネ', romaji: 'ne' }, { kana: 'ノ', romaji: 'no' },
    { kana: 'ハ', romaji: 'ha' }, { kana: 'ヒ', romaji: 'hi' }, { kana: 'フ', romaji: 'fu' }, { kana: 'ヘ', romaji: 'he' }, { kana: 'ホ', romaji: 'ho' },
    { kana: 'マ', romaji: 'ma' }, { kana: 'ミ', romaji: 'mi' }, { kana: 'ム', romaji: 'mu' }, { kana: 'メ', romaji: 'me' }, { kana: 'モ', romaji: 'mo' },
    { kana: 'ヤ', romaji: 'ya' }, { kana: 'ユ', romaji: 'yu' }, { kana: 'ヨ', romaji: 'yo' },
    { kana: 'ラ', romaji: 'ra' }, { kana: 'リ', romaji: 'ri' }, { kana: 'ル', romaji: 'ru' }, { kana: 'レ', romaji: 're' }, { kana: 'ロ', romaji: 'ro' },
    { kana: 'ワ', romaji: 'wa' }, { kana: 'ヲ', romaji: 'wo' }, { kana: 'ン', romaji: 'n' }
  ],
  kanji: [
    {
      char: '日', level: 'N5', strokes: 4, radicals: '日 (matahari)',
      onyomi: 'ニチ・ジツ', kunyomi: 'ひ・か', meaning: 'matahari / hari',
      strokeGuide: '1) Garis kiri turun  2) Atas-kanan belok turun  3) Garis tengah  4) Tutup bawah.',
      mnemonic: 'Bentuk asli matahari bulat, lalu distandarkan menjadi kotak bercahaya di tengah.',
      jukugo: ['日本 (にほん / Nihon = Jepang)', '毎日 (まいにち / mainichi = setiap hari)']
    },
    {
      char: '本', level: 'N5', strokes: 5, radicals: '木 (pohon) + 一 (akar)',
      onyomi: 'ホン', kunyomi: 'もと', meaning: 'buku / asal / dasar',
      strokeGuide: '1) Horizontal atas  2) Vertikal tengah  3) Kiri miring  4) Kanan miring  5) Garis potong bawah.',
      mnemonic: 'Pohon (木) yang diberi garis di bagian akarnya → asal mula / buku (kertas dari pohon).',
      jukugo: ['日本 (にほん = Jepang)', '本屋 (ほんや = toko buku)']
    },
    {
      char: '人', level: 'N5', strokes: 2, radicals: '人 (orang)',
      onyomi: 'ジン・ニン', kunyomi: 'ひと', meaning: 'orang / manusia',
      strokeGuide: '1) Sapuan kiri melengkung ke bawah  2) Dari tengah menyangga ke kanan bawah.',
      mnemonic: 'Dua kaki manusia yang sedang berjalan saling menopang.',
      jukugo: ['日本人 (にほんじん = orang Jepang)', '三人 (さんにん = 3 orang)']
    },
    {
      char: '休', level: 'N5', strokes: 6, radicals: '亻 (orang) + 木 (pohon)',
      onyomi: 'キュウ', kunyomi: 'やす.む', meaning: 'istirahat / libur',
      strokeGuide: 'Tulis radikal orang (亻: 2 goresan) di kiri, lalu pohon (木: 4 goresan) di kanan.',
      mnemonic: 'Orang (亻) yang duduk bersandar di bawah pohon (木) sedang beristirahat.',
      jukugo: ['休み (やすみ = libur/istirahat)', '休日 (きゅうじつ = hari libur)']
    },
    {
      char: '学', level: 'N5', strokes: 8, radicals: '⺍ + 冖 (atap) + 子 (anak)',
      onyomi: 'ガク', kunyomi: 'まな.ぶ', meaning: 'belajar / ilmu',
      strokeGuide: '1–3) Tiga titik atas  4–5) Atap  6–8) Huruf anak (子) di bawah.',
      mnemonic: 'Seorang anak (子) di bawah atap sekolah (冖) dengan ide-ide berkilau di atas kepalanya.',
      jukugo: ['学生 (がくせい = pelajar)', '大学 (だいがく = universitas)']
    },
    {
      char: '生', level: 'N5', strokes: 5, radicals: '生 (hidup/tumbuh)',
      onyomi: 'セイ・ショウ', kunyomi: 'い.きる・う.まれる', meaning: 'hidup / lahir / mentah',
      strokeGuide: '1) Miring kiri atas  2) Horizontal atas  3) Vertikal tengah  4) Horizontal tengah  5) Horizontal dasar.',
      mnemonic: 'Tunas tanaman yang menembus tanah ke atas — simbol kehidupan baru.',
      jukugo: ['先生 (せんせい = guru)', '生活 (せいかつ = kehidupan)']
    },
    {
      char: '木', level: 'N5', strokes: 4, radicals: '木 (pohon)',
      onyomi: 'モク・ボク', kunyomi: 'き', meaning: 'pohon / kayu',
      strokeGuide: '1) Horizontal  2) Vertikal  3) Cabang kiri  4) Cabang kanan.',
      mnemonic: 'Batang pohon tegak, dahan membentang, dan dua akar mencengkeram tanah.',
      jukugo: ['木曜日 (もくようび = hari Kamis)', '大木 (たいぼく = pohon besar)']
    },
    {
      char: '水', level: 'N5', strokes: 4, radicals: '水 (air)',
      onyomi: 'スイ', kunyomi: 'みず', meaning: 'air',
      strokeGuide: '1) Tengah turun berkait  2) Kiri belok  3) Kanan atas-dalam  4) Kanan bawah.',
      mnemonic: 'Aliran sungai di tengah dengan percikan air di kiri dan kanan.',
      jukugo: ['水曜日 (すいようび = Rabu)', '水道 (すいどう = saluran air)']
    },
    {
      char: '火', level: 'N5', strokes: 4, radicals: '火 (api)',
      onyomi: 'カ', kunyomi: 'ひ', meaning: 'api',
      strokeGuide: '1) Titik kiri  2) Titik kanan  3) Tengah melengkung kiri  4) Kanan menyebar.',
      mnemonic: 'Bentuk orang (人) yang dikelilingi percikan bara api di kiri dan kanan.',
      jukugo: ['火曜日 (かようび = Selasa)', '火山 (かざん = gunung berapi)']
    },
    {
      char: '山', level: 'N5', strokes: 3, radicals: '山 (gunung)',
      onyomi: 'サン', kunyomi: 'やま', meaning: 'gunung',
      strokeGuide: '1) Puncak tengah turun  2) Kiri turun lalu belok kanan  3) Kanan turun.',
      mnemonic: 'Tiga puncak gunung berjajar (puncak tengah paling tinggi).',
      jukugo: ['富士山 (ふじさん = Gunung Fuji)', '火山 (かざん = gunung api)']
    },
    {
      char: '食', level: 'N5', strokes: 9, radicals: '食 (makanan)',
      onyomi: 'ショク', kunyomi: 'た.べる', meaning: 'makan / makanan',
      strokeGuide: '1–2) Atap segitiga (人)  3) Titik  4–7) Bagian tengah  8–9) Kaki bawah.',
      mnemonic: 'Atap rumah dengan mangkuk nasi hangat di bawahnya.',
      jukugo: ['食べる (たべる = makan)', '食堂 (しょくどう = kantin)']
    },
    {
      char: '行', level: 'N5', strokes: 6, radicals: '彳 (langkah)',
      onyomi: 'コウ・ギョウ', kunyomi: 'い.く', meaning: 'pergi / baris',
      strokeGuide: '1–3) Tiga goresan kiri (彳)  4–5) Dua garis horizontal kanan  6) Kait turun.',
      mnemonic: 'Persimpangan jalan tempat orang melangkah pergi.',
      jukugo: ['行く (いく = pergi)', '銀行 (ぎんこう = bank)']
    },
    {
      char: '見', level: 'N5', strokes: 7, radicals: '目 (mata) + 儿 (kaki)',
      onyomi: 'ケン', kunyomi: 'み.る', meaning: 'melihat / memandang',
      strokeGuide: 'Tulis kotak mata (目: 5 goresan) di atas, lalu dua kaki (儿: 2 goresan) di bawah.',
      mnemonic: 'Mata (目) raksasa yang berjalan di atas dua kaki (儿) untuk melihat dunia.',
      jukugo: ['見る (みる = melihat)', '意見 (いけん = pendapat)']
    },
    {
      char: '語', level: 'N5', strokes: 14, radicals: '言 (kata) + 五 + 口',
      onyomi: 'ゴ', kunyomi: 'かた.る', meaning: 'bahasa / kata',
      strokeGuide: 'Kiri: radikal kata (言: 7 goresan). Kanan: 五 di atas 口.',
      mnemonic: 'Kata-kata (言) yang diucapkan oleh lima (五) mulut (口) membentuk sebuah bahasa.',
      jukugo: ['日本語 (にほんご = bahasa Jepang)', '英語 (えいご = bahasa Inggris)']
    },
    {
      char: '仕', level: 'N4', strokes: 5, radicals: '亻 (orang) + 士 (samurai/ahli)',
      onyomi: 'シ', kunyomi: 'つか.える', meaning: 'melayani / bekerja',
      strokeGuide: '1–2) Orang (亻) di kiri  3–5) 士 (horizontal panjang, vertikal, horizontal pendek).',
      mnemonic: 'Orang (亻) yang bertugas sebagai ahli/samurai (士) dalam pekerjaan.',
      jukugo: ['仕事 (しごと = pekerjaan)', '仕方 (しかた = cara melakukan)']
    },
    {
      char: '事', level: 'N4', strokes: 8, radicals: '亅 (kait)',
      onyomi: 'ジ', kunyomi: 'こと', meaning: 'hal / urusan / pekerjaan',
      strokeGuide: 'Horizontal atas → kotak mulut → dua sayap → vertikal berkait tembus tengah.',
      mnemonic: 'Catatan tugas yang ditancapkan rapi dengan pengait agar semua urusan beres.',
      jukugo: ['仕事 (しごと = pekerjaan)', '大事 (だいじ = penting)']
    }
  ],
  vocab: [
    { id: 'ja-v1', front: 'こんにちは', reading: 'konnichiwa', meaning: 'halo / selamat siang', example: 'こんにちは、おげんきですか？', notes: 'Perhatikan: ditulis dengan は tapi dibaca wa.' },
    { id: 'ja-v2', front: 'ありがとうございます', reading: 'arigatou gozaimasu', meaning: 'terima kasih banyak (sopan)', example: 'てつだってくれてありがとうございます。', notes: 'Bentuk kasual ke teman: ありがとう.' },
    { id: 'ja-v3', front: '学生', reading: 'がくせい (gakusei)', meaning: 'pelajar / mahasiswa', example: 'わたしは だいがくの がくせい です。', notes: 'Kanji: 学 (belajar) + 生 (hidup).' },
    { id: 'ja-v4', front: '先生', reading: 'せんせい (sensei)', meaning: 'guru / dosen / dokter', example: 'たなか先生は やさしいです。', notes: 'Kanji: 先 (terlebih dulu) + 生 (lahir).' },
    { id: 'ja-v5', front: '食べます', reading: 'たべます (tabemasu)', meaning: 'makan', example: 'あさごはんを たべます。', notes: 'Bentuk kamus: 食べる.' },
    { id: 'ja-v6', front: '行きます', reading: 'いきます (ikimasu)', meaning: 'pergi', example: 'あした とうきょうへ 行きます。', notes: 'Partikel arah: へ (e) atau に (ni).' },
    { id: 'ja-v7', front: '見ます', reading: 'みます (mimasu)', meaning: 'melihat / menonton', example: 'まいにち アニメを 見ます。', notes: 'Bentuk kamus: 見る.' },
    { id: 'ja-v8', front: '日本語', reading: 'にほんご (nihongo)', meaning: 'bahasa Jepang', example: '日本語を べんきょうしています。', notes: 'akhiran 語 (-go) menandakan bahasa.' },
    { id: 'ja-v9', front: '仕事', reading: 'しごと (shigoto)', meaning: 'pekerjaan', example: '仕事は いそがしいですが、たのしいです。', notes: 'Kosakata inti JFT-Basic & N4.' },
    { id: 'ja-v10', front: '休み', reading: 'やすみ (yasumi)', meaning: 'istirahat / hari libur', example: 'にちようびは 休み です。', notes: 'Kanji: orang (亻) + pohon (木).' },
    { id: 'ja-v11', front: 'コーヒー', reading: 'koohii', meaning: 'kopi', example: 'コーヒーを のみたいです。', notes: 'Ditulis dengan Katakana (serapan).' },
    { id: 'ja-v12', front: 'かしこまりました', reading: 'kashikomarimashita', meaning: 'baik, saya mengerti (sangat sopan)', example: 'はい、かしこまりました。すぐお持ちします。', notes: 'Keigo wajib saat bekerja di Jepang.' },
    { id: 'ja-v13', front: 'おつかれさまです', reading: 'otsukaresama desu', meaning: 'terima kasih atas kerja kerasnya', example: 'おつかれさまです！おさきにしつれいします。', notes: 'Salam antar rekan kerja di Jepang.' },
    { id: 'ja-v14', front: '大丈夫', reading: 'だいじょうぶ (daijoubu)', meaning: 'tidak apa-apa / aman', example: 'だいじょうぶですか？', notes: 'Kata sifat-な.' }
  ],
  exercises: [
    {
      id: 'ja-ex1',
      type: 'fill',
      difficulty: 'dasar',
      examTrack: 'JLPT-N5',
      topic: 'Ketik Romaji → Hiragana',
      useRomajiIme: true,
      prompt: 'Ketik bunyi romaji "konnichiwa" (ingat partikel penutupnya!) hingga menjadi Hiragana yang benar:',
      hint: 'Ketik huruf Latin, sistem otomatis mengubah ke Hiragana! (Ketik "konnichiha" untuk こんにちは)',
      accepted: ['こんにちは'],
      explanation: 'Sapaan こんにちは menggunakan huruf は di akhir (dibaca "wa"), sehingga di keyboard Jepang diketik "konnichiha".'
    },
    {
      id: 'ja-ex2',
      type: 'mcq',
      difficulty: 'dasar',
      examTrack: 'JLPT-N5',
      topic: 'Partikel に vs で',
      prompt: 'Pilih partikel yang benar: "わたしは うち___ 日本語を べんきょうします。" (Saya belajar bahasa Jepang DI rumah)',
      options: ['に (ni)', 'で (de)', 'を (o)', 'へ (e)'],
      answer: 1,
      explanation: 'Untuk tempat melakukan suatu aktivitas/aksi (べんきょうします = belajar), gunakan partikel で (de), bukan に.'
    },
    {
      id: 'ja-ex3',
      type: 'reorder',
      difficulty: 'dasar',
      examTrack: 'JLPT-N5',
      topic: 'Struktur Kalimat SOV',
      prompt: 'Susun kata menjadi kalimat "Saya makan sushi":',
      words: ['を', 'たべます', 'わたしは', 'すし'],
      answer: 'わたしは すし を たべます',
      explanation: 'Urutan Jepang selalu: Topik (わたしは) + Objek (すしを) + Kata Kerja di paling belakang (たべます).'
    },
    {
      id: 'ja-ex4',
      type: 'mcq',
      difficulty: 'dasar',
      examTrack: 'JLPT-N5',
      topic: 'Kanji Anti-Lupa',
      prompt: 'Kanji 休 menggabungkan radikal 亻 (orang) + 木 (pohon). Apa artinya?',
      tts: 'やすみ',
      options: ['Sekolah', 'Istirahat / Libur', 'Gunung', 'Makanan'],
      answer: 1,
      explanation: 'Orang (亻) bersandar di pohon (木) → 休 (yasumu / yasumi = istirahat/libur).'
    },
    {
      id: 'ja-ex5',
      type: 'match',
      difficulty: 'dasar',
      examTrack: 'JLPT-N5',
      topic: 'Hiragana & Katakana Dasar',
      prompt: 'Pasangkan kana dengan bacaan romajinya:',
      pairs: [
        { left: 'ありがとう', right: 'arigatou' },
        { left: 'コーヒー', right: 'koohii (kopi)' },
        { left: 'せんせい', right: 'sensei (guru)' },
        { left: 'みず', right: 'mizu (air)' }
      ],
      explanation: 'コーヒー memakai Katakana dan tanda pemanjang bunyi ー karena kata serapan asing.'
    },
    {
      id: 'ja-ex6',
      type: 'translate',
      difficulty: 'menengah',
      examTrack: 'JLPT-N5',
      topic: 'Bentuk Keinginan (〜たい)',
      prompt: 'Terjemahkan ke Hiragana/Romaji (ketik romaji langsung jadi hiragana!): "Saya ingin pergi ke Jepang" → nihon e ikitai desu',
      useRomajiIme: true,
      accepted: ['にほんへいきたいです', 'にほんにいきたいです', 'にほんへいきたいです。'],
      explanation: 'にほん (Jepang) + へ/に (ke) + いきたいです (ingin pergi).'
    },
    {
      id: 'ja-ex7',
      type: 'mcq',
      difficulty: 'menengah',
      examTrack: 'JFT-Basic',
      topic: 'Listening JFT-Basic & Keigo',
      prompt: 'Dengarkan audio. Ungkapan kerja apa yang terdengar?',
      tts: 'おつかれさまです',
      options: [
        'Terima kasih atas kerja kerasnya (salam rekan kerja)',
        'Maaf saya terlambat datang',
        'Permisi mau pesan kopi',
        'Selamat ulang tahun'
      ],
      answer: 0,
      explanation: 'おつかれさまです (otsukaresama desu) adalah salam wajib di lingkungan kerja Jepang untuk menghargai usaha rekan kerja.'
    },
    {
      id: 'ja-ex8',
      type: 'mcq',
      difficulty: 'ujian',
      examTrack: 'JLPT-N4',
      topic: 'JLPT N4 Bunpou (〜てしまう)',
      prompt: 'でんしゃに かさを ___ しまいました。(Saya tidak sengaja melupakan payung di kereta)',
      options: ['わすれて', 'わすれる', 'わすれ', 'わすれた'],
      answer: 0,
      explanation: 'Pola て + しまう menyatakan penyesalan atau ketidaksengajaan telah menyelesaikan sesuatu → わすれてしまいました.'
    },
    {
      id: 'ja-ex9',
      type: 'mcq',
      difficulty: 'ujian',
      examTrack: 'JLPT-N4',
      topic: 'JLPT N4/N3 Keigo (Kenjougo)',
      prompt: 'Saat berkata sopan merendah kepada atasan: "Saya akan pergi ke kantor pusat besok", bentuk yang tepat pengganti 行きます adalah:',
      options: ['いらっしゃいます', 'まいります', 'おいでになります', 'いきます'],
      answer: 1,
      explanation: 'Untuk merendahkan tindakan diri sendiri (Kenjougo), 行く/来る berubah menjadi まいります (mairimasu).'
    }
  ],
  readings: [
    {
      id: 'ja-r1',
      difficulty: 'dasar',
      examTrack: 'JLPT-N5',
      level: 'JLPT N5 · Perkenalan & Kebiasaan',
      title: 'わたしの まいにち (Keseharian Saya)',
      summary: 'Gunakan tombol "Bantuan Baca (Romaji / Kana / Kanji)" di atas bacaan untuk melatih mata membaca tanpa romaji!',
      paragraphs: [
        {
          kanji: 'わたしは インドネシア人 です。まいにち コーヒーを のみます。',
          kana: 'わたしは いんどねしあじん です。まいにち こーひーを のみます。',
          romaji: 'Watashi wa Indonesia-jin desu. Mainichi koohii o nomimasu.',
          tts: 'わたしはインドネシアじんです。まいにちコーヒーをのみます。'
        },
        {
          kanji: 'うちで 日本語を べんきょうします。らいねん 日本へ 行きたいです。',
          kana: 'うちで にほんごを べんきょうします。らいねん にほんへ いきたいです。',
          romaji: 'Uchi de nihongo o benkyou shimasu. Rainen Nihon e ikitai desu.',
          tts: 'うちでにほんごをべんきょうします。らいねんにほんへいきたいです。'
        }
      ],
      glossary: {
        'インドネシア人': { reading: 'インドネシアじん (Indonesia-jin)', meaning: 'orang Indonesia' },
        'まいにち': { reading: 'mainichi', meaning: 'setiap hari' },
        'のみます': { reading: 'nomimasu', meaning: 'minum' },
        'うちで': { reading: 'uchi de', meaning: 'di rumah' },
        'べんきょうします': { reading: 'benkyou shimasu', meaning: 'belajar' },
        'らいねん': { reading: 'rainen', meaning: 'tahun depan' },
        '行きたいです': { reading: 'ikitai desu', meaning: 'ingin pergi' }
      }
    },
    {
      id: 'ja-r2',
      difficulty: 'menengah',
      examTrack: 'JFT-Basic',
      level: 'JLPT N4 / JFT-Basic · Tempat Kerja',
      title: 'あたらしい 仕事 (Pekerjaan Baru)',
      summary: 'Dialog singkat di tempat kerja Jepang dengan ungkapan sopan.',
      paragraphs: [
        {
          kanji: 'おはよう ございます。きょうから ここで 仕事します。',
          kana: 'おはよう ございます。きょうから ここで しごとします。',
          romaji: 'Ohayou gozaimasu. Kyou kara koko de shigoto shimasu.',
          tts: 'おはようございます。きょうからここでしごとします。'
        },
        {
          kanji: 'わからない ことが あったら、きいて ください。はい、よろしく おねがいします。',
          kana: 'わからない ことが あったら、きいて ください。はい、よろしく おねがいします。',
          romaji: 'Wakaranai koto ga attara, kiite kudasai. Hai, yoroshiku onegaishimasu.',
          tts: 'わからないことがあったら、きいてください。はい、よろしくおねがいします。'
        }
      ],
      glossary: {
        'きょうから': { reading: 'kyou kara', meaning: 'mulai hari ini' },
        'ここで': { reading: 'koko de', meaning: 'di sini' },
        '仕事します': { reading: 'shigoto shimasu', meaning: 'bekerja' },
        'わからない': { reading: 'wakaranai', meaning: 'tidak mengerti' },
        'きいてください': { reading: 'kiite kudasai', meaning: 'tolong tanyakan' },
        'よろしくおねがいします': { reading: 'yoroshiku onegaishimasu', meaning: 'mohon bimbingannya / kerja samanya' }
      }
    }
  ],
  exams: [
    {
      id: 'ja-exam-n5',
      examTrack: 'JLPT-N5',
      difficulty: 'dasar',
      title: 'Simulasi JLPT N5 (Dasar: Kanji, Partikel, Te-form & Reading)',
      durationSeconds: 420,
      description: '6 soal fondasi JLPT N5 meliputi Listening, Kanji dasar, Partikel, Bentuk Te, Kata Sifat-な, dan Reading.',
      questions: [
        {
          id: 'je1',
          section: 'Listening (JLPT N5)',
          tts: 'わたしは まいあさ 七時に おきます。',
          prompt: 'Dengarkan audio. Jam berapa pembicara bangun setiap pagi?',
          options: ['Jam 6 pagi', 'Jam 7 pagi', 'Jam 8 pagi', 'Jam 9 malam'],
          answer: 1,
          explanation: '七時 (shichi-ji) berarti jam 7. まいあさ (maiasa) = setiap pagi.'
        },
        {
          id: 'je2',
          section: 'Kanji N5',
          prompt: 'Bagaimana bacaan Hiragana yang benar untuk kata kanji "先生"?',
          options: ['がくせい', 'せんせい', 'にほんご', 'しごと'],
          answer: 1,
          explanation: '先生 dibaca せんせい (sensei = guru).'
        },
        {
          id: 'je3',
          section: 'Partikel N5',
          prompt: 'としょかん ___ 本を かります。(Saya meminjam buku DI perpustakaan)',
          options: ['を', 'で', 'へ', 'と'],
          answer: 1,
          explanation: 'Meminjam buku (かります) adalah aksi yang dilakukan di perpustakaan → gunakan partikel で.'
        },
        {
          id: 'je4',
          section: 'Tata Bahasa (Izin)',
          prompt: 'ここで しゃしんを ___ もいいですか。(Bolehkah saya mengambil foto di sini?)',
          options: ['とる', 'とって', 'とります', 'とらない'],
          answer: 1,
          explanation: 'Pola izin "bolehkah...?" menggunakan kata kerja bentuk て + もいいですか → とってもいいですか.'
        },
        {
          id: 'je5',
          section: 'Kata Sifat-な',
          prompt: 'きょうとは ___ まちです。(Kyoto adalah kota yang tenang)',
          options: ['しずか', 'しずかな', 'しずかい', 'しずかくて'],
          answer: 1,
          explanation: 'しずか adalah kata sifat-な. Saat menerangkan kata benda (まち = kota), wajib menyisipkan な.'
        },
        {
          id: 'je7',
          section: 'Reading N5',
          passage: 'きのう ともだちと えきで あいました。それから いっしょに ごはんを たべました。',
          prompt: 'Di mana mereka bertemu kemarin?',
          options: ['Di rumah', 'Di stasiun', 'Di sekolah', 'Di kantor'],
          answer: 1,
          explanation: 'えきで あいました berarti "bertemu di stasiun (えき)".'
        }
      ]
    },
    {
      id: 'ja-exam-n4-jft',
      examTrack: 'JLPT-N4 & JFT-Basic',
      difficulty: 'ujian',
      title: 'Simulasi JLPT N4–N3 & JFT-Basic (Tokutei Ginou / Kerja Jepang)',
      durationSeconds: 480,
      description: '6 soal tingkat lanjut untuk persiapan kerja di Jepang: Keigo, Bentuk Potensial/Pasif, てしまう, dan Pengumuman Kerja.',
      questions: [
        {
          id: 'jn1',
          section: 'JFT-Basic Listening',
          tts: 'あしたの かいぎは ごご 二じから かいぎしつで おこないます。',
          prompt: 'Dengarkan pengumuman kantor. Kapan rapat besok diadakan?',
          options: ['Jam 2 siang di ruang rapat', 'Jam 9 pagi di lobi', 'Jam 4 sore di kantin', 'Dibatalkan besok'],
          answer: 0,
          explanation: 'ごご 二じから (mulai jam 2 siang) かいぎしつで (di ruang rapat).'
        },
        {
          id: 'jn2',
          section: 'Keigo (Respons Pelanggan)',
          prompt: 'Ketika pelanggan memberi instruksi di tempat kerja, respons paling sopan adalah:',
          options: ['うん、わかった', 'はい、かしこまりました', 'さようなら', 'ごめんなさい'],
          answer: 1,
          explanation: 'はい、かしこまりました berarti "Baik, saya mengerti dengan hormat."'
        },
        {
          id: 'jn3',
          section: 'Bunpou N4 (Penyesalan)',
          prompt: 'だいじな メールを まちがえて けして ___。(Saya tidak sengaja menghapus email penting)',
          options: ['しまいました', 'みました', 'おきました', 'ありました'],
          answer: 0,
          explanation: '〜てしまいました mengekspresikan penyesalan atas kesalahan yang telanjur terjadi.'
        },
        {
          id: 'jn4',
          section: 'Bunpou N4 (Persiapan)',
          prompt: 'おきゃくさまが くる まえに、へやを そうじして ___。(Membersihkan kamar terlebih dahulu sebagai persiapan)',
          options: ['おきます', 'しまいます', 'みます', 'きます'],
          answer: 0,
          explanation: '〜ておきます berarti melakukan sesuatu terlebih dahulu sebagai persiapan untuk masa depan.'
        },
        {
          id: 'jn5',
          section: 'Keigo N4/N3',
          prompt: 'Bentuk hormat (Sonkeigo) untuk menanyakan kepada tamu "Apakah Anda sudah melihat...?" (みる):',
          options: ['ごらんになりましたか', 'はいけんしましたか', 'みましたか', 'みられますか'],
          answer: 0,
          explanation: 'ごらんになる adalah bentuk Sonkeigo (menghormati lawan bicara) dari みる. (はいけんする dipakai untuk diri sendiri).'
        },
        {
          id: 'jn6',
          section: 'Reading Kerja (Dokkai)',
          passage: 'この きかいは あぶないですから、つかう まえに かならず てぶくろを つけて ください。',
          prompt: 'Apa instruksi keselamatan wajib sebelum menggunakan mesin ini?',
          options: [
            'Membuka jendela ruangan',
            'Wajib memakai sarung tangan (てぶくろ)',
            'Mematikan lampu pabrik',
            'Memanggil manajer dulu'
          ],
          answer: 1,
          explanation: 'かならず てぶくろを つけて ください = Pastikan untuk selalu memakai sarung tangan.'
        }
      ]
    }
  ]
};
