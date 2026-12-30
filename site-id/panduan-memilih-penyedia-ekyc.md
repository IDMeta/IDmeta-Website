# Cara memilih penyedia e-KYC di Indonesia

Halaman kanonis: https://www.idmetagroup.id/panduan-memilih-penyedia-ekyc  
Bahasa: Indonesia  
Penerbit: IDmeta (IDmeta Pty Ltd, Melbourne, Australia; kantor Jakarta)  
Terbit: 2026-12-29

Setiap demo vendor terlihat meyakinkan. Sepuluh pertanyaan ini membantu Anda melihat lebih jauh dari demo, dan bisa langsung dipakai dalam RFP atau uji coba.

## Jawaban singkat

Penyedia e-KYC yang baik di Indonesia harus bisa membuktikan empat hal: **dasar akses verifikasi ke Dukcapil** untuk kasus penggunaan Anda, **liveness dan deteksi injeksi yang diuji** pihak independen, **pemrosesan data sesuai UU PDP**, dan **hasil yang bisa diaudit** untuk kebutuhan APU PPT. Mintalah bukti tertulis, bukan presentasi. Sepuluh pertanyaan di bawah ini bisa langsung dipakai dalam RFP atau uji coba.

## Tiga jenis penyedia yang akan Anda temui

Masing-masing punya kekuatan. Pertanyaannya adalah apa yang dibutuhkan alur Anda.

### 01 · Penyelenggara sertifikasi elektronik

Penyedia lokal berlisensi PSrE yang menggabungkan verifikasi identitas dengan sertifikat dan tanda tangan elektronik. Kuat bila kebutuhan utama Anda adalah tanda tangan elektronik di Indonesia.

### 02 · Penyedia API verifikasi lokal

Fokus pada pengecekan data identitas dan biometrik untuk pasar Indonesia. Cocok untuk alur satu negara.

### 03 · Penyedia global

Kuat di verifikasi dokumen dan biometrik lintas negara. Cakupan sumber pemerintah Indonesia perlu dicek satu per satu.

## 10 pertanyaan untuk calon penyedia e-KYC

Salin ke RFP Anda. Untuk setiap pertanyaan, mintalah jawaban tertulis dan buktinya.

