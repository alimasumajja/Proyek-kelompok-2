# Skrip Video Demo — NotarisAI (Kelompok 2) — POV Notaris & Staf

Versi aplikasi: 1.0.0 (`version` di `app.json`)  
Tanggal build APK: [isi tanggal build APK terbaru]  
Durasi target: 5–10 menit (skrip di bawah ±6 menit)  
Perangkat rekam: [isi — mis. BlueStacks di laptop / HP Android]  
Perekam layar: [isi — mis. perekam bawaan BlueStacks / OBS / perekam layar Android]

> Video mengikuti `docs/USER-GUIDE.md` dan menampilkan **dua sudut pandang (POV)**:
> 1. **POV Notaris** (pemantauan kantor, audit riwayat, dan ubah penugasan staf).
> 2. **POV Staf** (eksekusi berkas, pembaruan tahap, catatan kendala, dan Asisten AI).
> Rekam dari **APK build terbaru**, bukan dari Expo Go.

## Checklist sebelum merekam

- [ ] APK yang terinstal adalah hasil build TERBARU (catat tanggal build di atas)
- [ ] Data yang tampil sesuai kondisi aplikasi terbaru (sampaikan jujur jika masih data simulasi `dummy.ts`, atau data real jika sudah terhubung backend)
- [ ] Siapkan skenario untuk peran **Notaris** dan **Staf** (sebutkan peran saja — **JANGAN** tampilkan/tulis password)
- [ ] Notifikasi dimatikan; tidak ada data pribadi/klien sensitif di layar
- [ ] Seluruh fitur sudah dicoba sekali di APK sebelum merekam

## Adegan

| No | Waktu | POV | Adegan | Narasi (yang diucapkan) |
| -- | ----- | --- | ------ | ----------------------- |
| 1 | 0:00–0:35 | Umum | Pembuka & Layar Awal | "Halo, ini NotarisAI dari Kelompok 2 — aplikasi manajemen operasional kantor notaris versi 1.0.0. Dalam demo ini kami tunjukkan dua sudut pandang pengguna: **Notaris** sebagai pengawas kantor dan **Staf** sebagai pelaksana berkas." [Ketuk **Masuk** di layar awal.] |
| 2 | 0:35–1:05 | Umum | Layar Masuk (Login) | "Ini layar Selamat Datang. Pengguna memasukkan email dan kata sandi, lalu mengetuk **Masuk**." [Tunjukkan input Email, Kata sandi + ikon mata, lalu masuk ke Beranda. Sampaikan jujur status autentikasi pada APK yang diuji.] |
| 3 | 1:05–1:55 | **POV Notaris** | Beranda (Pengawasan Kantor) | "Pertama dari sudut pandang **Notaris**. Di tab Beranda, Notaris langsung melihat empat kartu ringkasan: Layanan Aktif, Layanan Selesai, Terlambat, dan Perlu Perhatian, serta daftar Prioritas Hari Ini, Target Terdekat, dan Aktivitas Terbaru." [Ketuk kartu **Perlu Perhatian** untuk melompat ke tab Layanan.] |
| 4 | 1:55–2:45 | **POV Notaris** | Layanan & Ubah Penugasan | "Di tab Layanan, Notaris menyaring berkas berdasarkan nama staf atau prioritas, lalu membuka Detail Layanan. Khusus peran **Notaris**, tersedia tombol untuk mengubah staf penanggung jawab dan target tanggal penyelesaian." [Tunjukkan filter staf, buka Detail Layanan, tunjukkan kartu penugasan & tab **Riwayat**.] |
| 5 | 2:45–4:15 | **POV Staf** | Pembaruan Tahap, Catatan, & Asisten AI | "Sekarang dari sudut pandang **Staf**. Staf mencari berkas yang ditugaskan, membuka Detail Layanan, lalu mengetuk **Perbarui Tahap** untuk memajukan progres berkas dan mengisi catatan. Perubahan otomatis masuk ke tab **Riwayat**." [Buka **Asisten AI**, pilih bantuan mis. **Ringkas Progres**, ketuk **Buat Draf**.] "Staf juga memakai **Asisten AI** untuk menyusun draf ringkasan berlabel Draf AI dengan peringatan wajib ditinjau. Pada versi ini Asisten AI berjalan sebagai [isi — simulasi lokal / terhubung backend]." |
| 6 | 4:15–5:05 | **Notaris & Staf** | Tambah Layanan, Notifikasi, Laporan & Repertorium, Profil | "Untuk permohonan baru, di tab **Tambah**, Notaris maupun Staf mengisi Nama Klien, Jenis Layanan, Penanggung Jawab, dan Prioritas, lalu mengetuk **Simpan Layanan**." [Tunjukkan dialog konfirmasi, lalu buka **Notifikasi**, tab **Laporan & Repertorium** (beserta Ringkasan AI Cloud berlabel Draf AI), dan tab **Profil** + tombol **Keluar**.] |
| 7 | 5:05–5:45 | **Notaris & Staf** | Prediksi Akta Mingguan (AI On-Device TFLite) | "Selanjutnya fitur **Prediksi Akta Mingguan** yang berjalan on-device dengan model TFLite. Saat online kita ketuk **Sinkron Data** untuk mengambil 4 minggu terakhir dari Repertorium, lalu ketuk **Hitung Prediksi** — tampil hasil prediksi berbadge **TFLite**, latensi dalam milidetik, serta pembanding **Naive** dan **MA-4**. Fitur ini juga tetap bisa berjalan **offline** memakai data Cache atau Contoh." |
| 8 | 5:45–6:15 | Umum | Penutup | "Sekian demo NotarisAI versi 1.0.0 dari sudut pandang Notaris dan Staf, termasuk fitur Prediksi Akta Mingguan on-device. Terima kasih." |

## Setelah merekam

- [ ] Tonton ulang seluruh video sebelum dikirim
- [ ] Cek audio jelas dan tidak ada bagian mati yang terlalu panjang
- [ ] Nama file: `video-demo-notarisai-v1.0.0.mp4`
- [ ] Pastikan alur dan label di video sama persis dengan `docs/USER-GUIDE.md` dan APK yang sama
