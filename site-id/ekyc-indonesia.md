# e-KYC di Indonesia dengan verifikasi Dukcapil

Halaman kanonis: https://www.idmetagroup.id/ekyc-indonesia  
Bahasa: Indonesia  
Versi bahasa Inggris: https://idmetagroup.com/ekyc-indonesia  
Penerbit: IDmeta (IDmeta Pty Ltd, Melbourne, Australia; kantor Jakarta)  
Terbit: 2026-12-29

Banyak nasabah Indonesia mendaftar dari ponsel Android lama dengan sinyal yang naik-turun. Mereka tetap perlu membuktikan siapa dirinya. Begini cara memverifikasi NIK, memastikan orangnya benar-benar hadir, dan mencocokkan wajahnya, dalam satu alur yang tetap jalan di koneksi lemah.

## Jawaban singkat

IDmeta adalah platform verifikasi identitas untuk lembaga keuangan dan bisnis digital di Indonesia. IDmeta mencocokkan NIK dan data KTP-el nasabah dengan data kependudukan Dukcapil, sejauh hak akses diberikan untuk kasus penggunaan Anda, lalu menambahkan **liveness**, **face match**, screening APU PPT, dan KYB dalam satu Trust Flow melalui API, SDK, atau tautan tanpa kode. Pengecekan ke sumber pemerintah membuktikan bahwa identitasnya ada; liveness dan face match membuktikan bahwa orang yang mendaftar adalah pemiliknya.

## Apa yang dibuktikan pengecekan Dukcapil, dan apa yang tidak

Pengecekan registri adalah fondasi e-KYC di Indonesia, tetapi bukan satu-satunya lapisan.

### 01 · Identitasnya ada

Dukcapil menerbitkan KTP-el dan memegang catatan kependudukan di balik setiap NIK. Pengecekan memastikan NIK, nama, dan tanggal lahir memang milik satu identitas yang sama, sesuatu yang tidak bisa dibuktikan oleh foto KTP saja.

### 02 · Aksesnya untuk verifikasi

