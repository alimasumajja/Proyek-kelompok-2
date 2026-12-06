# User Guide — NotarisAI (Kelompok 2)

Versi: 1.0.0 (`version` di `Kelompok2/app.json`)  
Tanggal: 6 Desember 2026  
Kelompok: Kelompok 2  
Anggota:
1. Avis Budiman Tauadani — 2488010002
2. Ali Ma'sum Ajjawiyi — 2488010010 
3. Noval Adrian — 2488010018
4. Khaerul Tamam — 2488010023
5. Kurniawan Aji Saputra Romadhon — 2488010027

Mata Kuliah: Pemrograman Mobile I  
Dosen: Mohamad Firdaus, M.Kom  
Universitas Islam Negeri Siber Syekh Nurjati Cirebon

> Panduan ini disusun dari sudut pandang dua pengguna utama **NotarisAI**: **Notaris** dan **Staf**. Acuan pengujian perangkat nyata menggunakan APK **Preview Final** versi `1.0.0 (1)` yang dibangun pada **5 Desember 2026** dari branch `main`, commit `b7abc1c`. Perilaku yang dijelaskan untuk login, layanan, laporan, dan AI mengikuti hasil pengujian pada *Laporan Build, Testing & Deploy – NotarisAI*; jika tampilan APK yang digunakan berbeda, ikuti tampilan aktual aplikasi.

## Daftar Isi

1. Pengantar
2. Cara Instalasi
3. Akun & Peran (POV Notaris & POV Staf)
4. Panduan per Fitur
   - 4.1 Masuk / Login (Notaris & Staf)
   - 4.2 Beranda — Pemantauan Operasional (POV Notaris & POV Staf)
   - 4.3 Layanan — Pencarian, Filter, & Prioritas (POV Notaris & POV Staf)
   - 4.4 Detail Layanan — Penugasan (POV Notaris) vs Pembaruan Tahap & Asisten AI (POV Staf)
   - 4.5 Tambah Layanan Baru (POV Notaris & POV Staf)
   - 4.6 Notifikasi (POV Notaris & POV Staf)
   - 4.7 Laporan, Repertorium, & Ringkasan AI
   - 4.8 Prediksi Akta Mingguan (AI On-Device)
   - 4.9 Profil & Keluar (POV Notaris & POV Staf)
5. Troubleshooting
6. FAQ
7. Changelog

---

## 1. Pengantar

**NotarisAI** adalah aplikasi manajemen operasional kantor notaris untuk memantau progres berkas dan layanan klien secara terpusat. Aplikasi ini melayani dua sudut pandang pengguna:
- **POV Notaris (Pemimpin Kantor):** Memantau kondisi operasional kantor secara menyeluruh (berkas aktif, selesai, terlambat, dan kendala), meninjau riwayat audit staf, serta mengatur penugasan staf dan target tanggal penyelesaian.
- **POV Staf (Pegawai Pelaksana):** Memantau berkas yang ditugaskan, memperbarui tahap pengerjaan, mencatat progres atau kendala lapangan, dan menyusun draf ringkasan dengan Asisten AI.

---

## 2. Cara Instalasi

### A. Mendapatkan file APK

1. Minta file APK NotarisAI versi terbaru kepada anggota tim atau unduh dari tautan distribusi resmi yang dibagikan oleh tim.
2. Pastikan nama file dan versi APK sesuai dengan informasi rilis yang diberikan tim. Jangan memasang APK dari sumber yang tidak dikenal.
3. Jika file diterima melalui laptop, pindahkan APK ke HP Android atau gunakan emulator Android seperti BlueStacks.

### B. Memasang aplikasi di Android

