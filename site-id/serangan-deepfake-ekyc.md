# Serangan deepfake pada e-KYC: cara kerja dan cara menghentikannya

Halaman kanonis: https://www.idmetagroup.id/serangan-deepfake-ekyc  
Bahasa: Indonesia  
Versi bahasa Inggris: https://idmetagroup.com/deepfake-kyc-attacks  
Penerbit: IDmeta (IDmeta Pty Ltd, Melbourne, Australia; kantor Jakarta)  
Terbit: 2026-12-29

Dulu, wajah di layar adalah bukti yang cukup kuat. Sekarang tidak lagi. Begini cara penipu memakai AI untuk menembus onboarding jarak jauh, apa yang sebenarnya diuji oleh standar, dan pengecekan mana yang masih bertahan.

## Jawaban singkat

Penipu memakai AI generatif untuk menembus verifikasi identitas jarak jauh dengan tiga cara: menunjukkan wajah atau dokumen palsu ke kamera (**serangan presentasi**), memasukkan video sintetis langsung ke aplikasi sehingga kamera tidak pernah melihat orang sungguhan (**serangan injeksi**), dan mengirim **dokumen identitas palsu buatan AI**. Pada November 2024, FinCEN di Amerika Serikat memperingatkan lembaga keuangan tentang meningkatnya laporan transaksi mencurigakan yang menggambarkan media deepfake untuk mengelabui verifikasi identitas. Tidak ada satu pengecekan yang menghentikan ketiganya. Yang bertahan adalah lapisan: forensik dokumen, liveness pasif yang diuji pihak independen, deteksi serangan injeksi, face match, dan pengecekan ke data pemerintah, seperti Dukcapil, sejauh tersedia.

## Tiga cara AI dipakai untuk menembus e-KYC

Panduan ini menjelaskan setiap serangan sebatas yang Anda perlukan untuk menilai pertahanannya, bukan cara melakukannya.

### 01 · Serangan presentasi

Sesuatu yang palsu ditunjukkan ke kamera asli: foto cetak, video yang diputar di layar lain, atau topeng. Deteksi liveness dirancang untuk menangkapnya, dan ISO/IEC 30107-3 adalah standar pengujiannya.

*Yang menghentikannya:* Liveness pasif yang memastikan orang hidup ada di depan kamera, diuji oleh laboratorium independen.

### 02 · Serangan injeksi

Kamera dilewati. Video rekaman atau buatan AI dimasukkan ke aplikasi atau browser seolah-olah berasal dari kamera, misalnya melalui perangkat lunak kamera virtual, emulator, atau aplikasi yang dimodifikasi. Karena gambarnya bisa sempurna, pengecekan yang hanya melihat wajah bisa kecolongan.

*Yang menghentikannya:* Sinyal perangkat dan sesi yang menunjukkan video tidak berasal dari kamera asli.

### 03 · Dokumen palsu buatan AI

AI generatif membuat pengeditan KTP asli atau pembuatan dokumen palsu menjadi murah. [FinCEN](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) melaporkan bahwa skema deepfake yang dilihatnya sering melibatkan pelaku yang mengubah atau membuat dokumen identitas palsu.

*Yang menghentikannya:* Forensik dokumen, ditambah pengecekan data ke catatan instansi penerbit.

## Apa yang dicakup standar pengujian

Saat penyedia mengatakan liveness-nya “bersertifikat”, tanyakan standar apa, laboratorium mana, level berapa, dan kapan. Ada dua dokumen yang penting.

### ISO/IEC 30107-3:2023 (Serangan presentasi)

Standar internasional untuk pengujian dan pelaporan deteksi serangan presentasi biometrik.

