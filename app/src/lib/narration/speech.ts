// Ekranda görünen metni TTS'in doğru okuyacağı biçime çevirir. Ekran metni değişmez; sadece
// seslendirilen metin dönüştürülür (ör. "=TOPLA(A1:A5)" ekranda formül olarak kalır, ses
// "eşittir TOPLA parantez aç A1 iki nokta üst üste A5 parantez kapat" der).
//
// Hem konu anlatımı seslendirmesi (buildScript.ts) hem etkileşimli ders seslendirmesi (guide.ts)
// bu tek kaynaktan geçer.

import { turkishNumberWords } from './turkishNumber';

const SYMBOL_WORDS: Record<string, string> = {
  '=': 'eşittir',
  '(': 'parantez aç',
  ')': 'parantez kapat',
  ':': 'iki nokta üst üste',
  '+': 'artı',
  '-': 'eksi',
  '*': 'çarpı',
  '/': 'bölü',
  ';': 'noktalı virgül',
  '<': 'küçüktür',
  '>': 'büyüktür',
};

const CELL = '[A-ZÇĞİÖŞÜ]{1,3}\\d{1,5}';
const FORMULA_RE = /(^|\s)(=[^\s]+?)([.,;]?)(?=\s|$)/g;
const RANGE_RE = new RegExp(`\\b(${CELL}):(${CELL})\\b`, 'g');
// "artı (+)", "eşittir (=) işareti", "üs alma (^)", "iki nokta üst üste (:)" — sembol zaten
// sözcükle söylenmiş, parantezdeki sembol okunmaz.
const SYMBOL_IN_PARENS_RE = /\s*\(\s*[=+\-*/<>^:;]\s*\)/g;

// ─── 1. LaTeX → Türkçe Konuşma ──────────────────────────────────────────────────────────
// Matematik ve fen sorularındaki $...$, \(...\), \[...\] LaTeX ifadelerini Türkçe okunuşa çevirir.
function convertLatexBody(raw: string): string {
  let s = raw
    .replace(/\\(?:left|right|big|Big|bigg|Bigg|displaystyle|textstyle)\b/g, '')
    .replace(/\\[,;:!]/g, ' ')
    .replace(/\\q?quad\b/g, ' ')
    .replace(/\\(?:text|mathrm|mathbf|textbf|textit|operatorname)\{([^{}]*)\}/g, '$1')
    .replace(/\\\%/g, '%');

  // İç içe olmayan / tek seviye iç içe kesirler: \frac{a}{b} → a bölü b
  for (let i = 0; i < 4 && /\\[dt]?frac\{/.test(s); i++) {
    s = s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1 bölü $2');
  }

  // Kökler: \sqrt[3]{x}, \sqrt[n]{x}, \sqrt{x}
  s = s
    .replace(/\\sqrt\[3\]\{([^{}]+)\}/g, 'küpkök $1')
    .replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, '$1 dereceden kök $2')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'karekök $1');

  // Devirli ondalık sayılar ve doğru parçası: 0,\bar{9} → 0 virgül devreden 9, \overline{AB} → A B doğru parçası
  s = s
    .replace(/,(\d*)\\(?:overline|bar)\{(\d+)\}/g, (_m, pre: string, rep: string) =>
      pre ? ` virgül ${pre} devreden ${rep}` : ` virgül devreden ${rep}`,
    )
    .replace(/\\(?:overline|bar)\{(\d+)\}/g, 'devreden $1')
    .replace(/\\(?:overline|bar)\{([A-Z]{2,3})\}/g, (_m, pts: string) => `${[...pts].join(' ')} doğru parçası`)
    .replace(/\\vec\{([A-Za-z]+)\}/g, '$1 vektörü')
    .replace(/\\widehat\{([A-Z]+)\}/g, '$1 açısı');

  // Derece ve süslü parantezli üsler
  s = s
    .replace(/\^\s*\{?\s*\\circ\s*\}?/g, ' derece')
    .replace(/\\circ\b/g, ' derece')
    .replace(/([\p{L}\p{N})])\^\{(-?\d+)\}/gu, (_m, base: string, exp: string) => speakPower('', base, exp));

  // Operatörler ve Yunan harfleri
  const latexMap: [RegExp, string][] = [
    [/\\times\b/g, ' çarpı '],
    [/\\cdot\b/g, ' çarpı '],
    [/\\div\b/g, ' bölü '],
    [/\\pm\b/g, ' artı eksi '],
    [/\\mp\b/g, ' eksi artı '],
    [/\\leq?\b/g, ' küçük eşittir '],
    [/\\geq?\b/g, ' büyük eşittir '],
    [/\\neq?\b/g, ' eşit değildir '],
    [/\\approx\b/g, ' yaklaşık '],
    [/\\equiv\b/g, ' denktir '],
    [/\\infty\b/g, ' sonsuz '],
    [/\\pi\b/g, ' pi '],
    [/\\alpha\b/g, ' alfa '],
    [/\\beta\b/g, ' beta '],
    [/\\gamma\b/g, ' gama '],
    [/\\theta\b/g, ' teta '],
    [/\\[Dd]elta\b/g, ' delta '],
    [/\\lambda\b/g, ' lambda '],
    [/\\Omega\b/g, ' ohm '],
    [/\\angle\b/g, ' açı '],
    [/\\triangle\b/g, ' üçgen '],
    [/\\perp\b/g, ' diktir '],
    [/\\parallel\b/g, ' paraleldir '],
    [/\\notin\b/g, ' elemanı değildir '],
    [/\\in\b/g, ' elemanıdır '],
    [/\\subseteq?\b/g, ' alt kümesidir '],
    [/\\cup\b/g, ' birleşim '],
    [/\\cap\b/g, ' kesişim '],
    [/\\emptyset\b/g, ' boş küme '],
    [/\\Leftrightarrow\b/g, ' ancak ve ancak '],
    [/\\Rightarrow\b/g, ' ise '],
    [/\\(?:rightarrow|to)\b/g, ', '],
    [/\\(?:ldots|cdots|dots)\b/g, '...'],
  ];
  for (const [re, rep] of latexMap) s = s.replace(re, rep);

  // Kalan süslü parantezleri soy (LaTeX grupları)
  return s.replace(/[{}]/g, '').trim();
}