1. Buka aplikasi **File/Files** pada perangkat, lalu cari file APK NotarisAI yang sudah diunduh.
2. Ketuk file APK tersebut untuk memulai proses pemasangan.
3. Jika Android meminta izin memasang aplikasi dari sumber tersebut, buka pengaturan yang ditampilkan dan aktifkan izin **Izinkan dari sumber ini** hanya untuk aplikasi yang digunakan membuka APK.
4. Kembali ke proses pemasangan, lalu ketuk **Instal**.
5. Tunggu sampai proses selesai, kemudian ketuk **Buka**.
6. Pastikan layar awal/login NotarisAI tampil.

### C. Memasang di BlueStacks

1. Jalankan BlueStacks dan tunggu sampai halaman utama emulator terbuka.
2. Seret file APK NotarisAI ke jendela BlueStacks, atau gunakan fitur **Install APK** jika tersedia.
3. Tunggu proses pemasangan selesai.
4. Buka NotarisAI dari daftar aplikasi BlueStacks.
5. Pastikan layar awal/login NotarisAI tampil.

### D. Izin aplikasi dan hasil pengujian

1. APK yang menjadi acuan panduan ini adalah **APK Preview Final** NotarisAI versi `1.0.0 (1)`.
2. Build dibuat pada **5 Desember 2026** melalui EAS Build dengan profil `preview` dan berstatus **Succeeded**.
3. Build ID: `d5f2f38d-1b99-4b14-9844-8bbe35d79cfc`.
4. Paket Android: `id.notarisai.kelompok2`.
5. Laporan pengujian menyatakan APK telah melalui instalasi bersih pada HP Android nyata setelah versi lama dihapus. Bukti instalasi dicantumkan pada `Laporan-Build-Deploy.md` (`docs/media/build-deploy/install.jpeg`).
6. Saat pertama kali dibuka, ikuti dialog izin yang benar-benar ditampilkan Android. Laporan build tidak merinci daftar izin yang muncul, sehingga panduan ini tidak mencantumkan izin yang belum terverifikasi.

**Informasi build yang diuji:**
- Profil: `preview` (APK standalone, tidak membutuhkan Metro).
- Versi: `1.0.0 (1)`.
- Tanggal build: 5 Desember 2026.
- Build ID: [`d5f2f38d-1b99-4b14-9844-8bbe35d79cfc`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/d5f2f38d-1b99-4b14-9844-8bbe35d79cfc).
- Perangkat: HP Android nyata; tipe perangkat dan versi Android tidak disebutkan dalam laporan.
- Nama file APK hasil unduhan: tidak disebutkan dalam laporan; gunakan nama file yang diberikan oleh EAS Build.

> **Catatan:** APK `preview` adalah build mandiri untuk pengujian dan demo. Berbeda dari profil `development`, APK `preview` tidak memerlukan Metro bundler yang berjalan di laptop.

---

## 3. Akun & Peran (POV Notaris & POV Staf)

| Aspek | POV Notaris | POV Staf |
| --- | --- | --- |
| Contoh akun di kode (`ServiceStore`) | `Test Notaris` | `Kurniawan Aji` |
| Fokus utama | Pengawasan kantor, kontrol keterlambatan, dan penugasan | Eksekusi berkas, pembaruan tahap, dan pencatatan kendala |
| Ubah penugasan staf (`AssignmentCard`) | **Ya** (`canEdit` aktif) | **Tidak** (tombol ubah penugasan tidak muncul) |
| Perbarui tahap, catatan, & Asisten AI | **Ya** | **Ya** |

### Masuk (Login) — Berlaku untuk Notaris & Staf

**Masuk menggunakan email dan kata sandi**
1. Buka aplikasi NotarisAI.
2. Pada layar login, isi kolom **Email** dengan akun Notaris atau Staf yang sudah terdaftar.
3. Isi kolom **Kata sandi** dengan kata sandi akun tersebut. Jangan mencantumkan kata sandi pada dokumen atau screenshot.
4. Ketuk tombol **Masuk**.
5. Pastikan aplikasi mengarahkan pengguna ke Dashboard sesuai perannya.

