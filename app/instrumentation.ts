export function register() {
  const raw = process.env.APP_SECRETS_JSON;
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'string' && !process.env[key]) {
        process.env[key] = value;
      }
    }
  } catch (err) {
    console.error('[instrumentation] APP_SECRETS_JSON parse edilemedi:', err);
  }
}
