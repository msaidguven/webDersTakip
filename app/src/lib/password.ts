// Şifre kuralları — kayıt, şifre yenileme ve sunucu (app/api/auth/register) aynı sabiti kullanır.
// Supabase Auth'ta da password_min_length aynı değere ayarlı (6 karakter).
export const MIN_PASSWORD_LENGTH = 6;

// Karışık okunmayan karakterler (0/O, 1/l/I) dışarıda — öğrenci şifreyi bir yere yazarsa hata yapmasın.
const LOWER = 'abcdefghijkmnpqrstuvwxyz';
const UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const DIGITS = '23456789';
const SYMBOLS = '!@#$%*?-';

function pick(set: string, rnd: number): string {
  return set[rnd % set.length];
}

// Kriptografik rastgelelikle (Math.random değil) güçlü şifre: her gruptan en az bir karakter.
export function generateStrongPassword(length = 14): string {
  const sets = [LOWER, UPPER, DIGITS, SYMBOLS];
  const all = sets.join('');
  const rnd = new Uint32Array(length + sets.length);
  crypto.getRandomValues(rnd);
  const chars = sets.map((set, i) => pick(set, rnd[i]));
  for (let i = chars.length; i < length; i++) chars.push(pick(all, rnd[i]));
  // Grup karakterleri başta toplanmasın diye Fisher–Yates karıştırma.
  const order = new Uint32Array(chars.length);
  crypto.getRandomValues(order);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = order[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export type PasswordStrength = { score: 0 | 1 | 2 | 3 | 4; label: string };

const COMMON_WEAK_PASSWORDS = new Set([
  '123456',
  '1234567',
  '12345678',
  '123456789',
  '1234567890',
  '654321',
  '987654',
  '987654321',
  '123123',
  '112233',
  '121212',
  '000000',
  '111111',
  '222222',
  '12345a',
  'abcdef',
  'qwerty',
  'qwerty123',
  'asdfgh',
  'zxcvbn',
  'password',
  'password1',
  'sifre1',
  'sifre123',
  'parola',
  'parola1',
  'deneme',
  'deneme123',
  'admin123',
  'derstakip',
]);

/** Tekrarlayan karakterler (örn. 111111) veya en yaygın tahmin edilebilir şifreleri tespit eder. */
export function isWeakCommonPassword(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return false;
  if (/^(.)\1+$/.test(normalized)) return true;
  return COMMON_WEAK_PASSWORDS.has(normalized);
}

/** Yeni şifre belirlenirken (kayıt / şifre yenileme) istemci ve sunucu tarafında ortak doğrulama. */
export function validatePassword(value: string): string | null {
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.`;
  }
  if (isWeakCommonPassword(value)) {
    return 'Bu şifre çok kolay tahmin edilebilir. Lütfen daha farklı bir şifre seç.';
  }
  return null;
}

// Basit, anlaşılır güç tahmini (öğrenciye yönelik ipucu; güvenlik kararı değil).
export function passwordStrength(value: string): PasswordStrength {
  if (!value) return { score: 0, label: 'Harf ve rakam karıştırırsan daha güvenli olur.' };
  if (value.length < MIN_PASSWORD_LENGTH) return { score: 0, label: `Çok kısa, en az ${MIN_PASSWORD_LENGTH} karakter olmalı.` };
  if (isWeakCommonPassword(value)) return { score: 0, label: 'Çok kolay tahmin edilebilir, daha farklı bir şifre seç.' };
  let score = 1;
  if (/[a-zçğıöşü]/i.test(value) && /\d/.test(value)) score++;
  if (value.length >= 12) score++;
  if (/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ]/.test(value) && /[A-ZÇĞİÖŞÜ]/.test(value)) score++;
  const labels = ['', 'Kabul edilir.', 'İyi.', 'Güçlü.', 'Çok güçlü.'];
  return { score: Math.min(score, 4) as PasswordStrength['score'], label: labels[Math.min(score, 4)] };
}

/** Supabase Auth şifre hatalarını kullanıcıya anlaşılır Türkçe mesajlara çevirir. */
export function translateSupabasePasswordError(
  err: { message?: string; code?: string } | null | undefined,
  fallback: string,
): string {
  const raw = (err?.message ?? '').toLowerCase();
  const code = (err?.code ?? '').toLowerCase();
  if (raw.includes('different from the old')) {
    return 'Yeni şifren eskisinden farklı olmalı.';
  }
  if (
    raw.includes('pwned') ||
    raw.includes('leaked') ||
    raw.includes('easy to guess') ||
    raw.includes('known to be weak') ||
    code === 'weak_password'
  ) {
    return 'Bu şifre çok yaygın veya daha önce veri sızıntılarında görüldüğü için güvenli değil. Lütfen farklı bir şifre seç.';
  }
  if (raw.includes('password') || raw.includes('at least')) {
    return `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.`;
  }
  return fallback;
}
