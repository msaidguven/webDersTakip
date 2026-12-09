// app/src/lib/tymm/tymmParser.ts
// tymm.meb.gov.tr ünite sayfalarının (Türkiye Yüzyılı Maarif Modeli — MEB'in yeni müfredat
// portalı) HTML'ini regex tabanlı, deterministik (AI'sız) olarak ayrıştırır. Sayfa yapısı
// çok düzenli — her alan `<div class="col-md-3 ... title">ALAN</div><div class="col-md-9
// ... content">DEĞER</div>` çifti şeklinde — bu yüzden tam bir HTML parser kütüphanesine
// gerek yok; iki gerçek ünite sayfasıyla (Fen Bilimleri, Din Kültürü) test edildi.
//
// Önemli: sayfa yapısı derse göre küçük farklılıklar gösterebiliyor (ör. süreç bileşeni
// harfleri bazı derslerde <strong>a)</strong> olarak kalın, bazılarında düz metin) —
// bu yüzden sınıflandırma HER ZAMAN etiketleri temizlenmiş düz metin üzerinden yapılır,
// ham HTML üzerinden değil.

export type TymmProcessComponent = { letter: string; text: string };
// `title` öğrenme çıktısının kendi (uzun) cümlesi — "code. title" birleşimi DB'de topics.
// learning_outcome olarak saklanır. `topicTitle` ise DB'de topics.title olacak, İçerik
// Çerçevesi'ndeki karşılık gelen kısa başlık (ör. "İnsanlara Rehber: Peygamber") — sayfada
// İçerik Çerçevesi satır sayısı öğrenme çıktısı sayısıyla aynıysa sırayla eşleniyor, aksi
// halde (nadir) öğrenme çıktısı cümlesine düşülüyor.
export type TymmLearningOutcome = {
  code: string;
  title: string;
  topicTitle: string;
  components: TymmProcessComponent[];
  // Sadece "süreç bileşenlerini konulara dağıt" dalında dolu: bölünmeden önceki asıl öğrenme
  // çıktısı. Bu bölme bir TAHMİN — bazı ünitelerde a/b/c... konulara değil, HER konuyu
  // kapsayan süreç adımlarına karşılık geliyor (ör. DKAB.7.5.1: "araştırır/bulur/doğrular/
  // kaydeder", dört dinin hepsi için). Admin öğrenme çıktısını bölmeden kaydettiyse
  // compareUnits.ts DB grubunu bununla kıyaslayabilsin diye saklanıyor.
  splitFrom?: { code: string; title: string; components: TymmProcessComponent[] };
};
export type TymmUnit = {
  unitNumber: number | null;
  unitTitle: string;
  lessonName: string | null;
  gradeLabel: string | null;
  durationHours: number | null;
  contentFramework: string[];
  keyConcepts: string[];
  learningOutcomes: TymmLearningOutcome[];
};

const ENTITY_MAP: Record<string, string> = {
  acirc: 'â', Acirc: 'Â', amp: '&', Ccedil: 'Ç', ccedil: 'ç', icirc: 'î', Icirc: 'Î', nbsp: ' ',
  Ouml: 'Ö', ouml: 'ö', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', Uuml: 'Ü', uuml: 'ü',
  lt: '<', gt: '>', quot: '"', apos: "'",
};

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCharCode(Number(d)))
    .replace(/&([a-zA-Z]+);/g, (m, name: string) => ENTITY_MAP[name] ?? m);
}

function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, '');
}

