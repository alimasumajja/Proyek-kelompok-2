# User Guide — NotarisAI (Kelompok 2)

Versi: 1.0.0 (`version` di `Kelompok2/app.json`)  
Tanggal: 7 Desember 2026  
Kelompok: Kelompok 2  
Anggota:
1. Avis Budiman Tauladani — 2488010002
2. Ali Ma'sum Ajjawiyi — 2488010010
3. Noval Adrian — 2488010018
4. Khaerul Tamam — 2488010023
5. Kurniawan Aji Saputra Romadhon — 2488010027

Mata Kuliah: Pemrograman Mobile I  
Dosen: Mohamad Firdaus, M.Kom  
Universitas Islam Negeri Siber Syekh Nurjati Cirebon

> Panduan ini disusun dari sudut pandang dua pengguna **NotarisAI**: **Notaris** dan **Staf**. Seluruh tampilan dan screenshot mengacu pada APK **Preview Final** versi `1.0.0 (1)`, dibangun 5 Desember 2026 dari branch `main`, commit `b7abc1c`. Jika tampilan APK yang Anda pakai berbeda, ikuti tampilan aktual aplikasi.

## Daftar Isi

1. Pengantar
2. Cara Instalasi
3. Akun & Peran (POV Notaris & POV Staf)
4. Panduan per Fitur
   - 4.1 Masuk / Login
   - 4.2 Beranda
   - 4.3 Layanan — Pencarian, Filter, & Prioritas
   - 4.4 Detail Layanan — Penugasan (Notaris) dan Pembaruan Tahap & Asisten AI (Staf)
   - 4.5 Tambah Layanan Baru
   - 4.6 Notifikasi
   - 4.7 Laporan, Repertorium, & Ringkasan AI
   - 4.8 Prediksi Akta Mingguan (AI On-Device)
   - 4.9 Profil & Keluar
   - 4.10 Manajemen Staf (khusus Notaris)
   - 4.11 Jenis Layanan (khusus Notaris)
5. Troubleshooting
6. FAQ
7. Changelog

---

## 1. Pengantar

**NotarisAI** adalah aplikasi manajemen operasional kantor notaris untuk memantau progres berkas dan layanan klien secara terpusat. Aplikasi melayani dua sudut pandang pengguna:

- **POV Notaris (Pemilik Kantor):** memantau kondisi kantor (layanan aktif, selesai, terlambat, perlu perhatian), meninjau riwayat perubahan, mengatur penugasan dan target, mengelola akun staf dan jenis layanan, serta meninjau dan mengekspor laporan bulanan.
- **POV Staf (Pegawai Pelaksana):** memantau layanan yang ditugaskan, memperbarui tahap pengerjaan, mencatat progres atau kendala, dan menyusun draf dengan Asisten AI.

Aplikasi memakai dua jenis fitur AI yang berbeda. Jangan tertukar:

| Fitur | Lokasi | Cara kerja | Perlu internet |
| --- | --- | --- | --- |
| **Prediksi Akta AI (On-Device)** | Layar Login dan tab Laporan | Model TFLite di perangkat | Tidak (sinkron data perlu internet) |
| **Ringkasan AI** | Tab Laporan | Layanan cloud, hanya data agregat dikirim | Ya |
| **Asisten AI** | Detail Layanan | Menyusun draf dari data layanan memakai templat lokal, berlabel **Draf AI** | Tidak |

---

## 2. Cara Instalasi

### A. Mendapatkan file APK

