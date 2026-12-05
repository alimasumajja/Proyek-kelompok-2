import { createClient } from 'npm:@supabase/supabase-js@2';
import { periksaAngkaAsing, susunLokal, susunPrompt, validasi } from './core.ts';
import { PROVIDERS } from './providers.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

/**
 * Asisten AI. Secret yang dipakai:
 *   AI_PROVIDER  local (bawaan) | anthropic | openai | gemini
 *   AI_API_KEY   kunci penyedia (tidak dibutuhkan untuk `local`)
 *   AI_MODEL     nama model (wajib untuk penyedia selain `local`)
 *   AI_BASE_URL  opsional, untuk layanan yang kompatibel
 */
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Metode tidak diizinkan' }, 405);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) return json({ error: 'Konfigurasi server belum lengkap' }, 500);

  const token = (req.headers.get('Authorization') ?? '').match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json({ error: 'Tidak terautentikasi' }, 401);

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: authData, error: authError } = await admin.auth.getUser(token);
  if (authError || !authData.user) return json({ error: 'Sesi tidak valid' }, 401);

  const { data: profil, error: profilError } = await admin
    .from('profiles')
    .select('id, is_active')
    .eq('id', authData.user.id)
    .maybeSingle();
  if (profilError) return json({ error: 'Gagal memeriksa hak akses' }, 500);
  if (!profil || profil.is_active !== true) return json({ error: 'Akun tidak aktif' }, 403);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Isi permintaan bukan JSON yang valid' }, 400);
  }
  const cek = validasi(body);
  if ('error' in cek) return json({ error: cek.error }, 400);

  const nama = (Deno.env.get('AI_PROVIDER') ?? 'local').toLowerCase();
  const provider = PROVIDERS[nama];
  const apiKey = Deno.env.get('AI_API_KEY');
  const model = Deno.env.get('AI_MODEL');

  if (provider && apiKey && model) {
    try {
      const { system, user } = susunPrompt(cek.task, cek.data);
      const teks = (await provider(system, user, { apiKey, model, baseUrl: Deno.env.get('AI_BASE_URL') })).trim();
      if (teks) {
        const asing = periksaAngkaAsing(teks, cek.data);
        return json({
          teks,
          sumber: nama,
          eksternal: true,
          peringatan: asing.length
            ? [`Angka ${asing.join(', ')} tidak ada pada data layanan. Periksa sebelum digunakan.`]
            : [],
        });
      }
    } catch (error) {
      console.error('Penyedia AI gagal:', error instanceof Error ? error.message : error);
    }
    return json({
      teks: susunLokal(cek.task, cek.data),
      sumber: 'lokal',
      eksternal: false,
      peringatan: ['Penyedia AI tidak tersedia, draf disusun langsung dari data tanpa AI.'],
    });
  }

  return json({ teks: susunLokal(cek.task, cek.data), sumber: 'lokal', eksternal: false, peringatan: [] });
});