export function plainText(s: string): string {
  // TYMM'in HTML kaynağı Türkçe "ç/ö/ş/ü/ğ/ı/İ" gibi harfleri bazen NFD (ayrışık, ör. "c" +
  // BİRLEŞTİRİCİ SEDİLLA) kodluyor, DB'ye elle/AI ile girilmiş eski metinler ise NFC
  // (birleşik, tek kod noktası). Görsel olarak AYNI görünüyorlar ama === ile hiç eşleşmiyor
  // — bu yüzden içerik birebir aynı olsa bile karşılaştırma ekranı "farklı" gösteriyordu
  // (kullanıcının 2026-09-25 bildirimi: "7. sınıf fen neden eşleşmiyor ... birebir aynı").
  // NFC'ye normalize etmek, buradan geçen HER metnin (kazanım, başlık, anahtar kavram...)
  // hangi kaynaktan geldiğine bakılmaksızın aynı bayt dizisine sahip olmasını garantiler.
  return decodeEntities(stripTags(s)).replace(/\s+/g, ' ').trim().normalize('NFC');
}

// "ALAN" satır başlığının hemen sağındaki content div'in HAM içeriğini (etiketler dahil)
// döner — süreç bileşenlerini ayrıştırmak için <strong>/<br> yapısını bilerek koruyoruz.
function extractFieldHtml(html: string, label: string): string | null {
  const re = new RegExp(
    `<div class="col-md-3 bg-light p-2 title">\\s*${label}\\s*</div>\\s*<div class="col-md-9 p-2 content"[^>]*>([\\s\\S]*?)</div>\\s*</div>`
  );
  return re.exec(html)?.[1] ?? null;
}

function extractFieldText(html: string, label: string): string | null {
  const raw = extractFieldHtml(html, label);
  return raw != null ? plainText(raw) : null;
}

function normalizeParagraphBreaks(s: string): string {
  return s.replace(/<\/p>\s*<p(?:\s[^>]*)?>/gi, '<br>').replace(/<\/?p(?:\s[^>]*)?>/gi, '');
}

// Bir alanın içindeki birden fazla satırı (İçerik Çerçevesi gibi virgül/satır ayraçlı
// listeler) düz metin dizisine çevirir.
function extractFieldLines(html: string, label: string, splitOn: 'br' | 'comma'): string[] {
  const raw = extractFieldHtml(html, label);
  if (!raw) return [];
  const normalized = normalizeParagraphBreaks(raw);
  const parts = splitOn === 'br' ? normalized.split(/<br\s*\/?>/i) : [normalized];
  const lines = splitOn === 'comma' ? plainText(parts[0]).split(',') : parts.map(plainText);
  return lines.map((s) => s.trim()).filter(Boolean);
}

// "Anahtar Kavramlar" alanı bazı derslerde (Matematik gibi) düz bir virgüllü liste değil —
// TYMM'in KENDİ satır başlığıyla (dışarıdaki "Anahtar Kavramlar" etiketiyle) aynı isimde
// bir alt başlık dahil <strong>Genellemeler</strong> / <strong>Anahtar Kavramlar</strong> /
// <strong>Sembol ve Gösterimler</strong> diye üçe bölünmüş oluyor. Bunu görmeden tüm alanı
// tek liste sayıp virgülle bölmek, Genellemeler'in madde imli cümlelerini ve Sembol ve
// Gösterimler'i de "anahtar kavram" diye yutup birbirine karıştırıyordu (2026-09-09 kullanıcı
// bildirimi, Matematik 7 "Geometrik Şekiller"). Alt başlık yapısı varsa SADECE "Anahtar
// Kavramlar" alt başlığının altını alıyoruz; yoksa (basit derslerde) eski düz-liste davranışı.
function extractKeyConcepts(html: string): string[] {
  const raw = extractFieldHtml(html, 'Anahtar Kavramlar');
  if (!raw) return [];
  const normalized = normalizeParagraphBreaks(raw);

  const headers = [...normalized.matchAll(/<strong>\s*([\s\S]*?)\s*<\/strong>/gi)].map((m) => ({
    label: plainText(m[1]).toLowerCase(),
    start: m.index!,
    contentStart: m.index! + m[0].length,
  }));
  const kavramIdx = headers.findIndex((h) => h.label === 'anahtar kavramlar');
  const section =
    kavramIdx === -1
      ? normalized
      : normalized.slice(headers[kavramIdx].contentStart, kavramIdx + 1 < headers.length ? headers[kavramIdx + 1].start : normalized.length);

  return plainText(section)
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s && s !== '-');
}

