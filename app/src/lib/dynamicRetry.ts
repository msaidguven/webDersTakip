// Firebase App Hosting / Cloud Run deploy sonrası ISR veya tarayıcı önbelleğindeki eski HTML'den
// tetiklenen dinamik modül (next/dynamic) ChunkLoadError hatalarını yakalayıp otomatik toparlar.
// 1) Geçici ağ / cold-start kopmalarında kısa aralıklarla yeniden dener.
// 2) Eski deploy hash'i 404 dönüyorsa, sonsuz döngüye girmeden (15 sn korumalı) sayfayı bir kez yeniler.

const CHUNK_RELOAD_COOLDOWN_MS = 15_000;

const CHUNK_ERROR_PATTERNS = [
  'chunkloaderror',
  'loading chunk',
  'failed to load chunk',
  'failed to fetch dynamically imported module',
  'importing a module script failed',
  'error loading dynamically imported module',
  'unable to preload css',
];

export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;
  const name =
    typeof error === 'object' && error !== null && 'name' in error
      ? String((error as { name?: unknown }).name ?? '').toLowerCase()
      : '';
  const message =
    error instanceof Error
      ? error.message.toLowerCase()
      : typeof error === 'string'
        ? error.toLowerCase()
        : typeof error === 'object' && error !== null && 'message' in error
          ? String((error as { message?: unknown }).message ?? '').toLowerCase()
          : '';

  if (name === 'chunkloaderror') return true;
  return CHUNK_ERROR_PATTERNS.some((pattern) => message.includes(pattern));
}

function reloadKey(scope?: string): string {
  const path = typeof window !== 'undefined' ? window.location.pathname : 'ssr';
  return `dt_chunk_reload:${scope ?? path}`;
}

/**
 * Eski deploy chunk'ı yüzünden hata oluştuğunda sayfayı son 15 saniye içinde en fazla 1 kez yeniler.
 * Yenileme başlatıldıysa `true`, sonsuz döngü koruması devreye girdiyse `false` döner.
 */
export function triggerOneTimeChunkReload(scope?: string): boolean {
  if (typeof window === 'undefined') return false;
  const key = reloadKey(scope);
  const now = Date.now();
  try {
    const prev = Number(window.sessionStorage.getItem(key) ?? '0');
    if (Number.isFinite(prev) && prev > 0 && now - prev < CHUNK_RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(key, String(now));
  } catch {
    // Private mode / storage kapalıysa yine de sonsuz döngüyü önlemek için bellek bayrağı kullan.
    const win = window as unknown as { __dtChunkReloaded?: boolean };
    if (win.__dtChunkReloaded) return false;
    win.__dtChunkReloaded = true;
  }

  window.location.reload();
  return true;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function retryDynamicImport<T>(
  loader: () => Promise<T>,
  options: { retries?: number; autoReload?: boolean } = {},
): Promise<T> {
  const retries = options.retries ?? 2;
  const autoReload = options.autoReload ?? true;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await loader();
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await sleep(300 * (attempt + 1));
      }
    }
  }

  if (autoReload && isChunkLoadError(lastError) && triggerOneTimeChunkReload()) {
    // Sayfa yenilenirken ErrorBoundary'nin anlık yanıp sönmesini önlemek için kısa süre bekle.
    await sleep(4000);
  }

  throw lastError;
}
