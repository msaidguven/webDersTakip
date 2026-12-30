import type { Content, Outcome, TopicSection } from '@/app/ders/dersHelpers';

function decodeHtmlEntities(value: string): string {
  return value.replace(/&(#x[\da-f]+|#\d+|nbsp|amp|lt|gt|quot|apos);/gi, (entity, code: string) => {
    if (code[0] === '#') {
      const point =
        code[1]?.toLowerCase() === 'x'
          ? Number.parseInt(code.slice(2), 16)
          : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
    }
    const named: Record<string, string> = {
      nbsp: ' ',
      amp: '&',
      lt: '<',
      gt: '>',
      quot: '"',
      apos: "'",
    };
    return named[code.toLowerCase()] ?? entity;
  });
}

/**
 * Converts HTML into clean, readable Markdown-friendly plain text without truncating
 * any content and while preserving Turkish characters and structural line breaks.
 */
export function htmlToFullPromptText(html: string | null | undefined): string {
  if (!html) return '';
  return decodeHtmlEntities(
    html
      .replace(/<br\s*\/?\s*>/gi, '\n')
      .replace(/<h[1-6][^>]*>/gi, '\n\n### ')
      .replace(/<\/h[1-6]\s*>/gi, '\n\n')
      .replace(/<li[^>]*>/gi, '\n- ')
      .replace(/<\/li\s*>/gi, '\n')
      .replace(/<\/(?:td|th)\s*>/gi, ' | ')
      .replace(/<\/tr\s*>/gi, '\n')
      .replace(/<\/(?:p|div|ul|ol|blockquote|table)\s*>/gi, '\n\n')
      .replace(/<[^>]+>/g, ''),
  )
    .normalize('NFC')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export interface SubtopicVideoPromptQuestion {
  questionText: string;
  options?: string[];
  answerText?: string | null;
  explanation?: string | null;
}

export interface SubtopicVideoPromptInput {
  gradeName: string;
  lessonName: string;
  unitName: string;
  topic: Content;
  section: TopicSection;
  sectionOrder: number;
  totalSections: number;
  outcomes: Outcome[];
  prevSection?: Pick<TopicSection, 'id' | 'heading'> | null;
  nextSection?: Pick<TopicSection, 'id' | 'heading'> | null;
  evaluationQuestions?: SubtopicVideoPromptQuestion[];
  pageUrl?: string | null;
  chapterSlug?: string | null;
}

function formatOrMissing(value: string | null | undefined): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : 'Veri bulunamadı';
}

