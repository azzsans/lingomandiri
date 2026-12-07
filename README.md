# LingoMandiri — Belajar Bahasa Inggris, Arab & Jepang (Gratis · Offline-First · Android & PC)

Aplikasi belajar bahasa asing mandiri yang terinspirasi oleh metodologi terstruktur Volingo, dibuat **100% gratis tanpa langganan, tanpa iklan, dan tanpa ketergantungan server berbayar**.

## Fitur Utama
1. **3 Bahasa Terstruktur (Inggris, Arab, Jepang)** dengan progres terpisah:
   - **🇬🇧 Bahasa Inggris:** Anti-jebakan khas Indonesia (`a/an/the`, `is/am/are`, `in/on/at`), 6 tenses inti, TOEIC Business English, **IELTS Writing Task 1 & 2 Blueprint (contoh esai Band 8.5)**, dan **IELTS Speaking Part 2 Timer**.
   - **🇸🇦 Bahasa Arab:** 28 huruf Hijaiyah (bentuk sambung), **Sistem Akar Kata (Wazan)**, **Toggle Harakat ON/OFF** (latihan membaca teks gundul), **Toggle Latin ON/OFF**, dan **Bedah Ibadah Kata per Kata** (Al-Fatihah, Al-Ikhlas, Doa Harian).
   - **🇯🇵 Bahasa Jepang:** Chart Hiragana & Katakana dengan audio, **Kanji Anti-Lupa** (radikal, cerita pengingat, urutan goresan + **Kanvas Latihan Tulis Tangan**), konverter otomatis **Romaji → Kana**, dan **Bantuan Baca 3 Tahap** (`Romaji` ↔ `Kana` ↔ `Kanji`).
2. **Sistem Spaced Repetition (SM-2) ala Anki:** Penjadwalan ulang otomatis (`Lupa`, `Sulit`, `Ingat`, `Mudah`) + **Tambah/Import Deck Massal (CSV/TSV/JSON)**.
3. **5 Tipe Latihan Interaktif:** Pilihan ganda, isian, urutkan kata, terjemahan (dengan detektor kesalahan khas Indonesia), dan pasangkan — lengkap dengan pembahasan otomatis.
4. **Audio Bawaan Sistem (Gratis & Offline):** Memanfaatkan Web Speech API (`en`, `ar`, `ja`) dengan pengaturan kecepatan bicara.
5. **Bacaan Terkurasi & Simulasi Ujian Bertimer:** Ketuk kata untuk arti + simpan langsung ke SRS, serta ujian bertimer dengan riwayat skor.
6. **Portabel Penuh (HP Android ↔ PC):**
   - **Export / Import `.json`** (offline, pindah lewat kabel/Drive/WA).
   - **Opsional Sinkronisasi Cloud Gratis (GitHub Gist)** di tab Pengaturan.

---

## Cara Pakai di PC / Laptop
Tidak perlu install Node.js atau `npm`:
```bash
cd lingomandiri
python3 start_app.py
```
Buka `http://127.0.0.1:8080` di Chrome/Edge. Kamu juga bisa klik ikon **Install App** di bilah alamat Chrome/Edge agar LingoMandiri tampil sebagai aplikasi desktop mandiri.

## Cara Bawa ke HP Android (Gratis Selamanya)
1. Upload folder `lingomandiri` ke layanan hosting statis gratis:
   - **Netlify Drop** (`https://app.netlify.com/drop` — cukup drag-and-drop folder `lingomandiri`), atau
   - **GitHub Pages** / **Cloudflare Pages**.
2. Buka link pribadi tersebut di **Google Chrome Android**.
3. Ketuk menu **⋮ (kanan atas) → Install app / Tambahkan ke layar utama**.
4. Setelah terpasang, seluruh materi & database lokal (`IndexedDB` + `Service Worker`) **berjalan 100% offline** tanpa kuota internet!
