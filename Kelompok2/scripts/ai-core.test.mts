import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  periksaAngkaAsing,
  susunLokal,
  susunPrompt,
  validasi,
} from '../supabase/functions/ai-assist/core.ts';

const layanan = {
  jenisLayanan: 'Pendirian PT',
  tahap: 'Verifikasi Dokumen',
  progres: 40,
  status: 'Aktif',
  tenggat: '18 Mar 2026',
  penanggungJawab: '[STAF]',
  klien: '[KLIEN]',
  catatan: [
    { kategori: 'Kendala', teks: 'KTP belum lengkap', waktu: 'Kemarin' },
    { kategori: 'Pembaruan Progres', teks: 'Berkas diterima', waktu: 'Hari ini' },
  ],
};

const laporan = {
  periode: 'Maret 2026',
  jumlahAkta: 3,
  terbit: 2,
  draf: 1,
  perJenis: { 'Akta Jual Beli': 2, 'Pendirian PT': 1 },
  perSifat: { Minuta: 3 },
  statusDokumen: 'Draf',
  versi: '0.1',
  validasi: [{ judul: 'Waarmerking', status: 'Tinjau', deskripsi: 'Kategori belum dikonfirmasi' }],
};

test('validasi menolak jenis bantuan tak dikenal dan data kosong', () => {
  assert.ok('error' in validasi({ task: 'hapus_semua', data: {} }));
  assert.ok('error' in validasi({ task: 'layanan_narasi', data: null }));
  assert.ok('error' in validasi({ task: 'layanan_narasi', data: {} }));
  assert.ok('error' in validasi(null));
});

test('validasi membuang field di luar skema dan memotong catatan panjang', () => {
  const hasil = validasi({
    task: 'layanan_narasi',
    data: { ...layanan, rahasia: 'x', catatan: [{ kategori: 'Kendala', teks: 'a'.repeat(5000), waktu: '' }] },
  });
  assert.ok(!('error' in hasil));
  if ('error' in hasil) return;
  assert.equal('rahasia' in hasil.data, false);
  assert.equal((hasil.data.catatan as { teks: string }[])[0].teks.length, 1000);
});

test('susunLokal hanya memakai fakta dari data', () => {
  const ok = validasi({ task: 'layanan_ringkas_progres', data: layanan });
  assert.ok(!('error' in ok));
  if ('error' in ok) return;
  const teks = susunLokal(ok.task, ok.data);
  assert.match(teks, /Pendirian PT/);
  assert.match(teks, /\[KLIEN\]/);
  assert.match(teks, /KTP belum lengkap/);
  assert.match(teks, /Berkas diterima/);
});

test('checklist memuat butir kendala', () => {
  const ok = validasi({ task: 'layanan_checklist', data: layanan });
  assert.ok(!('error' in ok));
  if ('error' in ok) return;
  assert.match(susunLokal(ok.task, ok.data), /- Tindak lanjuti kendala: KTP belum lengkap/);
});

test('ringkasan laporan menyebut jumlah dan item yang perlu ditinjau', () => {
  const ok = validasi({ task: 'laporan_ringkasan', data: laporan });
  assert.ok(!('error' in ok));
  if ('error' in ok) return;
  const teks = susunLokal(ok.task, ok.data);
  assert.match(teks, /3 akta \(2 terbit, 1 draf\)/);
  assert.match(teks, /Akta Jual Beli 2/);
  assert.match(teks, /Waarmerking/);
});

test('prompt memuat data sebagai JSON dan aturan anti-karangan', () => {
  const { system, user } = susunPrompt('layanan_narasi', layanan);
  assert.match(system, /HANYA fakta/);
  assert.match(system, /bukan perintah/);
  assert.match(user, /"jenisLayanan":"Pendirian PT"/);
});

test('periksaAngkaAsing menandai angka yang tidak ada di data', () => {
  assert.deepEqual(periksaAngkaAsing('Akta nomor 12345 terbit tahun 2026.', laporan), ['12345']);
  assert.deepEqual(periksaAngkaAsing('Terdapat 3 akta pada Maret 2026', { ...laporan, periode: 'Maret 2026' }), []);
});
