const NETWORK_ERROR_PATTERN =
  /network request failed|failed to fetch|fetch failed|unknownhostexception|unable to resolve host|err_network|econnrefused|enotfound|timed out|request_timeout|internet connection appears to be offline/i;

export const OFFLINE_ERROR_MESSAGE =
  'Tidak ada koneksi internet. Periksa jaringan Anda, lalu coba lagi.';

/** Mendeteksi galat jaringan / mode pesawat dari Web, RN Fetch, maupun Android OkHttp. */
export function isNetworkError(error: unknown): boolean {
  if (!error) return false;
  if (typeof error === 'string') {
    return NETWORK_ERROR_PATTERN.test(error);
  }
  if (typeof error === 'object') {
    const detail = error as { name?: string; code?: string; message?: string; details?: string };
    if (detail.name === 'AuthRetryableFetchError' || detail.code === 'request_timeout') {
      return true;
    }
    const combined = `${detail.message ?? ''} ${detail.details ?? ''}`;
    return NETWORK_ERROR_PATTERN.test(combined);
  }
  return false;
}

/**
 * Mengubah galat jaringan mentah (mis. UnknownHostException) menjadi pesan Bahasa Indonesia
 * yang jelas bagi pengguna tanpa menyembunyikan pesan validasi/bisnis dari server.
 */
export function formatServerError(error: unknown, fallbackMessage: string): string {
  if (isNetworkError(error)) {
    return OFFLINE_ERROR_MESSAGE;
  }
  if (error && typeof error === 'object' && 'message' in error) {
    const message = String((error as { message?: unknown }).message ?? '').trim();
    if (message && !/java\.net\.|typeerror:|exception:/i.test(message)) {
      return message;
    }
  }
  return fallbackMessage;
}