const LATEX_COMMAND_HINT_RE = /\\(?:frac|dfrac|tfrac|times|cdot|div|bar|overline|sqrt|pi|circ|le|leq|ge|geq|ne|neq|pm|approx|alpha|beta|gamma|delta|Delta|angle|triangle|perp|parallel|text|left|right|dots|ldots|infty)\b/;

function replaceLatex(text: string): string {
  // 1) $$...$$, \(...\), \[...\]
  let out = text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_m, body: string) => ` ${convertLatexBody(body)} `)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_m, body: string) => ` ${convertLatexBody(body)} `)
    .replace(/\\\[([\s\S]+?)\\\]/g, (_m, body: string) => ` ${convertLatexBody(body)} `);

  // 2) Tek dolarlı $...$ (aynı satırda, boş olmayan; para birimi "$100" tek $ olduğundan eşleşmez)
  out = out.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_m, body: string) => ` ${convertLatexBody(body)} `);

  // 3) Delimiter'sız kalmış çıplak LaTeX komutları (ör. başlıkta "0,\bar{8} Çevirimi")
  if (LATEX_COMMAND_HINT_RE.test(out)) {
    out = convertLatexBody(out);
  }
  return out;
}

// ─── 2. Romen Rakamları (1..39) ──────────────────────────────────────────────────────────
// Azure TTS (özellikle EmelNeural) "XIII. yüzyıl" gibi ifadeleri ve UPPER_WORD_RE'nin bozduğu
// "Xııı." gibi kelimeleri "3 yüzyıl" olarak yanlış okuyor. Romen rakamları UPPER_WORD_RE'den
// ÖNCE doğal Türkçe sıra/kardinal sayıya çevrilir.
const ROMAN_VALUES: Record<string, number> = { I: 1, V: 5, X: 10 };

function romanToInt(roman: string): number {
  if (!/^(?:X{0,3})(?:IX|IV|V?I{0,3})$/.test(roman) || !roman) return 0;
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const cur = ROMAN_VALUES[roman[i]] ?? 0;
    const next = ROMAN_VALUES[roman[i + 1]] ?? 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

const ORDINAL_ONES = ['', 'birinci', 'ikinci', 'üçüncü', 'dördüncü', 'beşinci', 'altıncı', 'yedinci', 'sekizinci', 'dokuzuncu'];
const ORDINAL_TENS = ['', 'onuncu', 'yirminci', 'otuzuncu'];
const CARDINAL_TENS = ['', 'on', 'yirmi', 'otuz'];

function turkishOrdinal(n: number): string {
  if (n < 1 || n > 39) return String(n);
  const t = Math.floor(n / 10);
  const o = n % 10;
  if (o === 0) return ORDINAL_TENS[t];
  return t === 0 ? ORDINAL_ONES[o] : `${CARDINAL_TENS[t]} ${ORDINAL_ONES[o]}`;
}

function turkishCardinalSmall(n: number): string {
  if (n < 1 || n > 39) return String(n);
  return turkishNumberWords(String(n));
}

const ROMAN_TOKEN = '(?:X{1,3}(?:IX|IV|V?I{0,3})|IX|IV|VI{0,3}|I{1,3})';
// Aralık Romen rakamları: "XI-XIII. yüzyıllar" → "on birinci ile on üçüncü yüzyıllar"
const ROMAN_RANGE_ORDINAL_RE = new RegExp(`(?<![\\p{L}\\p{N}])(${ROMAN_TOKEN})\\s*[-–—]\\s*(${ROMAN_TOKEN})\\.(?=\\s|$|[),;:])`, 'gu');
// Çok harfli noktalı Romen rakamları ("II.", "III.", "IV.", "XIII.", "XIX."…) — her zaman sıra sayısı.
const ROMAN_MULTI_ORDINAL_RE = /(?<![\p{L}\p{N}])(X{1,3}(?:IX|IV|V?I{1,3})|X{2,3}|IX|IV|VI{1,3}|I{2,3})\.(?=\s|$|[),;:])/gu;
// Tek harfli noktalı Romen rakamları ("I.", "V.", "X.") — ardından boşluk + harf/kelime geliyorsa sıra sayısı
// ("I. Haçlı", "I. Dünya", "I. Isı", "V. yüzyıl", "X. yüzyıl").
const ROMAN_SINGLE_ORDINAL_RE = /(?<![\p{L}\p{N}])([IVX])\.(?=\s+[\p{L}])/gu;
// Çoktan seçmeli öncül listeleri: "Yalnız I", "I ve II", "I, II ve III", "II ve III"
const ROMAN_YALNIZ_RE = new RegExp(`\\b(Yalnız|yalnız)\\s+(${ROMAN_TOKEN})(?![\\p{L}\\p{N}.])`, 'gu');
const ROMAN_LIST_RE = new RegExp(`(?<![\\p{L}\\p{N}])(${ROMAN_TOKEN})(?:\\s*,\\s*(${ROMAN_TOKEN}))*(?:\\s+ve\\s+(${ROMAN_TOKEN}))(?![\\p{L}\\p{N}.])`, 'gu');

// Parantez içi Romen rakamları: "(I)", "(II)", "(III)", "(IV)"… (Türkçe/paragraf sorularında numaralanmış
// sözcük ve cümleler). PAREN_ACRONYM_RE'den önce ele alınır ki "(II)", "(III)", "(IV)" kısaltma sanılıp
// silinmesin, "(I)" da Azure TTS tarafından "ı" harfi gibi okunmasın.
// Tek harfli "(I)", "(V)", "(X)" yalnız metinde çok harfli bir Romen rakamı da varsa sayıya çevrilir;
// böylece "İyot (I)", "Gerilim (V)" gibi fen/kimya sembolleri bozulmaz.
const ROMAN_PAREN_RE = new RegExp(`\\s*\\(\\s*(${ROMAN_TOKEN})\\s*\\)`, 'g');
const MULTI_ROMAN_PAREN_RE = /\(\s*(?:X{1,3}(?:IX|IV|V?I{1,3})|X{2,3}|IX|IV|VI{1,3}|I{2,3})\s*\)/;

