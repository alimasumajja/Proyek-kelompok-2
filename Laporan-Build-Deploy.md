# Laporan Build, Testing & Deploy – NotarisAI (Pertemuan 12 / Minggu 14)

## Anggota Kelompok

1. Ali Ma'sum Ajjawiyi
2. Noval Adrian
3. Khairul Tamam
4. Avis Budiman Tauladani
5. Kurniawan Aji Saputra

---

## 1. Ringkasan Konfigurasi Build & Profil EAS

Aplikasi **NotarisAI** (`Kelompok2/`, Expo SDK 58, React Native 0.88, React 19.3) menggunakan modul native kustom (`react-native-fast-tflite`, `react-native-nitro-modules`, `expo-dev-client`) dan aset model on-device (`weekly-forecast.tflite`), sehingga **tidak cukup diuji di Expo Go** dan wajib dibuktikan melalui build native Android.

Konfigurasi pada [`Kelompok2/eas.json`](Kelompok2/eas.json) dan [`Kelompok2/app.json`](Kelompok2/app.json):

- **Package Android:** `id.notarisai.kelompok2`
- **Versi:** `versionName` = `"1.0.0"` (`expo.version`), `versionCode` = `1` (`expo.android.versionCode`, sumber versi lokal `cli.appVersionSource: "local"`).
- **Aset Native & Model:** `Kelompok2/metro.config.js` mendaftarkan `assetExts.push('tflite')`; `app.json` mendaftarkan plugin `react-native-fast-tflite`, `@react-native-community/datetimepicker`, `expo-router`, dan `expo-splash-screen`.
- **Signing:** Android keystore dikelola aman oleh EAS (tidak ada password/keystore yang disimpan di repositori Git).

### Perbandingan Tiga Profil Build

| Profil | Output | Butuh Metro? | Konfigurasi Kunci (`eas.json`) | Tujuan Penggunaan di NotarisAI |
|---|---|---|---|---|
| **`development`** | Dev Client APK | Ya (`npm run start:dev`) | `developmentClient: true`, `distribution: "internal"`, `android.buildType: "apk"` | Mengembangkan & menguji modul native (Google OAuth `kelompok2://auth/callback`, `fast-tflite`) dengan iterasi JS cepat via Metro. |
| **`preview`** | APK Standalone | Tidak (JS + `.tflite` ter-bundle) | `developmentClient: false`, `distribution: "internal"`, `android.buildType: "apk"` | Pengujian bersih di perangkat Android nyata, uji mode pesawat/offline, serta demo UAS. |
| **`production`** | AAB (`app-bundle`) | Tidak | `environment: "production"`, `android.buildType: "app-bundle"` | Persiapan rilis Google Play Store (Closed Testing → Produksi). Memerlukan variabel publik Supabase pada environment EAS `production` sebelum build. |

---

## 2. Pemilihan Metode Build: EAS Build vs Build Lokal

Hasil audit langsung perangkat pengembangan (Windows, 4 Desember 2026) dibandingkan terhadap syarat build lokal Pertemuan 12:

| Syarat Build Lokal (`npx expo run:android`) | Kondisi Laptop Saat Ini | Status |
|---|---|---|
| **JDK 17** (wajib untuk AGP 8.x) | Terpasang **`jdk-24`** (`C:\Program Files\Java\jdk-24`), `JAVA_HOME` kosong | Belum sesuai (JDK 21+ berisiko merusak Gradle) |
| **Android Studio & Android SDK** (`ANDROID_HOME`) | Android Studio & `%LOCALAPPDATA%\Android\Sdk` tidak terpasang, `ANDROID_HOME` kosong | Belum terpasang |
| **`adb` di `PATH`** | Tidak ditemukan di `PATH` | Belum tersedia |
| **Path proyek tanpa spasi** | `c:\Dev\notaris - Copy` (mengandung spasi) | Berisiko bagi Gradle bila build lokal |

**Keputusan terukur:** proyek menggunakan **EAS Build (cloud)** dengan pengelolaan kuota ketat (akun gratis = 15 build Android/bulan; build gagal tetap memotong kuota). Setiap sebelum memicu EAS Build, proyek wajib lulus pemeriksaan lokal (`npx tsc --noEmit`, `npx expo lint`, unit test, dan `npx expo export --platform android --max-workers 1`). Pada Windows dengan kendala clone VCS lokal, digunakan mode unggah `EAS_NO_VCS=1` + `EAS_PROJECT_ROOT` dari folder `Kelompok2/` (tetap menghormati `.gitignore` sehingga `.env` tidak pernah terunggah).