function slugifyChapterPart(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Central, single-source prompt template for generating a standalone subtopic
 * educational video plan (for ChatGPT -> Codex / Ders Takip video-preview).
 *
 * Updates made here automatically apply to every grade, lesson, and subtopic.
 */
export function buildSubtopicVideoPrompt(input: SubtopicVideoPromptInput): string {
  const {
    gradeName,
    lessonName,
    unitName,
    topic,
    section,
    sectionOrder,
    totalSections,
    outcomes,
    prevSection,
    nextSection,
    evaluationQuestions,
    pageUrl,
    chapterSlug,
  } = input;

  const topicOutcomes = outcomes.filter((o) =>
    o.topicId == null ? true : String(o.topicId) === String(topic.id),
  );

  const effectiveChapterId =
    chapterSlug?.trim() ||
    `ch-${sectionOrder}-${slugifyChapterPart(section.heading) || String(section.id)}`;

  const fullExplanation = htmlToFullPromptText(section.html);
  const recapIntro = htmlToFullPromptText(section.recapCard?.introHtml);

  const definitionLines: string[] = [];
  if (recapIntro) {
    definitionLines.push(`- **Kısa Giriş / Özet Tanım:** ${recapIntro}`);
  }
  for (const group of section.recapCard?.groups ?? []) {
    const label = htmlToFullPromptText(group.labelHtml);
    const items = (group.itemsHtml ?? [])
      .map((item) => htmlToFullPromptText(item))
      .filter(Boolean);
    if (!items.length) continue;
    if (label) {
      definitionLines.push(`- **${label}:**`);
      for (const item of items) {
        definitionLines.push(`  - ${item}`);
      }
    } else {
      for (const item of items) {
        definitionLines.push(`- ${item}`);
      }
    }
  }

  const exampleLines: string[] = [];
  if (section.recapCard?.example) {
    const q = htmlToFullPromptText(section.recapCard.example.questionHtml);
    const steps = (section.recapCard.example.stepsHtml ?? [])
      .map((st) => htmlToFullPromptText(st))
      .filter(Boolean);
    if (q) {
      exampleLines.push(`- **Örnek Soru / Durum:** ${q}`);
    }
    steps.forEach((step, idx) => {
      exampleLines.push(`  ${idx + 1}. ${step}`);
    });
  }
  const activityExample = htmlToFullPromptText(section.activityExampleHtml);
  if (activityExample) {
    exampleLines.push(`- **Örnek Çözüm / Açıklama:** ${activityExample}`);
  }

  const noteAndWarningLines: string[] = [];
  const recapNote = htmlToFullPromptText(section.recapCard?.noteHtml);
  if (recapNote) noteAndWarningLines.push(`- **Önemli Not:** ${recapNote}`);
  for (const w of section.recapCard?.warningsHtml ?? []) {
    const wt = htmlToFullPromptText(w);
    if (wt) noteAndWarningLines.push(`- **Dikkat / Uyarı:** ${wt}`);
  }
  const notebookText = htmlToFullPromptText(section.notebookHtml);
  if (notebookText) noteAndWarningLines.push(`- **Defter / Ek Açıklama:** ${notebookText}`);

  const activityPrompt = htmlToFullPromptText(section.activityPromptHtml);

  const outcomeBlock =
    topicOutcomes.length > 0
      ? topicOutcomes
          .map((o, idx) => {
            const code = o.code?.trim() || o.learningOutcome?.code?.trim() || null;
            const desc = o.description?.trim() || 'Veri bulunamadı';
            const title = o.learningOutcome?.title?.trim();
            const prefix = code ? `**${code}** — ` : `${idx + 1}. `;
            const suffix = title && title !== desc ? ` *(Çatı kazanım: ${title})*` : '';
            return `- ${prefix}${desc}${suffix}`;
          })
          .join('\n')
      : '- Veri bulunamadı';

  const mediaLines: string[] = [];
  if (section.imageUrl) mediaLines.push(`- **Görsel URL:** ${section.imageUrl}`);
  if (section.imageAlt) mediaLines.push(`- **Görsel Açıklaması (alt):** ${section.imageAlt}`);
  if (section.imagePrompt) mediaLines.push(`- **Görsel Üretim/Seçim Açıklaması:** ${section.imagePrompt}`);
  if (section.diagramSvg) mediaLines.push(`- **Mevcut Diyagram:** Bu alt konuda kayıtlı bir SVG diyagramı bulunuyor.`);
  if (section.videoUrl) {
    mediaLines.push(`- **Mevcut Video URL (${section.videoType ?? 'belirtilmedi'}):** ${section.videoUrl}`);
  }
  if (section.videoPrompt) mediaLines.push(`- **Video / Animasyon Açıklaması:** ${section.videoPrompt}`);

  const evaluationBlock =
    evaluationQuestions && evaluationQuestions.length > 0
      ? evaluationQuestions
          .map((q, idx) => {
            const parts = [`${idx + 1}. **Soru:** ${q.questionText}`];
            if (q.options?.length) parts.push(`   - Seçenekler: ${q.options.join(' | ')}`);
            if (q.answerText) parts.push(`   - **Cevap:** ${q.answerText}`);
            if (q.explanation) parts.push(`   - **Açıklama:** ${q.explanation}`);
            return parts.join('\n');
          })
          .join('\n')
      : 'Veri bulunamadı';

  const checklistRows: string[] = [];
  checklistRows.push(`| Başlık | ${section.heading} | Sahne ? |`);
  if (definitionLines.length > 0) {
    checklistRows.push(`| Tanımlar | ${recapIntro ? recapIntro.slice(0, 70) : 'Tanım grubu maddeleri'} | Sahne ? |`);
  }
  if (fullExplanation) {
    checklistRows.push(`| Konu Anlatımı | Eksiksiz anlatım metnindeki her kavram ve açıklama | Sahne ? |`);
  }
  if (exampleLines.length > 0) {
    checklistRows.push(`| Örnekler | Alt konuda yer alan tüm örnek ve çözüm adımları | Sahne ? |`);
  }
  if (noteAndWarningLines.length > 0) {
    checklistRows.push(`| Önemli Açıklama / Uyarı | Not, dikkat ve defter kutularındaki tüm bilgiler | Sahne ? |`);
  }
  if (activityPrompt) {
    checklistRows.push(`| Etkinlik | Düşün / Dene / Hayal Et etkinliği ve yönlendirmesi | Sahne ? |`);
  }
  checklistRows.push(`| Değerlendirme | Pekiştirme sorusu ve cevabı (varsa kaynak soru) | Sahne ? |`);

  const continuationLines = [
    `- **Bölüm Sırası:** ${sectionOrder} / ${totalSections}`,
    `- **Önerilen Sabit Bölüm ID (\`chapter.id\`):** \`${effectiveChapterId}\``,
    `- **Önceki Alt Konu:** ${prevSection ? `${prevSection.heading} (ID: ${prevSection.id})` : 'Veri bulunamadı (bu ilk alt bölümdür)'}`,
    `- **Sonraki Alt Konu:** ${nextSection ? `${nextSection.heading} (ID: ${nextSection.id})` : 'Veri bulunamadı (bu son alt bölümdür)'}`,
  ].join('\n');

  return `# GÖREV

Sen Ders Takip için profesyonel eğitim videosu hazırlayan bir öğretim tasarımcısı, senarist ve animasyon yönetmenisin. Sana verilen sınıf, ders, kazanım ve konu anlatım bilgilerini inceleyerek yalnızca belirtilen alt konu için ayrıntılı bir video sahne ve animasyon planı hazırla. Konunun tamamını değil, yalnızca hedef alt konuyu işle.

Bu plan, Codex / kodlama ajanının doğrudan \`app/src/video-preview/\` mimarisine (\`PreviewLessonProject\` + \`chapters[]\` + React/HTML/CSS/SVG sahne bileşenleri) uygulayabileceği kadar net, eksiksiz ve yapılandırılmış olmalıdır.

---

# 1. HEDEF ALT KONU KİMLİĞİ

- **Platform adı:** Ders Takip
- **Sınıf seviyesi:** ${formatOrMissing(gradeName)}
- **Ders adı:** ${formatOrMissing(lessonName)}
- **Ünite adı:** ${formatOrMissing(unitName)}
- **Konu adı:** ${formatOrMissing(topic.title)}
- **Konu ID:** \`${topic.id}\`
- **Alt konu adı:** ${formatOrMissing(section.heading)}
- **Alt konu ID'si:** \`${section.id}\`
- **Sayfa URL:** ${formatOrMissing(pageUrl)}

---

# 2. BÖLÜMLEME VE DEVAMLILIK BİLGİSİ

${continuationLines}

> **Devamlılık kuralı:** Bu alt konu tek başına üretilen bağımsız bir bölüm (\`chapter\`) olsa da öğrenci izlediğinde bütün konunun doğal bir parçası gibi hissettirmelidir. ${prevSection ? `Başında "${prevSection.heading}" bölümüne kısa bir köprü kurulabilir; ancak uzun selamlama ("Merhaba arkadaşlar, bugün...") yapılmamalıdır.` : 'Doğrudan merak uyandıran bir görsel soru veya somut durumla başlanmalıdır.'} ${nextSection ? `Sonunda gereksiz kapanış yapılmamalı; "${nextSection.heading}" bölümüne yumuşak geçiş cümlesiyle bağlanmalıdır.` : 'Kısa ve net bir pekiştirme özetiyle tamamlanmalıdır.'}

---

# 3. İLGİLİ MEB KAZANIMI VE AÇIKLAMALARI

${outcomeBlock}

---

# 4. ALT KONUNUN EKSİKSİZ KONU ANLATIM METNİ

${fullExplanation || 'Veri bulunamadı'}

---

# 5. TANIMLAR

${definitionLines.length > 0 ? definitionLines.join('\n') : 'Veri bulunamadı'}

---

# 6. ÖRNEKLER

${exampleLines.length > 0 ? exampleLines.join('\n') : 'Veri bulunamadı'}

---

# 7. ÖNEMLİ AÇIKLAMALAR VE UYARILAR

${noteAndWarningLines.length > 0 ? noteAndWarningLines.join('\n') : 'Veri bulunamadı'}

---

# 8. ETKİNLİKLER

${activityPrompt || 'Veri bulunamadı'}

---

# 9. DEĞERLENDİRME SORULARI VE CEVAPLARI

${evaluationBlock}

---

# 10. İLGİLİ GÖRSEL, ANİMASYON VE MATERYAL AÇIKLAMALARI

${mediaLines.length > 0 ? mediaLines.join('\n') : 'Veri bulunamadı'}

---

# 11. ZORUNLU VİDEO ÜRETİM KURALLARI

- Konu anlatımındaki önemli hiçbir bilgi atlanmamalı.
- İçerik sırf kısa video elde etmek için özetlenmemeli.
- Her önemli kavram yeterince açıklanmalı.
- Zor kavramlar görsel örneklerle anlatılmalı.
- Gerektiğinde bir kavram birkaç sahneye bölünmeli (Tek Ekran = Tek Bilgi).
- Sahne süresi içeriğin anlaşılması için yeterli olmalı; gereksiz uzatma ve tekrar yapılmamalı.
- Tek sahneye çok fazla bilgi sıkıştırılmamalı.
- Seslendirme, görsel hareketlerle ve \`cueBeats\` ifadeleriyle uyumlu olmalı.
- Öğrencinin sınıf seviyesine uygun, doğal ve anlaşılır Türkçe kullanılmalı.
- Video, düz slayt veya arka arkaya yazı gösterimi olmamalı; gerçek animasyonlar, hareketli şemalar, karşılaştırmalar ve görsel örnekler kullanılmalı.
- Ekrandaki yazılar kısa, anlaşılır ve okunabilir olmalı.
- Önceden belirlenen dengeli koyu gri-mavi oynatıcı kabuğu (\`#303B4B\` yönü) ile yüksek kontrastlı, göz yormayan ve rahat okunan görsel dil korunmalı.
- Metinler ve şekiller üst üste gelmemeli; önemli animasyonların üzerine açıklama metni bindirilmemeli.
- Uzun başlık/metinler küçültülmek yerine uygun satırlara bölünmeli; ekran sınırları aşılmamalı ve alt altyazı alanı (\`y >= 635\`) boş bırakılmalı.
- Mobil ekran görünümü dikkate alınmalı.
- Gereksiz giriş ("Merhaba arkadaşlar...") ve gereksiz kapanış sahneleri kullanılmamalı.
- Kaynak veride yer almayan bilgi, tarih, söz veya istatistik uydurulmamalı.

---

# 12. BEKLENEN ÇIKTI FORMATI

> **ZORUNLU ÇIKTI FORMATI (KESİN KURAL):** Yanıtının tamamını **tek bir kopyalanabilir Markdown kod bloğu** içinde (\`\`\`markdown değil, iç içe kod/JSON bloklarının dış bloğu bozmaması için **dört ters tırnakla: \`\`\`\`markdown ... \`\`\`\`**) ver. Bu kod bloğunun **dışına hiçbir giriş cümlesi, açıklama, selamlama, özet veya kapanış notu yazma**; içerideki alt kod/JSON blokları için üç ters tırnak (\`\`\`) kullan ve tüm çıktıyı eksiksiz biçimde tek blok hâlinde teslim et.

1. **Bölüm Özeti & Sabit Bölüm Tanımı (\`PreviewChapterDefinition\`):**
   - \`id: "${effectiveChapterId}"\`
   - \`order: ${sectionOrder}\`
   - \`sectionId: ${JSON.stringify(section.id)}\`
   - \`title: "${section.heading}"\`
   - \`sceneIds: [...]\`
2. **Ayrıntılı Sahne Planı (\`scenes[]\`):** Her sahne için:
   - \`id\`, \`order\`, \`title\`, \`phase\`, \`durationSec\`, \`transition\`
   - \`archetype\` (\`process-flow\`, \`before-after\`, \`data-visualization\`, \`macro-focus\`, \`knowledge-challenge\`, \`spatial-transformation\`, \`timeline-map\`, \`interface-simulation\`)
   - \`visualTransformation\` (başlangıç durumu → hareket/dönüşüm → sonuç)
   - \`safeLayoutZones\` (başlık, ana görsel ve kısa etiketlerin çakışmayan güvenli alanları)
   - \`onScreenTexts\` (kısa ekran metinleri)
   - \`narrationScript\` ve \`narrationSegments\` (\`pauseAfterSec\` dahil)
   - \`cueBeats\` (seslendirmede birebir geçen ifade → tetiklenen görsel olay)
3. **İçerik-Kapsama Kontrol Listesi** (aşağıdaki tabloyu eksiksiz doldur):

| Kategori | Kaynak Bilgi | Anlatıldığı Sahne |
| --- | --- | --- |
${checklistRows.join('\n')}
`;
}
