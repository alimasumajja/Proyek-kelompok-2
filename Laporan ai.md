# Laporan Tugas Fitur AI – NotarisAI

## Anggota Kelompok

1. Ali Ma'sum Ajjawiyi
2. Noval Adrian
3. Khairul Tamam
4. Avis Budiman Tauladani
5. Kurniawan Aji Saputra

---

## 1. Ringkasan Fitur AI & Pemilihan Arsitektur (On-Device vs Cloud)

Aplikasi **NotarisAI** mengimplementasikan dua fitur AI dengan penempatan inferensi yang disesuaikan dengan karakteristik masalah, kebutuhan privasi, ukuran model, dan ketahanan terhadap kondisi jaringan:

| Aspek | Prediksi Beban Akta Mingguan | Ringkasan AI Laporan Bulanan |
|---|---|---|
| **Jenis Tugas** | Forecasting deret waktu (regresi mingguan) | Pembuatan draf ringkasan teks laporan |
| **Tempat Inferensi** | **On-Device (TensorFlow Lite di HP)** | **Cloud (Supabase Edge Function)** |
| **Alasan Pemilihan** | Model sangat kecil (`1.120 bytes`), hanya memerlukan 4 angka agregat, latensi milidetik, data tetap di perangkat, dan **wajib tetap berjalan saat offline (mode pesawat)**. | Membutuhkan pemrosesan bahasa alami untuk merangkum isi laporan bulanan secara kontekstual sehingga lebih sesuai diproses di sisi server. |
| **Kontrol Manusia (*Human-in-the-Loop*)** | Ditampilkan sebagai estimasi bantu perencanaan bersama perbandingan baseline (`Naive` & `MA-4`) serta peringatan bila input di luar rentang data latih. | Ditampilkan berlabel **"Draf AI"** yang dapat disunting, disalin, atau dibuat ulang oleh pengguna sebelum dipakai. |
| **Penanggung Jawab** | Noval Adrian | Khairul Tamam |

---

## 2. Dataset Real, Privasi & *Consent* (Prediksi Akta On-Device)

### 2.1 Sumber dan Karakteristik Data Real
Model prediksi akta dilatih dari **arsip transaksi nyata kantor notaris** periode **5 Januari – 25 Oktober 2026** (bukan data sintetis):

- **Total catatan arsip:** **114 akta**, dengan **111 akta** berada dalam **42 minggu penuh** (Senin–Minggu) dan 3 akta di tanggal batas awal/akhir arsip tidak diikutsertakan agar setiap jendela mingguan setara 7 hari.
- **Komposisi operasional nyata:**
  - **69 akta reguler/organik:** Pendirian PT, CV, Firma, RUPS/Keputusan Pemegang Saham, Perubahan Anggaran Dasar, dan Perjanjian.
  - **42 akta *Personal Guarantee* (PG):** didominasi proyek batch mendadak sebanyak **27 akta** dalam 5 hari transaksi di bulan Oktober dari satu klien korporat.
- **Formulasi masalah terpilih:** Memprediksi jumlah **akta reguler/organik minggu berikutnya** berdasarkan riwayat 4 minggu penuh terakhir (`lag-1` s.d. `lag-4`), sehingga beban rutin kantor tidak terdistorsi oleh proyek batch korporat yang bersifat insidental.

### 2.2 Privasi, Keamanan & Kontrol Pengguna
- **Nol PII di repositori dan APK:** berkas CSV mentah serta identitas klien/penghadap tidak pernah disalin ke repositori Git maupun bundel aplikasi (`piiStoredInArtifacts: false`). Integritas sumber data dicatat melalui sidik jari SHA-256 (`7736d6bce29b5f9cd779f0efd42ede671bed595bd259be8490ed8d2616580149`).
- **Sinkronisasi online minim data:** saat pengguna menekan **Sinkron Data** dalam kondisi online, aplikasi hanya mengambil 2 kolom non-PII (`tanggal`, `jenis`) dari tabel `akta` untuk menghitung 4 angka agregat mingguan, lalu menyimpannya sebagai cache lokal non-PII di `AsyncStorage` agar tetap bisa digunakan saat mode pesawat.
- **Batas keyakinan & transparansi:** bila salah satu angka masukan melebihi batas maksimum historis data latih (`> 11` akta reguler/minggu), antarmuka menampilkan peringatan bahwa model sedang melakukan ekstrapolasi di luar rentang latih.

