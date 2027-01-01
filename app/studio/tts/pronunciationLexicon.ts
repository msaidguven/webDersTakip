/**
 * Tek merkezli telaffuz sözlüğü (SSML).
 *
 * Amaç: Sahnelerin ekran/altyazı metnini (`narrationScript`) değiştirmeden:
 * - Yerel Türkçe seslerde (Emel / Ahmet): yabancı kelimeleri `<sub alias="...">` ile Türkçe okunuşa çevirmek.
 * - Çok dilli seslerde (Ava / Andrew): aynı kelimeleri `<lang xml:lang="en-US">...</lang>` ile gerçek
 *   İngilizce telaffuzla okutmak.
 *
 * Yeni bir kelime takıldığında yalnızca bu dosyaya bir satır eklenir; tüm derslerde otomatik geçerli olur.
 */

export interface PronunciationEntry {
  /** Yerel Türkçe sesler (Emel / Ahmet) için okunuş karşılığı */
  trAlias: string;
  /** Çok dilli sesler (Ava / Andrew) için kaynak dil kodu (varsayılan: en-US) */
  lang?: string;
}

/**
 * Anahtarlar küçük harf yazılmalıdır. Eşleştirme büyük/küçük harf duyarsızdır.
 * Çok kelimeli ifadeler otomatik olarak tek kelimelerden önce eşleştirilir.
 */