- **Cakupannya:** Prinsip dan metode penilaian deteksi serangan presentasi, cara melaporkan hasil, dan klasifikasi jenis serangan yang dikenal ([ISO](https://www.iso.org/standard/79520.html)).
- **Batasnya:** Serangan yang dipertimbangkan terjadi di perangkat pengambil gambar saat presentasi; serangan lain berada di luar cakupannya ([IEC](https://webstore.iec.ch/publication/81714)).
- **Cara pengujiannya:** Laboratorium seperti iBeta menguji dengan level bertingkat. iBeta menambahkan Level 3 untuk biometrik wajah pada 2025 untuk serangan yang lebih canggih dan terarah ([Biometric Update](https://www.biometricupdate.com/202506/ibetas-biometric-presentation-attack-detection-testing-levels-up)).

### CEN/TS 18099:2024 (Serangan injeksi)

Spesifikasi teknis Eropa untuk deteksi serangan injeksi data biometrik.

- **Cakupannya:** Definisi dan kasus penggunaan serangan injeksi, alat yang dipakai, dan cara menyusun rencana pengujian sistem deteksinya ([EVS](https://www.evs.ee/en/cen-ts-18099-2024)).
- **Status:** Disetujui CEN pada 13 Oktober 2024 untuk penerapan sementara dan terbit November 2024 ([teks spesifikasi](https://normy.normoff.gov.sk/norma/139936/nahlad)). Editornya menyebutnya sebagai dasar calon standar ISO/IEC 25456 ([NIST IFPC 2025](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)).
- **Contoh pertahanan:** Anti-tamper kamera, analisis metadata sesi, obfuskasi kode, perlindungan aplikasi saat berjalan, dan deteksi emulator perangkat ([NIST IFPC 2025](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)).

**Intinya:** hasil uji serangan presentasi saja tidak menunjukkan bahwa sistem tahan terhadap serangan injeksi. Mintalah bukti untuk keduanya.

## Apa yang dilaporkan regulator dan polisi

Deepfake sudah berpindah dari demonstrasi ke kasus nyata.

### Nov 2024 · Peringatan FinCEN untuk lembaga keuangan AS

FinCEN menerbitkan [FIN-2024-Alert004](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) setelah meningkatnya laporan transaksi mencurigakan yang menggambarkan media deepfake. Laporan menunjukkan penipu memakai AI generatif untuk membuka rekening lalu mengalirkan dana melalui rekening itu ([ringkasan](https://www.consumerfinancemonitor.com/2024/11/20/fincen-alert-fraud-schemes-using-generative-artificial-intelligence-to-circumvent-financial-institutions-identity-verification-authentication-and-due-diligence-controls/)).

### Feb 2024 · Panggilan video deepfake HK$200 juta

Polisi Hong Kong melaporkan seorang karyawan perusahaan multinasional, yang kemudian dikonfirmasi sebagai Arup, melakukan 15 transfer senilai total HK$200 juta setelah rapat video di mana “CFO” dan rekan-rekannya semuanya deepfake ([SCMP](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe)). Ini bukan kasus e-KYC, tetapi menunjukkan wajah di video tidak bisa lagi diterima begitu saja.

### Apr 2024 · Liveness menjadi modul wajib di Malaysia

Dokumen Kebijakan e-KYC Bank Negara Malaysia yang direvisi mewajibkan deteksi liveness sebagai salah satu dari tiga modul, dan merujuk ISO/IEC 30107-3 untuk menilainya. Lihat [panduan e-KYC BNM](https://idmetagroup.com/ekyc-malaysia) (bahasa Inggris).

## Kendali yang bertahan terhadap deepfake

Setiap lapisan menangkap apa yang bisa lolos dari lapisan sebelumnya.

1. **Periksa dokumennya** Cari tanda editan dan pemalsuan, ketidaksesuaian templat dan huruf, serta kesalahan masa berlaku, bukan hanya ada atau tidaknya foto.
2. **Konfirmasi data ke penerbitnya** Di Indonesia, pengecekan ke Dukcapil sejauh hak akses tersedia membuat dokumen palsu dengan data karangan gagal. Dokumen yang memakai data asli curian bisa lolos, karena itu pengecekan wajah di bawah ini tetap penting. Lihat [e-KYC Indonesia](https://www.idmetagroup.id/ekyc-indonesia).
3. **Gunakan liveness pasif dengan bukti pengujian** Tanyakan laboratorium, standar, level, dan tanggal pengujian terakhir.
4. **Deteksi injeksi, bukan hanya spoofing** Gunakan sinyal perangkat dan sesi yang menunjukkan apakah video benar-benar berasal dari kamera.
5. **Cocokkan selfie dengan foto dokumen** Liveness membuktikan ada orang hidup; face match membuktikan dia adalah orang di dokumen.
6. **Terus pantau setelah onboarding** Screening APU PPT, pemantauan transaksi, dan pengecekan wajah yang sama di beberapa identitas menangkap yang sempat lolos.
7. **Beri peninjau bukti yang cukup** Teruskan kasus meragukan ke manusia, lengkap dengan sinyal yang memicu peninjauan.

## Pertanyaan tentang deepfake untuk penyedia e-KYC

- Apakah deteksi serangan presentasi Anda sudah diuji dengan ISO/IEC 30107-3? Oleh laboratorium mana, level berapa, dan kapan?
- Bagaimana Anda mendeteksi serangan injeksi seperti kamera virtual dan emulator? Apakah sudah diuji, misalnya terhadap CEN/TS 18099?
- Forensik dokumen apa yang Anda jalankan, dan bisakah data dicek ke catatan pemerintah di setiap pasar kami?
- Apa yang Anda kembalikan saat pengecekan gagal: alasan yang bisa ditindaklanjuti dan diaudit, atau hanya skor?
- Bagaimana Anda memperbarui pertahanan saat alat deepfake baru muncul, dan bagaimana kami diberi tahu?
- Di mana data biometrik diproses dan disimpan, dan berapa lama?

## Bagaimana IDmeta membantu

IDmeta termasuk di antara penyedia yang memiliki akses terakreditasi atau resmi ke layanan verifikasi pemerintah di berbagai pasar, termasuk Australia, Indonesia, dan Filipina, dan menjalankan pengecekan ini dalam satu Trust Flow yang dapat dikonfigurasi melalui API, SDK, atau Direct Link tanpa kode. Di Indonesia, pengecekan Dukcapil dijalankan sejauh hak akses diberikan untuk kasus penggunaan Anda.

- **Verifikasi dokumen:** OCR, deteksi editan dan pemalsuan, serta pemeriksaan masa berlaku.
- **Biometrik:** Liveness pasif dengan sinyal deepfake dan serangan injeksi, serta face match selfie ke dokumen.
- **Verifikasi ke sumber pemerintah:** Dukcapil di Indonesia, sejauh hak akses diberikan; PhilSys dan registri lain di Filipina; DVS di Australia.
- **Screening APU PPT:** Sanksi, PEP, dan daftar pantauan, dengan pemantauan berkelanjutan.
- **Pemantauan transaksi:** [IDmeta KYT](https://idmetagroup.com/kyt) untuk aktivitas setelah onboarding.

Status:
- Bersertifikat: ISO/IEC 27001
- Sedang berjalan, belum diterbitkan: iBeta ISO/IEC 30107-3 (deteksi serangan presentasi)

## Pertanyaan yang sering diajukan

### Apa itu serangan deepfake pada KYC?

Upaya melewati verifikasi identitas jarak jauh dengan media buatan atau olahan AI: wajah atau video sintetis menggantikan nasabah asli, atau dokumen identitas palsu. Tujuannya biasanya membuka rekening atas nama orang lain atau nama karangan, lalu memakainya untuk fraud atau memindahkan uang.

### Apa beda serangan presentasi dan serangan injeksi?

Serangan presentasi menunjukkan sesuatu yang palsu ke kamera asli, seperti foto cetak, video di layar, atau topeng. Serangan injeksi melewati kamera dan memasukkan video sintetis atau rekaman ke aplikasi seolah-olah dari kamera. Keduanya butuh pertahanan yang berbeda.

### Apakah sertifikasi ISO/IEC 30107-3 mencakup serangan injeksi?

Tidak. ISO/IEC 30107-3 mencakup serangan di perangkat pengambil gambar saat presentasi; serangan lain berada di luar cakupannya. CEN/TS 18099, terbit November 2024, membahas deteksi serangan injeksi data biometrik.

### Apakah deteksi liveness saja sudah cukup?

Tidak. Liveness menunjukkan ada orang hidup di depan kamera asli. Anda juga perlu deteksi serangan injeksi, forensik dokumen, face match ke dokumen, dan bila memungkinkan, pengecekan ke data pemerintah.

### Apakah pengecekan Dukcapil bisa menghentikan deepfake?

Sebagian. Pengecekan ke data kependudukan menghentikan dokumen palsu dengan data karangan. Pengecekan itu tidak bisa memastikan bahwa orang yang memakai data asli curian adalah pemiliknya, sehingga harus dipasangkan dengan liveness dan face match.

### Apakah liveness IDmeta sudah bersertifikat iBeta?

Belum. IDmeta bersertifikat ISO/IEC 27001, dan sertifikasi iBeta ISO/IEC 30107-3 untuk deteksi serangan presentasi sedang berjalan dan belum diterbitkan. Kami akan mengumumkan hasilnya setelah terbit.

## Sumber

1. [FinCEN, Alert on Fraud Schemes Involving Deepfake Media Targeting Financial Institutions, FIN-2024-Alert004, 13 November 2024](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf)
2. [ISO, ISO/IEC 30107-3:2023 Biometric presentation attack detection, Part 3: Testing and reporting](https://www.iso.org/standard/79520.html)
3. [EVS, CEN/TS 18099:2024 Biometric data injection attack detection](https://www.evs.ee/en/cen-ts-18099-2024)
4. [NIST IFPC 2025, presentasi tentang CEN/TS 18099 dan ISO/IEC 25456](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)
5. [Biometric Update, iBeta's biometric presentation attack detection testing levels up, Juni 2025](https://www.biometricupdate.com/202506/ibetas-biometric-presentation-attack-detection-testing-levels-up)
6. [South China Morning Post, Arup confirmed as victim of HK$200 million deepfake scam, Mei 2024](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe)
7. [Bank Negara Malaysia, Policy Document on Electronic Know-Your-Customer (e-KYC), 15 April 2024](https://www.bnm.gov.my/-/pd-ekyc-en)

## Panduan terkait

- [e-KYC Indonesia](https://www.idmetagroup.id/ekyc-indonesia.md)
- [Memilih penyedia e-KYC](https://www.idmetagroup.id/panduan-memilih-penyedia-ekyc.md)
- [Strategi anti fraud OJK](https://www.idmetagroup.id/strategi-anti-fraud-ojk.md)
- [UU PDP dan e-KYC](https://www.idmetagroup.id/uu-pdp-ekyc.md)

Kontak: https://www.idmetagroup.id/kontak · verify@idmetagroup.com · IDmeta Indonesia · Noble House lantai 30, Jl. Dr. Ide Anak Agung Gde Agung Kav E.4 No. 2, Kuningan, Jakarta Selatan 12950
