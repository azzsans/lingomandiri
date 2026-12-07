export const ARABIC_DATA = {
  id: 'ar',
  name: 'Bahasa Arab',
  nativeName: 'العربية',
  flag: '🇸🇦',
  tagline: 'Hijaiyah → Baca Teks Tanpa Harakat · Sistem Akar Kata · Pendalaman Ibadah',
  roadmap: [
    {
      id: 'ar-m1',
      level: 'Fondasi A1',
      title: 'Hijaiyah, Bentuk Sambung & Harakat',
      summary: 'Mengenal 28 huruf Hijaiyah (bentuk tunggal, awal, tengah, akhir), 6 huruf yang tidak bisa disambung ke kiri, serta bunyi harakat dasar.',
      duration: '15–20 mnt',
      lessons: [
        {
          heading: '1. Aturan Sambung Huruf (6 Huruf Egois)',
          body: 'Mayoritas huruf Arab menyambung ke kanan dan kiri. Namun ada 6 huruf yang HANYA mau disambung dari kanan dan TIDAK BISA menyambung ke kiri: ا (Alif), د (Dal), ذ (Dzal), ر (Ra), ز (Zai), و (Waw).\nContoh: كَتَبَ menyambung semua, sedangkan دَرَسَ terputus semua karena terdiri dari huruf-huruf tersebut.'
        },
        {
          heading: '2. Harakat & Panjang Bunyi (Mad)',
          body: '• Fathah (ـَ) = a | Kasrah (ـِ) = i | Dhammah (ـُ) = u\n• Sukun (ـْ) = huruf mati | Tasydid (ـّ) = huruf dobel/ditekan\n• Tanwin (ـً / ـٍ / ـٌ) = akhiran -an / -in / -un (tanda kata benda tak tentu/nakirah).\n• Mad = pemanjangan 2 harakat dengan ا (aa), ي (ii), و (uu).'
        }
      ],
      keyPoints: ['6 huruf tak sambung kiri: ا د ذ ر ز و', 'Tanwin menandai kata benda umum', 'Tasydid menggandakan konsonan']
    },
    {
      id: 'ar-m2',
      level: 'Dasar A1–A2',
      title: 'Mudzakkar vs Muannats & Kata Tunjuk',
      summary: 'Semua kata benda dalam bahasa Arab punya gender (maskulin/feminin). Memahaminya adalah kunci menyusun kalimat yang benar.',
      duration: '15 mnt',
      lessons: [
        {
          heading: '1. Cara Membedakan Mudzakkar (Lk) & Muannats (Pr)',
          body: '• Mudzakkar (Maskulin): bentuk dasar tanpa tanda feminin. Contoh: كِتَابٌ (buku), قَلَمٌ (pena), طَالِبٌ (murid lk).\n• Muannats (Feminin): biasanya diakhiri Ta Marbuthah (ة / ـة). Contoh: مَدْرَسَةٌ (sekolah), سَيَّارَةٌ (mobil), طَالِبَةٌ (murid pr).\n• Pengecualian Muannats tanpa ة: nama wanita (مَرْيَمُ), bagian tubuh berpasangan (عَيْنٌ mata, يَدٌ tangan), dan شَمْسٌ (matahari).'
        },
        {
          heading: '2. Kata Tunjuk (Isim Isyarah)',
          body: '• Ini (Lk): هٰذَا (haadza) → هٰذَا كِتَابٌ (Ini buku)\n• Ini (Pr): هٰذِهِ (haadzihi) → هٰذِهِ مَدْرَسَةٌ (Ini sekolah)\n• Itu (Lk/Pr): ذٰلِكَ (dzaalika) / تِلْكَ (tilka)'
        }
      ],
      keyPoints: ['Akhiran ة = ciri kuat Muannats', 'Anggota tubuh berpasangan = Muannats', 'هٰذَا (Lk) vs هٰذِهِ (Pr)']
    },
    {
      id: 'ar-m3',
      level: 'Menengah A2–B1',
      title: 'Sistem Akar Kata (Root) & Pola Wazan',
      summary: 'Keajaiban bahasa Arab: kuasai 1 akar kata 3 huruf, kamu bisa menebak puluhan kata turunannya tanpa menghafal buta.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. Konsep 3 Huruf Akar (Tsulatsi)',
          body: 'Hampir semua kata Arab dibangun dari 3 huruf konsonan akar. Contoh akar ك - ت - ب (k-t-b = menulis):\n• كَتَبَ (kataba) = dia telah menulis\n• كِتَابٌ (kitaab) = buku\n• كَاتِبٌ (kaatib) = penulis (pola فَاعِل = pelaku)\n• مَكْتُوبٌ (maktuub) = yang tertulis (pola مَفْعُول = objek)\n• مَكْتَبَةٌ (maktabah) = perpustakaan (pola مَفْعَلَة = tempat)'
        },
        {
          heading: '2. Tashrif Dasar (Fi’il Madhi vs Mudhari’)',
          body: '• Fi’il Madhi (Lampau): perubahan ada di AKHIR kata (كَتَبَ dia menulis, كَتَبْتُ saya menulis, كَتَبْنَا kami menulis).\n• Fi’il Mudhari’ (Sekarang/Akan datang): ditandai huruf awal أ ن ي ت (أَكْتُبُ saya sedang menulis, يَكْتُبُ dia menulis, نَكْتُبُ kami menulis).'
        }
      ],
      keyPoints: ['Pola فَاعِل = pelaku', 'Pola مَفْعُول = yang dikenai pekerjaan', 'Pola مَفْعَل/مَفْعَلَة = tempat']
    },
    {
      id: 'ar-m4',
      level: 'Menengah B1',
      title: 'Dhomir, Kepemilikan & Jumlah Ismiyah',
      summary: 'Menyambung kata ganti milik ("buku saya", "rumahmu") dan menyusun kalimat nominal Arab dengan tepat.',
      duration: '15 mnt',
      lessons: [
        {
          heading: '1. Dhomir Sambung (Kepemilikan)',
          body: 'Cukup tempelkan akhiran ke kata benda (hilangkan tanwin!):\n• ـِي = -ku → كِتَابِي (bukuku)\n• ـكَ = -mu (lk) → كِتَابُكَ (bukumu)\n• ـكِ = -mu (pr) → كِتَابُكِ (bukumu)\n• ـهُ = -nya (lk) → كِتَابُهُ\n• ـهَا = -nya (pr) → كِتَابُهَا\n• ـنَا = kami → بَيْتُنَا (rumah kami)'
        },
        {
          heading: '2. Kalimat Nominal (Mubtada + Khabar)',
          body: 'Sama seperti Indonesia (tidak butuh "is/are"):\nاَلْبَيْتُ كَبِيرٌ (Al-baitu kabiirun = Rumah itu besar).\nPerhatikan: Subjek (Mubtada) memakai الـ (Alif-Lam = spesifik), sedangkan Predikat (Khabar) memakai tanwin (tanpa الـ).'
        }
      ],
      keyPoints: ['كِتَابِي = bukuku', 'Mubtada pakai الـ, Khabar pakai tanwin', 'Tidak ada kata "is" dalam Arab']
    },
    {
      id: 'ar-m5',
      level: 'Menengah–Lanjut B1–B2',
      title: 'Jalur Membaca Teks Tanpa Harakat (Gundul)',
      summary: 'Strategi bertahap mengenali bunyi teks Arab gundul lewat pola kata (wazan), awalan/akhiran, dan posisi kalimat.',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. 4 Kunci Menebak Teks Gundul',
          body: '1) Kenali awalan preposisi (فِي، عَلَى، إِلَى، مِنْ، بِـ): kata setelahnya berakhiran kasrah (-i).\n2) Kenali pola wazan tetap (مفعل، فاعل، مفعول، تفعيل): meski tanpa harakat, vokal panjang ا/ي/و sudah membocorkan pola bacanya.\n3) Gunakan fitur Toggle Harakat di tab Bacaan & Aksara aplikasi ini untuk berlatih menebak lalu mengecek!'
        }
      ],
      keyPoints: ['Huruf mad ا/ي/و adalah penunjuk bunyi alami', 'Preposisi memicu akhir kasrah', 'Latih dengan toggle Harakat ON/OFF']
    },
    {
      id: 'ar-m6',
      level: 'Terapan & Ibadah',
      title: 'Makna Ibadah (Kata per Kata) & Percakapan Harian',
      summary: 'Memahami arti per kata bacaan shalat, surah pendek, doa harian, serta perbandingan singkat Fusha dan dialek Mesir (Amiyah).',
      duration: '20 mnt',
      lessons: [
        {
          heading: '1. Shalat Lebih Khusyuk dengan Arti Per Kata',
          body: 'Ketika membaca "اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ": اِهْدِ (tunjukilah) + نَا (kami) + الصِّرَاطَ (jalan) + الْمُسْتَقِيمَ (yang lurus). Mengenali pecahan kata ini membuat bacaan shalat terasa hidup.'
        },
        {
          heading: '2. Fusha vs Amiyah (Dialek Mesir)',
          body: '• Apa kabar? Fusha: كَيْفَ حَالُكَ؟ (Kaifa haaluka?) | Mesir: إِزَّيَّك؟ (Izzayyak?)\n• Saya ingin: Fusha: أُرِيدُ (Uriidu) | Mesir: عَايِزْ (Aayiz)\n• Baik/Oke: Fusha: حَسَنًا (Hasanan) | Mesir: تَمَام / كُوَيِّس (Tamaam / Kuwayyis)'
        }
      ],
      keyPoints: ['Pecah kata sambung + dhomir dalam doa', 'Fusha untuk Al-Quran, berita & kerja resmi', 'Amiyah untuk obrolan harian']
    }
  ],
  hijaiyah: [
    { char: 'ا', name: 'Alif', latin: 'a / -', forms: 'ا ـا', note: 'Tidak menyambung ke kiri' },
    { char: 'ب', name: 'Ba', latin: 'b', forms: 'بـ ـبـ ـب', note: '1 titik di bawah' },
    { char: 'ت', name: 'Ta', latin: 't', forms: 'تـ ـتـ ـت', note: '2 titik di atas' },
    { char: 'ث', name: 'Tsa', latin: 'ts', forms: 'ثـ ـثـ ـث', note: '3 titik di atas (ujung lidah)' },
    { char: 'ج', name: 'Jim', latin: 'j', forms: 'جـ ـجـ ـج', note: '1 titik di tengah' },
    { char: 'ح', name: 'Ha', latin: 'ḥ', forms: 'حـ ـحـ ـح', note: 'Tenggorokan tengah (bersih)' },
    { char: 'خ', name: 'Kha', latin: 'kh', forms: 'خـ ـخـ ـخ', note: 'Tenggorokan atas' },
    { char: 'د', name: 'Dal', latin: 'd', forms: 'د ـد', note: 'Tidak menyambung ke kiri' },
    { char: 'ذ', name: 'Dzal', latin: 'dz', forms: 'ذ ـذ', note: 'Tidak menyambung ke kiri' },
    { char: 'ر', name: 'Ra', latin: 'r', forms: 'ر ـر', note: 'Tidak menyambung ke kiri' },
    { char: 'ز', name: 'Zai', latin: 'z', forms: 'ز ـز', note: 'Tidak menyambung ke kiri' },
    { char: 'س', name: 'Sin', latin: 's', forms: 'سـ ـسـ ـس', note: '3 gigi tanpa titik' },
    { char: 'ش', name: 'Syin', latin: 'sy', forms: 'شـ ـشـ ـش', note: '3 titik di atas' },
    { char: 'ص', name: 'Shad', latin: 'ṣ', forms: 'صـ ـصـ ـص', note: 'S tebal' },
    { char: 'ض', name: 'Dhad', latin: 'ḍ', forms: 'ضـ ـضـ ـض', note: 'D tebal' },
    { char: 'ط', name: 'Tha', latin: 'ṭ', forms: 'طـ ـطـ ـط', note: 'T tebal' },
    { char: 'ظ', name: 'Zha', latin: 'ẓ', forms: 'ظـ ـظـ ـظ', note: 'Dz tebal' },
    { char: 'ع', name: 'Ain', latin: '‘', forms: 'عـ ـعـ ـع', note: 'Tenggorokan tengah ditekan' },
    { char: 'غ', name: 'Ghain', latin: 'gh', forms: 'غـ ـغـ ـغ', note: 'Seperti berkumur lembut' },
    { char: 'ف', name: 'Fa', latin: 'f', forms: 'فـ ـفـ ـف', note: '1 titik di atas' },
    { char: 'ق', name: 'Qaf', latin: 'q', forms: 'قـ ـقـ ـق', note: 'Pangkal lidah dalam' },
    { char: 'ك', name: 'Kaf', latin: 'k', forms: 'كـ ـكـ ـك', note: 'Bentuk berubah saat di awal' },
    { char: 'ل', name: 'Lam', latin: 'l', forms: 'لـ ـلـ ـل', note: 'Tinggi seperti Alif tapi sambung' },
    { char: 'م', name: 'Mim', latin: 'm', forms: 'مـ ـمـ ـم', note: 'Lingkaran kecil' },
    { char: 'ن', name: 'Nun', latin: 'n', forms: 'نـ ـنـ ـن', note: '1 titik di atas' },
    { char: 'ه', name: 'Ha', latin: 'h', forms: 'هـ ـهـ ـه', note: 'Dada (lembut)' },
    { char: 'و', name: 'Waw', latin: 'w / u', forms: 'و ـو', note: 'Tidak menyambung ke kiri' },
    { char: 'ي', name: 'Ya', latin: 'y / i', forms: 'يـ ـيـ ـي', note: '2 titik di bawah' }
  ],
  roots: [
    {
      root: 'ك - ت - ب',
      coreMeaning: 'Menulis / Mencatat',
      derivatives: [
        { word: 'كَتَبَ', translit: 'kataba', pattern: 'فَعَلَ (Fi’il Madhi)', meaning: 'Dia telah menulis' },
        { word: 'يَكْتُبُ', translit: 'yaktubu', pattern: 'يَفْعُلُ (Mudhari’)', meaning: 'Dia sedang menulis' },
        { word: 'كِتَابٌ', translit: 'kitaabun', pattern: 'فِعَال (Isim)', meaning: 'Buku' },
        { word: 'كَاتِبٌ', translit: 'kaatibun', pattern: 'فَاعِل (Pelaku)', meaning: 'Penulis' },
        { word: 'مَكْتُوبٌ', translit: 'maktuubun', pattern: 'مَفْعُول (Objek)', meaning: 'Tertulis / Surat' },
        { word: 'مَكْتَبَةٌ', translit: 'maktabatun', pattern: 'مَفْعَلَة (Tempat)', meaning: 'Perpustakaan / Toko Buku' }
      ]
    },
    {
      root: 'ع - ل - م',
      coreMeaning: 'Mengetahui / Ilmu',
      derivatives: [
        { word: 'عَلِمَ', translit: '‘alima', pattern: 'فَعِلَ (Madhi)', meaning: 'Dia telah mengetahui' },
        { word: 'عِلْمٌ', translit: '‘ilmun', pattern: 'فِعْل (Mashdar)', meaning: 'Ilmu pengetahuan' },
        { word: 'عَالِمٌ', translit: '‘aalimun', pattern: 'فَاعِل (Pelaku)', meaning: 'Ilmuwan / Orang berilmu' },
        { word: 'مُعَلِّمٌ', translit: 'mu‘allimun', pattern: 'مُفَعِّل (Pengajar)', meaning: 'Guru / Pengajar' },
        { word: 'تَعْلِيمٌ', translit: 'ta‘liimun', pattern: 'تَفْعِيل (Proses)', meaning: 'Pendidikan / Pengajaran' },
        { word: 'مَعْلُومَاتٌ', translit: 'ma‘luumaatun', pattern: 'مَفْعُولَات', meaning: 'Informasi' }
      ]
    },
    {
      root: 'س - ل - م',
      coreMeaning: 'Selamat / Damai / Berserah',
      derivatives: [
        { word: 'سَلَامٌ', translit: 'salaamun', pattern: 'فَعَال', meaning: 'Kedamaian / Keselamatan' },
        { word: 'إِسْلَامٌ', translit: 'islaamun', pattern: 'إِفْعَال', meaning: 'Penyerahan diri / Islam' },
        { word: 'مُسْلِمٌ', translit: 'muslimun', pattern: 'مُفْعِل', meaning: 'Orang yang berserah diri' },
        { word: 'سَلِيمٌ', translit: 'saliimun', pattern: 'فَعِيل', meaning: 'Sehat / Selamat (hati yang bersih)' }
      ]
    },
    {
      root: 'ق - ر - أ',
      coreMeaning: 'Membaca / Mengumpulkan',
      derivatives: [
        { word: 'قَرَأَ', translit: 'qara’a', pattern: 'فَعَلَ', meaning: 'Dia telah membaca' },
        { word: 'اِقْرَأْ', translit: 'iqra’', pattern: 'اِفْعَلْ (Perintah)', meaning: 'Bacalah!' },
        { word: 'قَارِئٌ', translit: 'qaari’un', pattern: 'فَاعِل', meaning: 'Pembaca / Qari' },
        { word: 'قُرْآنٌ', translit: 'qur’aanun', pattern: 'فُعْلَان', meaning: 'Bacaan yang agung (Al-Quran)' },
        { word: 'قِرَاءَةٌ', translit: 'qiraa’atun', pattern: 'فِعَالَة', meaning: 'Kegiatan membaca' }
      ]
    },
    {
      root: 'ح - م - د',
      coreMeaning: 'Memuji dengan cinta & syukur',
      derivatives: [
        { word: 'حَمِدَ', translit: 'hamida', pattern: 'فَعِلَ', meaning: 'Dia memuji' },
        { word: 'حَمْدٌ', translit: 'hamdun', pattern: 'فَعْل', meaning: 'Segala puji' },
        { word: 'حَامِدٌ', translit: 'haamidun', pattern: 'فَاعِل', meaning: 'Orang yang memuji' },
        { word: 'مَحْمُودٌ', translit: 'mahmuudun', pattern: 'مَفْعُول', meaning: 'Yang terpuji' },
        { word: 'مُحَمَّدٌ', translit: 'muhammadun', pattern: 'مُفَعَّل', meaning: 'Yang sangat banyak dipuji' }
      ]
    },
    {
      root: 'ذ - ه - ب',
      coreMeaning: 'Pergi / Berangkat',
      derivatives: [
        { word: 'ذَهَبَ', translit: 'dzahaba', pattern: 'فَعَلَ', meaning: 'Dia telah pergi' },
        { word: 'يَذْهَبُ', translit: 'yadzhabu', pattern: 'يَفْعَلُ', meaning: 'Dia sedang/akan pergi' },
        { word: 'ذَهَابٌ', translit: 'dzahaabun', pattern: 'فَعَال', meaning: 'Keberangkatan (sekali jalan)' },
        { word: 'مَذْهَبٌ', translit: 'madzhabun', pattern: 'مَفْعَل', meaning: 'Jalan yang ditempuh / Mazhab' }
      ]
    }
  ],
  ibadah: [
    {
      id: 'ib-fatihah',
      title: 'Surah Al-Fatihah (Ayat 1–4) — Bedah Kata per Kata',
      items: [
        { ar: 'بِسْمِ', tr: 'bismi', meaning: 'Dengan nama (بِ = dengan + اِسْم = nama)' },
        { ar: 'اللّٰهِ', tr: 'Allaahi', meaning: 'Allah' },
        { ar: 'الرَّحْمٰنِ', tr: 'ar-Rahmaani', meaning: 'Yang Maha Pengasih (rahmat luas di dunia bagi semua)' },
        { ar: 'الرَّحِيمِ', tr: 'ar-Rahiimi', meaning: 'Yang Maha Penyayang (rahmat khusus bagi mukmin)' },
        { ar: 'اَلْحَمْدُ', tr: 'al-hamdu', meaning: 'Segala puji' },
        { ar: 'لِلّٰهِ', tr: 'lillaahi', meaning: 'milik/bagi Allah (لِ = milik + اللّٰه)' },
        { ar: 'رَبِّ', tr: 'Rabbi', meaning: 'Tuhan pemelihara / pendidik' },
        { ar: 'الْعَالَمِينَ', tr: 'al-‘aalamiina', meaning: 'seluruh alam semesta (jamak dari عَالَم)' },
        { ar: 'مَالِكِ', tr: 'Maaliki', meaning: 'Pemilik / Penguasa' },
        { ar: 'يَوْمِ', tr: 'yaumi', meaning: 'Hari' },
        { ar: 'الدِّينِ', tr: 'ad-diini', meaning: 'pembalasan / perhitungan' }
      ]
    },
    {
      id: 'ib-ikhlas',
      title: 'Surah Al-Ikhlas — Bedah Kata per Kata',
      items: [
        { ar: 'قُلْ', tr: 'qul', meaning: 'Katakanlah (fi’il amr dari قَالَ)' },
        { ar: 'هُوَ', tr: 'huwa', meaning: 'Dia' },
        { ar: 'اللّٰهُ', tr: 'Allaahu', meaning: 'Allah' },
        { ar: 'أَحَدٌ', tr: 'ahadun', meaning: 'Yang Maha Esa (tunggal mutlak)' },
        { ar: 'الصَّمَدُ', tr: 'ash-Shamad', meaning: 'Tempat bergantung segala sesuatu' },
        { ar: 'لَمْ يَلِدْ', tr: 'lam yalid', meaning: 'Dia tidak beranak' },
        { ar: 'وَلَمْ يُولَدْ', tr: 'wa lam yuulad', meaning: 'dan Dia tidak diperanakkan' },
        { ar: 'كُفُوًا', tr: 'kufuwan', meaning: 'setara / sebanding' }
      ]
    },
    {
      id: 'ib-doa',
      title: 'Doa Kebaikan Dunia Akhirat & Bacaan Ruku/Sujud',
      items: [
        { ar: 'سُبْحَانَ', tr: 'subhaana', meaning: 'Maha Suci' },
        { ar: 'رَبِّيَ', tr: 'Rabbiya', meaning: 'Tuhanku (رَبّ + يَ = milikku)' },
        { ar: 'الْعَظِيمِ', tr: 'al-‘azhiimi', meaning: 'Yang Maha Agung (bacaan ruku)' },
        { ar: 'الْأَعْلَى', tr: 'al-a‘laa', meaning: 'Yang Maha Tinggi (bacaan sujud)' },
        { ar: 'رَبَّنَا', tr: 'Rabbanaa', meaning: 'Ya Tuhan kami' },
        { ar: 'آتِنَا', tr: 'aatinaa', meaning: 'berilah kami' },
        { ar: 'حَسَنَةً', tr: 'hasanatan', meaning: 'kebaikan' },
        { ar: 'وَقِنَا', tr: 'wa qinaa', meaning: 'dan lindungilah kami' }
      ]
    }
  ],
  vocab: [
    { id: 'ar-v1', front: 'كِتَابٌ', reading: 'kitaabun', meaning: 'buku', example: 'هٰذَا كِتَابٌ جَدِيدٌ (Ini buku baru)', notes: 'Akar: ك-ت-ب (menulis). Jamak: كُتُبٌ.' },
    { id: 'ar-v2', front: 'مَدْرَسَةٌ', reading: 'madrasatun', meaning: 'sekolah', example: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ (Saya pergi ke sekolah)', notes: 'Muannats (akhiran ة). Akar: د-ر-س (belajar).' },
    { id: 'ar-v3', front: 'بَيْتٌ', reading: 'baitun', meaning: 'rumah', example: 'بَيْتُنَا قَرِيبٌ مِنَ الْمَسْجِدِ (Rumah kami dekat masjid)', notes: 'Mudzakkar. Jamak: بُيُوتٌ.' },
    { id: 'ar-v4', front: 'مَاءٌ', reading: 'maa’un', meaning: 'air', example: 'أَشْرَبُ الْمَاءَ (Saya minum air)', notes: 'Mudzakkar.' },
    { id: 'ar-v5', front: 'عِلْمٌ', reading: '‘ilmun', meaning: 'ilmu pengetahuan', example: 'اَلْعِلْمُ نُورٌ (Ilmu itu cahaya)', notes: 'Akar: ع-ل-م.' },
    { id: 'ar-v6', front: 'طَالِبٌ', reading: 'thaalibun', meaning: 'pelajar / mahasiswa (lk)', example: 'أَنَا طَالِبٌ فِي الْجَامِعَةِ (Saya mahasiswa di universitas)', notes: 'Bentuk Pr: طَالِبَةٌ (thaalibatun).' },
    { id: 'ar-v7', front: 'سَيَّارَةٌ', reading: 'sayyaaratun', meaning: 'mobil', example: 'هٰذِهِ سَيَّارَةٌ سَرِيعَةٌ (Ini mobil cepat)', notes: 'Muannats (akhiran ة).' },
    { id: 'ar-v8', front: 'مَكْتَبٌ', reading: 'maktabun', meaning: 'meja kerja / kantor', example: 'أَعْمَلُ فِي الْمَكْتَبِ (Saya bekerja di kantor)', notes: 'Pola tempat مَفْعَل dari akar ك-ت-ب.' },
    { id: 'ar-v9', front: 'يَوْمٌ', reading: 'yaumun', meaning: 'hari', example: 'اَلْيَوْمَ جَمِيلٌ (Hari ini indah)', notes: 'Jamak: أَيَّامٌ.' },
    { id: 'ar-v10', front: 'قَلْبٌ', reading: 'qalbun', meaning: 'hati', example: 'قَلْبٌ سَلِيمٌ (hati yang bersih)', notes: 'Jamak: قُلُوبٌ.' },
    { id: 'ar-v11', front: 'ذَهَبَ', reading: 'dzahaba', meaning: 'dia telah pergi', example: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ (Ahmad pergi ke pasar)', notes: 'Fi’il Madhi, Mudhari’-nya يَذْهَبُ.' },
    { id: 'ar-v12', front: 'قَرَأَ', reading: 'qara’a', meaning: 'dia telah membaca', example: 'قَرَأْتُ الْقُرْآنَ (Saya telah membaca Al-Quran)', notes: 'Akar: ق-ر-أ.' },
    { id: 'ar-v13', front: 'صَدِيقٌ', reading: 'shadiiqun', meaning: 'teman / sahabat', example: 'هُوَ صَدِيقِي (Dia temanku)', notes: 'Akar: ص-د-ق (jujur).' },
    { id: 'ar-v14', front: 'جَمِيلٌ', reading: 'jamiilun', meaning: 'indah / tampan / bagus', example: 'اَلْجَوُّ جَمِيلٌ (Cuacanya bagus)', notes: 'Untuk Muannats tambah ة → جَمِيلَةٌ.' }
  ],
  exercises: [
    {
      id: 'ar-ex1',
      type: 'mcq',
      difficulty: 'dasar',
      examTrack: 'Umum',
      topic: 'Gender (Mudzakkar vs Muannats)',
      prompt: 'Pilih kata tunjuk yang tepat untuk kata "مَدْرَسَةٌ" (sekolah):',
      tts: 'هٰذِهِ مَدْرَسَةٌ',
      options: ['هٰذَا مَدْرَسَةٌ', 'هٰذِهِ مَدْرَسَةٌ', 'ذٰلِكَ مَدْرَسَةٌ', 'أَنَا مَدْرَسَةٌ'],
      answer: 1,
      explanation: 'Kata مَدْرَسَةٌ berakhiran Ta Marbuthah (ة) sehingga berjenis Muannats (feminin). Kata tunjuk "ini" untuk Muannats adalah هٰذِهِ.'
    },
    {
      id: 'ar-ex2',
      type: 'mcq',
      difficulty: 'menengah',
      examTrack: 'TOAFL',
      topic: 'Sistem Akar Kata & Sharaf',
      prompt: 'Dari akar kata ك - ت - ب (menulis), manakah kata yang berarti "perpustakaan" (pola tempat مَفْعَلَة)?',
      options: ['كَاتِبٌ', 'مَكْتُوبٌ', 'مَكْتَبَةٌ', 'كَتَبَ'],
      answer: 2,
      explanation: 'Pola مَفْعَلَة menunjukkan tempat. Dari akar ك-ت-ب menjadi مَكْتَبَةٌ (tempat buku / perpustakaan).'
    },
    {
      id: 'ar-ex3',
      type: 'fill',
      difficulty: 'dasar',
      examTrack: 'Umum',
      topic: 'Dhomir Kepemilikan',
      prompt: 'Bagaimana menulis "bukuku" dalam bahasa Arab? (Gabungkan كِتَاب + akhiran -ku)',
      hint: 'Ketik dalam huruf Arab (boleh tanpa harakat)',
      accepted: ['كتابي', 'كِتَابِي'],
      explanation: 'Akhiran kepemilikan "saya" adalah ـِي. Maka كِتَابٌ + ـِي = كِتَابِي (kitaabii).'
    },
    {
      id: 'ar-ex4',
      type: 'reorder',
      difficulty: 'dasar',
      examTrack: 'Umum',
      topic: 'Jumlah Ismiyah',
      prompt: 'Susun kata berikut menjadi kalimat "Rumah itu besar" (baca dari kanan ke kiri / klik berurutan):',
      words: ['كَبِيرٌ', 'اَلْبَيْتُ'],
      answer: 'اَلْبَيْتُ كَبِيرٌ',
      explanation: 'Dalam kalimat nominal Arab, subjek (Mubtada = اَلْبَيْتُ) disebut lebih dulu memakai الـ, diikuti predikat (Khabar = كَبِيرٌ) bertanwin.'
    },
    {
      id: 'ar-ex5',
      type: 'match',
      difficulty: 'dasar',
      examTrack: 'Umum',
      topic: 'Kosakata Akar & Ibadah',
      prompt: 'Pasangkan kata Arab dengan maknanya:',
      pairs: [
        { left: 'اِقْرَأْ', right: 'Bacalah!' },
        { left: 'اَلْعَالَمِينَ', right: 'Seluruh alam' },
        { left: 'مُعَلِّمٌ', right: 'Guru / Pengajar' },
        { left: 'سَيَّارَةٌ', right: 'Mobil' }
      ],
      explanation: 'Mengenal akar kata dan pecahan kata ibadah mempercepat pemahaman teks Arab.'
    },
    {
      id: 'ar-ex6',
      type: 'translate',
      difficulty: 'menengah',
      examTrack: 'TOAFL',
      topic: 'Teks Gundul ke Latin/Arti',
      prompt: 'Arti kalimat tanpa harakat berikut dalam bahasa Indonesia: "أنا طالب في المدرسة"',
      accepted: ['saya pelajar di sekolah', 'saya murid di sekolah', 'saya siswa di sekolah', 'aku murid di sekolah', 'aku pelajar di sekolah'],
      explanation: 'أَنَا (saya) + طَالِبٌ (pelajar) + فِي (di) + الْمَدْرَسَةِ (sekolah).'
    },
    {
      id: 'ar-ex7',
      type: 'mcq',
      difficulty: 'dasar',
      examTrack: 'Umum',
      topic: 'Listening Arab',
      prompt: 'Dengarkan audio lalu pilih arti yang tepat:',
      tts: 'السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟',
      options: [
        'Selamat tinggal, sampai jumpa besok.',
        'Semoga keselamatan atasmu, apa kabarmu?',
        'Saya ingin pergi ke bandara sekarang.',
        'Buku ini ada di atas meja.'
      ],
      answer: 1,
      explanation: 'السَّلَامُ عَلَيْكُمْ (keselamatan atasmu) dan كَيْفَ حَالُكَ؟ (bagaimana keadaanmu / apa kabarmu?).'
    },
    {
      id: 'ar-ex8',
      type: 'mcq',
      difficulty: 'ujian',
      examTrack: 'TOAFL',
      topic: 'TOAFL Tarakiib (Inna wa Akhawatuha)',
      prompt: 'Pilih bentuk I’rab yang benar: "إِنَّ ___ مُجْتَهِدٌ" (Sesungguhnya pelajar itu rajin)',
      options: ['الطَّالِبُ', 'الطَّالِبَ', 'الطَّالِبِ', 'طَالِبًا'],
      answer: 1,
      explanation: 'Huruf إِنَّ menashabkan Isim-nya (fathah → الطَّالِبَ) dan merafa’kan Khabar-nya (dhammah → مُجْتَهِدٌ).'
    },
    {
      id: 'ar-ex9',
      type: 'mcq',
      difficulty: 'ujian',
      examTrack: 'TOAFL',
      topic: 'TOAFL Tarakiib (Kana wa Akhawatuha)',
      prompt: 'Lengkapi kalimat berikut: "كَانَ الْمُدَرِّسُ ___" (Dahulu guru itu hadir)',
      options: ['حَاضِرٌ', 'حَاضِرًا', 'حَاضِرٍ', 'حَاضِرُونَ'],
      answer: 1,
      explanation: 'Kebalikan dari إِنَّ, kata kerja كَانَ merafa’kan Isim-nya (الْمُدَرِّسُ) dan menashabkan Khabar-nya (حَاضِرًا).'
    },
    {
      id: 'ar-ex10',
      type: 'mcq',
      difficulty: 'ujian',
      examTrack: 'TOAFL',
      topic: 'TOAFL Qawaid (‘Adad & Ma’dud)',
      prompt: 'Pilih susunan bilangan 3–10 yang benar untuk "lima buku" (كِتَاب adalah Mudzakkar):',
      options: ['خَمْسُ كُتُبٍ', 'خَمْسَةُ كُتُبٍ', 'خَمْسَةُ كِتَابٍ', 'خَمْسُ كِتَابًا'],
      answer: 1,
      explanation: 'Aturan angka 3–10: bilangan BERLAWANAN gender dengan bentuk tunggal bendanya (كِتَاب mudzakkar → خَمْسَةُ muannats), dan bendanya berbentuk jamak majrur (كُتُبٍ).'
    }
  ],
  readings: [
    {
      id: 'ar-r1',
      difficulty: 'dasar',
      examTrack: 'Umum',
      level: 'A1–A2 · Perkenalan & Rutinitas',
      title: 'يَوْمِيَّاتُ طَالِبٍ (Keseharian Seorang Pelajar)',
      summary: 'Gunakan tombol "Harakat ON/OFF" di atas teks untuk menguji kemampuan membaca teks gundul!',
      paragraphs: [
        'اِسْمِي زَيْدٌ. أَنَا طَالِبٌ مِنْ إِنْدُونِيسِيَا. أَسْكُنُ فِي بَيْتٍ قَرِيبٍ مِنَ الْمَسْجِدِ.',
        'فِي الصَّبَاحِ أَقْرَأُ الْقُرْآنَ ثُمَّ أَذْهَبُ إِلَى الْمَدْرَسَةِ. أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ كَثِيرًا.'
      ],
      glossary: {
        'اِسْمِي': { reading: 'ismii', meaning: 'namaku' },
        'طَالِبٌ': { reading: 'thaalibun', meaning: 'pelajar / mahasiswa' },
        'أَسْكُنُ': { reading: 'askunu', meaning: 'saya tinggal' },
        'قَرِيبٍ': { reading: 'qariibin', meaning: 'dekat' },
        'أَقْرَأُ': { reading: 'aqra’u', meaning: 'saya membaca' },
        'أَذْهَبُ': { reading: 'adzhabu', meaning: 'saya pergi' },
        'أُحِبُّ': { reading: 'uhibbu', meaning: 'saya menyukai' },
        'كَثِيرًا': { reading: 'katsiiran', meaning: 'sangat / banyak' }
      }
    },
    {
      id: 'ar-r2',
      difficulty: 'menengah',
      examTrack: 'Umum',
      level: 'A2–B1 · Dialog Sehari-hari',
      title: 'فِي الْمَكْتَبَةِ (Di Perpustakaan)',
      summary: 'Dialog singkat memakai kosakata akar ك-ت-ب dan ع-ل-م.',
      paragraphs: [
        'أَحْمَدُ: السَّلَامُ عَلَيْكُمْ يَا صَدِيقِي. مَاذَا تَقْرَأُ الْيَوْمَ؟',
        'عُمَرُ: وَعَلَيْكُمُ السَّلَامُ. أَقْرَأُ كِتَابًا جَدِيدًا عَنِ الْعِلْمِ وَالتَّارِيخِ فِي هٰذِهِ الْمَكْتَبَةِ.'
      ],
      glossary: {
        'صَدِيقِي': { reading: 'shadiiqii', meaning: 'temanku' },
        'مَاذَا': { reading: 'maadzaa', meaning: 'apa yang' },
        'تَقْرَأُ': { reading: 'taqra’u', meaning: 'kamu membaca' },
        'الْيَوْمَ': { reading: 'al-yauma', meaning: 'hari ini' },
        'كِتَابًا': { reading: 'kitaaban', meaning: 'sebuah buku' },
        'الْعِلْمِ': { reading: 'al-‘ilmi', meaning: 'ilmu pengetahuan' },
        'الْمَكْتَبَةِ': { reading: 'al-maktabati', meaning: 'perpustakaan' }
      }
    },
    {
      id: 'ar-r3',
      difficulty: 'ujian',
      examTrack: 'TOAFL',
      level: 'TOAFL · Qira’ah Ilmiah',
      title: 'أَهَمِّيَّةُ اللُّغَةِ الْعَرَبِيَّةِ فِي الْبَحْثِ الْعِلْمِيِّ (Teks Gaya TOAFL)',
      summary: 'Bacaan akademik khas ujian TOAFL. Coba matikan Harakat untuk melatih pemahaman struktur Nahwu.',
      paragraphs: [
        'تُعَدُّ اللُّغَةُ الْعَرَبِيَّةُ مِنْ أَقْدَمِ اللُّغَاتِ الْحَيَّةِ الَّتِي سَاهَمَتْ فِي نَقْلِ الْعُلُومِ وَالْمَعَارِفِ الْإِنْسَانِيَّةِ عَبْرَ التَّارِيخِ.',
        'وَيَحْتَاجُ الطَّالِبُ فِي الْجَامِعَةِ إِلَى إِتْقَانِ الْقَوَاعِدِ النَّحْوِيَّةِ لِكَيْ يَفْهَمَ النُّصُوصَ التُّرَاثِيَّةَ وَالْحَدِيثَةَ فَهْمًا سَلِيمًا.'
      ],
      glossary: {
        'تُعَدُّ': { reading: 'tu‘addu', meaning: 'dianggap / tergolong' },
        'سَاهَمَتْ': { reading: 'saahamat', meaning: 'berkontribusi' },
        'الْمَعَارِفِ': { reading: 'al-ma‘aarifi', meaning: 'pengetahuan-pengetahuan' },
        'إِتْقَانِ': { reading: 'itqaani', meaning: 'penguasaan mendalam' },
        'النُّصُوصَ': { reading: 'an-nushuusha', meaning: 'teks-teks (jamak dari نَصّ)' },
        'التُّرَاثِيَّةَ': { reading: 'at-turaatsiyyah', meaning: 'klasik / warisan khazanah' },
        'سَلِيمًا': { reading: 'saliiman', meaning: 'yang benar / lurus' }
      }
    }
  ],
  exams: [
    {
      id: 'ar-exam-1',
      examTrack: 'Dasar A1–B1',
      difficulty: 'dasar',
      title: 'Simulasi Dasar Bahasa Arab (A1–B1)',
      durationSeconds: 420,
      description: '7 soal meliputi Listening, Gender Kata Benda, Akar Kata, Teks Gundul, dan Makna Ibadah.',
      questions: [
        {
          id: 'ae1',
          section: 'Listening',
          tts: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ فِي الصَّبَاحِ',
          prompt: 'Dengarkan kalimat audio. Kapan pembicara pergi ke sekolah?',
          options: ['Di pagi hari', 'Di malam hari', 'Pada hari Jumat', 'Di sore hari'],
          answer: 0,
          explanation: 'فِي الصَّبَاحِ (fish-shabaah) berarti "di pagi hari".'
        },
        {
          id: 'ae2',
          section: 'Tata Bahasa (Gender)',
          prompt: 'Manakah kelompok kata yang SEMUANYA berjenis Muannats (feminin)?',
          options: [
            'كِتَابٌ — قَلَمٌ — بَيْتٌ',
            'مَدْرَسَةٌ — سَيَّارَةٌ — شَمْسٌ',
            'طَالِبٌ — مَكْتَبٌ — يَوْمٌ',
            'مَاءٌ — عِلْمٌ — قَلْبٌ'
          ],
          answer: 1,
          explanation: 'مَدْرَسَةٌ dan سَيَّارَةٌ berakhiran ة, sedangkan شَمْسٌ (matahari) adalah Muannats maknawi dalam bahasa Arab.'
        },
        {
          id: 'ae3',
          section: 'Akar Kata (Wazan)',
          prompt: 'Jika akar ع-ل-م berarti ilmu, maka kata مَعْلُومَاتٌ paling tepat berarti:',
          options: ['Informasi / hal-hal yang diketahui', 'Orang yang tidur', 'Sekolah dasar', 'Buku tulis'],
          answer: 0,
          explanation: 'مَعْلُوم berarti yang diketahui, bentuk jamaknya مَعْلُومَات berarti informasi.'
        },
        {
          id: 'ae4',
          section: 'Baca Teks Gundul',
          prompt: 'Makna kalimat tanpa harakat: "البيت كبير وجميل" adalah:',
          options: ['Sekolah itu kecil dan jauh', 'Rumah itu besar dan indah', 'Mobil itu baru dan cepat', 'Buku itu mahal dan tebal'],
          answer: 1,
          explanation: 'البيت (rumah itu) + كبير (besar) + و (dan) + جميل (indah).'
        },
        {
          id: 'ae5',
          section: 'Makna Ibadah',
          prompt: 'Pada bacaan "رَبِّ الْعَالَمِينَ", kata الْعَالَمِينَ berarti:',
          options: ['Para malaikat', 'Seluruh alam semesta', 'Hari pembalasan', 'Jalan yang lurus'],
          answer: 1,
          explanation: 'الْعَالَمِينَ adalah bentuk jamak dari عَالَم yang berarti seluruh alam.'
        },
        {
          id: 'ae6',
          section: 'Dhomir',
          prompt: 'Bagaimana mengungkapkan "sekolah kami" dalam bahasa Arab?',
          options: ['مَدْرَسَتِي', 'مَدْرَسَتُنَا', 'مَدْرَسَتُكَ', 'مَدْرَسَتُهُ'],
          answer: 1,
          explanation: 'Ta Marbuthah (ة) berubah menjadi ت terbuka saat disambung dhomir. Akhiran "kami" adalah نَا → مَدْرَسَتُنَا.'
        },
        {
          id: 'ae7',
          section: 'Dialek vs Fusha',
          prompt: 'Ungkapan dialek Mesir (Amiyah) untuk menanyakan "Apa kabar?" adalah:',
          options: ['إِزَّيَّك؟ (Izzayyak?)', 'شُكْرًا (Syukran)', 'مَعَ السَّلَامَة', 'عَفْوًا'],
          answer: 0,
          explanation: 'إِزَّيَّك (Izzayyak untuk lk / Izzayyik untuk pr) adalah sapaan "apa kabar" paling populer di Mesir.'
        }
      ]
    },
    {
      id: 'ar-exam-toafl',
      examTrack: 'TOAFL',
      difficulty: 'ujian',
      title: 'Simulasi Khusus TOAFL (Istima’, Tarakiib/Nahwu-Sharaf & Qira’ah)',
      durationSeconds: 540,
      description: '8 soal berstandar TOAFL UIN/Perguruan Tinggi: Listening akademik, kaidah Nahwu (I’rab, Inna/Kana, ‘Adad-Ma’dud), Sharaf, dan Qira’ah teks gundul.',
      questions: [
        {
          id: 'at1',
          section: 'TOAFL Istima’ (Listening)',
          tts: 'تُعْقَدُ النَّدْوَةُ الْعِلْمِيَّةُ فِي الْقَاعَةِ الرَّئِيسِيَّةِ السَّاعَةَ التَّاسِعَةَ صَبَاحًا',
          prompt: 'Dengarkan pengumuman akademik berikut. Di mana seminar ilmiah akan diselenggarakan?',
          options: [
            'Di perpustakaan pusat jam 8 pagi',
            'Di aula utama pada pukul 9 pagi',
            'Di masjid kampus setelah Dzuhur',
            'Di laboratorium bahasa sore hari'
          ],
          answer: 1,
          explanation: 'فِي الْقَاعَةِ الرَّئِيسِيَّةِ (di aula utama) dan السَّاعَةَ التَّاسِعَةَ صَبَاحًا (jam 9 pagi).'
        },
        {
          id: 'at2',
          section: 'TOAFL Tarakiib (Nahwu)',
          prompt: 'Pilih susunan I’rab yang paling tepat: "قَرَأَ ___ الْكِتَابَ"',
          options: ['الطَّالِبُ', 'الطَّالِبَ', 'الطَّالِبِ', 'طَالِبٍ'],
          answer: 0,
          explanation: 'الطَّالِبُ berkedudukan sebagai Fa’il (subjek pelaku) dari kata kerja قَرَأَ, sehingga wajib Marfu’ (berharakat dhammah).'
        },
        {
          id: 'at3',
          section: 'TOAFL Tarakiib (Inna)',
          prompt: 'Perbaiki kata di dalam kurung: "إِنَّ (الْمُسْلِمُونَ) صَادِقُونَ"',
          options: ['الْمُسْلِمَانِ', 'الْمُسْلِمِينَ', 'الْمُسْلِمُ', 'الْمُسْلِمَاتُ'],
          answer: 1,
          explanation: 'Isim إِنَّ wajib Manshub. Tanda nashab untuk Jamak Mudzakkar Salim adalah huruf ي (ـِينَ) → الْمُسْلِمِينَ.'
        },
        {
          id: 'at4',
          section: 'TOAFL Tarakiib (Idhafah)',
          prompt: 'Dalam susunan Idhafah (kata majemuk) "بَابُ الْمَسْجِدِ", kata الْمَسْجِدِ berharakat kasrah karena:',
          options: ['Sebagai Fa’il', 'Sebagai Mudhaf Ilaih (Majrur)', 'Sebagai Maf’ul Bih', 'Sebagai Khabar Kana'],
          answer: 1,
          explanation: 'Kata kedua dalam Idhafah adalah Mudhaf Ilaih yang hukumnya selalu Majrur (kasrah).'
        },
        {
          id: 'at5',
          section: 'TOAFL Sharaf (Wazan)',
          prompt: 'Bentuk Mashdar (kata benda verbal) yang benar dari fi’il عَلَّمَ (mengajar, wazan فَعَّلَ) adalah:',
          options: ['تَعْلِيمٌ', 'عِلْمٌ', 'مُعَلِّمٌ', 'عَالِمٌ'],
          answer: 0,
          explanation: 'Wazan فَعَّلَ (mudha’af ‘ain) memiliki pola mashdar تَفْعِيلٌ → عَلَّمَ - يُعَلِّمُ - تَعْلِيمٌ.'
        },
        {
          id: 'at6',
          section: 'TOAFL ‘Adad & Ma’dud',
          prompt: 'Pilih terjemahan yang benar untuk "tujuh siswi" (طَالِبَةٌ adalah Muannats):',
          options: ['سَبْعَةُ طَالِبَاتٍ', 'سَبْعُ طَالِبَاتٍ', 'سَبْعُ طَالِبَةٍ', 'سَبْعَةُ طَالِبَةً'],
          answer: 1,
          explanation: 'Karena طَالِبَةٌ Muannats, bilangan 3–10 harus berlawanan (Mudzakkar = سَبْعُ tanpa ة) diikuti jamak majrur طَالِبَاتٍ.'
        },
        {
          id: 'at7',
          section: 'TOAFL Qira’ah (Teks Gundul)',
          passage: 'يحتاج الباحث إلى المراجع الموثوقة قبل كتابة الرسالة الجامعية لتكون نتائجه دقيقة.',
          prompt: 'Berdasarkan teks tanpa harakat di atas, apa yang dibutuhkan peneliti sebelum menulis skripsi/tesis?',
          options: [
            'Referensi/sumber tepercaya (المراجع الموثوقة)',
            'Izin perjalanan ke luar negeri',
            'Dana penelitian dari bank',
            'Mesin cetak baru'
          ],
          answer: 0,
          explanation: 'يحتاج الباحث إلى المراجع الموثوقة = Peneliti membutuhkan referensi-referensi yang tepercaya.'
        },
        {
          id: 'at8',
          section: 'TOAFL Qira’ah (Sinonim Konteks)',
          passage: 'يحتاج الباحث إلى المراجع الموثوقة قبل كتابة الرسالة الجامعية لتكون نتائجه دقيقة.',
          prompt: 'Kata "دقيقة" pada akhir kalimat di atas bermakna:',
          options: ['Menit (waktu)', 'Akurat / teliti', 'Panjang lebar', 'Terlambat'],
          answer: 1,
          explanation: 'Dalam konteks hasil riset (نتائجه دقيقة), دقيقة berarti akurat / teliti (bukan "menit").'
        }
      ]
    }
  ]
};