function replaceRomanNumerals(text: string): string {
  let out = text
    .replace(ROMAN_RANGE_ORDINAL_RE, (full, a: string, b: string) => {
      const na = romanToInt(a);
      const nb = romanToInt(b);
      if (!na || !nb) return full;
      return `${turkishOrdinal(na)} ile ${turkishOrdinal(nb)}`;
    })
    .replace(ROMAN_MULTI_ORDINAL_RE, (full, r: string) => {
      const n = romanToInt(r);
      return n ? turkishOrdinal(n) : full;
    })
    .replace(ROMAN_SINGLE_ORDINAL_RE, (full, r: string) => {
      const n = romanToInt(r);
      return n ? turkishOrdinal(n) : full;
    })
    .replace(ROMAN_YALNIZ_RE, (full, yalnız: string, r: string) => {
      const n = romanToInt(r);
      return n ? `${yalnız} ${turkishCardinalSmall(n)}` : full;
    })
    .replace(ROMAN_LIST_RE, (full) => {
      // "X ve Y ekseni" gibi matematik değişkenlerine dokunma: en az bir token I/II/III/IV/V/VI... olmalı ve
      // X tek başına yalnız diğer Romen rakamlarıyla (örn. IX ve X) eşleşmeli.
      const tokens = full.match(new RegExp(ROMAN_TOKEN, 'g')) ?? [];
      if (tokens.length < 2) return full;
      if (tokens.every((t) => t === 'X' || t === 'V')) return full;
      return full.replace(new RegExp(`(?<![\\p{L}\\p{N}])(${ROMAN_TOKEN})(?![\\p{L}\\p{N}])`, 'gu'), (m) => {
        const n = romanToInt(m);
        return n ? turkishCardinalSmall(n) : m;
      });
    });

  if (ROMAN_PAREN_RE.test(out)) {
    ROMAN_PAREN_RE.lastIndex = 0;
    const hasSeries = MULTI_ROMAN_PAREN_RE.test(out);
    out = out.replace(ROMAN_PAREN_RE, (full, roman: string) => {
      if (roman.length === 1 && !hasSeries) return full;
      const n = romanToInt(roman);
      return n ? `, ${turkishCardinalSmall(n)},` : full;
    });
  }
  return out;
}