**Masuk menggunakan Google**
1. Pada layar login, pilih opsi **Masuk dengan Google**.
2. Pilih akun Google yang sudah terdaftar sebagai pengguna NotarisAI.
3. Selesaikan proses autentikasi pada halaman Google.
4. Setelah proses berhasil, aplikasi akan terbuka kembali.
5. Pastikan pengguna masuk ke Dashboard sesuai perannya. Akun Google yang belum terdaftar akan ditolak.

**Informasi akun:** Pengujian menggunakan akun Notaris dan Staf yang sudah aktif/terdaftar. Laporan pengujian tidak menjelaskan prosedur pendaftaran mandiri atau detail pihak yang menerbitkan akun. Minta akun uji kepada pengelola/tim NotarisAI. Jangan menuliskan kredensial asli di user guide.

<img src="screenshot/01-login.jpg" alt="Layar Masuk (Login) NotarisAI" height="450" />  
*Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

> **Hasil pengujian APK Preview Final:** Login email dan kata sandi berhasil diuji untuk akun Notaris dan Staf aktif. Login Google OAuth juga diuji pada APK Android, termasuk skenario pembatalan OAuth dan penolakan akun Google yang belum terdaftar. Proses OAuth kembali ke aplikasi melalui skema `kelompok2://auth/callback`.

---

## 4. Panduan per Fitur

### 4.1 Masuk / Login

- **Tujuan:** Membuka aplikasi dan masuk ke ruang kerja kantor notaris (sebagai Notaris maupun Staf).
- **Langkah:** Ikuti langkah pada Bagian 3 (*Masuk (Login)*).
- **Apa yang terlihat:** Layar berpindah ke tab **Beranda** dengan navigasi bawah (*Beranda, Layanan, Tambah, Laporan, Profil*).
- **Bila gagal:** Periksa koneksi internet, ejaan email, dan status akun. Jika menggunakan Google, pastikan akun Google sudah terdaftar. Saat perangkat offline, login server tidak dapat diselesaikan; aktifkan koneksi internet lalu coba kembali (lihat Bagian 5).

### 4.2 Beranda (POV Notaris & POV Staf)

- **Tujuan:**
  - **POV Notaris:** Memantau ringkasan beban kerja kantor hari ini dan mendeteksi berkas terlambat/berkendala lebih cepat.
  - **POV Staf:** Melihat pekerjaan prioritas dan target deadline terdekat yang harus segera ditindaklanjuti.
- **Prasyarat:** Sudah masuk ke aplikasi dan berada di tab **Beranda**.
- **Langkah:**
  1. Perhatikan header atas: tanggal hari ini, sapaan pengguna, ikon lonceng notifikasi, dan avatar inisial.
  2. Ketuk salah satu dari empat kartu ringkasan (**Layanan Aktif**, **Layanan Selesai**, **Terlambat**, atau **Perlu Perhatian**) untuk langsung membuka tab **Layanan** dengan filter yang sesuai.
  3. Gulir ke seksi **PRIORITAS HARI INI — Perlu Perhatian**, lalu ketuk salah satu kartu layanan atau **"Lihat Semua"**.
  4. Gulir ke seksi **DEADLINE — Target Terdekat** dan ketuk kartu untuk membuka detail berkas terkait.
  5. Gulir ke seksi **AKTIVITAS — Aktivitas Terbaru** untuk melihat log pembaruan terakhir dari tim.
- **Apa yang terlihat:** Kartu ringkasan menampilkan angka jumlah layanan dan otomatis menyaring tab **Layanan** saat diketuk.
- **Gambar:**

  <img src="screenshot/02-beranda.jpg" alt="Beranda NotarisAI" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

- **Bila gagal:** Belum ada hasil pengujian kendala khusus untuk layar Beranda yang dapat dicantumkan. Jika data tidak tampil saat pengujian, catat pesan yang muncul dan langkah pemulihan yang sudah dicoba.

