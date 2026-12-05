/** Lapisan abstraksi penyedia AI (PRD §8.2). Ganti penyedia cukup lewat secret `AI_PROVIDER`. */

export interface ProviderConfig {
  apiKey: string;
  model: string;
  baseUrl?: string;
}

export type Provider = (system: string, user: string, cfg: ProviderConfig) => Promise<string>;

const TIMEOUT_MS = 20_000;
const MAKS_TOKEN = 600;

async function kirim(url: string, init: RequestInit): Promise<any> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal });
    if (!res.ok) throw new Error(`Penyedia AI membalas ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const anthropic: Provider = async (system, user, cfg) => {
  const json = await kirim(`${cfg.baseUrl ?? 'https://api.anthropic.com'}/v1/messages`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': cfg.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: cfg.model,
      max_tokens: MAKS_TOKEN,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  return (json.content ?? []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('');
};

/** Juga cocok untuk layanan yang kompatibel dengan OpenAI lewat `AI_BASE_URL`. */
const openai: Provider = async (system, user, cfg) => {
  const json = await kirim(`${cfg.baseUrl ?? 'https://api.openai.com/v1'}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.apiKey}` },
    body: JSON.stringify({
      model: cfg.model,
      max_tokens: MAKS_TOKEN,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  return json.choices?.[0]?.message?.content ?? '';
};

const gemini: Provider = async (system, user, cfg) => {
  const base = cfg.baseUrl ?? 'https://generativelanguage.googleapis.com/v1beta';
  const json = await kirim(`${base}/models/${encodeURIComponent(cfg.model)}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': cfg.apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { maxOutputTokens: MAKS_TOKEN },
    }),
  });
  return (json.candidates?.[0]?.content?.parts ?? []).map((p: any) => p.text ?? '').join('');
};

export const PROVIDERS: Record<string, Provider> = { anthropic, openai, gemini };