---

## 3. Pipeline Pelatihan, Split Kronologis & Evaluasi Jujur

Seluruh proses pelatihan, evaluasi, konversi `.tflite`, uji kuantisasi, dan pembuatan fixture verifikasi dijalankan secara reproducible melalui skrip [`Kelompok2/scripts/train_weekly_forecast.py`](Kelompok2/scripts/train_weekly_forecast.py) dan tercatat lengkap pada berkas bukti [`Kelompok2/docs/project/metrics.json`](Kelompok2/docs/project/metrics.json).

### 3.1 Split Kronologis Ketat (*Zero Leakage*)
Dari 42 minggu penuh dibentuk **38 pasangan supervised lag-4** (`[y(t-1), y(t-2), y(t-3), y(t-4)] -> y(t)`), dibagi secara kronologis (tanpa pengacakan):

| Partisi | Jumlah Pasangan | Rentang Minggu Target | Fungsi |
|---|---:|---|---|
| **Train** | 22 | `2026-02-02` s.d. `2026-06-29` | Melatih parameter model & normalisasi (`mean`, `scale`) |
| **Validation** | 8 | `2026-07-06` s.d. `2026-08-24` | Pemilihan model & hiperparameter terbaik |
| **Test Holdout (*Unseen*)** | 8 | `2026-08-31` s.d. `2026-10-19` | Evaluasi akhir model `.tflite` pada data yang belum pernah dilihat |

Parameter transformasi (`log1p` + standardisasi `mean` & `scale`) selalu di-fit **hanya pada partisi latih** sebelum mengevaluasi partisi validasi maupun uji.

### 3.2 Evaluasi Utama — Akta Reguler Mingguan (Holdout Test 8 Minggu)
Pada tahap validasi, **`Log1p-Ridge (α = 1.0)`** memperoleh error terendah (`Val MAE 0,9325` / `RMSE 1,2169`, mengalahkan seluruh baseline). Model tersebut kemudian dilatih ulang pada gabungan `Train + Val` (30 pasangan), diekspor ke `weekly-forecast.tflite`, dan diuji langsung menggunakan **`tf.lite.Interpreter`** pada 8 minggu **Test Holdout**:

| Model / Baseline (Test Holdout — 8 Minggu *Unseen*) | MAE | RMSE | Keterangan |
|---|---:|---:|---|
| **Model TFLite (`tflite-log1p-ridge-regular-v2`, FP32)** | **0,5543** | **0,6927** | **Terbaik — mengalahkan seluruh baseline** |
| Naive (Minggu Terakhir / `Lag-1`) | 0,8750 | 1,2748 | Baseline wajib #1 (+36,7% lebih unggul di MAE) |
| Train Mean (Konstan) | 0,8750 | 1,0677 | Baseline rata-rata latih |
| Train Median (Konstan) | 0,8750 | 1,3693 | Baseline median latih |
| MA-4 (Rata-rata 4 Minggu) | 1,0938 | 1,2343 | Baseline wajib #2 (+49,3% lebih unggul di MAE) |
| Median-4 | 1,2500 | 1,3919 | Baseline median 4 minggu |

### 3.3 Pelaporan Jujur — Benchmark 100% Semua Akta (Termasuk Batch *Personal Guarantee*)
Sesuai prinsip evaluasi jujur (melaporkan kondisi baik maupun buruk), metrik pada **100% seluruh akta** juga tetap dicatat di [`metrics.json`](Kelompok2/docs/project/metrics.json):