### 4.3 Layanan — Pencarian, Filter, & Prioritas (POV Notaris & POV Staf)

- **Tujuan:**
  - **POV Notaris:** Menyaring seluruh berkas kantor berdasarkan tahap atau staf penanggung jawab untuk evaluasi.
  - **POV Staf:** Mencari berkas milik klien tertentu atau memfilter berkas yang menjadi tanggung jawabnya.
- **Prasyarat:** Berada di tab **Layanan**.
- **Langkah:**
  1. Ketik nama klien atau jenis layanan pada kolom pencarian di bagian atas.
  2. Ketuk ikon filter di sebelah kolom pencarian untuk membuka filter lanjutan berdasarkan **tahap**, **staf**, atau **prioritas**, lalu terapkan.
  3. Pilih segmen status: **Semua**, **Aktif**, **Selesai**, **Terlambat**, atau **Perlu Perhatian**.
  4. Ketuk **"Prioritas"** untuk mengurutkan berdasarkan tingkat prioritas, atau ketuk **"Reset"** untuk menghapus seluruh filter.
  5. Ketuk kartu layanan yang dipilih untuk membuka **Detail Layanan**.
- **Apa yang terlihat:** Tampil jumlah hasil (`N layanan ditemukan`). Jika kosong, tampil pesan *"Tidak ada layanan ditemukan"* dan tombol **"Tampilkan Semua"**.
- **Gambar:**

  <img src="screenshot/03-tab-layanan.jpg" alt="Tab Layanan NotarisAI" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

- **Bila gagal:** Ketuk **"Reset"** atau **"Tampilkan Semua"** untuk mengembalikan daftar lengkap.

### 4.4 Detail Layanan — POV Notaris vs POV Staf

- **Tujuan:** Mengelola dan memperbarui satu berkas layanan sesuai kewenangan peran masing-masing.
- **Prasyarat:** Membuka salah satu kartu layanan dari tab **Beranda** atau **Layanan**.

#### A. Langkah POV Staf (Pembaruan Tahap, Catatan Kendala, & Asisten AI)
1. Buka tab **Ringkasan** pada layar **Detail Layanan**.
2. Ketuk tombol **"Perbarui Tahap"**.
3. Pada panel **Perbarui Tahap**, pilih **Jenis perubahan**.
4. Jika memajukan tahap, pilih tahap berikutnya.
5. Isi catatan progres. Jika melewati tahap, isi kolom **Alasan wajib**.
6. Ketuk **"Konfirmasi Perubahan"**.
7. Buka tab **Catatan** untuk melihat atau menambahkan catatan progres/kendala.
8. Buka kartu/ikon **Asisten AI** dari lokasi yang tersedia pada layar.
9. Baca peringatan *"Periksa informasi sensitif"*.
10. Pilih jenis bantuan (**Ringkas Progres**, **Ringkas Kebutuhan Klien**, **Buat Checklist**, atau **Bantu Susun Narasi**).
11. Ketuk **"Buat Draf"**.
12. Baca dan periksa hasil yang berlabel **Draf AI**.
13. Jika isi sudah diperiksa, ketuk **"Salin"** atau **"Gunakan Draf"**.

#### B. Langkah POV Notaris (Audit Riwayat & Ubah Penugasan Staf)
1. Buka tab **Riwayat**.
2. Periksa daftar jejak audit perubahan tahap dan catatan yang dibuat oleh staf.
3. Kembali ke tab **Ringkasan**.
4. Buka kartu penugasan.
5. Ketuk tombol ubah penugasan *(khusus peran **Notaris** — tidak muncul pada peran Staf)*.
6. Pilih staf penanggung jawab baru.
7. Pilih target tanggal penyelesaian.
8. Simpan perubahan.
9. Jika diperlukan, buka **Asisten AI** untuk menyusun ringkasan progres sebagai bahan evaluasi.