// Bir alanın HAM (ayrıştırılmamış) düz metnini, satır satır — admin'in bizim
// ayrıştırdığımız/düzenlediği veriyle canlı TYMM sayfasının o bölümünü kafasından
// karşılaştırmadan yan yana kontrol edebilmesi için (bkz. proje sohbeti: sadece o
// bölümün "ekran görüntüsü" gibi ama metin olarak). Stil önemli değil, okunabilir olması
// yeterli — bu yüzden tam bir HTML render'ı yerine düz metne indiriyoruz.
function rawFieldText(html: string, label: string): string {
  const raw = extractFieldHtml(html, label);
  if (!raw) return '';
  const lines = normalizeParagraphBreaks(raw)
    .split(/<br\s*\/?>/i)
    .map(plainText)
    .filter(Boolean);
  return lines.join('\n');
}

type RawLearningOutcome = Omit<TymmLearningOutcome, 'topicTitle'>;

// N öğeyi M kovaya, hiçbirini bölmeden ve SIRAYI bozmadan, mümkün olduğunca eşit dağıtır —
// kalan öğeler SON kovalardan başlanarak dağıtılır (ör. 4 öğe/3 kova → [1,1,2]), İLK
// kovalardan değil. Çağıran yer (İçerik Çerçevesi konularına öğrenme çıktısı dağıtımı)
// sırayı koruyan bir liste eşleştirmesi yapıyor — TYMM sayfalarında ilk N konu genelde ilk N
// öğrenme çıktısıyla birebir örtüşüyor, fazlalık (TYMM'in içerik çerçevesinde ayrı bir satırı
// olmayan ekstra bir öğrenme çıktısı) sona ekleniyor. Kalanı ilk kovaya vermek bu 1:1
// örtüşmeyi baştan bozup TÜM konu başlıklarını bir kayarak yanlış eşleştiriyordu (ör.
// Matematik 6 "Doğal Sayıların Çarpanları ve Katları" ünitesi, 2026-09-20 kullanıcı
// bildirimi: 4. öğrenme çıktısı [ortak kat/bölen] çerçevede hiç yok, ama kalan ilk kovaya
// verilince 2./3. konular birer öğrenme çıktısı kayıp yanlış içerikle eşleşiyordu).
function distributeIntoBuckets<T>(items: T[], bucketCount: number): T[][] {
  const base = Math.floor(items.length / bucketCount);
  const remainder = items.length % bucketCount;
  const buckets: T[][] = [];
  let idx = 0;
  for (let b = 0; b < bucketCount; b++) {
    const size = base + (b >= bucketCount - remainder ? 1 : 0);
    buckets.push(items.slice(idx, idx + size));
    idx += size;
  }
  return buckets;
}

// Kod: "DKAB.5.1.1" gibi tek harf bloklu, ama "T.D.5.3" gibi (Türkçe'nin
// Dinleme/Okuma/Konuşma/Yazma alt kodları) birden fazla nokta ayraçlı harf bloklu da
// olabiliyor — sondaki rakam grubu her zaman en az bir tane. Harf bloğuyla ilk rakam
// grubu arasındaki nokta bilerek OPSİYONEL (\.?) — TYMM'in kendi sayfasında bu nokta
// bazen unutuluyor (ör. Bilişim Teknolojileri 7. sınıf, "6. Tema" ünitesinde "BTY6.6.3."
// yazılmış, doğrusu "BTY.6.6.3." olmalıydı, 2026-09-09 kullanıcı bildirimi) — nokta
// zorunlu tutulunca o kazanım hiç eşleşmiyor, kazanım sayısı İçerik Çerçevesi satır
// sayısıyla uyuşmuyor ve konu başlıkları yanlış (uzun kazanım cümlesi) düşüyordu.
const OUTCOME_CODE_CORE = '[A-ZÇĞİÖŞÜa-z]+(?:\\.[A-ZÇĞİÖŞÜa-z]+)*\\.?\\d+(?:\\.\\d+)*';
// Türkçe temalarında (ve muhtemelen diğer "temaya yönelik" derslerde) süreç bileşeni
// (a) b) c)) yok — birden fazla öğrenme çıktısı aynı satıra <br> olmadan, sadece boşlukla
// ayrılmış şekilde art arda geliyor (ör. "T.D.5.3. ... T.D.5.4. ..."). Bu yüzden satır
// başında tek kod aramak yetmiyor; satırın tamamında kaç kod varsa o kadar öğrenme çıktısı
// çıkarıyoruz.
const OUTCOME_CODE_GLOBAL_RE = new RegExp(`(${OUTCOME_CODE_CORE})\\.\\s*`, 'g');