- Terjadi ***regime shift*** ekstrem pada Oktober 2026: rata-rata mingguan melonjak dari `2,14` (Train) dan `1,88` (Val) menjadi **`5,75` (Test)** akibat 27 akta batch *Personal Guarantee* dari satu klien korporat.

| Model / Baseline pada 100% Semua Akta (Test Holdout) | MAE | RMSE |
|---|---:|---:|
| Naive (`Lag-1`) | 1,6250 | 1,9685 |
| `delta_ridge_alpha_200` (adaptif) | 1,6372 | 1,9934 |
| Median-4 | 2,4375 | 2,9843 |
| MA-4 | 2,4688 | 2,9115 |
| `ridge_alpha_100_legacy` (model v1 lama) | 4,0229 | 4,8310 |

Hasil ini membuktikan secara objektif mengapa lonjakan proyek batch korporat tidak dapat diprediksi hanya dari deret waktu internal kantor dan perlu dipisahkan dari beban akta reguler. Sebagai perbandingan formulasi masalah, pendekatan alternatif pada dataset yang sama juga telah dievaluasi (klasifikasi kelompok akta sudah mencapai skor 1,000 hanya dengan 3 baris aturan `if/else`, sedangkan prediksi harian terlalu *sparse* dengan >70% hari bernilai nol), sehingga **forecasting akta reguler mingguan** merupakan formulasi yang paling tepat guna dan jujur.

### 3.4 Evaluasi Kuantisasi TFLite (Diukur, Bukan Ditebak)
Tiga varian konversi TFLite dibandingkan langsung melalui `tf.lite.Interpreter`:

| Varian TFLite | Ukuran File (bytes) | Test MAE | Test RMSE | Max Abs Diff vs NumPy | Keputusan |
|---|---:|---:|---:|---:|---|
| **FP32** | **1.120** | **0,5543** | **0,6927** | `3,9 × 10⁻⁷` | **Dipilih** |
| Float16 | 1.528 | 0,5543 | 0,6928 | `5,5 × 10⁻⁴` | Tidak dipilih |
| INT8 Dynamic | 1.616 | 0,5537 | 0,6938 | `7,8 × 10⁻³` | Tidak dipilih |

Karena model hanya memiliki 4 bobot input dan 1 bias (`FULLY_CONNECTED`), kuantisasi justru memperbesar ukuran FlatBuffer akibat *overhead* metadata skala dan operator *dequantize*. Oleh karena itu varian **FP32 (1.120 bytes)** dipilih karena paling kecil sekaligus memiliki presisi tertinggi.

---

## 4. Arsitektur Integrasi On-Device (3 Lapisan) & UX Online–Offline

Integrasi model ke aplikasi React Native / Expo SDK 58 memisahkan tiga tanggung jawab secara tegas:

1. **Aset Model ([`Kelompok2/src/assets/models/`](Kelompok2/src/assets/models/)):**
   - `weekly-forecast.tflite` (`1.120 bytes`, FlatBuffer `TFL3`, hanya menggunakan builtin op `FULLY_CONNECTED` tanpa Flex Ops) dan `weekly-forecast-meta.json`.
   - Didaftarkan pada `Kelompok2/metro.config.js` (`assetExts.push('tflite')`) dan plugin `react-native-fast-tflite` di `Kelompok2/app.json` agar ikut dibundel ke dalam APK.
