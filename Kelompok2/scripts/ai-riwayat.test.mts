import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { analisisRiwayat, susunLokal, validasi } from '../supabase/functions/ai-assist/core.ts';
import { riwayatDariAkta } from '../src/utils/ai-riwayat.ts';

/** Agregat per bulan dari data nyata kantor (jumlah akta per jenis, tanpa nama apa pun). */
const FIX = JSON.parse(readFileSync(new URL('./fixtures/riwayat-2026.json', import.meta.url), 'utf8')) as Record<
  string,
  { jumlahAkta: number; perJenis: Record<string, number> }
>;
function laporanUntuk(i: number) {
  const semua = Object.keys(FIX).sort();
  const p = semua[i];
  return {
    periode: p,
    jumlahAkta: FIX[p].jumlahAkta,
    terbit: FIX[p].jumlahAkta,
    draf: 0,
    perJenis: FIX[p].perJenis,
    riwayat: semua.slice(0, i).map((q) => ({ periode: q, ...FIX[q] })),
    validasi: [],
  };
}

test('Oktober 2026 (34 akta, 27 Personal Guarantee) ditandai janggal', () => {
  const a = analisisRiwayat(laporanUntuk(9));
  assert.ok(a);
  assert.equal(a.lonjakanTotal, true);
  assert.equal(a.bulanLalu, 14);
  assert.equal(a.selisihBulanLalu, 20);
  assert.equal(a.jenisLonjakan.some((j) => j.jenis === 'Personal Guarantee' && j.jumlah === 27), true);
});

test('Agustus 2026 (8 akta) tidak ditandai janggal', () => {
  const a = analisisRiwayat(laporanUntuk(7));
  assert.ok(a);
  assert.equal(a.lonjakanTotal, false);
  assert.equal(a.selisihBulanLalu, -3);
});

test('tanpa riwayat tidak ada analisis, dan < 3 bulan tidak menilai lonjakan', () => {
  assert.equal(analisisRiwayat(laporanUntuk(0)), null);
  const a = analisisRiwayat(laporanUntuk(2));
  assert.ok(a);
  assert.equal(a.lonjakanTotal, false);
  assert.deepEqual(a.jenisLonjakan, []);
});

test('ringkasan lokal Oktober menyebut perbandingan dan lonjakan', () => {
  const ok = validasi({ task: 'laporan_ringkasan', data: laporanUntuk(9) });
  assert.ok(!('error' in ok));
  if ('error' in ok) return;
  const teks = susunLokal(ok.task, ok.data);
  assert.match(teks, /naik 20 dari bulan lalu \(14\)/);
  assert.match(teks, /jauh di atas kebiasaan/);
  assert.match(teks, /Personal Guarantee 27/);
});

test('riwayatDariAkta: hanya bulan sebelum periode aktif, bulan kosong dihitung 0', () => {
  const akta = [
    { tanggal: '05-01-2026', jenis: 'A' },
    { tanggal: '10-01-2026', jenis: 'B' },
    { tanggal: '03-03-2026', jenis: 'A' },
    { tanggal: '20-04-2026', jenis: 'A' }, // periode aktif (April) tidak ikut
    { tanggal: 'tanggal rusak', jenis: 'A' },
  ];
  const r = riwayatDariAkta(akta, 3, 2026); // bulan=3 → April
  assert.deepEqual(r.map((x) => [x.periode, x.jumlahAkta]), [['2026-01', 2], ['2026-02', 0], ['2026-03', 1]]);
  assert.deepEqual(r[0].perJenis, { A: 1, B: 1 });
  assert.deepEqual(riwayatDariAkta([], 3, 2026), []);
});