export const FOREIGN_TERM_LEXICON: Record<string, PronunciationEntry> = {
  // Bilişim / Yazılım / Lisans Türleri
  'open source': { trAlias: 'opın sors', lang: 'en-US' },
  'public domain': { trAlias: 'pablik domeyn', lang: 'en-US' },
  'creative commons': { trAlias: 'kriyeytiv kamıns', lang: 'en-US' },
  'artificial intelligence': { trAlias: 'artifişıl intelicıns', lang: 'en-US' },
  'machine learning': { trAlias: 'maşin lörning', lang: 'en-US' },
  'cloud computing': { trAlias: 'klaud kompyuting', lang: 'en-US' },
  freeware: { trAlias: 'friveyr', lang: 'en-US' },
  shareware: { trAlias: 'şerveyr', lang: 'en-US' },
  malware: { trAlias: 'malveyr', lang: 'en-US' },
  spyware: { trAlias: 'spayveyr', lang: 'en-US' },
  adware: { trAlias: 'edveyr', lang: 'en-US' },
  ransomware: { trAlias: 'rensımveyr', lang: 'en-US' },
  firmware: { trAlias: 'förmveyr', lang: 'en-US' },
  software: { trAlias: 'softveyr', lang: 'en-US' },
  hardware: { trAlias: 'hardveyr', lang: 'en-US' },
  demo: { trAlias: 'demo', lang: 'en-US' },
  trial: { trAlias: 'trayıl', lang: 'en-US' },
  copyright: { trAlias: 'kapirayt', lang: 'en-US' },
  copyleft: { trAlias: 'kapileft', lang: 'en-US' },
  crack: { trAlias: 'krek', lang: 'en-US' },
  keygen: { trAlias: 'kiycen', lang: 'en-US' },
  warez: { trAlias: 'veyrz', lang: 'en-US' },
  patch: { trAlias: 'peç', lang: 'en-US' },
  browser: { trAlias: 'brauzır', lang: 'en-US' },
  download: { trAlias: 'daunloud', lang: 'en-US' },
  upload: { trAlias: 'aploud', lang: 'en-US' },
  online: { trAlias: 'onlayn', lang: 'en-US' },
  offline: { trAlias: 'oflayn', lang: 'en-US' },
  firewall: { trAlias: 'fayırvol', lang: 'en-US' },
  phishing: { trAlias: 'fişing', lang: 'en-US' },
  cookie: { trAlias: 'kuki', lang: 'en-US' },
  cookies: { trAlias: 'kukiz', lang: 'en-US' },
  bluetooth: { trAlias: 'blutut', lang: 'en-US' },
  'wi-fi': { trAlias: 'vayfay', lang: 'en-US' },
  wifi: { trAlias: 'vayfay', lang: 'en-US' },
  router: { trAlias: 'rautır', lang: 'en-US' },
  server: { trAlias: 'sörvır', lang: 'en-US' },
  client: { trAlias: 'klayınt', lang: 'en-US' },
  cloud: { trAlias: 'klaud', lang: 'en-US' },
  backup: { trAlias: 'bekap', lang: 'en-US' },
  update: { trAlias: 'apdeyt', lang: 'en-US' },
  bug: { trAlias: 'bag', lang: 'en-US' },
  debug: { trAlias: 'dibag', lang: 'en-US' },
  cache: { trAlias: 'keş', lang: 'en-US' },
  streaming: { trAlias: 'striming', lang: 'en-US' },
  podcast: { trAlias: 'podkest', lang: 'en-US' },
  pixel: { trAlias: 'piksel', lang: 'en-US' },
  python: { trAlias: 'paytın', lang: 'en-US' },
  javascript: { trAlias: 'cavaskript', lang: 'en-US' },
  windows: { trAlias: 'vindovs', lang: 'en-US' },
  linux: { trAlias: 'linuks', lang: 'en-US' },
  android: { trAlias: 'android', lang: 'en-US' },
  google: { trAlias: 'gugıl', lang: 'en-US' },
  youtube: { trAlias: 'yutub', lang: 'en-US' },
  microsoft: { trAlias: 'maykrosoft', lang: 'en-US' },
  github: { trAlias: 'githab', lang: 'en-US' },
  excel: { trAlias: 'eksel', lang: 'en-US' },
  word: { trAlias: 'vörd', lang: 'en-US' },
  powerpoint: { trAlias: 'pavırpoynt', lang: 'en-US' },
  email: { trAlias: 'imeyl', lang: 'en-US' },
  'e-mail': { trAlias: 'imeyl', lang: 'en-US' },
  website: { trAlias: 'vebsayt', lang: 'en-US' },
  username: { trAlias: 'yuzırneym', lang: 'en-US' },
  password: { trAlias: 'pesvörd', lang: 'en-US' },
  qrcode: { trAlias: 'küar kod', lang: 'en-US' },
  scratch: { trAlias: 'skreç', lang: 'en-US' },
  algorithm: { trAlias: 'algoritma', lang: 'en-US' },
  flowchart: { trAlias: 'flovçart', lang: 'en-US' },

  // Bilişim / Dosya Uzantıları / İnternet (DB taramasından)
  web: { trAlias: 'veb', lang: 'en-US' },
  writer: { trAlias: 'raytır', lang: 'en-US' },
  yandex: { trAlias: 'yandeks', lang: 'en-US' },
  firefox: { trAlias: 'fayırfoks', lang: 'en-US' },
  deepfake: { trAlias: 'dipfeyk', lang: 'en-US' },
  ethernet: { trAlias: 'eternet', lang: 'en-US' },
  filetype: { trAlias: 'fayltayp', lang: 'en-US' },
  wan: { trAlias: 'van', lang: 'en-US' },
  docx: { trAlias: 'doks', lang: 'en-US' },
  pptx: { trAlias: 'pe pe te iks', lang: 'en-US' },
  xlsx: { trAlias: 'iks el es iks', lang: 'en-US' },
  exe: { trAlias: 'ekse', lang: 'en-US' },
  wav: { trAlias: 'vav', lang: 'en-US' },
  txt: { trAlias: 'te iks te', lang: 'en-US' },
  swot: { trAlias: 'svot', lang: 'en-US' },
  unesco: { trAlias: 'unesko', lang: 'en-US' },
  wwf: { trAlias: 'dabıl yu dabıl yu ef', lang: 'en-US' },
  wmo: { trAlias: 'dabıl yu em o', lang: 'en-US' },
  'ex-situ': { trAlias: 'eks situ', lang: 'la' },
  'x-ray': { trAlias: 'iks rey', lang: 'en-US' },
  xenon: { trAlias: 'ksenon', lang: 'en-US' },
  micrographia: { trAlias: 'mikrografiya', lang: 'la' },

  // Bilim İnsanları (DB taramasından)
  priestley: { trAlias: 'pristli', lang: 'en-GB' },
  calvin: { trAlias: 'kalvin', lang: 'en-US' },
  melvin: { trAlias: 'melvin', lang: 'en-US' },
  newton: { trAlias: 'nivtın', lang: 'en-GB' },
  maxwell: { trAlias: 'meksvell', lang: 'en-GB' },
  lewis: { trAlias: 'lüis', lang: 'en-US' },
  lowry: { trAlias: 'lavri', lang: 'en-GB' },
  waals: { trAlias: 'vals', lang: 'nl-NL' },
  wegener: { trAlias: 'vegener', lang: 'de-DE' },
  watson: { trAlias: 'vatsın', lang: 'en-US' },
  crick: { trAlias: 'krik', lang: 'en-GB' },
  'watson-crick': { trAlias: 'vatsın krik', lang: 'en-US' },
  bowman: { trAlias: 'bovmın', lang: 'en-GB' },
  webb: { trAlias: 'veb', lang: 'en-US' },
  wilmut: { trAlias: 'vilmıt', lang: 'en-GB' },
  hawking: { trAlias: 'hoking', lang: 'en-GB' },
  schwann: { trAlias: 'şvan', lang: 'de-DE' },
  virchow: { trAlias: 'firhov', lang: 'de-DE' },
  weber: { trAlias: 'veber', lang: 'de-DE' },
  ostwald: { trAlias: 'ostvald', lang: 'de-DE' },
  weinberg: { trAlias: 'vaynberg', lang: 'en-US' },
  leeuwenhoek: { trAlias: 'lövenhuk', lang: 'nl-NL' },
  becquerel: { trAlias: 'bekerel', lang: 'fr-FR' },
  wright: { trAlias: 'rayt', lang: 'en-US' },
  planck: { trAlias: 'plank', lang: 'de-DE' },
  thomson: { trAlias: 'tomsın', lang: 'en-GB' },
  coulomb: { trAlias: 'kulomb', lang: 'fr-FR' },
  faraday: { trAlias: 'faradey', lang: 'en-GB' },
  rutherford: { trAlias: 'radırford', lang: 'en-GB' },
  hooke: { trAlias: 'huk', lang: 'en-GB' },
  griffith: { trAlias: 'grifit', lang: 'en-GB' },
  eratosthenes: { trAlias: 'eratostenes', lang: 'en-US' },
  thales: { trAlias: 'tales', lang: 'en-US' },
  newlands: { trAlias: 'nivlınds', lang: 'en-GB' },
  wilhelm: { trAlias: 'vilhelm', lang: 'de-DE' },
  werner: { trAlias: 'verner', lang: 'de-DE' },
  walther: { trAlias: 'valter', lang: 'de-DE' },
  walter: { trAlias: 'volter', lang: 'en-US' },
  william: { trAlias: 'vilyım', lang: 'en-US' },
  edward: { trAlias: 'edvırd', lang: 'en-US' },
  edwin: { trAlias: 'edvin', lang: 'en-US' },
  howard: { trAlias: 'havırd', lang: 'en-US' },
  alexander: { trAlias: 'aleksandır', lang: 'en-US' },
  joseph: { trAlias: 'cozıf', lang: 'en-US' },
  thomas: { trAlias: 'tomas', lang: 'en-US' },
  arthur: { trAlias: 'artır', lang: 'en-GB' },

  // Tarih / İnkılap / Coğrafya / Özel İsimler
  calthorpe: { trAlias: 'Kaltorp', lang: 'en-GB' },
  wilson: { trAlias: 'Vilsın', lang: 'en-US' },
  entente: { trAlias: 'antant', lang: 'fr-FR' },
  monroe: { trAlias: 'Monro', lang: 'en-US' },
  montesquieu: { trAlias: 'Monteskiyö', lang: 'fr-FR' },
  montreux: { trAlias: 'Montrö', lang: 'fr-FR' },
  'jean-jacques': { trAlias: 'Jan Jak', lang: 'fr-FR' },
  washington: { trAlias: 'Vaşingtın', lang: 'en-US' },
  greenwich: { trAlias: 'Griniç', lang: 'en-GB' },
  oxford: { trAlias: 'Oksford', lang: 'en-GB' },
  mexico: { trAlias: 'Meksiko', lang: 'en-US' },
  hawai: { trAlias: 'Havayi', lang: 'en-US' },
  wellington: { trAlias: 'Velingtın', lang: 'en-GB' },
  gondwana: { trAlias: 'Gondvana', lang: 'en-US' },
};

