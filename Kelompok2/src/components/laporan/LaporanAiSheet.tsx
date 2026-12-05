import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { NotaryColors } from '@/constants/notary-theme';
import { useDokumen, useLaporan, useLaporanStore } from '@/context/laporan-store';
import { mintaRingkasanLaporan, type HasilAi } from '@/lib/ai-api';
import { riwayatDariAkta } from '@/utils/ai-riwayat';
import { AppText, Badge, Button, Input } from '../atoms';
import { BottomSheet, InfoNote } from '../molecules';

interface LaporanAiSheetProps {
  visible: boolean;
  onClose: () => void;
}

/** Ringkasan AI untuk laporan bulanan periode aktif, disusun dari angka agregat dan status validasi. */
export function LaporanAiSheet({ visible, onClose }: LaporanAiSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Ringkasan AI">
      <LaporanAiForm />
    </BottomSheet>
  );
}

function LaporanAiForm() {
  const { summary, aktaPeriode } = useLaporan();
  const { dokumen, versi } = useDokumen();
  const { akta, bulan, tahun } = useLaporanStore();
  const [loading, setLoading] = useState(false);
  const [hasil, setHasil] = useState<HasilAi | null>(null);
  const [teks, setTeks] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const balasan = await mintaRingkasanLaporan(summary, aktaPeriode, dokumen, versi, riwayatDariAkta(akta, bulan, tahun));
      setHasil(balasan);
      setTeks(balasan.teks);
      setCopied(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ringkasan gagal dibuat.');
    } finally {
      setLoading(false);
    }
  };

  const salin = async () => {
    await Clipboard.setStringAsync(teks);
    setCopied(true);
  };

  return (
    <View style={styles.form}>
      <InfoNote
        icon="lock-closed-outline"
        title="Hanya data agregat yang dikirim"
        text="Yang diproses hanya jumlah akta per jenis dan sifat, status validasi, dan jumlah per bulan untuk bulan-bulan sebelumnya. Nama pihak, nomor akta, dan catatan akta tidak dikirim."
      />

      <View style={styles.context}>
        <AppText variant="eyebrow" color={NotaryColors.textSecondary}>
          KONTEKS TERPILIH
        </AppText>
        <AppText variant="caption">
          Laporan {summary.periodeLabel}: {summary.stats.jumlahAkta} akta, {summary.validasi.length} item validasi.
        </AppText>
      </View>

      {error ? <InfoNote title="Ringkasan gagal dibuat" text={error} /> : null}

      {hasil === null ? (
        <Button
          label={loading ? 'Menyusun ringkasan...' : 'Buat Ringkasan'}
          icon={loading ? undefined : 'sparkles-outline'}
          disabled={loading}
          onPress={() => void generate()}
        />
      ) : (
        <View style={styles.result}>
          <View style={styles.resultHead}>
            <Badge label="Draf AI" tone="gold" icon="sparkles-outline" />
            <AppText
              variant="label"
              color={NotaryColors.emerald}
              onPress={() => void salin()}
              accessibilityRole="button"
              accessibilityLabel="Salin ringkasan">
              {copied ? 'Tersalin' : 'Salin'}
            </AppText>
          </View>
          {hasil.peringatan.map((p) => (
            <InfoNote key={p} title="Perhatian" text={p} />
          ))}
          <Input value={teks} onChangeText={setTeks} rows={6} accessibilityLabel="Ringkasan AI" />
          <AppText variant="label">Draft dari AI — wajib ditinjau sebelum digunakan.</AppText>
          <Button label="Buat Ulang" variant="outline" disabled={loading} onPress={() => void generate()} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 16 },
  context: {
    gap: 6,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NotaryColors.border,
    backgroundColor: '#FFFFFF',
  },
  result: { gap: 12 },
  resultHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
