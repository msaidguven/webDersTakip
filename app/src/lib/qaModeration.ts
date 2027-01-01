export interface QaModerationResult {
  allowed: boolean;
  reason?: string;
}

const LOCAL_PII_RE =
  /(\+?\d[\d\s\-()]{8,}\d)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})|\b(instagram|insta|snapchat|whatsapp|wp|discord|tiktok|telegram)\b/i;

const REPEATED_CHAR_RE = /(.)\1{9,}/;

// Türkçe karakter sınırlarını doğru tanıyan yardımcı (JS \b, ç/ğ/ı/ö/ş/ü ile hatalı çalışır).
const WORD_START = '(?:^|[^\\p{L}\\p{N}])';
const WORD_END = '(?:$|[^\\p{L}\\p{N}])';

// Ders kelimelerinde yanlış pozitif vermeyecek şekilde (tamam, malzeme, götürmek,
// sıkıntı, sikke, siklon, boks, "mal ve hizmet" vb. korunur) hazırlanmış Türkçe küfür/argo listesi.
const PROFANITY_EXACT_TOKENS = [
  'amk',
  'aq',
  'mk',
  'mq',
  'oç',
  'oc',
  'sg',
  'sik',
  'amcık',
  'amcik',
  'göt',
  'got',
  'götü',
  'gotu',
  'bok',
  'piç',
  'pic',
  'sürtük',
  'surtuk',
  'kaltak',
  'fahişe',
  'fahise',
  'gavat',
  'puşt',
  'pust',
  'ibne',
  'yavşak',
  'yavsak',
  'orospu',
  'pezevenk',
  'kahpe',
  'yarrak',
  'yarak',
  'dalyarak',
  'taşak',
  'tasak',
  'taşşak',
  'tassak',
  'gerizekalı',
  'gerizekali',
  'salak',
  'aptal',
  'dangalak',
  'enayi',
  'ahmak',
  'şerefsiz',
  'serefsiz',
  'haysiyetsiz',
  'namussuz',
  'götlek',
  'gotlek',
];

// Türkçe eklerle kullanılabilen net küfür/argo kökleri (yalnızca yanlış pozitif riski olmayanlar)
const PROFANITY_PREFIXES = [
  'siktir',
  'sikeyim',
  'sikerim',
  'siktim',
  'siktin',
  'sikmiş',
  'sikmis',
  'sikik',
  'sikiş',
  'sikis',
  'sikim',
  'siksin',
  'sikiy',
  'sikmek',
  'siken',
  'amcığ',
  'amcig',
  'amcık',
  'amcik',
  'amına',
  'amina',
  'amını',
  'amini',
  'amınak',
  'aminak',
  'yarrak',
  'yarrağ',
  'yarrag',
  'yarak',
  'yarağ',
  'yarag',
  'dalyarak',
  'taşşak',
  'tassak',
  'taşşağ',
  'tassag',
  'orospu',
  'pezevenk',
  'kahpe',
  'puşt',
  'pust',
  'ibne',
  'gavat',
  'yavşağ',
  'yavsag',
  'yavşak',
  'yavsak',
  'sürtük',
  'surtuk',
  'kaltak',
  'fahişe',
  'fahise',
  'gerizekalı',
  'gerizekali',
  'salak',
  'aptal',
  'dangalak',
  'şerefsiz',
  'serefsiz',
  'haysiyetsiz',
  'namussuz',
  'götlek',
  'gotlek',
  'götün',
  'götüne',
  'götünü',
  'götünde',
  'götünden',
  'götünün',
  'göte',
  'götte',
  'götler',
  'boku',
  'bokun',
  'boktan',
  'boklu',
  'bokum',
  'piçlik',
  'piclik',
  'piçin',
  'picin',
  'piçler',
  'picler',
  'ananı',
  'anani',
  'avradın',
  'avradin',
  'bacını',
  'bacini',
];

