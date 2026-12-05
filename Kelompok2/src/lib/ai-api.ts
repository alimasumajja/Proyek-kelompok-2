import { supabase } from '@/lib/supabase';
import type { Akta, DokumenLaporan, LaporanSummary } from '@/types/laporan';
import type { RiwayatBulan } from '@/utils/ai-riwayat';

/**
 * Klien Asisten AI untuk fitur Laporan. Aplikasi tidak pernah memegang API key: permintaan
 * dikirim ke Edge Function `ai-assist` yang memilih penyedia AI (PRD §8.2).
 */

export interface HasilAi {
  teks: string;
  /** "lokal" = disusun dari data tanpa penyedia AI eksternal. */
  sumber: string;
  eksternal: boolean;
  peringatan: string[];
}

async function pesanKesalahan(error: unknown): Promise<string> {
  const konteks = (error as { context?: unknown })?.context;
  if (konteks instanceof Response) {
    try {
      const body = await konteks.json();
      if (typeof body?.error === 'string') return body.error;
    } catch {
      // abaikan, pakai pesan umum di bawah
    }
  }
  return 'Asisten AI sedang tidak dapat dihubungi. Coba lagi sebentar lagi.';
}

async function panggil(tugas: 'laporan_ringkasan', data: unknown): Promise<HasilAi> {
  const { data: balasan, error } = await supabase.functions.invoke('ai-assist', {
    body: { task: tugas, data },
  });
  if (error) throw new Error(await pesanKesalahan(error));
  const hasil = balasan as Partial<HasilAi> | null;
  if (!hasil || typeof hasil.teks !== 'string') throw new Error('Balasan asisten AI tidak valid.');
  return {
    teks: hasil.teks,
    sumber: hasil.sumber ?? 'lokal',
    eksternal: hasil.eksternal === true,
    peringatan: hasil.peringatan ?? [],
  };
}

/**
 * Ringkasan laporan satu periode beserta riwayat bulan-bulan sebelumnya. Hanya angka agregat
 * dan status validasi yang dikirim; nama pihak, nomor akta, dan catatan akta tidak ikut terkirim.
 */
export function mintaRingkasanLaporan(
  summary: LaporanSummary,
  aktaPeriode: Akta[],
  dokumen: DokumenLaporan,
  versi: string,
  riwayat: RiwayatBulan[] = []
): Promise<HasilAi> {
  const hitung = (kunci: (a: Akta) => string) =>
    aktaPeriode.reduce<Record<string, number>>((acc, a) => {
      acc[kunci(a)] = (acc[kunci(a)] ?? 0) + 1;
      return acc;
    }, {});
  return panggil('laporan_ringkasan', {
    periode: summary.periodeLabel,
    jumlahAkta: summary.stats.jumlahAkta,
    terbit: summary.stats.selesai,
    draf: aktaPeriode.length - summary.stats.selesai,
    perJenis: hitung((a) => a.jenis),
    perSifat: hitung((a) => a.sifat),
    statusDokumen: dokumen.status,
    versi,
    riwayat,
    validasi: summary.validasi.map((v) => ({ judul: v.judul, status: v.status, deskripsi: v.deskripsi })),
  });
}