function parseLearningOutcomes(html: string): { outcomes: RawLearningOutcome[]; unmatched: string[] } {
  const outcomesHtml = extractFieldHtml(html, 'Öğrenme Çıktıları ve Süreç Bileşenleri');
  if (!outcomesHtml) return { outcomes: [], unmatched: [] };

  // Paragraf sınırları her zaman <br> ile ayrılmıyor (bazı derslerde </p><p> arasında
  // fazladan bir <br> daha var, bazılarında yok) — </p><p> geçişini de her zaman bir
  // satır sonu sayıyoruz, aksi halde bir öğrenme çıktısının son bileşeni ile bir
  // sonrakinin kod satırı, aradaki ham satır sonu yüzünden tek satıra yapışıp kaynaşır.
  const lines = normalizeParagraphBreaks(outcomesHtml)
    // Bazı TYMM sayfalarında (ör. Biyoloji 9 BİY.9.2.5) "a)" süreç bileşeni öğrenme çıktısı
    // başlığının hemen ardından </strong> sonrasında <br> olmadan aynı satırda geliyor.
    .replace(/<\/strong>\s*([a-zçğıöşü]\))/gi, '</strong><br>$1')
    .split(/<br\s*\/?>/i)
    .map((l) => l.trim())
    .filter(Boolean);

  const outcomes: RawLearningOutcome[] = [];
  const unmatched: string[] = [];

  // Türkçe temaları gibi ("Süreç Detaylı Öğretim Programı") bazı derslerde a)/b)/c) süreç
  // bileşeni hiç yok — bunun yerine düz bir "beceri alanı" başlığı (ör. "Dinleme/İzleme",
  // "Okuma") altında birden fazla kod art arda sıralanıyor. Böyle bir başlık gördüğümüzde
  // "grup modu"na geçip sonraki kodları, o başlık konu (topic) olacak şekilde onun süreç
  // bileşeni gibi ekliyoruz — aksi halde her kod kendi başına bir konu olur ama hiç
  // kazanımı (outcomes satırı) olmaz, çünkü DB'ye yazılan kazanımlar components'ten gelir.
  let activeGroup: RawLearningOutcome | null = null;

  for (const rawLine of lines) {
    const plain = plainText(rawLine);
    if (!plain) continue;
    if (/^\d+\.\s*Bölüm/i.test(plain)) continue; // "1. Bölüm: ..." — dekoratif, kaydetmiyoruz

    // Süreç bileşeni: "a) metin" — kalın olsun olmasın, sınıflandırma her zaman düz
    // metin üzerinden yapılır (bkz. dosya başı açıklaması).
    const compMatch = /^([a-zçğıöşü])\)\s*(.+)$/i.exec(plain);
    if (compMatch && outcomes.length) {
      outcomes[outcomes.length - 1].components.push({ letter: compMatch[1].toLowerCase(), text: compMatch[2].trim() });
      continue;
    }

    // Öğrenme çıktısı/çıktıları: "FB.5.7.1.1. metin" gibi bir veya daha fazla kodla
    // başlar — satırda kaç kod varsa metni o kadar parçaya bölüyoruz.
    const codeMatches = [...plain.matchAll(OUTCOME_CODE_GLOBAL_RE)];
    if (codeMatches.length && codeMatches[0].index === 0) {
      const segments = codeMatches
        .map((m, i) => {
          const textStart = m.index! + m[0].length;
          const textEnd = i + 1 < codeMatches.length ? codeMatches[i + 1].index! : plain.length;
          return { code: m[1], text: plain.slice(textStart, textEnd).trim() };
        })
        .filter((s) => s.text);

      if (activeGroup) {
        for (const s of segments) activeGroup.components.push({ letter: s.code, text: s.text });
      } else if (segments.length === 1) {
        outcomes.push({ code: segments[0].code, title: segments[0].text, components: [] });
      } else if (segments.length > 1) {
        // Grup başlığı görmeden aynı satırda birden fazla kod — beklenmedik ama veriyi
        // kaybetmemek için ilk kodu başlık, gerisini süreç bileşeni gibi ekliyoruz.
        const [first, ...rest] = segments;
        outcomes.push({ code: first.code, title: first.text, components: rest.map((s) => ({ letter: s.code, text: s.text })) });
      }
      continue;
    }

    // Sadece kalın (<strong>) ve kısa bir satır — süreç bileşeni içermeyen düz kod
    // listesi formatlarındaki "beceri alanı" başlığı.
    if (plain.length <= 40 && /^<strong>[\s\S]*<\/strong>$/i.test(rawLine)) {
      activeGroup = { code: '', title: plain, components: [] };
      outcomes.push(activeGroup);
      continue;
    }

    // Harfsiz tek süreç bileşeni (ör. COĞ.9.4.2) veya süreç bileşeni ortasında <br>
    // kırılmasıyla devam eden satır (ör. Coğrafya 10, 1. ünite ç maddesi).
    if (!activeGroup && outcomes.length > 0 && !/^<strong>[\s\S]*<\/strong>$/i.test(rawLine)) {
      const lastLo = outcomes[outcomes.length - 1];
      if (lastLo.components.length > 0) {
        const lastComp = lastLo.components[lastLo.components.length - 1];
        if (!/[.?!…]$/.test(lastComp.text)) {
          lastComp.text = `${lastComp.text} ${plain}`;
          continue;
        }
      } else {
        lastLo.components.push({ letter: 'a', text: plain });
        continue;
      }
    }

    unmatched.push(plain);
  }

  return { outcomes, unmatched };
}

