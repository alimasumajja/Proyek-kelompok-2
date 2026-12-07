# Proyek Kelompok 2 — NotarisAI

Repositori bersama proyek **NotarisAI** (Kelompok 2), aplikasi mobile manajemen operasional kantor notaris untuk memantau progres berkas dan layanan klien secara terpusat.

## Rilis & Unduh Aplikasi (`v1.0.0`)

Berkas **APK Preview Final** dan arsip **Source Code (`.zip`)** tersedia resmi melalui halaman **GitHub Releases**:

| Artefak Rilis | Tautan | Keterangan |
|---|---|---|
| **Halaman Rilis & Unduh APK (`v1.0.0` — Latest)** | [GitHub Release `v1.0.0`](https://github.com/alimasumajja/Proyek-kelompok-2/releases/tag/v1.0.0) | Berisi file **`.apk`** standalone (`version 1.0.0`, `versionCode 1`, package `id.notarisai.kelompok2`) dan catatan rilis lengkap. |
| **Source Code (`.zip`)** | [Unduh `v1.0.0.zip`](https://github.com/alimasumajja/Proyek-kelompok-2/archive/refs/tags/v1.0.0.zip) | Arsip source code bersih otomatis dari GitHub Release `v1.0.0` (tanpa `node_modules` & tanpa `.env`). |
| **Log & Status EAS Build** | [Build `d5f2f38d`](https://expo.dev/accounts/novaladriann/projects/Kelompok2/builds/d5f2f38d-1b99-4b14-9844-8bbe35d79cfc) | Status **Succeeded** (5 Desember 2026, profil `preview`, SDK 58). |

## Dokumentasi & Laporan (Komponen UAS)

- [Laporan Build, Testing & Deploy (Pertemuan 12 / Minggu 14)](./Laporan-Build-Deploy.md)
- [Laporan Fitur AI & Evaluasi TFLite On-Device](./Laporan%20ai.md) · [Bukti Metrik (`metrics.json`)](./Kelompok2/docs/project/metrics.json)
- [User Guide (Panduan Pengguna)](./docs/USER-GUIDE.md)
- [Skrip Video Demo](./docs/skrip-video-demo.md)
- [Folder & Panduan Screenshot APK](./docs/screenshot/README.md)
- [Laporan Autentikasi & Google OAuth](./laporan-Oauth.md)
- [Laporan Integrasi Database Supabase (Pertemuan 9)](./Laporan-Pertemuan-9.md)
- [Laporan Perbaikan Pasca-UTS](./Laporan-Perbaikan-UTS.md)
- [Laporan Progres Kelompok](./Laporan-Progres.md)

## Menjalankan Proyek

Kode sumber aplikasi Expo berada di folder [`Kelompok2/`](./Kelompok2/README.md):

```bash
cd Kelompok2
npm install
npx expo start
```