const SORTED_LEXICON_KEYS = Object.keys(FOREIGN_TERM_LEXICON).sort((a, b) => b.length - a.length);

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeXml(text: string): string {
  return (text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Türkçe alfabede bulunmayan w / q / x harflerini içeren ve sözlükte henüz yer almayan
 * muhtemel yabancı kelimeleri bulur. (Kısaltma/tek harf birimleri hariç.)
 */
export function findUnknownForeignTerms(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/\b[a-zA-ZçğıöşüÇĞİÖŞÜ'-]*[wqxWQX][a-zA-ZçğıöşüÇĞİÖŞÜ'-]*\b/g) ?? [];
  const unknown = new Set<string>();
  for (const raw of matches) {
    const cleaned = raw.replace(/['’].*$/, '').trim();
    if (cleaned.length < 3) continue;
    // Tamamı büyük kısaltmaları (WWW, SQL vb.) atla
    if (cleaned === cleaned.toUpperCase() && cleaned.length <= 4) continue;
    const key = cleaned.toLowerCase();
    if (!FOREIGN_TERM_LEXICON[key]) {
      unknown.add(cleaned);
    }
  }
  return [...unknown];
}

/**
 * Verilen düz metin içindeki yabancı terimleri sese göre SSML etiketlerine dönüştürür.
 * `pushToken` ile placeholder kullanılır ki sonraki XML escaping aşaması etiketleri bozmasın.
 */
export function applyPronunciationRules(params: {
  text: string;
  isMultilingual: boolean;
  pushToken: (xml: string) => string;
}): string {
  let working = params.text;
  if (!working) return working;

  // 0. Türkçe tarih kısaltmaları: Azure (özellikle MAI-Voice-2.1) "MÖ" kısaltmasını "mö" diye okuyor.
  // Ekran/altyazı metnini değiştirmeden yalnızca SSML içinde açık okunuşa çeviriyoruz.
  working = working
    .replace(
      /(?<![\p{L}])(?:M\.Ö\.?|MÖ(?=\s+(?:\d|[IVXLCDM]+\b|birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|on|yirmi)))/gu,
      'milattan önce'
    )
    .replace(
      /(?<![\p{L}])(?:M\.S\.?|MS(?=\s+(?:\d|[IVXLCDM]+\b|birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|on|yirmi)))/gu,
      'milattan sonra'
    );

  // 0b. Şık harfleri ve cevap nefesi:
  // - Azure Türkçe sesleri (özellikle MAI-Voice-2.1) tek başına "C" harfini "ç" diye okuyabiliyor
  //   ve "Doğru cevap B seçeneği" ifadesini arada nefes almadan bitişik ("doğrucevapbseçeneği") okuyabiliyor.
  // - Ekran/altyazı metnini değiştirmeden yalnızca SSML içinde Türkçe harf adına ("a", "be", "ce", "de")
  //   çevirip öncesine/sonrasına kısa doğal nefes (<break>) ekliyoruz.
  const optionLetterMap: Record<string, string> = {
    A: 'a',
    B: 'be',
    C: 'ce',
    D: 'de',
  };
  working = working
    .replace(
      /(cevap[:,;]?)\s+([ABCD])\s+(seçene\p{L}+|şıkk\p{L}+)/giu,
      (_m, prefix: string, letter: string, noun: string) =>
        `${prefix.replace(/[:,;]+$/, '')}; ${params.pushToken('<break time="240ms"/>')} ${optionLetterMap[letter.toUpperCase()]} ${params.pushToken('<break time="140ms"/>')} ${noun}`
    )
    .replace(
      /(cevap[:,;]?)\s+([ABCD])(?=$|[\s.,;:!?])/giu,
      (_m, prefix: string, letter: string) =>
        `${prefix.replace(/[:,;]+$/, '')}; ${params.pushToken('<break time="240ms"/>')} ${optionLetterMap[letter.toUpperCase()]}`
    )
    .replace(
      /(?<![\p{L}\d])([ABCD])\s+(seçene\p{L}+|şıkk\p{L}+)/gu,
      (_m, letter: string, noun: string) =>
        `${params.pushToken('<break time="150ms"/>')} ${optionLetterMap[letter]} ${params.pushToken('<break time="130ms"/>')} ${noun}`
    )
    .replace(
      /(?<![\p{L}\d])([ABCD])[:)](?=\s|$)/gu,
      (_m, letter: string) =>
        `${params.pushToken('<break time="150ms"/>')} ${optionLetterMap[letter]}: ${params.pushToken('<break time="120ms"/>')}`
    );

  // 0c. Tarihî Türkçe ve İslam medeniyeti özel isim / terim telaffuzları (ekran/altyazı metni değişmez)
  working = working
    .replace(/\bBumin\b/gu, 'Buumin')
    .replace(/\bKağan\b/gu, 'Kaan')
    .replace(/\bkağan\b/gu, 'kaan')
    .replace(/\bküttâb\b/giu, 'küttab')
    .replace(/el-Kânûn fi['’]t-Tıbb/giu, 'el Kaanun fit Tıp')
    .replace(/kâdı['’]l-kudâtlık/giu, 'kaadıl kudatlık')
    .replace(/kâdı['’]l-kudât/giu, 'kaadıl kudat')
    .replace(/(?<![\p{L}])Malazgirt(?![\p{L}])/gu, 'Malaz-girt')
    .replace(/(?<![\p{L}])([Tt])anecik(\p{L}*)/gu, '$1ane-cik$2');

  // 0d. Romen rakamı sıra sayıları: "II. Kılıç Arslan", "III. Selim", "I. Haçlı Seferi" gibi
  // ifadelerde Azure sesleri "II."yi "iki" diye okuyabiliyor. Ekran/altyazı metnini
  // değiştirmeden yalnızca SSML içinde Türkçe sıra sayısına ("ikinci", "üçüncü" vb.) çeviriyoruz.
  const romanOrdinalMap: Record<string, string> = {
    I: 'birinci',
    II: 'ikinci',
    III: 'üçüncü',
    IV: 'dördüncü',
    V: 'beşinci',
    VI: 'altıncı',
    VII: 'yedinci',
    VIII: 'sekizinci',
    IX: 'dokuzuncu',
    X: 'onuncu',
    XI: 'on birinci',
    XII: 'on ikinci',
    XIII: 'on üçüncü',
    XIV: 'on dördüncü',
    XV: 'on beşinci',
    XVI: 'on altıncı',
    XVII: 'on yedinci',
    XVIII: 'on sekizinci',
    XIX: 'on dokuzuncu',
    XX: 'yirminci',
  };
  working = working.replace(
    /(?<![\p{L}\d.])(XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.(?=\s|$|[,;:!?)"'”’])/gu,
    (_m, numeral: string) => romanOrdinalMap[numeral] ?? _m
  );

  // 0e. Geometri çokgen köşe harfleri ve sık yanlış okunan kısaltmalar:
  // Ekran/altyazı metnini değiştirmeden yalnızca SSML içinde Türkçe okunuşlarına çeviriyoruz.
  working = working
    .replace(/(?<![\p{L}\d])ABCD(?![\p{L}\d])/gu, 'a, be, ce, de')
    .replace(/(?<![\p{L}\d])TBMM(?![\p{L}\d])/gu, 'te be me me')
    .replace(/(?<![\p{L}\d])BMM(?![\p{L}\d])/gu, 'be me me')
    .replace(/(?<![\p{L}\d])KKTC(?![\p{L}\d])/gu, 'ke ke te ce')
    .replace(/(?<![\p{L}\d])TDT(?![\p{L}\d])/gu, 'te de te')
    .replace(/(?<![\p{L}\d])YTB(?![\p{L}\d])/gu, 'ye te be')
    .replace(/(?<![\p{L}\d])BTK(?![\p{L}\d])/gu, 'be te ke')
    .replace(/(?<![\p{L}\d])PDF(?![\p{L}\d])/gu, 'pe de fe')
    .replace(/(?<![\p{L}\d])ODP(?![\p{L}\d])/gu, 'o de pe')
    .replace(/(?<![\p{L}\d])ATP(?![\p{L}\d])/gu, 'a te pe')
    .replace(/(?<![\p{L}\d])ADP(?![\p{L}\d])/gu, 'a de pe')
    .replace(/(?<![\p{L}\d])NADPH(?![\p{L}\d])/gu, 'en a de pe haş')
    .replace(/(?<![\p{L}\d])NADP(?![\p{L}\d])/gu, 'en a de pe')
    .replace(/(?<![\p{L}\d])PGAL(?![\p{L}\d])/gu, 'pe ge a le')
    .replace(/(?<![\p{L}\d])DNA(?![\p{L}\d])/gu, 'de ne a')
    .replace(/(?<![\p{L}\d])LCD(?![\p{L}\d])/gu, 'el si di')
    .replace(/(?<![\p{L}\d])LED(?![\p{L}\d])/gu, 'led')
    .replace(/(?<![\p{L}\d])MRG(?![\p{L}\d])/gu, 'em er ge')
    .replace(/(?<![\p{L}\d])ETS(?![\p{L}\d])/gu, 'e te se')
    .replace(/(?<![\p{L}\d])PCR(?![\p{L}\d])/gu, 'pe ce re')
    .replace(/(?<![\p{L}\d])CD(?![\p{L}\d])/gu, 'si di')
    .replace(/(?<![\p{L}\d])SI(?=\s+(?:birim|sistem))/gu, 'es ay')
    .replace(/(?<![\p{L}\d])NH(?=\s+üç(?![\p{L}\d]))/gu, 'en haş')
    .replace(/(?<![\p{L}\d])AB(?=\s+(?:ve|kan|grubu))/gu, 'a be');

  // 1. Sözlükteki terimleri uzunluktan kısaya eşleştir
  for (const key of SORTED_LEXICON_KEYS) {
    const entry = FOREIGN_TERM_LEXICON[key];
    // Placeholder token (__SSML_TOK_0__) içini bozmamak için kelime sınırı + apostrof desteği
    const regex = new RegExp(`(^|[^a-zA-ZçğıöşüÇĞİÖŞÜ_])(${escapeRegExp(key)})(?=$|[^a-zA-ZçğıöşüÇĞİÖŞÜ_])`, 'gi');
    working = working.replace(regex, (full, prefix: string, matched: string) => {
      if (full.includes('__SSML_TOK_')) return full;
      const xml = params.isMultilingual
        ? `<lang xml:lang="${escapeXml(entry.lang ?? 'en-US')}">${escapeXml(matched)}</lang>`
        : `<sub alias="${escapeXml(entry.trAlias)}">${escapeXml(matched)}</sub>`;
      return `${prefix}${params.pushToken(xml)}`;
    });
  }

  // 2. Çok dilli seslerde sözlükte henüz olmayan bariz İngilizce (w/q/x içeren) kelimeleri otomatik en-US oku
  if (params.isMultilingual) {
    working = working.replace(
      /(^|[^a-zA-ZçğıöşüÇĞİÖŞÜ_])([a-zA-Z]*[wqxWQX][a-zA-Z]{2,})(?=$|[^a-zA-ZçğıöşüÇĞİÖŞÜ_])/g,
      (full, prefix: string, matched: string) => {
        if (full.includes('__SSML_TOK_')) return full;
        if (matched === matched.toUpperCase() && matched.length <= 4) return full;
        const xml = `<lang xml:lang="en-US">${escapeXml(matched)}</lang>`;
        return `${prefix}${params.pushToken(xml)}`;
      }
    );
  }

  return working;
}