// ─── 3. Ölçü Birimleri & Kimya Formülleri ────────────────────────────────────────────────
// Birim/bölme ve üslü birimler POWER_RE ve WORD_SLASH_RE'den ÖNCE ele alınır (aksi halde
// "cm²" → "cm kare", "metre/saniye" → "metre ya da saniye" olur).
const UNIT_SLASH_RULES: [RegExp, string][] = [
  [/\bmetre\/saniye\s*\(\s*m\/s\s*\)/giu, 'metre bölü saniye'],
  [/\bkilometre\/saat\s*\(\s*km\/sa?\s*\)/giu, 'kilometre bölü saat'],
  [/\bkilometre\/saat\s*\(\s*km\/h\s*\)/giu, 'kilometre bölü saat'],
  [/\bmetre\/saniye\b/giu, 'metre bölü saniye'],
  [/\bkilometre\/saat\b/giu, 'kilometre bölü saat'],
  [/(?<![\p{L}\p{N}])m\/s(?:²|\^2)(?![\p{L}\p{N}])/gu, 'metre bölü saniyekare'],
  [/(?<![\p{L}\p{N}])m\/s(?![\p{L}\p{N}])/gu, 'metre bölü saniye'],
  [/(?<![\p{L}\p{N}])km\/(?:h|sa)(?![\p{L}\p{N}])/gu, 'kilometre bölü saat'],
  [/(?<![\p{L}\p{N}])km\/s(?![\p{L}\p{N}])/gu, 'kilometre bölü saniye'],
  [/(?<![\p{L}\p{N}])g\/cm(?:³|\^3)(?![\p{L}\p{N}])/gu, 'gram bölü santimetreküp'],
  [/(?<![\p{L}\p{N}])kg\/m(?:³|\^3)(?![\p{L}\p{N}])/gu, 'kilogram bölü metreküp'],
  [/(?<![\p{L}\p{N}])N\/m(?:²|\^2)(?![\p{L}\p{N}])/gu, 'nivtın bölü metrekare'],
  // Sıcaklık ve açı derecesi
  [/°\s*C(?![\p{L}])/gu, ' santigrat derece'],
  [/°\s*F(?![\p{L}])/gu, ' fahrenhayt derece'],
  [/(?<=\d)\s*°(?![\p{L}])/gu, ' derece'],
  // Alan ve hacim birimleri (üslü — POWER_RE'den önce!)
  [/(?<![\p{L}])km(?:²|\^2)(?![\p{L}\p{N}])/gu, 'kilometrekare'],
  [/(?<![\p{L}])km(?:³|\^3)(?![\p{L}\p{N}])/gu, 'kilometreküp'],
  [/(?<![\p{L}])cm(?:²|\^2)(?![\p{L}\p{N}])/gu, 'santimetrekare'],
  [/(?<![\p{L}])cm(?:³|\^3)(?![\p{L}\p{N}])/gu, 'santimetreküp'],
  [/(?<![\p{L}])mm(?:²|\^2)(?![\p{L}\p{N}])/gu, 'milimetrekare'],
  [/(?<![\p{L}])mm(?:³|\^3)(?![\p{L}\p{N}])/gu, 'milimetreküp'],
  [/(?<![\p{L}])dm(?:²|\^2)(?![\p{L}\p{N}])/gu, 'desimetrekare'],
  [/(?<![\p{L}])dm(?:³|\^3)(?![\p{L}\p{N}])/gu, 'desimetreküp'],
  [/(?<![\p{L}])m(?:²|\^2)(?![\p{L}\p{N}])/gu, 'metrekare'],
  [/(?<![\p{L}])m(?:³|\^3)(?![\p{L}\p{N}])/gu, 'metreküp'],
  // Ölçü birimleri (sayı ardından gelen kısa birimler)
  [/(?<=\d\.?\s+)sn(?![\p{L}])/gu, 'saniye'],
  [/(?<=\d\.?\s+)dk\.?(?![\p{L}])/gu, 'dakika'],
  [/(?<=\d\s+)mL(?![\p{L}])/gu, 'mililitre'],
  [/(?<=\d\s+)ml(?![\p{L}])/gu, 'mililitre'],
  [/(?<=\d\s+)cL(?![\p{L}])/gu, 'santilitre'],
  [/(?<=\d\s+)dL(?![\p{L}])/gu, 'desilitre'],
  [/(?<=\d\s+)lt(?![\p{L}])/giu, 'litre'],
  [/(?<=\d\s+)L(?![\p{L}])/gu, 'litre'],
  [/(?<=\d\s+)cm(?![\p{L}])/gu, 'santimetre'],
  [/(?<=\d\s+)mm(?![\p{L}])/gu, 'milimetre'],
  [/(?<=\d\s+)dm(?![\p{L}])/gu, 'desimetre'],
  [/(?<=\d\s+)km(?![\p{L}])/gu, 'kilometre'],
  [/(?<=\d\s+)nm(?![\p{L}])/gu, 'nanometre'],
  [/(?<=\d\s+)µm(?![\p{L}])/gu, 'mikrometre'],
  [/(?<=\d\s+)m(?![\p{L}])/gu, 'metre'],
  [/(?<=\d\s+)kg(?![\p{L}])/gu, 'kilogram'],
  [/(?<=\d\s+)mg(?![\p{L}])/gu, 'miligram'],
  [/(?<=\d\s+)gr(?![\p{L}])/gu, 'gram'],
  [/(?<=\d\s+)g(?![\p{L}])/gu, 'gram'],
  [/(?<=\d\s*)N(?![\p{L}\p{N}])/gu, ' nivtın'],
  [/(?<=\d\s+)kJ(?![\p{L}])/gu, 'kilojul'],
  [/(?<=\d\s+)J(?![\p{L}])/gu, 'jul'],
  [/(?<=\d\s+)kWh(?![\p{L}])/gu, 'kilovatsaat'],
  [/(?<=\d\s+)kW(?![\p{L}])/gu, 'kilovat'],
  [/(?<=\d\s+)W(?![\p{L}])/gu, 'vat'],
  [/(?<=\d\s+)GHz(?![\p{L}])/gu, 'gigahertz'],
  [/(?<=\d\s+)MHz(?![\p{L}])/gu, 'megahertz'],
  [/(?<=\d\s+)kHz(?![\p{L}])/gu, 'kilohertz'],
  [/(?<=\d\s+)Hz(?![\p{L}])/gu, 'hertz'],
  [/(?<=\d\s+)Pa(?![\p{L}])/gu, 'paskal'],
  [/(?<=\d\s+)dB(?![\p{L}])/gu, 'desibel'],
  [/(?<=\d\s+)kcal(?![\p{L}])/gu, 'kilokalori'],
  [/(?<=\d\s+)cal(?![\p{L}])/gu, 'kalori'],
  [/(?<=\d\s+)mA(?![\p{L}])/gu, 'miliamper'],
  [/(?<=\d\s+)mV(?![\p{L}])/gu, 'milivolt'],
  [/(?<=\d\s+)Gbps(?![\p{L}])/gu, 'gigabit bölü saniye'],
  [/(?<=\d\s+)Mbps(?![\p{L}])/gu, 'megabit bölü saniye'],
  [/(?<=\d\s+)TB(?![\p{L}])/gu, 'terabayt'],
  [/(?<=\d\s+)GB(?![\p{L}])/gu, 'gigabayt'],
  [/(?<=\d\s+)MB(?![\p{L}])/gu, 'megabayt'],
  [/(?<=\d\s+)KB(?![\p{L}])/gu, 'kilobayt'],
  // Tek başına geçen hacim/sıvı birimleri (cL, dL, mL)
  [/(?<![\p{L}\p{N}])mL(?![\p{L}\p{N}])/gu, 'mililitre'],
  [/(?<![\p{L}\p{N}])cL(?![\p{L}\p{N}])/gu, 'santilitre'],
  [/(?<![\p{L}\p{N}])dL(?![\p{L}\p{N}])/gu, 'desilitre'],
];

// Kimya ve biyoloji formülleri (Fen Bilimleri / Kimya / Biyoloji)
const CHEM_RULES: [RegExp, string][] = [
  [/(?<![\p{L}\p{N}])C[6₆]H(?:12|₁₂)O[6₆](?![\p{L}\p{N}])/gu, 'ce altı haş on iki o altı'],
  [/(?<![\p{L}\p{N}])H[2₂]SO[4₄](?![\p{L}\p{N}])/gu, 'haş iki se o dört'],
  [/(?<![\p{L}\p{N}])HNO[3₃](?![\p{L}\p{N}])/gu, 'haş ne o üç'],
  [/(?<![\p{L}\p{N}])CaCO[3₃](?![\p{L}\p{N}])/gu, 'ca ce o üç'],
  [/(?<![\p{L}\p{N}])H[2₂]O[2₂](?![\p{L}\p{N}])/gu, 'haş iki o iki'],
  [/(?<![\p{L}\p{N}])H[2₂]O(?![\p{L}\p{N}])/gu, 'haş iki o'],
  [/(?<![\p{L}\p{N}])CO[2₂](?![\p{L}\p{N}])/gu, 'ce o iki'],
  [/(?<![\p{L}\p{N}])SO[2₂](?![\p{L}\p{N}])/gu, 'se o iki'],
  [/(?<![\p{L}\p{N}])NO[2₂](?![\p{L}\p{N}])/gu, 'ne o iki'],
  [/(?<![\p{L}\p{N}])NH[3₃](?![\p{L}\p{N}])/gu, 'ne haş üç'],
  [/(?<![\p{L}\p{N}])CH[4₄](?![\p{L}\p{N}])/gu, 'ce haş dört'],
  [/(?<![\p{L}\p{N}])O[2₂](?![\p{L}\p{N}])/gu, 'o iki'],
  [/(?<![\p{L}\p{N}])O[3₃](?![\p{L}\p{N}])/gu, 'o üç'],
  [/(?<![\p{L}\p{N}])N[2₂](?![\p{L}\p{N}])/gu, 'ne iki'],
  [/(?<![\p{L}\p{N}])H[2₂](?![\p{L}\p{N}])/gu, 'haş iki'],
  [/(?<![\p{L}\p{N}])HCl(?![\p{L}\p{N}])/gu, 'haş ce le'],
  [/(?<![\p{L}\p{N}])NaCl(?![\p{L}\p{N}])/gu, 'na ce le'],
  [/(?<![\p{L}\p{N}])NaOH(?![\p{L}\p{N}])/gu, 'na o haş'],
  [/(?<![\p{L}\p{N}])mRNA(?![\p{L}\p{N}])/gu, 'me R N A'],
  [/(?<![\p{L}\p{N}])tRNA(?![\p{L}\p{N}])/gu, 'te R N A'],
  [/(?<![\p{L}\p{N}])rRNA(?![\p{L}\p{N}])/gu, 're R N A'],
];

