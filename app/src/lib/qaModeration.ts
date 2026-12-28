export interface QaModerationResult {
  allowed: boolean;
  reason?: string;
}

const LOCAL_PII_RE =
  /(\+?\d[\d\s\-()]{8,}\d)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})|\b(instagram|insta|snapchat|whatsapp|wp|discord|tiktok|telegram)\b/i;

const REPEATED_CHAR_RE = /(.)\1{9,}/;

// API kotası harcamamak için yalnızca ücretsiz yerel güvenlik kontrolü yapılır.
// İçerik/görsel onayı admin tarafından doğrudan /soru-cevap üzerinden (Onayla / Reddet & Sil) verilir.
export async function moderateQaSubmission(params: {
  kind: 'question' | 'answer';
  text: string;
}): Promise<{ ok: true; result: QaModerationResult }> {
  const clean = params.text.trim();
  if (LOCAL_PII_RE.test(clean)) {
    return {
      ok: true,
      result: {
        allowed: false,
        reason: 'Güvenlik nedeniyle telefon numarası, e-posta veya sosyal medya hesabı paylaşılamaz.',
      },
    };
  }
  if (REPEATED_CHAR_RE.test(clean)) {
    return {
      ok: true,
      result: {
        allowed: false,
        reason: 'Lütfen anlaşılır ve dersle ilgili bir ifade yaz.',
      },
    };
  }
  return { ok: true, result: { allowed: true } };
}