---

## 3. Riwayat Build Perangkat Nyata & Debugging Berbasis Log

### 3.1 Riwayat Build EAS Terverifikasi

| Tanggal | Profil | Build ID | Hasil & Bukti |
|---|---|---|---|
| 2026-11-14 | `development` (APK) | [`8b21a43b-1da0-4c93-a895-8149ca1d7363`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/8b21a43b-1da0-4c93-a895-8149ca1d7363) | **FINISHED** — Teruji login Google OAuth (`kelompok2://auth/callback`) dan penolakan akun tidak terdaftar di HP Android nyata. |
| 2026-11-28 | `preview` (APK) | [`58425046-9dfe-4ab2-9cea-4ad28e6a38b3`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/58425046-9dfe-4ab2-9cea-4ad28e6a38b3) | **FINISHED** — Teruji di HP Android nyata: model `weekly-forecast.tflite` (1.120 B) jalan lokal saat online, koneksi terputus, dan mode pesawat tanpa pop-up galat jaringan. |
| 2026-12-05 | `preview` (APK Final UAS) | [`d5f2f38d-1b99-4b14-9844-8bbe35d79cfc`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/d5f2f38d-1b99-4b14-9844-8bbe35d79cfc) | **Succeeded** — Build final dari `main` (`b7abc1c`, versi `1.0.0 (1)`, fingerprint `f66bbd4`); teruji instal bersih menyeluruh di HP Android nyata (seluruh fitur online, Ringkasan AI Cloud, mode pesawat, pesan offline jelas, dan TFLite on-device). |