// ─── 4. Din Dersi, Tarih ve Genel Türkçe Kısaltmalar ────────────────────────────────────
// Azure TTS kısaltmaları harfleyerek veya kesik okuyor.
const ABBREV_RULES: [RegExp, string][] = [
  [/(?<![\p{L}])Hz\.(?=\s|$)/gu, 'Hazreti'],
  [/(?<![\p{L}])Prof\.(?=\s|$)/gu, 'Profesör'],
  [/(?<![\p{L}])Doç\.(?=\s|$)/gu, 'Doçent'],
  [/(?<![\p{L}])Dr\.(?=\s|$)/gu, 'Doktor'],
  [/(?<![\p{L}])Av\.(?=\s|$)/gu, 'Avukat'],
  [/(?<![\p{L}])T\.C\.(?=\s|$|[),;:])/gu, 'Türkiye Cumhuriyeti'],
  [/\(\s*s\.?\s*a\.?\s*[vs]\.?\s*\)/giu, 'sallallahu aleyhi ve sellem'],
  [/(?<![\p{L}])s\.a\.[vs]\.(?=\s|$|[),;:])/giu, 'sallallahu aleyhi ve sellem'],
  [/\(\s*a\.?\s*s\.?\s*\)/giu, 'aleyhisselam'],
  [/(?<![\p{L}])a\.s\.(?=\s|$|[),;:])/giu, 'aleyhisselam'],
  [/\(\s*r\.?\s*anhüm\.?\s*\)/giu, 'radıyallahu anhüm'],
  [/\(\s*r\.?\s*anha\.?\s*\)/giu, 'radıyallahu anha'],
  [/\(\s*r\.?\s*(?:a|anh)\.?\s*\)/giu, 'radıyallahu anh'],
  [/\(\s*c\.?\s*c\.?\s*\)/giu, 'celle celalühü'],
  [/(?<![\p{L}])c\.c\.(?=\s|$|[),;:])/giu, 'celle celalühü'],
  [/\(\s*k\.?\s*s\.?\s*\)/giu, 'kuddise sirruhu'],
  [/(?<![\p{L}])v\.?b\.(?=\s|$|[),;:])/giu, 've benzeri'],
  [/(?<![\p{L}])v\.?d\.(?=\s|$|[),;:])/giu, 've diğerleri'],
  [/(?<![\p{L}])v\.?s\.(?=\s|$|[),;:])/giu, 'vesaire'],
  [/(?<![\p{L}])örn\.(?=\s|$)/giu, 'örneğin'],
  [/(?<![\p{L}])bkz\.(?=\s|$)/giu, 'bakınız'],
  [/(?<![\p{L}])krş\.(?=\s|$)/giu, 'karşılaştırınız'],
  [/(?<![\p{L}])y\.?y\.?(?='?(?:da|de|dan|den|ın|in|a|e)\b)/giu, 'yüzyıl'],
  [/(?<![\p{L}])y\.?y\.(?=\s|$|[),;:])/giu, 'yüzyıl'],
  [/(?<![\p{L}])M\.?Ö\.?(?=\s+(?:\d|birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|on|yirmi))/gu, 'milattan önce'],
  [/(?<![\p{L}])M\.?S\.?(?=\s+(?:\d|birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|on|yirmi))/gu, 'milattan sonra'],
];

