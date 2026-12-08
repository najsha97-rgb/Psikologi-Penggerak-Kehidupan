# Psikologi Penggerak Kehidupan · النَّفْسُ... فِي تَحْرِيكِهَا الحَيَاةُ

Projek penyusunan dan pembangunan Aplikasi Web Progresif (PWA) Dwibahasa Arab-Melayu bagi kitab **النَّفْسُ... فِي تَحْرِيكِهَا الحَيَاةُ** (*al-Nafs fī Taḥrīkihā al-Ḥayāh* — **Psikologi Penggerak Kehidupan**) dalam siri *Iḥyā’ Fiqh al-Da‘wah* karya **Muḥammad Aḥmad al-Rāsyid** *raḥimahullāh* (Cetakan Kedua Dār al-Ummah li al-Nasyr wa al-Tawzī‘, Riyadh, 1431H / 2010M, 239 halaman bercetak / 242 halaman PDF).

> **Suntingan dan susunan web-PWA oleh:** `@Nagieb.SY`

## Struktur Kandungan (9 Bahagian Teks + Kulit · 59 Subtopik Fihris)
- **Kulit & Epigraf:** *al-Īmā’ fī Lawḥah al-Ghilāf* (`PDF 1–4`, 1 subtopik pembuka)
- **Mukadimah:** *Muqaddimah* — مُقَدِّمَةٌ (`hlm. 3–6`, 1 subtopik)
- **Bab 1:** *al-Ṣūrah al-Nafsiyyah li al-Ḥayāh* — الصُّورَةُ النَّفْسِيَّةُ لِلْحَيَاةِ (`hlm. 7–40`, 8 subtopik)
- **Bab 2:** *al-Nafs al-Wāmiḍah* — النَّفْسُ الوَامِضَةُ (`hlm. 41–64`, 8 subtopik)
- **Bab 3:** *al-Nafs al-Nābiḍah* — النَّفْسُ النَّابِضَةُ (`hlm. 65–100`, 9 subtopik)
- **Bab 4:** *al-Nafs al-Nāfiḍah* — النَّفْسُ النَّافِضَةُ (`hlm. 101–130`, 10 subtopik)
- **Bab 5:** *al-Nadhīr* — النَّذِيرُ (`hlm. 131–156`, 5 subtopik)
- **Bab 6:** *al-Hadīr* — الهَدِيرُ (`hlm. 157–188`, 6 subtopik)
- **Bab 7:** *al-Nafīr* — النَّفِيرُ (`hlm. 189–232`, 9 subtopik)
- **Khatimah:** *Khātimah* — خَاتِمَةٌ (`hlm. 233–239`, 2 subtopik)

## Status Fasa Semasa (Fasa 1 & Asas Web-PWA Selesai — Sedia Untuk Terjemahan Bab Demi Bab)
- [x] Penjanaan imej halaman penuh PDF (`sumber_arab/pages_img/p001.png` – `p242.png`).
- [x] Pengekstrakan OCR Arab (`WinRT ar-SA`) dengan pembetulan susunan RTL (`sumber_arab/ocr_raw_pages.json`).
- [x] Penstrukturan korpus JSON (`sumber_arab/al_nafs_pages.json`) dan pecahan Markdown mengikut Bahagian/Bab (`sumber_arab/00_*` – `09_*` + `NASKHAH_ARAB_LENGKAP.md`).
- [x] Pemetaan indeks induk `FIHRIS_AL_NAFS.md` dan penyelarasan piawaian `PANDUAN_PENYELARASAN.md`.
- [x] Asas Projek Web-PWA (`index.html`, `styles.css`, `app.js`, `data.js`, `manifest.json`, `sw.js`, `wrangler.jsonc`, `.assetsignore`, `.gitignore`, `START_LOCALHOST.bat`) selari dengan siri *Rasā’il al-‘Ayn* termasuk 4 tema (`system/light/sepia/dark`), modal Kaedah Transliterasi JAKIM–DBP, Kotak Muzik Nasyid, Carian Pintar Dwibahasa, dan skema folder `sumber_arab/bilingual_data/`.
- [ ] Fasa 2: Semakan & penyuntingan teks Arab (bertasykil penuh mengikut Fasal 59) selari dengan imej asal serta terjemahan lengkap dwibahasa bab demi bab + nota kaki mengikut `PANDUAN_PENYELARASAN.md`.
- [ ] Fasa 3: Pengisian penuh `data.js` (Ringkasan, Mutiara Kata, Glosari, Kuiz, Tokoh Ulama, Bibliografi, dan Infografik) serta pengesahan akhir Web-PWA.