1. **Apa dasar akses Anda ke verifikasi Dukcapil?** Minta penjelasan tertulis tentang hak akses atau kerja sama yang dipakai, dan apakah berlaku untuk kasus penggunaan Anda.
2. **Apa yang dikembalikan saat pengecekan gagal?** Alasan yang bisa ditindaklanjuti dan diaudit, bukan hanya skor.
3. **Siapa yang menguji liveness Anda, dengan standar apa, level berapa, dan kapan?** ISO/IEC 30107-3 adalah standar untuk serangan presentasi. Minta nama laboratorium dan tanggal laporannya.
4. **Bagaimana Anda mendeteksi serangan injeksi?** Kamera virtual, emulator, dan aplikasi yang dimodifikasi tidak tercakup ISO/IEC 30107-3. Tanyakan pengujian terhadap CEN/TS 18099.
5. **Bagaimana KTP-el diperiksa?** Deteksi editan dan pemalsuan, bukan hanya OCR.
6. **Di mana data biometrik diproses dan disimpan, dan berapa lama?** Penting untuk UU PDP: data biometrik adalah data pribadi yang bersifat spesifik. Lihat [panduan UU PDP](https://www.idmetagroup.id/uu-pdp-ekyc).
7. **Apa saja yang tercakup dalam satu integrasi?** Screening APU PPT, KYB, formulir, dan tanda tangan elektronik dalam satu alur, atau vendor terpisah untuk masing-masing?
8. **Bagaimana alurnya di ponsel murah dan koneksi lambat?** Minta uji coba di perangkat dan jaringan nasabah Anda sendiri.
9. **Bisakah alur yang sama dipakai di negara lain?** Relevan bila Anda berekspansi ke Filipina, Malaysia, atau Australia.
10. **Bagaimana model harganya?** Per verifikasi, per modul, atau paket, dan bagaimana pengecekan yang gagal atau diulang dihitung.

## Cara menjalankan uji coba yang adil

Uji coba yang baik membandingkan penyedia dengan data dan serangan yang sama.

### Tetapkan ukuran keberhasilan (Sebelum)

Sepakati dulu apa yang diukur.

- **Ukur:** Tingkat penyelesaian onboarding, waktu verifikasi, tingkat lolos palsu dan tolak palsu pada sampel yang Anda kenal, serta kualitas alasan penolakan.
- **Sampel:** Gunakan nasabah dari berbagai daerah, perangkat, dan kondisi jaringan.

### Uji dengan serangan yang realistis (Selama)

Minta penyedia menunjukkan bagaimana sistemnya menangani serangan yang Anda khawatirkan.

- **Uji:** Foto layar, video ulang, dokumen yang diedit, dan data asli milik orang lain.
- **Bukti:** Minta laporan per kasus dengan kode alasan dan jejak audit.

**Catatan:** jangan menguji dengan data pribadi nasabah tanpa dasar pemrosesan yang jelas berdasarkan UU PDP.

## Bagaimana IDmeta menjawab sepuluh pertanyaan ini

IDmeta termasuk di antara penyedia yang memiliki akses terakreditasi atau resmi ke layanan verifikasi pemerintah di berbagai pasar, termasuk Australia, Indonesia, dan Filipina, dan menjalankan pengecekan ini dalam satu Trust Flow yang dapat dikonfigurasi melalui API, SDK, atau Direct Link tanpa kode. Di Indonesia, pengecekan Dukcapil dijalankan sejauh hak akses diberikan untuk kasus penggunaan Anda.

- **Satu Trust Flow, beberapa negara:** Indonesia, Filipina, Malaysia, dan Australia dalam satu integrasi.
- **Liveness dan face match:** Dengan sinyal deepfake dan serangan injeksi.
- **APU PPT dan KYB:** Screening sanksi dan PEP, pemantauan berkelanjutan, dan pemeriksaan perusahaan.
- **Formulir dan tanda tangan elektronik:** Dalam perjalanan onboarding yang sama.
- **Direct Link:** Berjalan di browser ponsel tanpa instal aplikasi.

Status:
- Bersertifikat: ISO/IEC 27001
- Sedang berjalan, belum diterbitkan: iBeta ISO/IEC 30107-3 (deteksi serangan presentasi)

## Pertanyaan yang sering diajukan

### Apa yang dimaksud penyedia e-KYC?

Perusahaan yang menyediakan layanan verifikasi identitas nasabah secara elektronik, seperti pengecekan dokumen, liveness, face match, dan pengecekan data ke sumber pemerintah, yang diintegrasikan ke alur onboarding lembaga Anda.

### Apakah semua penyedia e-KYC bisa mengakses Dukcapil?

Hak akses verifikasi data kependudukan diberikan Kementerian Dalam Negeri kepada lembaga pengguna melalui perjanjian kerja sama. Tanyakan dasar akses penyedia dan apakah berlaku untuk kasus penggunaan Anda.

### Apakah sertifikat ISO/IEC 30107-3 sudah cukup?

Belum sepenuhnya. Standar itu menguji serangan presentasi di kamera. Serangan injeksi perlu bukti terpisah, misalnya pengujian terhadap CEN/TS 18099.

### Apa yang perlu disiapkan sebelum uji coba?

Ukuran keberhasilan, sampel nasabah dan perangkat yang mewakili, skenario serangan, dan dasar pemrosesan data sesuai UU PDP.

### Bisakah saya mendapatkan daftar periksa ini dalam bentuk dokumen?

Bisa. Hubungi kami melalui halaman kontak dan kami kirimkan versi yang siap dipakai dalam RFP Anda.

## Sumber

1. [ISO, ISO/IEC 30107-3:2023 Biometric presentation attack detection, Part 3: Testing and reporting](https://www.iso.org/standard/79520.html)
2. [EVS, CEN/TS 18099:2024 Biometric data injection attack detection](https://www.evs.ee/en/cen-ts-18099-2024)
3. [JDIH Komdigi, UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi](https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undang-undang-nomor-27-tahun-2022)
4. [Setkab RI, Hanya Akses Verifikasi, Ombudsman Anggap Sistem Pemanfaatan Data Kependudukan Aman, Juli 2019](https://setkab.go.id/?p=164099)
5. [OJK, Siaran Pers: OJK Terbitkan Aturan Baru Penerapan Program APU PPT dan PPPSPM (POJK 8/2023), 16 Juni 2023](https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-Terbitkan-Aturan-Baru-Penerapan-Program-APU-PPT-dan-Pencegahan-Pendanaan-Proliferasi-Senjata-Pemusnah-Massal.aspx)

## Panduan terkait

- [e-KYC Indonesia](https://www.idmetagroup.id/ekyc-indonesia.md)
- [UU PDP dan e-KYC](https://www.idmetagroup.id/uu-pdp-ekyc.md)
- [Serangan deepfake pada e-KYC](https://www.idmetagroup.id/serangan-deepfake-ekyc.md)
- [Strategi anti fraud OJK](https://www.idmetagroup.id/strategi-anti-fraud-ojk.md)

Kontak: https://www.idmetagroup.id/kontak · verify@idmetagroup.com · IDmeta Indonesia · Noble House lantai 30, Jl. Dr. Ide Anak Agung Gde Agung Kav E.4 No. 2, Kuningan, Jakarta Selatan 12950