Kementerian Dalam Negeri memberikan hak akses data kependudukan kepada lembaga pengguna, termasuk badan hukum Indonesia, melalui perjanjian kerja sama ([Permendagri 17/2023](https://peraturan.go.id/files/permendagri-no-17-tahun-2023.pdf)). Yang diberikan adalah akses untuk memeriksa kebenaran data, bukan salinan database ([Ombudsman RI](https://setkab.go.id/?p=164099)).

### 03 · Pemiliknya belum tentu yang mendaftar

Data asli yang dicuri tetap lolos pengecekan registri. Karena itu liveness dan pencocokan wajah dengan foto dokumen tetap diperlukan. Lihat [serangan deepfake pada e-KYC](https://www.idmetagroup.id/serangan-deepfake-ekyc).

## Apa yang diperiksa IDmeta di Indonesia

Pilih modul yang dibutuhkan alur Anda; semuanya berjalan dalam satu integrasi.

1. **Validasi NIK dan KTP-el ke Dukcapil** Mencocokkan NIK dan data identitas dengan data kependudukan, sejauh hak akses diberikan untuk kasus penggunaan Anda.
2. **Verifikasi dokumen** Memeriksa keaslian KTP-el dan tanda editan atau pemalsuan, lalu mengekstrak data dengan OCR.
3. **Liveness dan face match** Memastikan ada orang nyata di depan kamera dan wajahnya cocok dengan foto pada dokumen.
4. **Screening APU PPT** Screening daftar sanksi, PEP, dan daftar pantauan, dengan pemantauan berkelanjutan.
5. **Verifikasi penghasilan** Konfirmasi penghasilan dan pekerjaan dari sumbernya untuk keputusan kredit.
6. **KYB Indonesia** Pemeriksaan perusahaan dan pengurusnya untuk onboarding nasabah badan usaha.

## Dua kerangka aturan yang paling sering ditanyakan

Satu mengatur cara mengenali nasabah, satu lagi mengatur cara memperlakukan datanya.

### POJK 8/2023 (APU, PPT, dan PPPSPM) (Uji tuntas nasabah)

Peraturan OJK tentang program anti pencucian uang di sektor jasa keuangan, pengganti POJK 12/POJK.01/2017.

- **Yang diatur:** Identifikasi dan verifikasi calon nasabah, termasuk verifikasi tatap muka dan tidak tatap muka melalui sarana elektronik, serta kerja sama dengan pihak ketiga untuk verifikasi tersebut ([OJK](https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-Terbitkan-Aturan-Baru-Penerapan-Program-APU-PPT-dan-Pencegahan-Pendanaan-Proliferasi-Senjata-Pemusnah-Massal.aspx)).
- **Untuk layanan digital bank:** Bank yang menjalin hubungan usaha melalui layanan digital wajib melakukan identifikasi dan verifikasi sesuai POJK APU PPT ([OJK](https://ojk.go.id/id/regulasi/Pages/Layanan-Digital-Oleh-Bank-Umum.Aspx)).

### UU PDP No. 27/2022 dan PP 33/2026 (Data pribadi)

Berlaku penuh sejak 17 Oktober 2024. Data biometrik, termasuk gambar wajah, adalah data pribadi yang bersifat spesifik.

- **Artinya bagi e-KYC:** Foto KTP-el dan selfie perlu dasar pemrosesan yang jelas, tujuan yang terbatas, dan pengamanan yang lebih ketat. Lihat [panduan UU PDP untuk e-KYC](https://www.idmetagroup.id/uu-pdp-ekyc).

**Catatan:** halaman ini merangkum apa yang diminta aturan, bukan nasihat hukum. Penerapannya di lembaga Anda sebaiknya ditinjau oleh konsultan hukum.

## Dirancang untuk cara orang Indonesia mendaftar

Banyak nasabah mendaftar dari ponsel Android lama dengan sinyal yang naik turun.

### 01 · Tanpa instal aplikasi

Direct Link berjalan di browser ponsel, sehingga nasabah dan petugas lapangan bisa memverifikasi tanpa mengunduh aplikasi.

### 02 · Koneksi terbatas

Alur dirancang untuk ponsel kelas bawah dan koneksi seluler yang tidak stabil.

### 03 · Satu perjalanan lengkap

Formulir kustom dan tanda tangan elektronik bisa digabung dengan langkah KYC, sehingga nasabah diverifikasi, melengkapi data, dan menandatangani persetujuan tanpa keluar dari alur.

## Bagaimana IDmeta membantu

IDmeta termasuk di antara penyedia yang memiliki akses terakreditasi atau resmi ke layanan verifikasi pemerintah di berbagai pasar, termasuk Australia, Indonesia, dan Filipina, dan menjalankan pengecekan ini dalam satu Trust Flow yang dapat dikonfigurasi melalui API, SDK, atau Direct Link tanpa kode. Di Indonesia, pengecekan Dukcapil dijalankan sejauh hak akses diberikan untuk kasus penggunaan Anda.

- **Verifikasi ke sumber pemerintah:** Dukcapil di Indonesia, sejauh hak akses diberikan; PhilSys dan registri lain di Filipina; DVS di Australia.
- **Verifikasi dokumen:** OCR, deteksi editan dan pemalsuan, serta pemeriksaan masa berlaku.
- **Biometrik:** Liveness pasif dengan sinyal deepfake dan serangan injeksi, serta face match selfie ke dokumen.
- **Screening APU PPT:** Sanksi, PEP, dan daftar pantauan, dengan pemantauan berkelanjutan.
- **KYB:** Pemeriksaan perusahaan dan pengurus untuk nasabah badan usaha.

Status:
- Bersertifikat: ISO/IEC 27001
- Sedang berjalan, belum diterbitkan: iBeta ISO/IEC 30107-3 (deteksi serangan presentasi)

## Pertanyaan yang sering diajukan

### Apa itu verifikasi Dukcapil?

Pengecekan NIK dan data identitas seseorang terhadap data kependudukan yang dikelola Ditjen Dukcapil, Kementerian Dalam Negeri. Pengecekan ini memastikan identitasnya ada dan datanya saling cocok.

### Bisakah memverifikasi NIK tanpa foto KTP-el?

Bisa. Pengecekan data ke Dukcapil dapat memvalidasi NIK dan data identitas tanpa unggahan dokumen. Untuk keyakinan yang lebih kuat, tambahkan liveness dan face match.

### Regulator mana yang mengatur e-KYC di Indonesia?

OJK mengatur uji tuntas nasabah di sektor jasa keuangan melalui POJK 8/2023. Bank Indonesia mengatur penyedia jasa pembayaran. Pemrosesan data pribadi tunduk pada UU PDP No. 27/2022 dan PP 33/2026.

### Apakah IDmeta memiliki akses ke Dukcapil?

IDmeta termasuk di antara penyedia yang memiliki akses terakreditasi atau resmi ke layanan verifikasi pemerintah di berbagai pasar, termasuk Australia, Indonesia, dan Filipina. Di Indonesia, pengecekan Dukcapil dijalankan sejauh hak akses diberikan untuk kasus penggunaan Anda; tim kami menjelaskan pengaturannya saat demo.

### Apakah IDmeta berjalan di koneksi lambat?

Ya. Direct Link berjalan di browser ponsel tanpa aplikasi dan dirancang untuk koneksi seluler yang terbatas.

### Apakah liveness IDmeta sudah bersertifikat iBeta?

Belum. IDmeta bersertifikat ISO/IEC 27001, dan pengujian iBeta ISO/IEC 30107-3 untuk deteksi serangan presentasi sedang berjalan dan belum diterbitkan.

## Sumber

1. [Setkab RI, Hanya Akses Verifikasi, Ombudsman Anggap Sistem Pemanfaatan Data Kependudukan Aman, Juli 2019](https://setkab.go.id/?p=164099)
2. [Permendagri No. 17 Tahun 2023 tentang Perubahan atas Permendagri No. 102 Tahun 2019 tentang Pemberian Hak Akses dan Pemanfaatan Data Kependudukan](https://peraturan.go.id/files/permendagri-no-17-tahun-2023.pdf)
3. [OJK, Siaran Pers: OJK Terbitkan Aturan Baru Penerapan Program APU PPT dan PPPSPM (POJK 8/2023), 16 Juni 2023](https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-Terbitkan-Aturan-Baru-Penerapan-Program-APU-PPT-dan-Pencegahan-Pendanaan-Proliferasi-Senjata-Pemusnah-Massal.aspx)
4. [OJK, POJK tentang Layanan Digital oleh Bank Umum](https://ojk.go.id/id/regulasi/Pages/Layanan-Digital-Oleh-Bank-Umum.Aspx)
5. [JDIH Komdigi, UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi](https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undang-undang-nomor-27-tahun-2022)

## Panduan terkait

- [UU PDP dan e-KYC](https://www.idmetagroup.id/uu-pdp-ekyc.md)
- [Serangan deepfake pada e-KYC](https://www.idmetagroup.id/serangan-deepfake-ekyc.md)
- [Memilih penyedia e-KYC](https://www.idmetagroup.id/panduan-memilih-penyedia-ekyc.md)
- [Fraudphishing](https://www.idmetagroup.id/fraudphishing.md)

Kontak: https://www.idmetagroup.id/kontak · verify@idmetagroup.com · IDmeta Indonesia · Noble House lantai 30, Jl. Dr. Ide Anak Agung Gde Agung Kav E.4 No. 2, Kuningan, Jakarta Selatan 12950
