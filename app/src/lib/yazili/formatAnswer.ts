// Çok parçalı yazılı cevap anahtarını satır/madde listesi olarak göstermek için yardımcılar.
// Veritabanında satırlar `\n` ile ayrılır; tek satırlık cevaplar olduğu gibi bırakılır.

export interface FormattedAnswerLine {
  /** Başında zaten `-` / `•` / `*` varsa temizlenmiş metin */
  text: string;
  /** Satır zaten `1.`, `1)`, `a)`, `ç)`, `I.` gibi açık bir indeksle başlıyor mu */
  explicitIndex: boolean;
  /** Varsa kısa `Başlık:` öneki (ör. "Teknik önlem:") */
  label: string | null;
  /** Başlık önekli satırlarda `:` sonrası kalan metin */
  rest: string;
}

const BULLET_PREFIX_RE = /^(?:[-•*])\s+/;
const EXPLICIT_INDEX_RE = /^(?:[1-9]\d?[\).]|[a-zçğıöşü]\)|[IVX]+\.)\s+/;

function splitLabel(text: string): { label: string | null; rest: string } {
  const colonIdx = text.indexOf(':');
  if (colonIdx <= 0 || colonIdx > 48) return { label: null, rest: text };
  // Matematik ifadesi (`\(` / `$`) ya da saat (`14:30`) içindeyse bölme.
  const before = text.slice(0, colonIdx);
  const after = text.slice(colonIdx + 1);
  if (!/^\s/.test(after)) return { label: null, rest: text };
  if (before.includes('\\(') || before.includes('$') || before.includes('http')) {
    return { label: null, rest: text };
  }
  const rest = after.trim();
  if (!rest) return { label: null, rest: text };
  return { label: `${before.trim()}:`, rest };
}

export function splitAnswerLines(raw: string): FormattedAnswerLine[] {
  const lines = raw
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return lines.map((line) => {
    const cleaned = line.replace(BULLET_PREFIX_RE, '');
    const explicitIndex = EXPLICIT_INDEX_RE.test(cleaned);
    const { label, rest } = explicitIndex ? { label: null, rest: cleaned } : splitLabel(cleaned);
    return { text: cleaned, explicitIndex, label, rest };
  });
}