- **Apa yang terlihat:** Setiap pembaruan tahap otomatis berpindah ke tab **Riwayat** dengan notifikasi *"Perubahan berhasil disimpan"*, dan angka progres langsung sinkron di **Beranda** dan **Layanan**.
- **Gambar:**

  **POV Notaris (terlihat tombol ubah penugasan staf):**  
  <img src="screenshot/04a-detail-layanan-notaris.jpg" alt="Detail Layanan POV Notaris" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

  **POV Staf (tombol ubah penugasan tersembunyi; fokus tombol Perbarui Tahap):**  
  <img src="screenshot/04b-detail-layanan-staf.jpg" alt="Detail Layanan POV Staf" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

  **Panel Perbarui Tahap:**  
  <img src="screenshot/05-perbarui-tahap.jpg" alt="Panel Perbarui Tahap" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

  **Panel Asisten AI & Hasil Draf:**  
  <img src="screenshot/06a-asisten-ai.jpg" alt="Panel Asisten AI" height="450" />  
  <img src="screenshot/06b-hasil-asisten-ai.jpg" alt="Hasil Asisten AI" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

- **Bila gagal:**
  - Tombol **"Konfirmasi Perubahan"** nonaktif jika melewati tahap tanpa mengisi **Alasan wajib**.
  - Jika pembaruan layanan atau catatan gagal saat offline, sambungkan kembali perangkat ke internet dan ulangi tindakan.
  - Untuk fitur AI, bedakan Asisten AI pada Detail Layanan dengan Ringkasan AI Cloud pada tab Laporan. Periksa label dan hasil yang ditampilkan pada APK terbaru sebelum menggunakan draf.

### 4.5 Tambah Layanan Baru (POV Notaris & POV Staf)

- **Tujuan:** Mencatat permohonan layanan klien baru ke dalam sistem kantor.
- **Prasyarat:** Berada di tab **Tambah** (tombol tengah di bilah bawah).
- **Langkah:**
  1. Isi **Nama Klien** (wajib `*`).
  2. Pilih satu chip **Jenis Layanan** (wajib `*`, 8 pilihan jenis akta/layanan).
  3. Pilih **Penanggung Jawab** dari daftar staf (wajib `*`).
  4. Pilih **Prioritas** (*Rendah*, *Sedang*, atau *Tinggi*) dan isi **Catatan** awal (opsional).
  5. Ketuk **"Simpan Layanan"**.
- **Apa yang terlihat:** Muncul dialog **"Layanan Disimpan"** (*"Layanan baru berhasil dicatat. Nomor layanan akan dibuat otomatis oleh sistem."*). Ketuk **"OK"** untuk menuju tab **Layanan**.
- **Gambar:**

  <img src="screenshot/07-tambah-layanan.jpg" alt="Tambah Layanan NotarisAI" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

- **Bila gagal:** Kolom wajib yang kosong akan memunculkan pesan merah (*"Nama klien wajib diisi"*, *"Jenis layanan wajib dipilih"*, *"Penanggung jawab wajib dipilih"*).

### 4.6 Notifikasi (POV Notaris & POV Staf)

- **Tujuan:** Melihat pemberitahuan terbaru terkait perubahan atau kendala layanan.
- **Langkah:**
  1. Ketuk ikon lonceng di kanan atas **Beranda**.
  2. Ketuk baris notifikasi untuk langsung membuka **Detail Layanan** terkait, atau ketuk **"Tandai dibaca"** di kanan atas.
- **Apa yang terlihat:** Daftar notifikasi tampil; jika kosong, muncul *"Belum ada notifikasi"*.
- **Gambar:**

  <img src="screenshot/08-notifikasi.jpg" alt="Tampilan Notifikasi NotarisAI" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

- **Bila gagal:** Belum ada hasil pengujian kendala khusus pada layar Notifikasi yang dapat dicantumkan. Jika notifikasi tidak tampil atau tidak membuka detail layanan, catat gejala dan hasil uji ulangnya.

