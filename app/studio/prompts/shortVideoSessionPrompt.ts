import type { buildTopicPromptData } from './topicPromptData';
import type { TopicSection } from '@/app/ders/dersHelpers';

type TopicPromptData = ReturnType<typeof buildTopicPromptData>;

function stripHtml(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export function buildShortVideoSlug(topicSlug: string | null | undefined, sectionHeading: string): string {
  const trMap: Record<string, string> = {
    ç: 'c', Ç: 'c', ğ: 'g', Ğ: 'g', ı: 'i', İ: 'i', ö: 'o', Ö: 'o', ş: 's', Ş: 's', ü: 'u', Ü: 'u',
  };
  const slugify = (text: string) =>
    text
      .split('')
      .map((ch) => trMap[ch] ?? ch)
      .join('')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48);

  const base = slugify(topicSlug || 'konu');
  const part = slugify(sectionHeading || 'bolum');
  return `short-${base}-${part}`.slice(0, 88);
}

const SHORT_MASTER_INSTRUCTION = `# DERS TAKİP – DİKEY SHORT / REELS / TIKTOK VİDEO ÖNİZLEMESİ OLUŞTURMA GÖREVİ

Sen kıdemli bir eğitim teknolojileri uzmanı, kısa dikey video (YouTube Shorts / Instagram Reels / TikTok) yönetmeni, pedagoji uzmanı ve React/SVG animasyon geliştiricisisin.

Görevin, aşağıda verilen **tek bir alt konu başlığı** için Ders Takip'in mevcut \`/video-onizleme\` canlı önizleme altyapısını kullanarak **9:16 dikey formatta (1080×1920 oranlı), yüksek etkileşimli bir Short video önizlemesi** hazırlamaktır.

## 1. KRİTİK ÇALIŞMA KURALLARI (ZORUNLU)

1. **HEMEN MP4 ÜRETME:** FFmpeg çalıştırma, MP4/WebM render etme, dosya dışa aktarma yapma. Normal video önizleme yolundaki gibi canlı React/SVG + Azure TTS (\`/api/video-preview/tts\`) önizlemesi oluştur ve kullanıcıya **açılabilir önizleme linkini** ver (\`http://localhost:3000/video-onizleme/<short-slug>\`).
2. **Mevcut Sistemi Koru:** \`app/studio/\` hattına ve mevcut 16:9 ders videolarına dokunma. Önce \`docs/VIDEO_SYSTEM_RULES.md\`, \`app/src/video-preview/types.ts\`, \`app/src/video-preview/timeline.ts\` ve \`app/src/video-preview/topicVideoRegistry.ts\` dosyalarını oku.
3. **Dikey 9:16 Kadraj (Shorts/TikTok/Reels):** Bu bir yatay ders videosu değil; **telefonda tam ekran izlenen dikey (9:16)** mikro-eğitim videosudur.
   - Güvenli alan (safe zone) bırak: Üst ~%12 ve alt ~%18 (altyazı, kullanıcı adı ve buton alanları) kritik bilgi koyma.
   - Büyük, net, telefonda 1 saniyede okunabilen tipografi kullan (başlıklar iri, kart başına en fazla 6–10 kelime).
   - Öğeleri yan yana sıkıştırmak yerine **alt alta dikey akışla** yerleştir.
4. **Süre, Tempo ve Kanca (40–48 sn):**
   - İdeal hedef **40–46 saniye**, en fazla **50 saniye**.
   - **İlk 3 saniye Kanca (Hook):** Uzun giriş/selamlama ("Hey! ... mı?") yazma! Doğrudan çatışma, şaşırtıcı hata veya "DUR!" anıyla başla (ör. *"Sunumunu böyle hazırlama!"*, *"Bu slaytı okuyabildin mi?"*).
   - **4 hızlı sinematik sahne (kart yığını YOK!):**
     1. **Kaos + Fiziksel Kavram (10–12 sn):** Chibi olayın içinde (uçuşan/çatlayan/dönen nesneler) + kavramları metin kutusu değil fiziksel nesnelerle göster.
     2. **Split-Screen Manga Paneli (10–12 sn):** İkiye bölünmüş ekranda zıt örnekler/karakterler üzerinden karşılaştırma.
     3. **Oyun Haritası / Basamak Yolculuğu (10–12 sn):** Liste kartı değil; chibi karakterin sırayla zıpladığı 3–5 basamaklı merdiven/yolculuk.
     4. **Senaryolu İki Kapı Sorusu + Geri Sayım (10–12 sn):** Bariz yanlış şık yerine gerçek hedef kitle/durum senaryosu, **dairesel geri sayım halkası**, doğru cevap konfetisi ve *"Parmağınla göster! Konuyu ve testini Derstakip.net'te çöz!"* çağrısı *(15 yaş altı/çocuklara özel videolarda yorumlar kapalı olabileceği için "yorumlara yaz"a güvenme)*.
5. **Anime / Manga Görsel Tarzı (Olayın İçinde Karakter!):**
   - Short'lar kesinlikle "anime görünümlü slayt / kart okutma" **olmamalıdır**. Karakter kenarda durup kart okumaz; **olayı yaşar**.
   - **Cel-shaded anime / manga estetiği** kullan: kalın siyah mürekkep konturlar (\`#0F172A\`, \`strokeWidth: 4.5–6\`), offset comic shadow, radyal hız çizgileri (yalnız vurgu anında), halftone köşe noktaları, canlı gündüz anime renkleri ve ifadeli **chibi/anime karakter** (\`panic\`, \`think\`, \`idea\`, \`happy\`, \`cheer\`).
   - Aynı ekranda duran öğeler baştan net (\`opacity: 1\`) olsun; tahmini \`progress\` ile soluk bekletme veya parlama yapma.
6. **Geçiş & Olay Sesleri, Karaoke Altyazı ve Canlı Seslendirme:**
   - \`VideoPreviewPlayer\` içinde mutlaka \`aspectRatio="9:16"\`, \`defaultVoice="gemini:Kore"\`, \`defaultShowSubtitles\`, \`enableTransitionSfx\` ve \`hideStageCounter\` kullan (\`9:16\` modunda 3 kelimelik aktif sarı vurgulu karaoke altyazı ve hafif prosedürel BGM otomatik açılır).
   - Anlamlı anlarda \`app/src/video-preview/sfx.ts\` içindeki \`playShortEventSfx\` ile **impact** (DUR!/kaos), yükselen \`pitchMul\` ile **pop** (her basamakta/kavramda), her saniye **tick** (\`3-2-1\` sayacı) ve **victory** (doğru cevap) seslerini çal (sadece \`isPlaying\` iken).
   - Hareketlerde **yaylanma (spring pop)**, darbe anında kısa ekran sarsıntısı, basamaklar arası **parabolik zıplama yayı** ve doğru cevapta **hareketli konfeti** kullan; maskotta göz kırpma ve konuşurken hafif ağız hareketi olsun.
   - Seslendirme metni kısa, ritmik, nefesli cümlelerden oluşsun; ansiklopedi dili kullanma.
7. **Ses–Animasyon Senkronu ve Sıralı Gösterim:**
   - Tüm aşama/madde/vurgu geçişlerini \`app/src/video-preview/timeline.ts\` içindeki \`cueStage\`, \`hasReachedCue\` ve \`cueProgress\` yardımcılarıyla \`narrationScript\` içindeki **gerçek sözcüklere** bağla. Birden fazla adım veya madde varsa her biri seslendirmede ayrı bir kısa cümlede okunsun ve ekranda yalnızca okunduğu anda tek tek görünsün. Sabit \`progress < 0.30\` kesimleri veya render içinde ref okuma/yazma (\`react-hooks/refs\`) kullanma; \`Math.sin/cos/tan\` sonuçlarını \`.toFixed(2)\` ile yuvarla.
   - Teslim öncesi \`npm run validate:video\`, \`eslint\` ve \`npx tsc --noEmit\` çalıştır.
8. **Seslendirme Dili (Doğal ve Enerjik):**
   - Robotik veya ansiklopedik yazma; 5–9. sınıf öğrencisine hitap eden samimi, net, akıcı ve enerjik bir öğretmen tonu kullan.
   - Günlük yaşam örneklerini yetişkin dünyasından (matkap, merdiven, ev tamiri vb.) değil; **öğrencinin kendi okul, sınıf ve arkadaşlık dünyasından** (kalem/silgi paylaşımı, ders notu/kitap paylaşımı, zorda kalan arkadaşına destek olma vb.) seç.
   - Ekrandaki kısa metni birebir okuma; seslendirme açıklar ve örneklendirir.
   - Ekrana konan her görsel, adım ve madde mutlaka seslendirmede tek tek açıklanır; sesin değinmediği hiçbir öğe ekranda bırakılmaz.
   - Ses dosyasını sen üretme; sadece \`narrationScript\` yaz (sesi kullanıcı önizleme sayfasında seçer).

## 2. ÇIKTI VE TESLİM

- Projeyi \`app/src/video-preview/data/\` ve sahneleri \`app/src/video-preview/scenes/<short-slug>/\` altında oluştur.
- \`app/video-onizleme/<short-slug>/page.tsx\` sayfasını ve gerekirse \`topicVideoRegistry.ts\` kaydını ekle. *(Not: Ana konunun 16:9 ders videosunun yerine geçmemeli; bu ayrı bir dikey short önizleme rotasıdır.)*
- Önizleme ekranında 9:16 dikey sahneyi merkezde telefon oranında rahat izlenecek şekilde göster.
- Görev sonunda kullanıcıya:
  1. Canlı önizleme linkini (\`http://localhost:3000/video-onizleme/<short-slug>\`),
  2. Sahne listesini ve tahmini toplam süreyi,
  3. Onay sonrası MP4'e dönüştürmeye hazır olup olmadığını bildir.`;