2. **Preprocessing & Service Inferensi Terpisah:**
   - [`Kelompok2/src/utils/weekly-forecast.ts`](Kelompok2/src/utils/weekly-forecast.ts): validasi masukan, preprocessing `Float32Array` (`log1p` + standardisasi) dan postprocessing (`expm1`) yang identik dengan skrip Python (`max parity diff 2,58 × 10⁻⁷` terhadap `tf.lite.Interpreter`), perhitungan baseline `Naive` & `MA-4`, serta agregator 4 minggu penuh terakhir (`aggregateRecentFourFullWeeks`).
   - [`Kelompok2/src/services/ai/weeklyForecastService.ts`](Kelompok2/src/services/ai/weeklyForecastService.ts):
     - Memuat model **sekali secara async** (*singleton* + timeout `8.000 ms`) menggunakan `expo-asset` (`Asset.fromModule(...).downloadAsync()` ke URI `file://...`) lalu dijalankan pada runtime native **`react-native-fast-tflite@^3.0.1`** + **`react-native-nitro-modules@^0.37.2`** (CPU delegate).
     - Inferensi berjalan **async** (`runWeeklyForecast`, timeout `5.000 ms`, dapat dibatalkan) sambil mengukur latensi inferensi dalam milidetik (`ms`).
     - **Fallback elegan tanpa crash:** di lingkungan tanpa modul native (Expo Go / Web) atau jika berkas model gagal dimuat, service otomatis beralih ke perhitungan koefisien lokal yang setara dan melaporkan statusnya secara transparan di UI.
     - Mendukung penggunaan **online maupun offline**: saat online dapat menarik ringkasan 4 minggu terakhir secara senyap dan menyimpannya ke cache lokal; saat mode pesawat tetap berjalan penuh memakai cache terakhir atau input manual.
3. **Antarmuka Pengguna ([`Kelompok2/src/screens/ai/WeeklyForecastScreen.tsx`](Kelompok2/src/screens/ai/WeeklyForecastScreen.tsx)):**
   - Dapat diakses melalui kartu utilitas di bagian bawah Layar Masuk, layar pemuatan awal, maupun tab Laporan (`/eksperimen-ai`).
   - Menampilkan status siklus hidup secara ringkas dalam satu baris (`Memuat model TFLite…` → `TFLite On-Device · Siap` / `Mode Fallback` → `Menginferensi…` → `Hasil` / `Error`).
   - Menyediakan grid input 2×2 yang ringkas, chip aksi cepat (`Sinkron Data`, `Cache`, `Contoh`, `Reset`), kartu hasil utama dengan badge runtime + latensi, 2 kartu perbandingan baseline sejajar (`Naive` & `MA-4`), serta bagian lipat (*accordion*) **Detail Model & Evaluasi** agar tampilan bersih namun metrik tetap mudah diperiksa saat penilaian.

---

## 5. Verifikasi Teknis, Iterasi Uji Perangkat Nyata & Bukti Demo

### 5.1 Hasil Pemeriksaan Otomatis & Build Android
Seluruh pemeriksaan dijalankan di direktori `Kelompok2/`:

| Pemeriksaan | Hasil | Ringkasan |
|---|---|---|
| `python scripts/train_weekly_forecast.py` | **Lulus** | Menghasilkan `weekly-forecast.tflite` (`1.120 B`), `metrics.json`, `weekly-forecast-meta.json`, dan 6 fixture parity (`max diff 2,58e-07`). |
| `npm run test:forecast` | **7/7 Lulus** | Cek header `TFL3`, ukuran model, parity fixture vs `tf.lite.Interpreter`, tipe `Float32Array`, validasi input, penanda `outsideTrainingRange`, struktur `metrics.json`, dan `aggregateRecentFourFullWeeks`. |
| `npm run test:oauth` | **10/10 Lulus** | Tidak ada regresi pada modul autentikasi Google OAuth. |
| `npx tsc --noEmit` | **Lulus** | 0 error TypeScript strict. |
| `npx expo lint` | **Lulus** | 0 error, 0 warning. |
| `npx expo export --platform android --max-workers 1` | **Lulus** | 1.760 modul, 57 aset; `weekly-forecast.tflite` (`1,1 KB`, `ext: "tflite"`) terverifikasi masuk `dist/metadata.json`. |
| **EAS Build Android (`preview`)** | **FINISHED** | Build ID [`58425046-9dfe-4ab2-9cea-4ad28e6a38b3`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/58425046-9dfe-4ab2-9cea-4ad28e6a38b3) — terpasang dan teruji di perangkat Android nyata (online & mode pesawat). |