### 4.7 Laporan, Repertorium, & Ringkasan AI

- **Tujuan:** Membuka Repertorium, melihat/pratinjau laporan, mengekspor laporan, dan membuat draf ringkasan berbantuan AI.
- **Prasyarat:** Sudah login dan perangkat terhubung ke internet untuk fitur yang mengambil data dari server atau menggunakan Ringkasan AI Cloud.
- **Langkah:**
  1. Ketuk tab **Laporan** pada bilah navigasi bawah.
  2. Buka bagian **Repertorium** untuk melihat data repertorium yang tersedia.
  3. Pilih tindakan pratinjau laporan untuk memeriksa isi laporan.
  4. Gunakan tindakan **Ekspor** jika ingin menyimpan/mengekspor laporan.
  5. Buka fitur **Ringkasan AI** pada bagian laporan.
  6. Periksa hasil yang ditampilkan dan pastikan label **Draf AI** terlihat.
  7. Sunting draf bila diperlukan sebelum digunakan.
- **Apa yang terlihat:** Repertorium dan pratinjau laporan dapat dibuka; fitur Ringkasan AI Cloud menampilkan hasil sebagai **Draf AI** yang dapat disunting. Hasil AI tetap perlu ditinjau oleh pengguna.
- **Bila gagal:** Pastikan koneksi internet tersedia. Jika server tidak dapat dijangkau, aplikasi menampilkan pesan offline yang jelas. Coba kembali setelah koneksi pulih.
- **Gambar:**

  <img src="screenshot/09-laporan.jpg" alt="Laporan dan Ringkasan AI NotarisAI" height="450" />  
  <img src="screenshot/09b-repertorium.jpg" alt="Repertorium NotarisAI" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

### 4.8 Prediksi Akta Mingguan (AI On-Device)

- **Tujuan:** Menghasilkan prediksi kebutuhan/volume akta menggunakan model TFLite yang berjalan langsung di perangkat (*on-device*).
- **Prasyarat:** Gunakan APK Preview Final pada perangkat Android. Model `weekly-forecast.tflite` sudah dibundel di APK. Untuk mengambil data repertorium terbaru, perangkat perlu terhubung ke internet; inferensi dari data cache/contoh dapat dilakukan offline.
- **Langkah saat online:**
  1. Buka fitur **Prediksi Akta AI** melalui kartu utilitas di bawah form Login atau melalui rute `/eksperimen-ai` jika sudah berada di aplikasi.
  2. Pastikan indikator berwarna hijau menampilkan **TFLite On-Device · Siap (Online & Offline)**.
  3. Ketuk **Sinkron Data** untuk mengambil data empat minggu penuh terakhir dari Repertorium dan menyimpannya sebagai cache lokal.
  4. Ketuk **Hitung Prediksi**.
  5. Periksa hasil prediksi, badge **TFLite**, latensi dalam `ms`, serta pembanding **Naive** dan **MA-4**.
- **Langkah saat offline:**
  1. Aktifkan Mode Pesawat atau matikan Wi-Fi.
  2. Buka kembali aplikasi. Fitur Prediksi Akta AI dapat dibuka dari kartu utilitas di bawah form Login.
  3. Pilih **Cache** atau **Contoh** sebagai sumber data.
  4. Ketuk **Hitung Prediksi**.
  5. Periksa hasil prediksi dan latensi lokal. Model tetap dapat melakukan inferensi tanpa koneksi internet selama data cache/contoh tersedia.