export function buildShortVideoSessionPrompt(params: {
  topicData: TopicPromptData;
  section: TopicSection;
  topicSlug?: string | null;
}): string {
  const { topicData, section, topicSlug } = params;
  const shortSlug = buildShortVideoSlug(topicSlug, section.heading);
  const bodyText = stripHtml(section.html);
  const notebookText = stripHtml(section.notebookHtml);
  const activityText = stripHtml(section.activityPromptHtml);

  const lines: string[] = [
    SHORT_MASTER_INSTRUCTION,
    '',
    '---',
    '',
    '## HEDEF ALT KONU BİLGİLERİ',
    '',
    `- **Önerilen Short Slug:** \`${shortSlug}\``,
    `- **Önizleme Rotası:** \`/video-onizleme/${shortSlug}\``,
    `- **Sınıf:** ${topicData.grade}`,
    `- **Ders:** ${topicData.lesson}`,
    `- **Ünite:** ${topicData.unit}`,
    `- **Ana Konu:** ${topicData.topic}`,
    `- **Hedef Alt Konu Başlığı:** **${section.heading}**`,
    `- **Kaynak Sayfa:** ${topicData.pageUrl}`,
  ];

  if (topicData.outcomes.length > 0) {
    lines.push('', '### İlgili Kazanımlar');
    for (const outcome of topicData.outcomes) {
      lines.push(`- ${outcome}`);
    }
  }

  if (bodyText) {
    lines.push('', '### Alt Konu İçeriği (Tek Kaynak)', bodyText);
  }

  if (notebookText) {
    lines.push('', '### Kısa Özet / Defter Notu', notebookText);
  }

  if (activityText) {
    lines.push('', '### İlgili Etkinlik / Soru Fikri', activityText);
  }

  if (section.imageUrl) {
    lines.push('', `- **Alt Konu Görseli (varsa):** ${section.imageUrl}`);
  }

  lines.push(
    '',
    '---',
    '',
    'Yukarıdaki **tek alt konu başlığı** için hemen MP4 üretmeden **9:16 dikey Short video önizlemesini** oluştur ve bana açabileceğim önizleme linkini ver.'
  );

  return lines.join('\n');
}