**Distribusi Resmi di GitHub Releases (`v1.0.0`):**
- **Halaman Rilis & Unduh APK:** [`https://github.com/alimasumajja/Proyek-kelompok-2/releases/tag/v1.0.0`](https://github.com/alimasumajja/Proyek-kelompok-2/releases/tag/v1.0.0)
- **Arsip Source Code (`.zip`):** [`https://github.com/alimasumajja/Proyek-kelompok-2/archive/refs/tags/v1.0.0.zip`](https://github.com/alimasumajja/Proyek-kelompok-2/archive/refs/tags/v1.0.0.zip)

### 3.2 Contoh Nyata Debugging dari Log di Perangkat (Satu Perubahan, Satu Tes Ulang)
1. **Error runtime TFLite di APK Release awal (`ec5b5fed`):**
   - **Log nyata:** `java.net.MalformedURLException: no protocol: src_assets_models_weeklyforecast` dari `HybridAssetLoader` pada `react-native-fast-tflite@3.0.1`.
   - **Akar masalah:** Android release APK mengembalikan nama raw resource tanpa protokol URI, sedangkan loader v3 mensyaratkan URI `file://` atau `http://`.
   - **Perbaikan & uji ulang:** menyalin aset bundel ke cache lokal via `expo-asset` (`Asset.fromModule(...).downloadAsync()`) sebelum `loadTensorflowModel({ url }, [])` → status runtime berubah menjadi **`TFLite On-Device · Siap`**.
2. **Error jaringan latar belakang saat mode pesawat (`38ff3354`):**
   - **Log nyata:** `Error: fetch failed: java.net.UnknownHostException: Unable to resolve host "krzyuwzyuzlmvsgdfzij.supabase.co"`.
   - **Akar masalah:** listener top-level `onAuthStateChange` pada `laporan-store.ts` langsung memanggil `Alert.alert` saat aplikasi dibuka dalam mode pesawat.
   - **Perbaikan & uji ulang:** menambahkan mode pemuatan senyap `muatSemua({ senyap: true })` untuk auto-load latar belakang dan memisahkan sinkronisasi non-PII prediksi di `weeklyForecastService.ts` → aplikasi bebas pop-up saat mode pesawat.
3. **Standardisasi pesan galat offline fitur server (`2026-12-04`):**
   - Menambahkan helper [`Kelompok2/src/utils/network-error.ts`](Kelompok2/src/utils/network-error.ts), memperluas deteksi `UnknownHostException` / `fetch failed` di [`Kelompok2/src/utils/auth-errors.ts`](Kelompok2/src/utils/auth-errors.ts), serta membungkus seluruh panggilan Supabase di [`Kelompok2/src/context/service-store.tsx`](Kelompok2/src/context/service-store.tsx) agar fitur yang membutuhkan server gagal dengan pesan Bahasa Indonesia yang jelas (`"Tidak ada koneksi internet. Periksa jaringan Anda, lalu coba lagi."`) sambil tetap mencatat log detail via `console.warn("[service-store] ...")` untuk `adb logcat`.
   - *(Catatan kolaborasi tim: untuk `laporan-store.ts` milik Khairul Tamam dan `profile-store.tsx` milik Avis Budiman, disarankan menerapkan helper `formatServerError` yang sama setelah disetujui pemilik modul masing-masing.)*

---

## 4. Checklist Testing Perangkat Nyata (Sebelum Demo UAS)

Gunakan checklist ini setiap kali menguji **APK Preview Final** pada perangkat Android nyata:

### 4.1 Persiapan & Instal Bersih
- [x] **Uninstall versi lama NotarisAI** dari HP Android sebelum memasang APK baru (memastikan tidak ada cache/sesi lama yang menutupi bug).

![alt text](docs/media/build-deploy/image-28.png)

- [x] Pastikan APK berasal dari commit `main` terbaru setelah semua pemeriksaan lokal (`tsc`, `expo lint`, `test:forecast`, `test:oauth`, `test:build`, `expo export --platform android`) lulus.

pemeriksaan `tsc`,`expo lint`:

![alt text](docs/media/build-deploy/image-18.png)

pemeriksaan `test:forecast`:

![alt text](docs/media/build-deploy/image-19.png)

pemeriksaan `test:oauth`:

![alt text](docs/media/build-deploy/image-20.png)

pemeriksaan `test:build`:

![alt text](docs/media/build-deploy/image-21.png)

pemeriksaan `expo export --platform android`:

![alt text](docs/media/build-deploy/image-22.png)
![alt text](docs/media/build-deploy/image-23.png)

- [x] Pastikan perangkat memiliki waktu/tanggal yang benar (untuk validasi token OAuth & agregasi 4 minggu terakhir).

![alt text](docs/media/build-deploy/waktu.jpeg)

### 4.2 Pengujian Online (Data Real Kantor)
---
- [x] **Login Email & Kata Sandi:** masuk sebagai akun **Notaris** aktif → diarahkan ke Dashboard Notaris; keluar lalu masuk sebagai **Staf** aktif → diarahkan ke Dashboard Staf (hanya melihat layanan yang ditugaskan).

notaris

![alt text](docs/media/build-deploy/Login_notaris.gif)

staf

![alt text](docs/media/build-deploy/login_staff.gif)
---
- [x] **Login Google OAuth (APK):** masuk dengan email staf terdaftar → berhasil kembali ke aplikasi via `kelompok2://auth/callback`; uji batal OAuth → kembali ke Login tanpa spinner menggantung; uji akun Google tidak terdaftar → ditolak dengan pesan jelas.

Login dengan Google Oauth

![alt text](docs/media/build-deploy/login_oauth.gif)

uji batal

![alt text](docs/media/build-deploy/oauth_batal.gif)
---
- [x] **Operasional Layanan:** buat layanan baru, buka Detail Layanan, ubah tahap (`change_service_stage`), tambah catatan (`service_notes`), cek durasi & audit log, cek Notifikasi Realtime.

operasi layanan

![alt text](docs/media/build-deploy/operasional_layanan.gif)
---
- [x] **Manajemen Jenis Layanan & Staf (Notaris):** tambah/ubah/nonaktifkan jenis layanan; cek daftar staf di Manajemen Staf.

Manajemen jenis layanan

![alt text](docs/media/build-deploy/jenis_layanan.gif)
---
- [x] **Laporan & Repertorium:** buka Repertorium, pratinjau laporan, ekspor, dan uji **Ringkasan AI** (cloud) menampilkan label **"Draf AI"** yang bisa disunting.

repertorium dan laporan 

![alt text](docs/media/build-deploy/repertorium_laporan.gif)
---
- [x] **Prediksi Akta AI On-Device (Online):** buka `/eksperimen-ai` → strip hijau **`TFLite On-Device · Siap (Online & Offline)`** → tekan **`Sinkron Data`** (mengambil 4 minggu penuh terakhir dari Repertorium + menyimpan cache lokal) → tekan **`Hitung Prediksi`** → cek hasil, badge **`TFLite`**, latensi (`ms`), serta perbandingan **`Naive`** & **`MA-4`**.

Prediksi Akta AI (online)

![alt text](docs/media/build-deploy/Prediksi_online.gif)
---

### 4.3 Pengujian Offline (Mode Pesawat + Wi-Fi Mati)
- [x] **Koneksi terputus di tengah sesi:** aktifkan Mode Pesawat + matikan Wi-Fi saat sudah login → tidak ada *crash* maupun pop-up galat jaringan otomatis.

![alt text](docs/media/build-deploy/pesawat_tengah.gif)
---
- [x] **Cold start offline:** tutup paksa aplikasi, lalu buka kembali dalam Mode Pesawat → buka **Prediksi Akta AI (On-Device)** dari kartu utilitas di bawah form Login → status tetap **`TFLite On-Device · Siap`**.

![alt text](docs/media/build-deploy/ai_offline.gif)
---
- [x] **Inferensi offline & batas keyakinan:** tekan **`Cache`** atau **`Contoh`** → tekan **`Hitung Prediksi`** → hasil identik dengan saat online, latensi lokal (`ms`). Ubah satu kolom menjadi `15` → peringatan **di luar rentang data latih (`> 11`)** muncul.

offline

![alt text](docs/media/build-deploy/offline.gif)

online

![alt text](docs/media/build-deploy/online.gif)
---
- [x] **Kegagalan jujur fitur server saat offline:**
  - Coba **Login** saat mode pesawat → muncul pesan jelas *"Koneksi belum berhasil — Periksa koneksi internet Anda, lalu coba masuk lagi."* (tanpa stack trace / hostname Supabase).

![alt text](docs/media/build-deploy/pemberitahuan_offline.gif)

  - Coba **pull-to-refresh Layanan / Notifikasi** atau aksi tulis saat mode pesawat → muncul pesan jelas *"Tidak ada koneksi internet. Periksa jaringan Anda, lalu coba lagi."* tanpa crash.

![alt text](docs/media/build-deploy/layanan_offline.gif)

---
- [x] **Cek Fallback (Expo Go / Web):** bila dijalankan di Expo Go atau Web, fitur AI secara jujur menampilkan **`Mode Fallback Lokal (On-Device)`** dan tidak mengklaim memakai TFLite native.

![alt text](docs/media/build-deploy/lokal_ai.gif)
---
### 4.4 Bukti Dokumentasi UAS (Lampirkan Sebelum Pengumpulan)
- [x] **Distribusi APK & Source Code (`.zip`) di GitHub Releases:** dipublikasikan pada rilis resmi [`v1.0.0` (`Latest`)](https://github.com/alimasumajja/Proyek-kelompok-2/releases/tag/v1.0.0) beserta arsip [`Source code (zip)`](https://github.com/alimasumajja/Proyek-kelompok-2/archive/refs/tags/v1.0.0.zip).

- [x] **Tangkapan layar Dashboard EAS Build** yang menunjukkan status **FINISHED** untuk APK final (`preview`) beserta Build ID & waktu build.

![alt text](docs/media/build-deploy/image-29.png)

- [x] **Bukti instal & demo di perangkat nyata:** 3 GIF di [`Laporan ai.md`](Laporan%20ai.md) (online, koneksi terputus, mode pesawat) + rekaman/screenshot uji instal bersih APK final.

![alt text](docs/media/build-deploy/install.jpeg)

cek koneksi:
1. online

![alt text](docs/media/build-deploy/online.gif)
![alt text](docs/media/build-deploy/ujionline.gif)

2. koneksi terputus
![alt text](docs/media/build-deploy/pesawat_tengah.gif)

3. mode pesawat
![alt text](docs/media/build-deploy/pemberitahuan_offline.gif)

- [x] **Bukti log perangkat (`adb logcat` / konsol / ringkasan tes lokal):** lampirkan cuplikan log saat model TFLite berhasil dimuat atau penanganan error offline.

![alt text](docs/media/build-deploy/image-24.png)
![alt text](docs/media/build-deploy/image-25.png)
![alt text](docs/media/build-deploy/image-26.png)
![alt text](docs/media/build-deploy/image-27.png)

---

## 5. Rencana Deploy Play Store & Strategi Update Pasca-Rilis

### 5.1 Jalur Rilis Google Play Store (Pasca-UAS)
1. **Akun Google Play Console:** pendaftaran akun personal (biaya sekali bayar \$25) + verifikasi identitas sejak awal.
2. **Persiapan Environment & Build AAB:** tambahkan `EXPO_PUBLIC_SUPABASE_URL` dan `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` pada EAS Environment `production`, naikkan `versionName`/`versionCode` bila perlu, lalu jalankan:
   ```powershell
   npx eas-cli@latest build --platform android --profile production
   ```
   Output berupa file **`.aab`** (`android.buildType: "app-bundle"`) yang ditandatangani keystore produksi EAS.
3. **Closed Testing Wajib (Google Play):** undang minimal **12 tester** yang opt-in secara terus-menerus selama **14 hari** untuk akun personal baru sebelum dapat mengajukan akses produksi.
4. **Review Google & Rilis Bertahap:** lengkapi *Data Safety* (menjelaskan bahwa data prediksi mingguan diproses on-device tanpa mengirim PII) dan kebijakan privasi, jalani review Google (±7 hari), lalu buka rilis bertahap sambil memantau crash dan masukan pengguna.

### 5.2 Kebijakan Update Setelah Rilis (OTA vs Build Baru)
- **EAS Update (OTA — tanpa build ulang & tanpa antrean toko):** digunakan **hanya** untuk pembaruan JavaScript/UI/teks/perbaikan bug logika tanpa perubahan native, dipisahkan antara channel `preview`/`staging` dan `production`.
- **Wajib Build Baru (`.aab` + naikkan `versionCode` & `versionName`):** bila ada penambahan/pembaruan modul native (seperti `react-native-fast-tflite`, `expo-dev-client`), upgrade Expo SDK, perubahan izin Android, perubahan `scheme`, atau pembaruan aset native tertentu.

---

## 6. Refleksi 3 Pertanyaan Diskusi Pertemuan 12

1. **Profil build mana yang paling dibutuhkan minggu ini — dan kenapa?**
   Profil **`preview` (APK standalone)** adalah yang paling dibutuhkan menjelang penilaian Minggu 14 (7 Desember), karena fitur AI on-device (`weekly-forecast.tflite`), Google OAuth native, dan skenario **mode pesawat / cold start offline** hanya dapat dibuktikan secara jujur melalui APK standalone tanpa Metro. Profil `development` sudah terpakai di fase integrasi OAuth, sementara `production` (AAB) sudah disiapkan di `eas.json` untuk tahap rilis Play Store pasca-UAS.
2. **Fitur AI kelompokmu diuji lewat apa — Expo Go, dev build, atau APK preview — dan apa yang belum bisa dibuktikan?**
   Fitur **Prediksi Akta AI On-Device** dan **Ringkasan AI Cloud** di tab Laporan sudah diuji menyeluruh lewat **APK `preview` final** (`d5f2f38d-1b99-4b14-9844-8bbe35d79cfc`) dengan skenario instal bersih di perangkat Android nyata — baik saat online, koneksi terputus di tengah sesi, maupun cold start mode pesawat; sedangkan di **Expo Go / Web** sudah diverifikasi jatuh secara jujur ke `Mode Fallback Lokal`. Yang belum dibuktikan sampai saat ini hanyalah jalur distribusi publik Google Play Store (build **AAB `production`** dan **Closed Testing** minimal 12 tester selama 14 hari) yang memang dijadwalkan untuk tahap pasca-UAS.
3. **Bila build gagal malam sebelum demo, langkah pertama apa yang dilakukan — dan log apa yang dibaca?**
   Langkah pertama adalah **tidak langsung menekan build ulang** (karena kuota EAS Free hanya 15 build/bulan dan build gagal tetap memotong kuota). Baca **baris error pertama** pada log fase yang gagal di **Dashboard EAS Build** (fase *Install dependencies*, *Prebuild/Gradle*, atau *Bundle JS*). Reproduksi masalah JS/TypeScript secara lokal terlebih dahulu lewat `npx tsc --noEmit`, `npx expo lint`, dan `npx expo export --platform android --max-workers 1`. Bila APK berhasil dipasang namun gagal saat runtime, periksa log aplikasi (`[service-store]` / `[forecast]`) atau `adb logcat` untuk menemukan akar masalah, lalu terapkan aturan **satu perubahan → satu tes ulang** sebelum memicu satu build pengganti yang bersih.