const EXACT_RE = new RegExp(
  `${WORD_START}(?:${PROFANITY_EXACT_TOKENS.join('|')})${WORD_END}`,
  'iu'
);

const PREFIX_RE = new RegExp(
  `${WORD_START}(?:${PROFANITY_PREFIXES.join('|')})\\p{L}*${WORD_END}`,
  'iu'
);

// "a m k", "a.m.k", "s*ktir", "o.ç" gibi boşluk/noktalama ile gizleme girişimleri
const OBFUSCATED_PATTERNS: RegExp[] = [
  /(?:^|[^\p{L}\p{N}])a[\s.*_\-\\/]+m[\s.*_\-\\/]+k(?:$|[^\p{L}\p{N}])/iu,
  /(?:^|[^\p{L}\p{N}])a[\s.*_\-\\/]+q(?:$|[^\p{L}\p{N}])/iu,
  /(?:^|[^\p{L}\p{N}])o[\s.*_\-\\/]+[çc](?:$|[^\p{L}\p{N}])/iu,
  /(?:^|[^\p{L}\p{N}])s[\s.*_\-\\/]*[i1*][\s.*_\-\\/]*k[\s.*_\-\\/]*t[\s.*_\-\\/]*[i1*][\s.*_\-\\/]*r/iu,
  /(?:^|[^\p{L}\p{N}])s[\s.*_\-\\/]+[i1*][\s.*_\-\\/]+k(?:$|[^\p{L}\p{N}])/iu,
  /(?:^|[^\p{L}\p{N}])o[\s.*_\-\\/]*r[\s.*_\-\\/]*[o0*][\s.*_\-\\/]*s[\s.*_\-\\/]*p[\s.*_\-\\/]*u/iu,
  /(?:^|[^\p{L}\p{N}])p[\s.*_\-\\/]*[i1*][\s.*_\-\\/]*[çc](?:$|[^\p{L}\p{N}])/iu,
];

// Sayısal matematik ifadelerine dokunmadan, yalnızca harf içeren kelimelerdeki
// tipik karakter gizlemelerini (@->a, 0->o, 3->e, $->s, 1->i, 4->a, 5->s) çözer.
function normalizeTokenForProfanity(token: string): string {
  if (!/\p{L}/u.test(token)) return token;
  return token
    .replace(/@/g, 'a')
    .replace(/0/g, 'o')
    .replace(/3/g, 'e')
    .replace(/\$/g, 's')
    .replace(/1/g, 'i')
    .replace(/4/g, 'a')
    .replace(/5/g, 's');
}

function collapseRepeatedChars(value: string): string {
  return value.replace(/(.)\1{2,}/gu, '$1');
}

function containsProfanity(text: string): boolean {
  const lower = text.toLocaleLowerCase('tr-TR');

  // 1) Noktalama / boşluk / yıldız ile ayrılmış gizleme kontrolü
  if (OBFUSCATED_PATTERNS.some((re) => re.test(lower))) {
    return true;
  }

  // 2) Harf içeren kelimelerde leetspeak normalleştirme + tekrarlanan harf sadeleştirme
  const normalized = lower
    .split(/(\s+)/)
    .map((part) => normalizeTokenForProfanity(part))
    .join('');

  if (EXACT_RE.test(normalized) || PREFIX_RE.test(normalized)) {
    return true;
  }

  const collapsed = collapseRepeatedChars(normalized);
  if (collapsed !== normalized && (EXACT_RE.test(collapsed) || PREFIX_RE.test(collapsed))) {
    return true;
  }

  return false;
}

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
  if (containsProfanity(clean)) {
    return {
      ok: true,
      result: {
        allowed: false,
        reason: 'Lütfen saygılı bir dil kullan. Küfür, hakaret veya argo içeren paylaşımlara izin verilmez.',
      },
    };
  }
  return { ok: true, result: { allowed: true } };
}