- **Apa yang terlihat:** Status model menunjukkan **TFLite On-Device · Siap**; hasil prediksi menampilkan badge **TFLite**, latensi, dan pembanding Naive serta MA-4. Laporan pengujian juga mencatat peringatan jika nilai input berada di luar rentang data latih, misalnya nilai `15` ketika batas yang dilaporkan adalah `> 11`.
- **Bila gagal:** Pastikan status model sudah **Siap**. Jika data terbaru belum tersedia saat offline, gunakan pilihan **Cache** atau **Contoh**. Jika indikator model tidak siap, catat pesan yang muncul dan laporkan kepada tim pengembang.
- **Catatan:** Fitur prediksi ini berjalan lokal pada perangkat. Berbeda dari **Ringkasan AI Cloud** pada bagian Laporan yang memerlukan koneksi server.
- **Gambar:**

  <img src="screenshot/11-prediksi-akta-mingguan.jpg" alt="Prediksi Akta Mingguan AI On-Device" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

### 4.9 Profil & Keluar (POV Notaris & POV Staf)

- **Tujuan:** Melihat informasi akun yang aktif, menu pengaturan, dan keluar dari sesi.
- **Langkah:**
  1. Ketuk tab **Profil**.
  2. Periksa kartu identitas yang menampilkan nama, peran, email, dan badge **"Akses Penuh"**.
  3. Perhatikan seksi **PENGATURAN** (misalnya *Manajemen Staf*, *Hak Akses*, *Notifikasi*, atau *Bantuan* jika tersedia pada APK yang digunakan).
  4. Ketuk **"Keluar"**.
  5. Pastikan aplikasi kembali ke layar login.
- **Apa yang terlihat:** Kartu profil dan daftar menu pengaturan tampil. Setelah tombol **"Keluar"** ditekan, layar login ditampilkan kembali.
- **Bila gagal:** Jika menu pengaturan tidak membuka halaman baru, catat nama menu dan perilaku yang muncul. Laporan Build, Testing & Deploy tidak merinci hasil pengujian khusus untuk halaman Profil, sehingga perilakunya perlu dicocokkan langsung dengan APK Preview Final. Jika tombol **"Keluar"** tidak mengembalikan aplikasi ke layar login, catat gejala dan laporkan kepada tim pengembang.
- **Gambar:**

  **POV Notaris:**  
  <img src="screenshot/10a-profil-notaris.jpg" alt="Tab Profil POV Notaris" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

  **POV Staf:**  
  <img src="screenshot/10b-profil-staf.jpg" alt="Tab Profil POV Staf" height="450" />  
  *Acuan build: APK Preview Final versi 1.0.0 (versionCode 1), 5 Desember 2026.*

---

## 5. Troubleshooting

| Gejala | Penyebab yang mungkin | Perbaikan |
| --- | --- | --- |
| Login gagal atau tidak dapat masuk | Perangkat tidak terhubung ke internet, email/kata sandi salah, atau akun belum terdaftar | Periksa koneksi, pastikan email benar, dan gunakan akun yang sudah aktif. Coba kembali setelah koneksi pulih. |
| Login Google kembali ke halaman login | Proses OAuth dibatalkan atau akun Google belum terdaftar | Ulangi proses Google OAuth dan pilih akun yang terdaftar. Jika tidak ingin melanjutkan, batalkan proses dan masuk menggunakan metode lain yang tersedia. |
| Muncul pesan tidak ada koneksi internet saat membuka Layanan/Notifikasi atau melakukan aksi tulis | Fitur tersebut membutuhkan koneksi ke server | Aktifkan Wi-Fi/data seluler, lalu ulangi tindakan. Pesan yang diuji: **"Tidak ada koneksi internet. Periksa jaringan Anda, lalu coba lagi."** |
| Login dicoba saat mode pesawat | Autentikasi server membutuhkan koneksi internet | Matikan Mode Pesawat atau sambungkan ke internet, kemudian coba login kembali. |
| Prediksi Akta AI tidak dapat mengambil data terbaru | Perangkat offline atau sinkronisasi ke Repertorium belum berhasil | Sambungkan ke internet lalu ketuk **Sinkron Data**. Jika ingin mencoba inferensi offline, pilih **Cache** atau **Contoh**. |
| Status TFLite belum menunjukkan **Siap** | Model on-device belum berhasil dimuat | Tutup dan buka kembali aplikasi. Jika masalah tetap terjadi, catat pesan/status yang tampil dan laporkan kepada tim pengembang. |
| Nilai input prediksi berada di luar rentang data latih | Nilai yang dimasukkan melampaui rentang data yang digunakan model | Periksa kembali nilai input. Laporan pengujian mencatat contoh peringatan ketika nilai `15` berada di luar rentang data latih (`> 11`). |
| APK development meminta koneksi Metro | Profil `development` memerlukan Metro bundler; APK `preview` tidak | Untuk demo/pengujian mandiri, gunakan APK profil `preview`. Jika memang menguji development build, jalankan Metro sesuai konfigurasi proyek. |
| Draf Ringkasan AI tidak muncul saat offline | Ringkasan AI Cloud membutuhkan koneksi server | Sambungkan ke internet dan ulangi pembuatan draf. Periksa serta sunting hasil AI sebelum digunakan. |