// TYMM'den çektiğimiz üç alanın HAM (ayrıştırılmamış) metni — karşılaştırma panelinde
// canlı sayfanın tamamı yerine sadece bunları göstermek için.
export type TymmRawSections = { contentFramework: string; keyConcepts: string; learningOutcomes: string };

export type ParseTymmResult = { unit: TymmUnit; unmatchedLines: string[]; boundaryWarnings: string[]; rawSections: TymmRawSections };

export function parseTymmUnitHtml(html: string): ParseTymmResult {
  // h1 artık `<h1 class="unite-detail__title">` gibi öznitelikli geliyor (TYMM sayfa
  // yenilemesi sonrası) — `[^>]*` olmadan hiç eşleşmiyor ve ünite adı boş kalıyordu.
  const h1Match = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html);
  const h1 = h1Match ? plainText(h1Match[1]) : '';
  // Derse göre "N. ÜNİTE: ..." (Fen, Din), "N. ÖĞRENME ALANI: ..." (Sosyal Bilgiler) veya
  // "N. TEMA: ..." (Bilişim, Matematik, Türkçe) başlığı kullanılıyor — hepsini kapsıyoruz.
  // "İ" harfi için [İIiı] kullanıyoruz: JS regex /i bayrağı büyük noktalı İ'yi küçük i'ye
  // eşit saymıyor (case-fold'u "i̇" oluyor), bu yüzden düz "ÜNİTE" başlık artık title-case
  // ("Ünite") geldiğinde eşleşmiyordu.
  const unitNumberMatch = /^(\d+)\.\s*(?:[UÜuü]N[İIiı]TE|ÖĞRENME ALANI|TEMA)\s*:?\s*(.*)$/i.exec(h1);
  const unitNumber = unitNumberMatch ? Number(unitNumberMatch[1]) : null;
  const unitTitle = unitNumberMatch ? unitNumberMatch[2].trim() : h1;

  // Ders adı ve sınıf artık ayrı <span class="unite-detail__meta-item"> öğelerinde
  // (eskiden tek bir "/ogretim-programlari/ders/..." linki içindeydi) — sırasıyla kitap
  // ikonlu (ders) ve mezuniyet kepli ikonlu (sınıf) span.
  const metaItemRe = /<span class="unite-detail__meta-item">([\s\S]*?)<\/span>/g;
  const metaItems: string[] = [];
  let metaMatch: RegExpExecArray | null;
  while ((metaMatch = metaItemRe.exec(html))) metaItems.push(plainText(metaMatch[1]));
  const lessonName = metaItems[0] || null;
  const gradeLabel = metaItems[1] || null;

  const durationText = extractFieldText(html, 'Ders Saati');
  const durationHours = durationText ? Number(durationText.match(/\d+/)?.[0] ?? '') : null;

  const contentFramework = extractFieldLines(html, 'İçerik Çerçevesi', 'br');
  const keyConcepts = extractKeyConcepts(html);
  const { outcomes: rawOutcomes, unmatched: unmatchedLines } = parseLearningOutcomes(html);

  // İçerik Çerçevesi bazı derslerde (ör. Matematik) düz bir liste değil — "Kesirlerle
  // İşlemler:" gibi sonu ":" ile biten bir GRUP BAŞLIĞI satırı, altındaki alt konuları
  // (kendi öğrenme çıktısı olmayan, sadece kategori) topluyor; asıl öğrenme çıktısı sayısı
  // sadece alt konularla eşleşiyor. Bu satırlar direkt sayıca eşleşmeyince eleniyor —
  // eşleşme sağlarsa (başlıksız) liste kullanılıyor, sağlamazsa (ör. bir çerçeve satırı
  // birden fazla öğrenme çıktısını kapsıyorsa — TYMM sayfasında bunu ayıran bir yapı yok)
  // eski davranışa (öğrenme çıktısı cümlesini başlık say) düşülüp admin'e uyarı basılıyor.
  // Grup başlığı satırları hiçbir zaman gerçek bir konu değildir — bu yüzden varsa ÖNCE
  // onlar çıkarılıp eşleşme denenir. Sırayı tersine çevirirsek (önce ham liste denenirse)
  // tesadüfen ham satır sayısı == öğrenme çıktısı sayısı olduğunda (ör. Matematik 6 "Doğal
  // Sayıların Çarpanları ve Katları" ünitesi: 1 grup başlığı + 3 alt konu = 4 satır, 4
  // öğrenme çıktısı) grup başlığı gerçek bir konuymuş gibi (sonundaki ":" ile birlikte)
  // kullanılıyor ve konu sayısı yanlış (fazla) çıkıyordu (2026-09-20 kullanıcı bildirimi).
  const withoutGroupHeaders = contentFramework.filter((line) => !line.trim().endsWith(':'));
  const hasGroupHeaders = withoutGroupHeaders.length !== contentFramework.length;
  // Grup başlığı VARSA ham (başlıklı) listeye asla düşmüyoruz — sayıca tesadüfen eşleşse
  // bile başlık satırı konu değildir; eşleşmezse aşağıdaki bölüştürme/uyarı dallarına
  // bırakılır.
  const effectiveFramework = hasGroupHeaders
    ? withoutGroupHeaders.length === rawOutcomes.length
      ? withoutGroupHeaders
      : null
    : contentFramework.length === rawOutcomes.length
      ? contentFramework
      : null;

  // KONU sayısı DB'de her zaman İçerik Çerçevesi'ne eşit olmalı — orası TYMM'in kendi konu
  // listesi (bkz. proje sohbeti: "içerik çerçevesi ile konular aynı olmalı", 2026-09-09).
  // Yukarıdaki birebir eşleşme başarısız olduğunda, öğrenme çıktısı SAYISI çerçeve satır
  // sayısından FAZLAYSA (Matematik'te çok görülüyor: bir çerçeve konusu birden fazla
  // öğrenme çıktısını kapsıyor ama sayfa bunu ayırt eden bir yapı sunmuyor), art arda gelen
  // öğrenme çıktısı gruplarını (hiçbirini bölmeden, koddan koda bütün halde) sırayla çerçeve
  // konularına dağıtıp konu sayısını çerçeveyle eşitliyoruz — sınır tahmini olduğu için admin
  // bilgilendiriliyor ama en azından konu sayısı/başlıkları artık TYMM'deki gibi doğru.
  // Tersi (çerçeve satırı öğrenme çıktısından FAZLA) durumda güvenli bir bölüştürme yok —
  // bir öğrenme çıktısı grubunu ikiye bölmek anlamsız olur — o yüzden eski (uzun cümle)
  // davranışa düşülüp uyarı basılıyor.
  // unmatchedLines (parseLearningOutcomes'tan gelen) GERÇEKTEN ayrıştırılamayan ham
  // satırlardır. boundaryWarnings ise ayrıştırma başarılı oldu ama konu/kazanım SINIRI bir
  // tahmine dayanıyor demektir — ikisi karıştırılırsa admin, "tahmine dayalı ama görünürde
  // sorunsuz" bir üniteyi hiç kontrol etmeden atlayabilir (bkz. proje sohbeti 2026-09-20:
  // "bu şekilde her zaman doğru olmayabilir" uyarısı fark edilmiyordu çünkü diğer ham
  // satırlarla birlikte kapalı bir <details> içine gömülüydü).
  const boundaryWarnings: string[] = [];
  let learningOutcomes: TymmLearningOutcome[];
  if (effectiveFramework) {
    learningOutcomes = rawOutcomes.map((o, i) => ({ ...o, topicTitle: effectiveFramework[i] }));
  } else if (withoutGroupHeaders.length > 0 && withoutGroupHeaders.length < rawOutcomes.length) {
    const buckets = distributeIntoBuckets(rawOutcomes, withoutGroupHeaders.length);
    // Bir konuya birden fazla öğrenme çıktısı düşebiliyor (bkz. dosya başı topic_learning_outcomes
    // notu) — bunları TEK bir kod/başlıkta birleştirmek yerine kendi kod+başlıklarıyla ayrı ayrı
    // koruyoruz, sadece aynı topicTitle'ı paylaşıyorlar. importUnit.ts bu ayrımı topic_learning_outcomes
    // tablosuna yazmak için kullanıyor (2026-09-20 kullanıcı bildirimi: "MAT.6.1.1 / MAT.6.1.4" diye
    // birleştirilince hangi kazanımın hangi çıktıya ait olduğu bilgisi kayboluyordu).
    learningOutcomes = buckets.flatMap((group, i) => group.map((o) => ({ ...o, topicTitle: withoutGroupHeaders[i] })));
    if (rawOutcomes.length > withoutGroupHeaders.length) {
      boundaryWarnings.push(
        `${withoutGroupHeaders.length} içerik çerçevesi konusuna ${rawOutcomes.length} öğrenme çıktısı sırayla gruplanarak dağıtıldı (TYMM sayfasında kesin sınır bilgisi yok) — grup sınırlarını kontrol edin.`
      );
    }
  } else if (
    withoutGroupHeaders.length > rawOutcomes.length &&
    rawOutcomes.length > 0 &&
    rawOutcomes.every((o) => o.components.length > 0) &&
    rawOutcomes.reduce((sum, o) => sum + o.components.length, 0) === withoutGroupHeaders.length
  ) {
    // Ters durum: çerçeve satırı öğrenme çıktısından FAZLA ama her öğrenme çıktısının süreç
    // bileşeni (a) b) c)) sayısı toplamı çerçeve satır sayısına tam eşit — bazı derslerde
    // (ör. DKAB) tek bir öğrenme çıktısının süreç bileşenleri aslında ayrı İçerik Çerçevesi
    // konularına karşılık geliyor (ör. "...dinin izlerini özetleyebilme" çıktısının a/b/c
    // bileşenleri sırasıyla "Geleneğimizde/Edebiyatımızda/Musikimizde Dinin İzleri" konularına
    // denk düşüyor, 2026-09-19 kullanıcı bildirimi, DKAB 6. sınıf ünite 90). Her bileşeni kendi
    // konusuna, kendi kazanımı olarak ayırıyoruz.
    let frameworkIdx = 0;
    learningOutcomes = rawOutcomes.flatMap((o) =>
      o.components.map((c) => ({
        code: o.code ? `${o.code}${c.letter}` : c.letter,
        title: c.text,
        topicTitle: withoutGroupHeaders[frameworkIdx++],
        components: [c],
        splitFrom: { code: o.code, title: o.title, components: o.components },
      }))
    );
    boundaryWarnings.push(
      `${rawOutcomes.length} öğrenme çıktısının süreç bileşenleri sayıca eşleştiği için ${withoutGroupHeaders.length} İçerik Çerçevesi konusuna ayrı ayrı dağıtıldı — sınırları kontrol edin.`
    );
  } else {
    if (contentFramework.length > 0 && rawOutcomes.length > 0) {
      boundaryWarnings.push(
        `İçerik Çerçevesi satır sayısı (${contentFramework.length}) ile öğrenme çıktısı sayısı (${rawOutcomes.length}) uyuşmuyor, hangi konunun hangi öğrenme çıktısına karşılık geldiği TYMM sayfasından güvenle çıkarılamıyor — konu başlıkları BAŞLIKSIZ bırakıldı, aşağıdaki listeden elle seçin.`
      );
    }
    // ESKİDEN topicTitle: o.title (öğrenme çıktısının kendi UZUN cümlesi) kullanılıyordu —
    // bu, "İçerik Çerçevesi'nden gelen kısa başlık" ile aynı görsel biçimde (kalın, kart
    // başlığı) göründüğü için admin çoğu zaman bunun bir TAHMİN olduğunu fark etmeden
    // kaydediyordu (kullanıcının 2026-09-24 bildirdiği gerçek örnek: 5. Sınıf Sosyal
    // Bilgiler "Ortak Mirasımız" ünitesi, 4 İçerik Çerçevesi satırına 3 öğrenme çıktısı
    // düşüyor). Boş bırakmak "(başlıksız)" olarak render ediliyor (bkz. YillikPlanPanel'deki
    // aynı fallback) — admin'in gözünden kaçmayan, açıkça "eksik/yanlış olabilir" diyen bir
    // durum; TAHMİN yapmıyoruz (bkz. compareUnits.ts dosya başı aynı karar).
    learningOutcomes = rawOutcomes.map((o) => ({ ...o, topicTitle: '' }));
  }

  return {
    unit: {
      unitNumber,
      unitTitle,
      lessonName,
      gradeLabel,
      durationHours: Number.isFinite(durationHours) ? durationHours : null,
      contentFramework,
      keyConcepts,
      learningOutcomes,
    },
    unmatchedLines,
    boundaryWarnings,
    rawSections: {
      contentFramework: rawFieldText(html, 'İçerik Çerçevesi'),
      keyConcepts: rawFieldText(html, 'Anahtar Kavramlar'),
      learningOutcomes: rawFieldText(html, 'Öğrenme Çıktıları ve Süreç Bileşenleri'),
    },
  };
}
