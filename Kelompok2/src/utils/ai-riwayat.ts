/** Riwayat agregat per bulan untuk ringkasan AI Laporan. Fungsi murni, tanpa dependensi. */

export interface RiwayatBulan {
  /** "2026-03" */
  periode: string;
  jumlahAkta: number;
  perJenis: Record<string, number>;
}

/** Hanya bulan penuh sebelum periode aktif, dimulai dari bulan pertama yang punya akta. */
export function riwayatDariAkta(
  akta: { tanggal: string; jenis: string }[],
  bulan: number,
  tahun: number,
  maks = 6
): RiwayatBulan[] {
  const sekarang = tahun * 12 + bulan;
  const peta = new Map<number, RiwayatBulan>();

  for (const a of akta) {
    const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(a.tanggal.trim()); // DD-MM-YYYY
    if (!m) continue;
    const kunci = Number(m[3]) * 12 + (Number(m[2]) - 1);
    if (kunci >= sekarang) continue;
    const item = peta.get(kunci) ?? { periode: `${m[3]}-${m[2]}`, jumlahAkta: 0, perJenis: {} };
    item.jumlahAkta += 1;
    item.perJenis[a.jenis] = (item.perJenis[a.jenis] ?? 0) + 1;
    peta.set(kunci, item);
  }
  if (peta.size === 0) return [];

  const awal = Math.max(Math.min(...peta.keys()), sekarang - maks);
  const hasil: RiwayatBulan[] = [];
  for (let k = awal; k < sekarang; k++) {
    hasil.push(
      peta.get(k) ?? { periode: `${Math.floor(k / 12)}-${String((k % 12) + 1).padStart(2, '0')}`, jumlahAkta: 0, perJenis: {} }
    );
  }
  return hasil;
}