**Catatan pengujian offline:** Laporan pengujian menyatakan aplikasi tidak mengalami crash maupun pop-up galat jaringan otomatis saat koneksi terputus di tengah sesi atau saat *cold start* offline. Fitur yang membutuhkan server tetap menampilkan pesan offline yang jelas, sedangkan inferensi TFLite dapat berjalan dengan data cache/contoh.

---

## 6. FAQ

1. **Apa perbedaan utama penggunaan aplikasi bagi Notaris dan Staf?**  
   Notaris berfokus pada pemantauan operasional kantor, pengelolaan jenis layanan/staf, serta peninjauan laporan dan riwayat. Staf berfokus pada layanan yang ditugaskan, pembaruan progres, dan pencatatan kendala. Hak akses yang tampil mengikuti peran akun.
2. **Apakah aplikasi membutuhkan koneksi internet?**  
   Ya, untuk login, sinkronisasi data layanan/repertorium, notifikasi dan fitur server seperti Ringkasan AI Cloud. Namun, Prediksi Akta AI menggunakan model TFLite on-device dan dapat melakukan inferensi offline menggunakan data cache atau contoh.
3. **Apakah Prediksi Akta AI sama dengan Ringkasan AI?**  
   Tidak. Prediksi Akta AI berjalan langsung di perangkat menggunakan model TFLite. Ringkasan AI pada bagian Laporan merupakan fitur cloud yang membutuhkan koneksi internet.
4. **Apakah draf AI boleh langsung dipakai tanpa dibaca?**  
   Tidak. Hasil AI ditampilkan sebagai **Draf AI** dan perlu diperiksa serta disunting agar sesuai dengan kondisi dan informasi yang benar sebelum digunakan.
5. **Bagaimana cara mendapatkan akun Notaris atau Staf?**  
   Gunakan akun yang sudah didaftarkan oleh pengelola NotarisAI. Laporan pengujian tidak menjelaskan alur pendaftaran mandiri; hubungi pengelola/tim untuk memperoleh akun uji.
6. **Bagaimana cara memperbarui aplikasi?**  
   Pasang APK terbaru yang dibagikan oleh tim/pengelola. Pastikan versi dan sumber unduhan sesuai informasi rilis. Build acuan panduan ini adalah versi `1.0.0 (1)` tanggal 5 Desember 2026.
7. **Apakah aplikasi sudah tersedia di Google Play Store?**  
   Belum berdasarkan laporan build. APK Preview Final digunakan untuk pengujian dan demo UAS. Jalur AAB production dan Closed Testing Google Play direncanakan setelah UAS.

---

## 7. Changelog

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.0.0 | 6 Desember 2026 | Penyusunan User Guide berdasarkan pengujian APK Preview Final NotarisAI versi 1.0.0 (versionCode 1), build 5 Desember 2026 dari commit `b7abc1c`; mencakup login email/Google, operasional layanan, Repertorium dan Ringkasan AI Cloud, serta Prediksi Akta AI on-device. |