1. Buka tautan unduhan APK NotarisAI 1.0.0 di **GitHub Releases**: [https://github.com/alimasumajja/Proyek-kelompok-2/releases/tag/v1.0.0].
2. Alternatif: unduh dari **Google Drive** tim: [https://drive.google.com/drive/folders/17-T5qNHq6iQY-8ZU7rCOM52S2ABElLT_?usp=sharing].
3. Pastikan nama file berawalan ` NotarisAI-Kelompok2-v1.0.0` dan ukurannya sekitar 145 MB.
4. Jangan memasang APK dari sumber selain dua tautan di atas.
5. Jika file diunduh lewat laptop, pindahkan ke HP Android atau gunakan emulator seperti BlueStacks.
6. Video Demo Aplikasi: [https://youtu.be/CoAbPQBgSxU?si=va4nfYr5NpkKUzB1]

### B. Memasang di HP Android

1. Jika NotarisAI versi lama sudah terpasang, hapus dulu lewat **Pengaturan → Aplikasi → NotarisAI → Copot pemasangan**.
2. Buka aplikasi **File/Files**, lalu cari file APK NotarisAI.
3. Ketuk file APK.
4. Jika Android meminta izin **Pasang aplikasi dari sumber tidak dikenal**, ketuk **Pengaturan**.
5. Aktifkan izin hanya untuk aplikasi yang Anda pakai membuka APK, lalu kembali.
6. Ketuk **Instal**.
7. Setelah selesai, ketuk **Buka**.
8. Pastikan layar awal NotarisAI (logo "N" dan tulisan "NotarisAI") tampil, lalu berpindah ke layar Login.

> Jika dialog **"Ingin mengupdate aplikasi ini?"** muncul, berarti versi lama belum dihapus. Batalkan, hapus versi lama, lalu ulangi dari langkah 2.

### C. Memasang di BlueStacks

1. Jalankan BlueStacks dan tunggu halaman utama terbuka.
2. Seret file APK ke jendela BlueStacks, atau pakai fitur **Install APK**.
3. Tunggu proses pemasangan selesai.
4. Buka NotarisAI dari daftar aplikasi.
5. Pastikan layar Login tampil.

### D. Informasi build yang menjadi acuan

| Item | Nilai |
| --- | --- |
| Profil EAS | `preview` (APK mandiri, tanpa Metro) |
| Versi | `1.0.0 (1)` |
| Tanggal build | 5 Desember 2026, status **Succeeded** |
| Build ID | [`d5f2f38d-1b99-4b14-9844-8bbe35d79cfc`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/d5f2f38d-1b99-4b14-9844-8bbe35d79cfc) |
| Paket Android | `id.notarisai.kelompok2` |
| Perangkat uji | HP Android nyata: [isi merek/tipe dan versi Android] |
| Bukti instalasi bersih | `docs/media/build-deploy/install.jpeg` |

Saat pertama dibuka, ikuti dialog izin yang benar-benar ditampilkan Android. Panduan ini tidak mencantumkan izin yang belum terverifikasi.

> **Catatan:** APK `preview` berbeda dari APK `development`. APK `development` butuh Metro bundler di laptop dan tidak untuk demo.

---

## 3. Akun & Peran (POV Notaris & POV Staf)

NotarisAI **tidak memiliki pendaftaran mandiri**. Akun dibuat oleh Notaris. Kata sandi tidak dicantumkan pada dokumen ini.

| Aspek | POV Notaris | POV Staf |
| --- | --- | --- |
| **Cara mendapat akun** | Akun Notaris sudah disiapkan oleh pengelola NotarisAI (tim pengembang). | Notaris mendaftarkan staf lewat **Profil → Manajemen Staf → Tambah** (lihat 4.10). |
| **Cara masuk** | Email + kata sandi, atau **Masuk dengan Google** memakai email yang terdaftar. | Sama. Gunakan email dan kata sandi sementara dari Notaris. |
| **Yang bisa dilakukan** | Lihat semua layanan, ubah penugasan dan target, perbarui tahap, catat, Asisten AI, kelola staf dan jenis layanan, laporan, Repertorium, Ringkasan AI. | Lihat layanan yang ditugaskan, perbarui tahap, catat progres/kendala, Asisten AI, tambah layanan, Prediksi Akta AI. |
| **Yang tidak bisa** | — | Mengubah penugasan (muncul lencana **Notaris**), Manajemen Staf, Jenis Layanan (muncul **"Hanya untuk Notaris"**). |
| Badge di Profil | **Notaris (Pemilik Kantor)** — *Akses Penuh* | **Staf Kantor** — *Akses Operasional* |

**Aturan akun Google:** email Google harus sudah didaftarkan oleh Notaris. Email yang belum terdaftar ditolak dengan pesan **"Akun belum terdaftar"**.

---

## 4. Panduan per Fitur

### 4.1 Masuk / Login (POV Notaris & POV Staf)

- **Tujuan:** Masuk ke ruang kerja kantor sesuai peran.
- **Prasyarat:** Akun sudah didaftarkan (Bagian 3) dan perangkat terhubung ke internet.
- **Langkah (email dan kata sandi):**
  1. Buka aplikasi NotarisAI dan tunggu layar Login tampil.
  2. Isi kolom **Email** (placeholder *"Masukkan email"*).
  3. Isi kolom **Kata sandi**. Ketuk ikon mata untuk menampilkan atau menyembunyikannya.
  4. Ketuk **Masuk**.
- **Langkah (Google):**
  1. Pada layar Login, ketuk **Masuk dengan Google**.
  2. Pilih akun Google yang sudah didaftarkan Notaris.
  3. Selesaikan proses di halaman Google.
  4. Tunggu aplikasi terbuka kembali (lewat `kelompok2://auth/callback`).
- **Apa yang terlihat:** Aplikasi membuka tab **Beranda** dengan navigasi bawah *Beranda, Layanan, Tambah, Laporan, Profil*.
- **Bila gagal:** Baca judul pesan yang tampil dan ikuti tabel di Bagian 5. Contoh: **"Akun belum terdaftar"**, **"Email atau kata sandi tidak sesuai"**, **"Koneksi belum berhasil"**.
- **Gambar:**

<p><img src="screenshot/01-login.jpg" alt="Layar Masuk NotarisAI" height="450" /></p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

> **Hasil uji APK Preview Final:** login email dan Google diuji untuk akun Notaris dan Staf, termasuk pembatalan OAuth dan penolakan akun Google yang belum terdaftar.

### 4.2 Beranda (POV Notaris & POV Staf)

- **Tujuan:**
  - **Notaris:** memantau ringkasan operasional kantor dan mendeteksi layanan terlambat atau berkendala.
  - **Staf:** melihat tugas prioritas dan target terdekat.
- **Prasyarat:** Sudah masuk dan berada di tab **Beranda**.
- **Langkah:**
  1. Lihat empat kartu ringkasan: **Layanan Aktif**, **Layanan Selesai**, **Terlambat**, **Perlu Perhatian** (Staf melihat ringkasan tugasnya sendiri).
  2. Ketuk salah satu kartu untuk membuka tab **Layanan** dengan filter yang sesuai.
  3. Gulir ke **PRIORITAS HARI INI · Perlu Perhatian**.
  4. Ketuk **Lihat Semua**, atau ketuk satu kartu layanan.
  5. Gulir ke **DEADLINE · Target Terdekat** dan ketuk satu kartu.
  6. Gulir ke **AKTIVITAS · Aktivitas Terbaru** untuk melihat log pembaruan.
  7. *(Staf)* Ketuk **Catat Layanan** atau **Semua Tugas** untuk jalan pintas.
- **Apa yang terlihat:** Angka pada kartu sesuai dengan jumlah di tab Layanan. Jika kosong tampil: *"Tidak ada layanan yang perlu perhatian"*, *"Belum ada target mendatang"*, *"Belum ada aktivitas"* (Staf: *"Semua tugas aman"*, *"Belum ada layanan berjalan"*).
- **Gambar:**

<p><img src="screenshot/02-beranda.jpg" alt="Beranda NotarisAI" height="450" /></p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.* *(Screenshot khusus POV Staf belum tersedia di `docs/screenshot/`)*

- **Bila gagal:** Jika tampil **"Aktivitas gagal dimuat"**, periksa internet lalu tarik layar ke bawah atau buka ulang tab. *(Belum teruji pada APK; lihat Bagian 5, butir 12.)*

### 4.3 Layanan — Pencarian, Filter, & Prioritas (POV Notaris & POV Staf)

- **Tujuan:**
  - **Notaris:** menyaring seluruh layanan kantor menurut tahap, penanggung jawab, atau prioritas.
  - **Staf:** mencari layanan klien tertentu di antara tugasnya.
- **Prasyarat:** Berada di tab **Layanan**.
- **Langkah:**
  1. Ketik nama klien atau jenis layanan pada kolom pencarian.
  2. Pilih segmen: **Semua**, **Aktif**, **Selesai**, **Terlambat**, atau **Perlu Perhatian**.
  3. Ketuk ikon filter untuk membuka **Filter Layanan**.
  4. Pilih nilai pada **Tahap Pengerjaan**, **Penanggung Jawab**, atau **Prioritas**.
  5. Ketuk **Terapkan Filter**.
  6. Untuk membatalkan, ketuk **Reset Filter** atau **Hapus semua filter**.
  7. Ketuk satu kartu layanan untuk membuka **Detail Layanan**.
- **Apa yang terlihat:** Teks *"N layanan ditemukan"* dan urutan **Urut prioritas**. Jika tidak ada hasil: *"Tidak ada layanan ditemukan"*.
- **Gambar:**

<p><img src="screenshot/03-tab-layanan.jpg" alt="Tab Layanan" height="450" /></p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

- **Bila gagal:** Jika hasil kosong, ketuk **Hapus semua filter**. Jika tampil **"Data layanan belum dapat dimuat"**, periksa internet dan buka ulang tab. *(Belum teruji pada APK.)*

### 4.4 Detail Layanan — POV Notaris dan POV Staf

- **Tujuan:** Mengelola satu layanan sesuai kewenangan peran.
- **Prasyarat:** Membuka satu kartu layanan dari **Beranda** atau **Layanan**. Layar berjudul **Detail Layanan** dengan tab *Ringkasan, Alur Kerja, Catatan, Riwayat*.

#### A. POV Notaris (Audit Riwayat & Ubah Penugasan)
1. Buka tab **Riwayat**.
2. Periksa jejak perubahan tahap dan catatan dari staf.
3. Kembali ke tab **Ringkasan**.
4. Pada kartu penugasan, ketuk tombol ubah (**Ubah Penugasan & Target**).
5. Pilih **Penanggung jawab** baru.
6. Pilih **Target penyelesaian**.
7. Ketuk **Simpan Perubahan**.

#### B. POV Staf (Perbarui Tahap, Catatan, & Asisten AI)
1. Buka tab **Ringkasan**.
2. Ketuk **Perbarui Tahap**.
3. Pada panel **Perbarui Tahap**, pilih **Jenis perubahan**: *Lanjut ke tahap berikutnya*, *Ulangi tahap revisi*, atau *Lewati Proses Pendaftaran*.
4. Pilih **tahap berikutnya**.
5. Isi **Catatan progres (opsional)**. Jika melewati tahap, isi kolom **Alasan wajib**.
6. Ketuk **Konfirmasi Perubahan**.
7. Buka tab **Catatan**, lalu tambahkan catatan: pilih **Kategori** (*Pembaruan Progres* atau *Kendala*), isi **Catatan**, ketuk **Simpan Catatan**.
8. Ketuk tombol tindakan untuk membuka sheet **Tindakan Layanan**, lalu ketuk **Buka Asisten AI**.
9. Baca peringatan **"Periksa informasi sensitif"**.
10. Pilih jenis bantuan: **Ringkas Progres**, **Ringkas Kebutuhan Klien**, **Buat Checklist**, atau **Bantu Susun Narasi**.
11. Ketuk **Buat Draf**.
12. Baca hasil berlabel **Draf AI**.
13. Jika sudah diperiksa, ketuk **Salin** atau **Gunakan Draf**.

- **Apa yang terlihat:** Setelah **Konfirmasi Perubahan**, tahap layanan berubah dan tercatat di tab **Riwayat**. Setelah catatan disimpan tampil pesan *"Catatan berhasil disimpan"*. Staf tidak melihat tombol ubah penugasan; yang tampil lencana **Notaris**.
- **Gambar:**

**POV Notaris:**
<p><img src="screenshot/04a-detail-layanan-notaris.jpg" alt="Detail Layanan POV Notaris" height="450" /></p>

**POV Staf:**
<p><img src="screenshot/04b-detail-layanan-staf.jpg" alt="Detail Layanan POV Staf" height="450" /></p>

**Panel Perbarui Tahap:**
<p><img src="screenshot/05-perbarui-tahap.jpg" alt="Panel Perbarui Tahap" height="450" /></p>

**Asisten AI dan hasil draf:**
<p>
  <img src="screenshot/06a-asisten-ai.jpg" alt="Panel Asisten AI" height="450" />
  <img src="screenshot/06b-hasil-asisten-ai.jpg" alt="Hasil Asisten AI" height="450" />
</p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

- **Bila gagal:**
  - **Konfirmasi Perubahan** nonaktif bila tahap dilewati tanpa **Alasan wajib**. Isi alasannya.
  - Jika pembaruan atau catatan gagal saat offline, muncul *"Tidak ada koneksi internet. Periksa jaringan Anda, lalu coba lagi."* Sambungkan internet lalu ulangi.
  - **"Anda tidak memiliki akses"** atau **"Layanan tidak ditemukan"**: layanan itu bukan penugasan Anda atau sudah tidak ada. Hubungi Notaris. *(Belum teruji pada APK.)*

### 4.5 Tambah Layanan Baru (POV Notaris & POV Staf)

- **Tujuan:** Mencatat layanan klien baru.
- **Prasyarat:** Berada di tab **Tambah** (tombol tengah). Sudah ada minimal satu jenis layanan aktif (4.11) dan satu staf (4.10).
- **Langkah:**
  1. Isi **Nama klien** (wajib, placeholder *"Masukkan nama lengkap"*).
  2. Ketuk **Jenis layanan** (wajib) dan pilih satu dari daftar.
  3. Isi **Tanggal diterima** (wajib).
  4. Pilih **Penanggung jawab** (wajib, *"Pilih staf"*).
  5. *(Opsional)* Isi **Kontak klien**.
  6. *(Opsional)* Isi **Deskripsi singkat kebutuhan**.
  7. *(Opsional)* Pilih **Prioritas**: *Rendah*, *Normal*, atau *Tinggi*.
  8. *(Opsional)* Isi **Target penyelesaian**.
  9. Ketuk **Simpan Layanan**.
- **Apa yang terlihat:** Pesan singkat *"Layanan berhasil disimpan."* lalu layanan muncul di tab **Layanan**.
- **Gambar:**

<p><img src="screenshot/07-tambah-layanan.jpg" alt="Tambah Layanan" height="450" /></p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

- **Bila gagal:** Kolom wajib kosong menampilkan *"Nama klien wajib diisi"* atau *"Tanggal diterima wajib diisi"*. Jika tampil *"Gagal menyimpan layanan."*, periksa internet lalu ketuk **Simpan Layanan** lagi. Jika daftar **Jenis layanan** kosong, minta Notaris menambahkannya (4.11).

### 4.6 Notifikasi (POV Notaris & POV Staf)

- **Tujuan:** Melihat pemberitahuan perubahan atau kendala layanan.
- **Prasyarat:** Sudah masuk.
- **Langkah:**
  1. Ketuk ikon lonceng di kanan atas **Beranda** (atau **Profil → Notifikasi**).
  2. Ketuk satu baris notifikasi untuk membuka **Detail Layanan** terkait.
  3. Ketuk **Tandai dibaca** untuk menandai semua sudah dibaca.
- **Apa yang terlihat:** Daftar notifikasi; jika kosong tampil *"Belum ada notifikasi"*.
- **Gambar:**

<p><img src="screenshot/08-notifikasi.jpg" alt="Notifikasi" height="450" /></p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

- **Bila gagal:** Jika notifikasi tidak muncul, periksa internet lalu buka ulang layar Notifikasi. *(Belum teruji pada APK.)*

### 4.7 Laporan, Repertorium, & Ringkasan AI (POV Notaris)

- **Tujuan:** Memvalidasi data, melihat Repertorium, meninjau dan mengekspor laporan bulanan, serta membuat draf **Ringkasan AI**.
- **Prasyarat:** Masuk sebagai **Notaris** dan perangkat online.
- **Langkah:**
  1. Ketuk tab **Laporan**.
  2. Periksa kartu **Periode Laporan** dan lencana **Laporan Bulanan** (*Validasi Selesai* atau *Validasi Diperlukan*).
  3. Jika *Validasi Diperlukan*, ketuk **Selesaikan Validasi** dan perbaiki baris pada **Validasi Data**.
  4. Ketuk jalan pintas **Repertorium**. Cari akta pada kolom *"Cari nomor akta atau pihak terkait"*.
  5. *(Opsional)* Ketuk **Tambah akta** untuk mencatat akta baru. Periode berstatus **Final** terkunci.
  6. Kembali, lalu ketuk **Pratinjau** pada **Laporan Bulanan Notaris**.
  7. Periksa peringatan seperti *"Nomor surat belum diisi"*, lalu ketuk **Isi Nomor** bila perlu.
  8. Ketuk **Ekspor Laporan**, lalu pilih **Unduh sebagai PDF** atau **Unduh sebagai Word**.
  9. Kembali ke tab **Laporan**, lalu ketuk **Ringkasan AI**.
  10. Ketuk **Buat Ringkasan**.
  11. Periksa hasil berlabel **Draf AI**, lalu ketuk **Salin** atau **Buat Ulang**.
- **Apa yang terlihat:** Laporan berlencana **Final** atau **Perlu Persetujuan**. Ringkasan AI hanya mengirim data agregat (tertulis *"Hanya data agregat yang dikirim"*) dan hasilnya selalu **Draf AI** yang harus Anda periksa.
- **Gambar:**

<p>
  <img src="screenshot/09-laporan.jpg" alt="Tab Laporan" height="450" />
  <img src="screenshot/09b-repertorium.jpg" alt="Repertorium" height="450" />
</p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.* *(Screenshot Pratinjau Laporan & Ringkasan AI Cloud belum tersedia di `docs/screenshot/`)*

- **Bila gagal:** Saat offline, Ringkasan AI menampilkan pesan koneksi; sambungkan internet lalu ketuk **Buat Ulang**. Jika tampil **"Ringkasan gagal dibuat"**, ulangi beberapa saat kemudian. Untuk periode **Final**, Notaris dapat meminta perubahan lewat **Minta Revisi** (isi **Catatan revisi**, ketuk **Kirim Permintaan**). *(Hasil uji APK untuk ekspor dan Minta Revisi: [isi].)*

### 4.8 Prediksi Akta Mingguan (AI On-Device)

- **Tujuan:** Memperkirakan jumlah akta minggu depan dengan model TFLite yang berjalan di perangkat.
- **Prasyarat:** APK Preview Final di Android (model `weekly-forecast.tflite` sudah di dalam APK). Online dibutuhkan hanya untuk **Sinkron Data**.
- **Langkah saat online:**
  1. Buka fitur lewat kartu **Prediksi Akta AI (On-Device)** di layar Login, atau tombol **Prediksi Akta AI · On-Device** di tab **Laporan**.
  2. Pastikan indikator hijau berbunyi **TFLite On-Device · Siap (Online & Offline)**.
  3. Ketuk **Sinkron Data** untuk mengambil data empat minggu penuh terakhir dari Repertorium sebagai cache lokal.
  4. Ketuk **Hitung Prediksi**.
  5. Periksa hasil, lencana **TFLite · X ms**, serta pembanding **Minggu Lalu (Naive)** dan **Rata-rata 4 Mgg (MA-4)**.
- **Langkah saat offline:**
  1. Aktifkan Mode Pesawat.
  2. Buka kartu **Prediksi Akta AI (On-Device)** di layar Login.
  3. Pilih sumber **Cache** atau **Contoh**.
  4. Ketuk **Hitung Prediksi**.
  5. Periksa hasil; tampil petunjuk *"Sedang offline — memakai cache Repertorium lokal / input manual"*.
- **Apa yang terlihat:** Hasil prediksi, lencana **TFLite** dengan latensi `ms`, dan dua pembanding. Nilai input di luar rentang data latih (contoh uji: `15`, batas `> 11`) menampilkan peringatan.
- **Bila gagal:**
  - Status **Menyiapkan model TFLite…** terus tampil: tutup dan buka kembali aplikasi.
  - Status **Mode Fallback Lokal (On-Device)** (terjadi di Expo Go dan Web): hasil memakai hitungan cadangan; pasang APK `preview` untuk model TFLite asli. Lencana berubah menjadi **Fallback · X ms**.
  - Ketuk **Batalkan** bila perhitungan terlalu lama, lalu **Hitung Prediksi** lagi.
- **Catatan:** Berbeda dari **Ringkasan AI** yang butuh server.
- **Gambar:**

<p><img src="screenshot/11-prediksi-akta-mingguan.jpg" alt="Prediksi Akta Mingguan" height="450" /></p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

### 4.9 Profil & Keluar (POV Notaris & POV Staf)

- **Tujuan:** Melihat akun aktif, membuka menu, dan keluar dari sesi.
- **Prasyarat:** Sudah masuk.
- **Langkah:**
  1. Ketuk tab **Profil**.
  2. Periksa kartu identitas: **Notaris (Pemilik Kantor)** berlencana *Akses Penuh*, atau **Staf Kantor** berlencana *Akses Operasional*.
  3. Periksa kartu ringkasan (Notaris: *Berjalan, Terlambat, Selesai, Staf aktif*; Staf: *Ditangani, Terlambat, Selesai*).
  4. *(Notaris)* Ketuk **Manajemen Staf** (lihat 4.10).
  5. Ketuk **Notifikasi** untuk membuka daftar notifikasi.
  6. Ketuk **Keluar**.
  7. Pada dialog **Keluar dari akun?**, ketuk **Ya, Keluar**.
- **Apa yang terlihat:** Aplikasi kembali ke layar Login. Menu **Manajemen Staf** hanya muncul untuk Notaris.
- **Bila gagal:** Jika **Keluar** tidak mengembalikan ke Login, tutup paksa aplikasi lalu buka ulang. *(Belum teruji pada APK.)*
- **Gambar:**

<p>
  <img src="screenshot/10a-profil-notaris.jpg" alt="Profil Notaris" height="450" />
  <img src="screenshot/10b-profil-staf.jpg" alt="Profil Staf" height="450" />
</p>

*Acuan build: APK Preview Final 1.0.0 (1), 5 Desember 2026.*

### 4.10 Manajemen Staf (POV Notaris)

- **Tujuan:** Mendaftarkan, mengubah, dan menonaktifkan akun staf. Ini satu-satunya cara staf mendapat akun.
- **Prasyarat:** Masuk sebagai **Notaris** dan online. Staf yang membuka layar ini melihat *"Hanya untuk Notaris"*.
- **Langkah:**
  1. Buka **Profil → Manajemen Staf**.
  2. Ketuk **Tambah** (atau **Tambah Staf** jika daftar kosong: *"Belum ada staf"*).
  3. Isi **Nama staf** (wajib).
  4. Isi **Email** (wajib). Email ini juga dipakai untuk **Masuk dengan Google**.
  5. *(Opsional)* Isi **Username**.
  6. Isi **Kata sandi sementara** (untuk login pertama). Sampaikan ke staf lewat jalur pribadi, jangan dicatat di dokumen.
  7. Ketuk **Tambah Staf**.
  8. Untuk mengubah, ketuk satu staf, ubah data, lalu ketuk **Simpan Perubahan**.
  9. Untuk mencabut akses, ketuk satu staf lalu **Nonaktifkan Staf** (dan **Aktifkan Staf** untuk mengaktifkan lagi).
- **Apa yang terlihat:** Staf baru muncul di daftar dan dapat dipilih sebagai **Penanggung jawab**. Staf nonaktif mendapat pesan **"Akses akun dinonaktifkan"** saat login.
- **Gambar:**

*(Screenshot Manajemen Staf belum tersedia di `docs/screenshot/`)*

- **Bila gagal:** Jika staf gagal dibuat, periksa email (belum dipakai akun lain) dan koneksi internet, lalu ulangi. *(Belum teruji pada APK.)*

### 4.11 Jenis Layanan (POV Notaris)

- **Tujuan:** Mengelola jenis layanan yang muncul pada form **Tambah Layanan** (misalnya akta fidusia).
- **Prasyarat:** Masuk sebagai **Notaris**. Staf melihat *"Hanya untuk Notaris"*.
- **Langkah:**
  1. Buka tab **Layanan**.
  2. Ketuk ikon pengaturan **Kelola jenis layanan** di header.
  3. Ketuk **Tambah jenis layanan**.
  4. Isi **Nama jenis layanan** (contoh: *Akta Fidusia*).
  5. Ketuk **Simpan Jenis Layanan**.
  6. Untuk menyembunyikan jenis yang tidak dipakai, buka jenis tersebut lalu nonaktifkan.
- **Apa yang terlihat:** Jenis aktif muncul di form **Tambah Layanan**. Jenis nonaktif tidak muncul di form, sedangkan layanan lama tidak berubah.
- **Gambar:**

*(Screenshot Kelola Jenis Layanan belum tersedia di `docs/screenshot/`)*

- **Bila gagal:** Jenis yang sudah dipakai layanan tidak bisa dihapus (*"Tidak dapat dihapus"*). Nonaktifkan saja.

---

## 5. Troubleshooting

Kolom **Status** menunjukkan apakah perbaikan sudah diuji pada APK: **Teruji** (tercatat di *Laporan Build, Testing & Deploy*) atau **Belum teruji**.

| No | Gejala | Penyebab yang mungkin | Perbaikan | Status |
| --- | --- | --- | --- | --- |
| 1 | Login gagal: **"Email atau kata sandi tidak sesuai"** | Email atau kata sandi salah | Periksa ejaan. Bila lupa kata sandi, minta Notaris menyiapkan ulang akun (aplikasi tidak punya "Lupa password"). | Belum teruji |
| 2 | **"Akun belum terdaftar"** atau **"Gunakan email kantor yang terdaftar"** saat Masuk dengan Google | Email Google belum didaftarkan Notaris | Minta Notaris menambahkan email itu di Manajemen Staf, lalu coba lagi. | Teruji |
| 3 | **"Login belum dilanjutkan"** atau layar kembali ke Login setelah Google | Proses OAuth dibatalkan | Ketuk **Masuk dengan Google** lagi dan selesaikan sampai akhir. | Teruji |
| 4 | Login Google gagal di Expo Go | Expo Go memblokir redirect `exp://` | Gunakan APK `preview` (redirect `kelompok2://auth/callback`). | Teruji |
| 5 | **"Koneksi belum berhasil"** atau *"Tidak ada koneksi internet. Periksa jaringan Anda, lalu coba lagi."* | Perangkat offline atau Mode Pesawat aktif | Nyalakan Wi-Fi/data, matikan Mode Pesawat, ulangi. Aplikasi tidak crash dan tidak memunculkan pop-up galat berulang. | Teruji |
| 6 | **"Akses akun dinonaktifkan"** | Notaris menonaktifkan akun staf | Hubungi Notaris untuk mengaktifkan kembali. | Belum teruji |
| 7 | **"Terlalu banyak percobaan"** | Terlalu sering salah login | Tunggu beberapa menit, lalu coba lagi. | Belum teruji |
| 8 | APK gagal terpasang atau muncul **"Ingin mengupdate aplikasi ini?"** | Versi lama masih terpasang atau izin sumber tidak dikenal belum aktif | Hapus NotarisAI lama, aktifkan izin sumber tidak dikenal, pasang ulang (Bagian 2B). | Teruji (instalasi bersih) |
| 9 | Aplikasi minta server Metro / layar merah di perangkat | APK `development` yang terpasang | Pasang APK `preview`. Untuk BlueStacks dengan `development`, jalankan `adb reverse tcp:8081 tcp:8081`. | Teruji |
| 10 | Status TFLite tidak **Siap**, atau tampil **Mode Fallback Lokal (On-Device)** | Model belum termuat, atau aplikasi berjalan di Expo Go/Web | Tutup dan buka aplikasi; gunakan APK `preview`. Perbaikan pemuatan aset model sudah diterapkan pada build ini. | Teruji |
| 11 | Prediksi tidak bisa mengambil data terbaru | Offline atau **Sinkron Data** belum berhasil | Online lalu ketuk **Sinkron Data**; atau pilih **Cache**/**Contoh** untuk uji offline. | Teruji |
| 12 | **"Aktivitas gagal dimuat"**, **"Data layanan belum dapat dimuat"** atau **"Ringkasan gagal dibuat"** | Server tidak terjangkau sesaat | Periksa internet, buka ulang tab, atau ketuk **Buat Ulang**. | Belum teruji |
| 13 | Peringatan nilai input di luar rentang data latih | Nilai input terlalu jauh dari data latih (contoh: `15`, batas `> 11`) | Periksa kembali nilai input. | Teruji |

---

## 6. FAQ

1. **Apa beda penggunaan bagi Notaris dan Staf?**  
   Notaris memantau seluruh kantor, mengatur penugasan, staf, jenis layanan, dan laporan. Staf mengerjakan layanan yang ditugaskan: memperbarui tahap, mencatat progres atau kendala. Menu yang tampil mengikuti peran akun.
2. **Bagaimana cara mendapat akun?**  
   Tidak ada pendaftaran mandiri. Akun staf dibuat oleh Notaris di **Profil → Manajemen Staf**. Akun Notaris disiapkan oleh pengelola NotarisAI.
3. **Saya lupa kata sandi. Bagaimana?**  
   Aplikasi tidak memiliki fitur "Lupa password". Hubungi Notaris.
4. **Apakah aplikasi butuh internet?**  
   Ya, untuk login, data layanan, notifikasi, laporan, dan Ringkasan AI. Pengecualian: **Prediksi Akta AI** tetap berjalan offline memakai cache atau contoh.
5. **Apakah Prediksi Akta AI sama dengan Ringkasan AI dan Asisten AI?**  
   Tidak. Prediksi Akta AI berjalan di perangkat dengan model TFLite. Ringkasan AI adalah layanan cloud di tab Laporan. Asisten AI ada di Detail Layanan dan menyusun draf catatan.
6. **Apakah draf AI boleh langsung dipakai?**  
   Tidak. Semua hasil berlabel **Draf AI** harus dibaca dan disunting. Jangan memasukkan informasi sensitif klien yang tidak perlu.
7. **Bagaimana cara memperbarui aplikasi?**  
   Hapus versi lama, lalu pasang APK terbaru dari GitHub Releases atau Google Drive tim (Bagian 2).
8. **Apakah sudah ada di Google Play Store?**  
   Belum. APK Preview Final dipakai untuk pengujian dan demo UAS. Jalur AAB production direncanakan setelah UAS.

---

## 7. Changelog

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.0.0 | 7 Desember 2026 | Revisi User Guide: Bagian 2 berisi tautan APK (GitHub Releases dan Google Drive); Bagian 3 memuat cara mendapat akun, cara masuk, dan hak tiap peran; panduan Manajemen Staf dan Jenis Layanan; form Tambah Layanan disesuaikan; Troubleshooting 13 butir dengan status uji; FAQ diperbarui. |
| 1.0.0 | 6 Desember 2026 | Penyusunan User Guide dari pengujian APK Preview Final 1.0.0 (1), build 5 Desember 2026, commit `b7abc1c`: login email/Google, layanan, Repertorium, Ringkasan AI Cloud, Prediksi Akta AI on-device. |
