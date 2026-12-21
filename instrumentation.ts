export function register() {
  const raw = process.env.APP_SECRETS_JSON;
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw.replace(/^\uFEFF/, '')) as Record<string, unknown>;
    let loaded = 0;
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'string' && !process.env[key]) {
        process.env[key] = value;
        loaded++;
      }
    }
    console.log(`[instrumentation] APP_SECRETS_JSON yüklendi (${loaded} anahtar).`);
  } catch (err) {
    console.error('[instrumentation] APP_SECRETS_JSON parse edilemedi:', err instanceof Error ? err.message : err);
  }
}