// ─── 5. Yabancı Marka, Bilim İnsanı, Teknoloji ve Bilişim Terimleri ──────────────────────
// Azure Türkçe sesi İngilizce/Latince/karma adları bozuk okuyor.
const PRONUNCIATION_RULES: [RegExp, string | ((...args: string[]) => string)][] = [
  // Bilim insanları & Coğrafya/Fen terimleri
  [/\bJames\s+Webb\b/g, 'Ceyms Veb'],
  [/\bWebb\b/g, 'Veb'],
  [/\bNewton\b/gi, 'Nivtın'],
  [/\bGreenwich\b/gi, 'Griniç'],
  [/\bLeeuwenhoek\b/gi, 'Lövenhuk'],
  [/\bSchwann\b/gi, 'Şvan'],
  [/\bVirchow\b/gi, 'Virkov'],
  [/\bWatson\b/gi, 'Vatsın'],
  [/\bDarwin\b/gi, 'Darvin'],
  [/\bPasteur\b/gi, 'Pastör'],
  [/\bEinstein\b/gi, 'Aynştayn'],
  [/\bMaxwell\b/gi, 'Maksvel'],
  [/\bWilhelm\b/g, 'Vilhelm'],
  [/\bWilliam\b/g, 'Vilyım'],
  [/\bEdwin\b/g, 'Edvin'],
  [/\bEdward\b/g, 'Edvırd'],
  [/\bAlexander\b/g, 'Aleksandır'],
  [/\bWilmut\b/g, 'Vilmut'],
  [/\bFahrenheit\b/gi, 'Fahrenhayt'],
  [/\bCelsius\b/gi, 'Selsiyus'],
  // Teknoloji, bilişim ve markalar
  [/\bDuckDuckGo\b/gi, 'Dak Dak Go'],
  [/\bGarageBand\b/gi, 'Garaj Bend'],
  [/\bMicrosoft\b/gi, 'Maykrosoft'],
  [/\bLibreOffice\b/gi, 'LibreOfis'],
  [/\bCalc\b/g, 'Kalk'],
  [/\bmacOS\b/g, 'Mek O Es'],
  [/\biOS\b/g, 'Ay O Es'],
  [/\bWindows\b/gi, 'Vindovs'],
  [/\bLinux\b/gi, 'Linuks'],
  [/\bFreeware\b/gi, 'Friveyr'],
  [/\bShareware\b/gi, 'Şeyrveyr'],
  [/\bMalware\b/gi, 'Melveyr'],
  [/\bRansomware\b/gi, 'Rensımveyr'],
  [/\bSpyware\b/gi, 'Spayveyr'],
  [/\bAdware\b/gi, 'Edveyr'],
  [/\bSoftware\b/gi, 'Softveyr'],
  [/\bHardware\b/gi, 'Hardveyr'],
  [/\bFirmware\b/gi, 'Förmveyr'],
  [/\bPlay\s+Store\b/gi, 'Pley Stor'],
  [/\bApp\s+Store\b/gi, 'Ep Stor'],
  [/\bStore\b/gi, 'Stor'],
  [/\bCrack'?li\b/gi, 'Kırekli'],
  [/\bCrack'?in\b/gi, 'Kırekin'],
  [/\bCrack'?i\b/gi, 'Kıreki'],
  [/\bCrack\b/gi, 'Kırek'],
  [/\bPhishing\b/gi, 'Fişing'],
  [/\bFirewall\b/gi, 'Fayırvol'],
  [/\bOpen\s+Source\b/gi, 'Opın Sors'],
  [/\bYandex\b/gi, 'Yandeks'],
  [/\bGoogle\b/gi, 'Gugıl'],
  [/\bYouTube\b/gi, 'Yutub'],
  [/\bWhatsApp\b/gi, 'Vatsap'],
  [/\bPowerPoint\b/gi, 'Pavırpoynt'],
  [/\bExcel\b/gi, 'Eksel'],
  [/\bWord\b/g, 'Vörd'],
  [/\bWriter\b/g, 'Raytır'],
  [/\bAudacity\b/gi, 'Odasiti'],
  [/\bChrome\b/gi, 'Krom'],
  [/\bFirefox\b/gi, 'Fayırfoks'],
  // Edge: tr-TR-EmelNeural kendi sözlüğüyle doğal /edʒ/ okur ('Ec' harf harf, 'Eç' fazla sert çıkar).
  [/\bScratch\b/gi, 'Sıkreç'],
  [/\bPython\b/gi, 'Paytın'],
  [/\bWi-?Fi\b/gi, 'Vay Fay'],
  [/\bBluetooth\b/gi, 'Blutut'],
  [/\bWeb\s*2\.0\b/gi, 'Veb iki sıfır'],
  [/\bWeb\b/gi, 'Veb'],
  [/\bwww\b/gi, 've ve ve'],
  [/\bCOVID\b/gi, 'Kovid'],
  [/\bSWOT\b/g, 'Svot'],
  [/\bfiletype:/gi, 'fayl tayp iki nokta'],
  [/\bfiletype\b/gi, 'fayl tayp'],
  [/\bintitle:/gi, 'in taytıl iki nokta'],
  [/\bintitle\b/gi, 'in taytıl'],
  [/\bsite:/gi, 'site iki nokta'],
  [/(?<![\p{L}\p{N}])\.pdf(?![\p{L}\p{N}])/giu, 'nokta pe de fe'],
  [/(?<![\p{L}\p{N}])\.docx(?![\p{L}\p{N}])/giu, 'nokta dok iks'],
  [/(?<![\p{L}\p{N}])\.doc(?![\p{L}\p{N}])/giu, 'nokta dok'],
  [/(?<![\p{L}\p{N}])\.pptx(?![\p{L}\p{N}])/giu, 'nokta pe pe te iks'],
  [/(?<![\p{L}\p{N}])\.xlsx(?![\p{L}\p{N}])/giu, 'nokta iks el es iks'],
  [/(?<![\p{L}\p{N}])\.exe(?![\p{L}\p{N}])/giu, 'nokta egze'],
  [/(?<![\p{L}\p{N}])docx(?![\p{L}\p{N}])/giu, 'dok iks'],
  [/(?<![\p{L}\p{N}])pptx(?![\p{L}\p{N}])/giu, 'pe pe te iks'],
  [/(?<![\p{L}\p{N}])JPEG(?![\p{L}\p{N}])/giu, 'jeypeg'],
  [/(?<![\p{L}\p{N}])JPG(?![\p{L}\p{N}])/gu, 'jeypeg'],
  [/(?<![\p{L}\p{N}])WAV(?![\p{L}\p{N}])/gu, 'vav'],
  [/(?<![\p{L}\p{N}])OGG(?![\p{L}\p{N}])/gu, 'og'],
  [/(?<![\p{L}\p{N}])MP3(?![\p{L}\p{N}])/giu, 'em pe üç'],
  [/(?<![\p{L}\p{N}])MP4(?![\p{L}\p{N}])/giu, 'em pe dört'],
  [/(?<![\p{L}\p{N}])CD(?=-?ROM|'(?:ye|de|den|ler|nin|si|yi|i)|\s+(?:sürücü|çalar|okuyucu|disk|yazıcı|ve\s+DVD|veya\s+DVD))/gu, 'si di'],
  [/(?<![\p{L}\p{N}])QR(?![\p{L}\p{N}])/gu, 'kü ar'],
  [/(?<![\p{L}\p{N}])SUM(?![\p{L}\p{N}])/gu, 'sam'],
  [/(?<![\p{L}\p{N}])MEB(?![\p{L}\p{N}])/gu, 'Meb'],
  [/(?<![\p{L}\p{N}])EBA(?![\p{L}\p{N}])/gu, 'Eba'],
  [/(?<![\p{L}\p{N}])MAK(?![\p{L}\p{N}])/gu, 'Mak'],
  [/(?<![\p{L}\p{N}])MİN(?![\p{L}\p{N}])/gu, 'Min'],
  // "x1000" gibi çarpma ön eki
  [/(?<![\p{L}\p{N}])[x×](\d+)(?![\p{L}\p{N}])/gu, (_m: string, d: string) => `çarpı ${turkishNumberWords(d)}`],
];

// "sütun/çubuk" → "sütun ya da çubuk" (sayı/hücre bölmeleri ve birimler önceden ele alınıyor).
const WORD_SLASH_RE = /([a-zçğıöşü]{2,})\/([a-zçğıöşü]{2,})/giu;
// "Ön-Arka", "Sağ-Sol" → "Ön Arka", "Sağ Sol" (e-posta, CD-ROM ve tek harfli A-B ifadeleri etkilenmez).
const WORD_HYPHEN_RE = /([a-zçğıöşüİI]{2,})\s*[-–—]\s*(?=[a-zçğıöşüİI]{2,})/giu;
// Türkçe dil bilgisi ek gösterimleri: "-da/-de" → "da ya da de", "-mak" → "mak", "sev-" → "sev".
// Negatif sayılar (-26) ve bileşik kelimeler (e-posta) etkilenmez.
const SUFFIX_PAIR_RE = /(?<![\p{L}\p{N}])-([a-zçğıöşü]{1,5})-?\s*\/\s*-([a-zçğıöşü]{1,5})-?(?![\p{L}\p{N}])/giu;
const LEADING_SUFFIX_RE = /(?<![\p{L}\p{N}])-([a-zçğıöşü]{1,5})(?![\p{L}\p{N}-])/giu;
const TRAILING_ROOT_HYPHEN_RE = /(?<![\p{L}\p{N}])([a-zçğıöşü]{2,})-(?![\p{L}\p{N}])/giu;
// Metin içi semboller: "&" → "ve", "→" ve "|" → doğal duraklama (virgül).
const AMPERSAND_RE = /(\s)&(\s)/g;
const ARROW_OR_PIPE_RE = /\s*[→|]\s*/g;
// Boşluklu toplama ve çarpma ("2 000 000 + 100 000", "2 * a^2", "a * b * c").
const SPACED_PLUS_RE = /(?<=\S)\s+\+\s+(?=\S)/g;
const SPACED_TIMES_RE = /(?<=\S)\s+\*\s+(?=\S)/g;
// Noktasız 5+ basamaklı büyük sayılar (ör. 44100, 345345345; 4 basamaklı yıllara dokunmaz).
const PLAIN_BIG_NUMBER_RE = /(?<![\p{L}\p{N}.,])\d{5,}(?![\p{N}.,])/gu;

// Sayı ve matematik okunuşu:
const PERCENT_PREFIX_RE = /(?<![\p{L}\p{N}])%(\d+(?:,\d+)?)/gu;
const PERCENT_SUFFIX_RE = /(\d+(?:,\d+)?)%(?![\p{L}\p{N}])/gu;
const GROUPED_NUMBER_RE = /(?<![\p{L}\p{N}.,])(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d{1,3}(?:\.\d{3})+)(?![\p{N}]|[.,]\d)/gu;
const DECIMAL_RE = /(?<![\p{N}.,])(\d+),(\d+)(?![\p{N}])/gu;
const SUPERSCRIPT_DIGITS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const POWER_RE = /([\p{L}\p{N})])(?:\^\(?(-?\d+)\)?|([⁰¹²³⁴⁵⁶⁷⁸⁹]+))/gu;
const NEGATIVE_RE = /(^|[\s(\[])[-−](?=\d)/gu;
const LONE_EQUALS_RE = /(^|\s)=(?=\s|$)/g;
const SINGLE_MINUS_RE = /(?<![\p{L}\p{N}])(\p{L})\s?[-−]\s?([\p{L}\p{N}])(?![\p{L}\p{N}])/gu;
const SINGLE_PLUS_RE = /(?<![\p{L}\p{N}])([\p{L}\p{N}])\s?\+\s?([\p{L}\p{N}])(?![\p{L}\p{N}])/gu;

const UNICODE_MATH_RULES: [RegExp, string][] = [
  [/\s*÷\s*/g, ' bölü '],
  [/(?<=\S)\s*×\s*(?=\S)/g, ' çarpı '],
  [/\s*≤\s*/g, ' küçük eşittir '],
  [/\s*≥\s*/g, ' büyük eşittir '],
  [/\s*≠\s*/g, ' eşit değildir '],
  [/\s*≈\s*/g, ' yaklaşık '],
  [/\s*±\s*/g, ' artı eksi '],
  [/√\s*(\d+|[\p{L}])/gu, 'karekök $1'],
  [/√/g, 'karekök '],
  [/∞/g, 'sonsuz'],
  [/π/g, 'pi'],
  [/\s*⊥\s*/g, ' diktir '],
  [/\s*∥\s*/g, ' paraleldir '],
  [/∠\s*/g, 'açı '],
  [/Ω/g, 'ohm'],
];

function speakPower(_m: string, base: string, caret?: string, sup?: string): string {
  const exp = caret ?? [...(sup ?? '')].map((c) => SUPERSCRIPT_DIGITS[c] ?? '').join('');
  if (exp === '2') return `${base} kare`;
  if (exp === '3') return `${base} küp`;
  return `${base} üssü ${exp.startsWith('-') ? `eksi ${exp.slice(1)}` : exp}`;
}

// Kısaltmalar:
// - Okunabilen büyük harfli adlar (en az 4 harf, 2+ ünlü: TÜRKSAT, GÖKTÜRK, TÜBİTAK, TEKNOFEST,
//   NASA) kelime gibi yazılır → TTS harf harf/yabancı vurguyla okumaz. Ünsüz yığını (HTML, GPS),
//   kısa kısaltmalar (DNA, MAK) ve Romen rakamları (XIII, VIII) olduğu gibi bırakılır.
// - Rakam+harf ("3A", "4B") Türkçe harf adıyla ayrılır ("3 A", "4 Be") — "B" İngilizce okunmasın.
// - Az önce söylenen adın parantez içi kısaltması ("Türkiye Uzay Ajansı (TUA)") okunmaz.
const UPPER = 'A-ZÇĞİÖŞÜ';
const PAREN_ACRONYM_RE = new RegExp(`\\s*\\([${UPPER}]{2,7}\\)`, 'gu');
const DIGIT_LETTER_RE = new RegExp(`(?<![\\p{L}\\p{N}])(\\d+)([${UPPER}])(?![\\p{L}\\p{N}])`, 'gu');
const UPPER_WORD_RE = new RegExp(`(?<![\\p{L}\\p{N}])([${UPPER}]{4,})(?![\\p{L}\\p{N}])`, 'gu');
const TR_LETTER_NAMES: Record<string, string> = {
  A: 'A', B: 'Be', C: 'Ce', Ç: 'Çe', D: 'De', E: 'E', F: 'Fe', G: 'Ge', Ğ: 'Yumuşak Ge', H: 'He', I: 'I', İ: 'İ',
  J: 'Je', K: 'Ke', L: 'Le', M: 'Me', N: 'Ne', O: 'O', Ö: 'Ö', P: 'Pe', R: 'Re', S: 'Se', Ş: 'Şe', T: 'Te',
  U: 'U', Ü: 'Ü', V: 'Ve', Y: 'Ye', Z: 'Ze',
};

function speakUpperWord(word: string): string {
  // Savunma derinliği: Romen rakamı desenine uyan kelimeler asla küçük harfe çevrilmez (XIII → Xııı hatası).
  if (/^[IVXLCDM]+$/.test(word)) return word;
  const vowels = word.match(/[AEIİOÖUÜ]/g)?.length ?? 0;
  return vowels >= 2 ? word[0] + word.slice(1).toLocaleLowerCase('tr') : word;
}

// Şapkalı harfleri düzleştir — Azure Türkçe sesi "mekâna", "Kâbe", "millî" gibi kelimeleri yanlış okuyor.
const FLAT_CIRCUMFLEX: Record<string, string> = { â: 'a', Â: 'A', î: 'i', Î: 'İ', û: 'u', Û: 'U', ķ: 'k' };

// Parantezler virgülle ayrılır ("eşittir TOPLA, parantez aç, A1 … A5, parantez kapat,") —
// virgülsüz okunuşta Elif HD formülün ortasında takılıyordu (2026-10-02 dinleme testi).
function spellFormula(formula: string): string {
  const out: string[] = [];
  let buf = '';
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  for (const ch of formula) {
    const word = SYMBOL_WORDS[ch];
    if (!word) { buf += ch; continue; }
    flush();
    out.push(ch === '(' || ch === ')' ? `, ${word},` : word);
  }
  flush();
  return out.join(' ').replace(/\s+,/g, ',').replace(/,(\s*,)+/g, ',').replace(/^,\s*/, '');
}

export function toSpeech(display: string): string {
  let out = replaceLatex(display)
    .replace(SYMBOL_IN_PARENS_RE, '')
    .replace(FORMULA_RE, (_m, pre: string, formula: string, punct: string) => `${pre}${spellFormula(formula)}${punct}`)
    .replace(RANGE_RE, '$1 iki nokta üst üste $2');

  out = replaceRomanNumerals(out);

  for (const [re, rep] of ABBREV_RULES) out = out.replace(re, rep);
  for (const [re, rep] of CHEM_RULES) out = out.replace(re, rep);
  for (const [re, rep] of UNIT_SLASH_RULES) out = out.replace(re, rep);
  for (const [re, rep] of PRONUNCIATION_RULES) {
    out = typeof rep === 'string' ? out.replace(re, rep) : out.replace(re, rep);
  }
  for (const [re, rep] of UNICODE_MATH_RULES) out = out.replace(re, rep);

  out = out
    .replace(PERCENT_PREFIX_RE, 'yüzde $1')
    .replace(PERCENT_SUFFIX_RE, 'yüzde $1')
    .replace(GROUPED_NUMBER_RE, (m: string) => turkishNumberWords(m.replace(/[ \u00a0\u202f.]/g, '')))
    .replace(PLAIN_BIG_NUMBER_RE, (m: string) => turkishNumberWords(m))
    // "bin iki yüz'dür" → "bin iki yüzdür" (sayı yazıya dönünce kesme işareti doğal akışı bozmasın).
    .replace(/([\p{L}]+)'([\p{L}]+)/gu, (m: string, word: string, suf: string) =>
      /^(?:sıfır|bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|yirmi|otuz|kırk|elli|altmış|yetmiş|seksen|doksan|yüz|bin|milyon|milyar|trilyon)$/i.test(word)
        ? `${word}${suf}`
        : m,
    )
    .replace(DECIMAL_RE, '$1 virgül $2')
    .replace(POWER_RE, speakPower)
    .replace(NEGATIVE_RE, '$1eksi ')
    .replace(LONE_EQUALS_RE, '$1eşittir')
    .replace(SPACED_TIMES_RE, ' çarpı ')
    .replace(SPACED_PLUS_RE, ' artı ')
    .replace(SINGLE_MINUS_RE, '$1 eksi $2')
    .replace(SINGLE_PLUS_RE, '$1 artı $2')
    .replace(AMPERSAND_RE, '$1ve$2')
    .replace(ARROW_OR_PIPE_RE, ', ');

  return out
    .replace(SUFFIX_PAIR_RE, '$1 ya da $2')
    .replace(LEADING_SUFFIX_RE, '$1')
    .replace(TRAILING_ROOT_HYPHEN_RE, '$1')
    .replace(WORD_SLASH_RE, '$1 ya da $2')
    .replace(WORD_HYPHEN_RE, '$1 ')
    .replace(PAREN_ACRONYM_RE, '')
    .replace(DIGIT_LETTER_RE, (_m, num: string, letter: string) => `${num} ${TR_LETTER_NAMES[letter] ?? letter}`)
    .replace(UPPER_WORD_RE, (w: string) => speakUpperWord(w))
    .replace(/[âÂîÎûÛķ]/g, (c) => FLAT_CIRCUMFLEX[c])
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    // Formül veya parantez içi Romen rakamı çevirisinden kalan kenar virgüllerini temizle:
    // "kapat,." → "kapat.", ". , iki," → ". iki,", ", bir, Sabah" → "bir, Sabah"
    .replace(/([.!?:])\s*,\s*/g, '$1 ')
    .replace(/,\s*([.;:!?,])(?=\s|$)/g, '$1')
    .replace(/^,\s*/, '')
    .replace(/,\s*$/, '')
    .trim();
}