### 5.2 Iterasi Perbaikan dari Pengujian di Perangkat Android Nyata
Selama pengujian APK *preview* di perangkat Android nyata, ditemukan dan diperbaiki tiga kendala lapangan:

1. **Aset `.tflite` di Android Release APK (`MalformedURLException: no protocol: src_assets_models_weeklyforecast`):** `HybridAssetLoader` pada `react-native-fast-tflite` v3 membutuhkan URI berprotokol (`file://`). Diperbaiki dengan menyalin aset bundel ke cache lokal secara offline menggunakan `expo-asset` (`Asset.fromModule(...).downloadAsync()`) sebelum memuat model.
2. **Pop-up galat jaringan saat mode pesawat (`UnknownHostException`):** Pemuatan otomatis latar belakang di `laporan-store.ts` memicu dialog `Alert` saat aplikasi dibuka tanpa internet. Diperbaiki dengan menambahkan opsi pemuatan senyap `muatSemua({ senyap: true })` untuk auto-load latar belakang serta memisahkan sinkronisasi data prediksi di `weeklyForecastService.ts`.
3. **Penyempurnaan UI/UX:** Pintasan Prediksi Akta AI dipindahkan dari atas kolom email ke kartu utilitas di bawah form Login, dan informasi metrik teknis dirapikan ke dalam *accordion* agar alur penggunaan terasa ringan dan tidak membingungkan pengguna.

### 5.3 Simulasi Prediksi Akta AI On-Device (Online & Mode Pesawat)

Alur pengujian di perangkat Android nyata (build `58425046`):
1. **Kondisi online:** buka **Prediksi Akta AI (On-Device)** → status menunjukkan **`TFLite On-Device · Siap`** → tekan **Sinkron Data** untuk menarik 4 minggu penuh terakhir (sekaligus menyimpan cache lokal) atau masukkan angka → tekan **Hitung Prediksi**.
![Simulasi prediksi online](<docs/media/ai/Prediksi_Akta_Online.gif>)
2. **Kondisi koneksi terputus saat sudah di dalam aplikasi (simulasi sinyal hilang/lambat via mode pesawat):** saat pengguna sudah masuk ke dalam aplikasi lalu mengaktifkan **mode pesawat** untuk mensimulasikan jaringan hilang atau tidak stabil, aplikasi tetap berjalan normal tanpa *crash* maupun pop-up galat jaringan. Ketika fitur **Prediksi Akta AI (On-Device)** dibuka atau saat **Sinkron Data** gagal menjangkau server, status model tetap **`TFLite On-Device · Siap`**, tampilan memberi keterangan ringan bahwa perangkat sedang offline, dan pengguna tetap dapat langsung menghitung prediksi memakai **cache Repertorium lokal** terakhir maupun input manual/contoh dengan hasil, perbandingan `Naive`/`MA-4`, dan latensi (`ms`) yang diproses sepenuhnya di perangkat.
![Simulasi sinyal hilang di dalam aplikasi (mode pesawat)](<docs/media/ai/Prediksi_Akta_Koneksi_Terputus.gif>)
3. **Kondisi offline (mode pesawat aktif, Wi-Fi mati):** tutup dan buka kembali aplikasi → tidak ada pop-up galat jaringan → buka **Prediksi Akta AI (On-Device)** → model `.tflite` tetap dimuat dari perangkat (`TFLite On-Device · Siap`) → tekan **Pakai Cache** atau **Contoh** → tekan **Hitung Prediksi** → hasil prediksi, perbandingan `Naive`/`MA-4`, dan latensi (`ms`) tetap muncul secara lokal tanpa internet.
![Simulasi prediksi offline (mode pesawat)](<docs/media/ai/Prediksi_Akta_Offline.gif>)


### 5.4 Penerapan pada Fitur Laporan (Ringkasan AI)

Alur: tab Laporan, tombol "Ringkasan AI", lalu "Buat Ringkasan". Hasil tampil berlabel "Draf AI" dan dapat disunting, disalin, atau dibuat ulang.

![Ringkasan AI pada fitur laporan](<docs/media/ai/ai laporan.gif>)

---

## 6. Refleksi Diskusi Pertemuan 11

1. **Bagian paling berisiko (Data, Model, atau Integrasi)?**
   Di proyek NotarisAI, bagian paling berisiko adalah **data dan integrasi di build release**. Dari sisi data, ditemukan *regime shift* 27 akta batch *Personal Guarantee* di Oktober yang sempat merusak error model v1 jika tidak dianalisis dan dipisahkan secara jujur. Dari sisi integrasi, perilaku pemuatan aset `.tflite` pada APK release Android berbeda dari Metro dev server sehingga memerlukan `expo-asset` serta penanganan auto-load jaringan agar benar-benar bersih saat mode pesawat.
2. **Lebih cocok On-Device atau Cloud — dan apa dampaknya jika internet mati saat demo?**
   Untuk **Prediksi Beban Akta Mingguan**, inferensi jauh lebih cocok **on-device** karena modelnya hanya `1.120 bytes`, memproses angka sensitif kantor tanpa perlu keluar perangkat, dan tetap berfungsi 100% saat koneksi internet mati di ruang demo (baik memakai cache sinkronisasi terakhir maupun input manual). Sementara fitur **Ringkasan AI Laporan** tetap menggunakan cloud karena berbasis LLM dan membutuhkan koneksi internet.
3. **Metrik dan baseline apa yang paling jujur?**
   Untuk tugas *forecasting* jumlah akta mingguan, metrik paling jujur adalah **MAE dan RMSE pada holdout Test kronologis yang belum pernah dilihat model**, diuji melawan baseline sederhana **`Naive (Lag-1)`**, **`MA-4`**, dan **`Train Mean/Median`**. Model TFLite `tflite-log1p-ridge-regular-v2` mencatat **Test MAE `0,5543` / RMSE `0,6927`**, mengalahkan seluruh baseline (`Naive` `0,8750`, `MA-4` `1,0938`), sementara keterbatasannya terhadap proyek batch korporat turut dilaporkan secara transparan di [`Kelompok2/docs/project/metrics.json`](Kelompok2/docs/project/metrics.json).

---

## 7. Daftar Artefak Bukti di Repositori

- **Skrip pelatihan & ekspor TFLite:** [`Kelompok2/scripts/train_weekly_forecast.py`](Kelompok2/scripts/train_weekly_forecast.py)
- **Berkas model TFLite (1.120 bytes, FP32):** [`Kelompok2/src/assets/models/weekly-forecast.tflite`](Kelompok2/src/assets/models/weekly-forecast.tflite)
- **Metadata & parameter normalisasi:** [`Kelompok2/src/assets/models/weekly-forecast-meta.json`](Kelompok2/src/assets/models/weekly-forecast-meta.json)
- **Bukti evaluasi, baseline & kuantisasi:** [`Kelompok2/docs/project/metrics.json`](Kelompok2/docs/project/metrics.json)
- **Service inferensi TFLite & fallback:** [`Kelompok2/src/services/ai/weeklyForecastService.ts`](Kelompok2/src/services/ai/weeklyForecastService.ts)
- **Preprocessing & utilitas evaluasi:** [`Kelompok2/src/utils/weekly-forecast.ts`](Kelompok2/src/utils/weekly-forecast.ts)
- **Antarmuka fitur AI on-device:** [`Kelompok2/src/screens/ai/WeeklyForecastScreen.tsx`](Kelompok2/src/screens/ai/WeeklyForecastScreen.tsx)
- **Pengujian otomatis & fixture parity:** [`Kelompok2/scripts/weekly-forecast.test.cjs`](Kelompok2/scripts/weekly-forecast.test.cjs), [`Kelompok2/scripts/weekly-model-fixtures.json`](Kelompok2/scripts/weekly-model-fixtures.json)
- **Catatan teknis lengkap eksperimen:** [`Kelompok2/docs/project/Eksperimen-AI-Offline.md`](Kelompok2/docs/project/Eksperimen-AI-Offline.md)
