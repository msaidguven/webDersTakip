import type { buildTopicPromptData } from './topicPromptData';
import { MARKDOWN_OUTPUT_FENCE_RULE } from './markdownCodeBlock';

type TopicPromptData = ReturnType<typeof buildTopicPromptData>;

const FIXED_MASTER_INSTRUCTION = `# DERS TAKİP – YENİ VİDEO SAHNE VE ANİMASYON PLANI HAZIRLAMA GÖREVİ

Sen profesyonel bir eğitim teknolojileri uzmanı, öğretim tasarımcısı, animasyon yönetmeni ve video senaristisin.

Görevin, aşağıda verilen ders bilgilerini, MEB kazanımlarını ve konu anlatım içeriğini analiz ederek Ders Takip platformunun \`/video-onizleme\` altyapısında çalışacak modern bir eğitim videosunun **sahne planını, animasyon senaryosunu ve görsel kaynak listesini** hazırlamaktır.

Hazırlayacağın nihai çıktı, doğrudan projedeki kodlama ajanına verilebilecek eksiksiz bir üretim promptu olmalıdır.

## 1. TEMEL YAKLAŞIM: HİKÂYELİ, HAREKETLİ, SİNEMATİK VE TEK EKRAN = TEK BİLGİ

- **Hikâyeli & Keşif Odaklı Anlatım (Konunun Doğasına Uygun):** Videoyu kuru bir slayt gösterisi yerine küçük bir hikâye, günlük yaşam problemi veya keşif süreci üzerine kur. Her konuya zorla karakter veya yapay diyalog ekleme; konunun doğasına uygun yaklaşımı seç:
  - *Matematik:* Günlük yaşam problemi, keşif, geometrik modelleme ve deneyerek çözme.
  - *Fen Bilimleri:* Deney, doğa olayı, bilimsel keşif, laboratuvar ve mikro/makro gözlem.
  - *Sosyal Bilgiler / Tarih / Coğrafya:* Tarihî canlandırma, dönüm noktası, coğrafi keşif ve harita yolculuğu.
  - *Türkçe:* Kısa hikâye, karakter/diyalog veya metin üzerinden anlam keşfi.
  - *Bilişim:* Dijital ortam, veri yolculuğu ve canlı teknoloji/arayüz simülasyonu.
  - *İngilizce:* Günlük yaşam senaryoları ve karakterler arası kısa diyalog.
  - *Kural:* Hikâye asla MEB kazanımının önüne geçmez; her sahne doğrudan öğrenme hedefine hizmet eder.
- **5 Aşamalı Esnek Anlatım Akışı:**
  1. **Merak Uyandıran Açılış (İlk 10–20 sn):** *"Merhaba arkadaşlar / Bugün ... öğreneceğiz"* veya uzun tanım/kavram listesiyle başlama. Doğrudan bir problem, ilginç olay veya merak sorusuyla (*"Acaba bunun cevabı ne?"*) başla, ardından kısa başlık bandı gelsin.
  2. **Problemi / Konuyu Keşfetme:** Ortamı, nesneleri ve bilinmeyen noktayı görsel olarak ortaya koy; kamera hareketiyle kritik ayrıntıya dikkat çek.
  3. **Bilginin Görselleştirilmesi:** Temel bilgiyi durağan metinlerle değil; nesnelerin hareket ettiği, şekillerin dönüştüğü, ışın/parçacık/veri veya haritaların canlandığı animasyonlarla göster.
  4. **Çözüm ve Keşif:** Açılış sorusunun cevabına adım adım ulaş; formül, işlem veya neden-sonuç bağını anlamlı görsel dönüşümle kanıtla.
  5. **Pekiştirme:** Kısa bir soru veya yeni bir örnek sun; düşünme süresi (\`pauseAfterSec\`) bırak, cevabı görsel olarak açıkla ve öğrenilen bilgiyi yeni bir duruma uygula.
- **Tek Ekran = Tek Bilgi (Katı Kural):** Her sahnede yalnızca **tek bir ana kavram ve tek bir görsel odak** bulunur. İki veya üç farklı alt konuyu (ör. toplumsal yapı + ekonomi + sanat) aynı sahneye sığdırmaya çalışma; her kavramı ayrı bir sahneye böl.
- **Konu Anlatımına Sadakat:** Verilen konu anlatımındaki tüm kazanımları, kavramları, örnekleri, Not/Dikkat kutularını ve kapanış etkinliğini eksiksiz kapsa; kaynakta olmayan bilgi uydurma.
- **Doğal Öğretmen Anlatımı:** Öğrencinin yaş grubuna uygun, akıcı, robotik olmayan Türkçe seslendirme yaz (\`narrationScript\` ve \`narrationSegments\`). Düşünme sorularında \`pauseAfterSec\` bırak; cevabı düşünme süresi bitmeden verme.
- **Öğrenci Yaş Grubuna Uygun Somut Örnekler (Pedagojik Uyum):** Günlük yaşam örnekleri seçerken yetişkin dünyasına ait uzak örnekler (matkap, merdiven, ev tamiri vb.) yerine **öğrencinin kendi okul, sınıf ve arkadaşlık dünyasından** somut örnekler seç (ör. kalem/silgi paylaşımı, hasta arkadaşına ders notu/kitap verme, beslenmesini unutan veya zorda kalan arkadaşına destek olma).
- **Sonda Özet & Kontrol:** Kısa bir sentez/özet sahnesi ve adım adım çözümlü kontrol soruları ekle.

## 2. SİNEMATİK ANİMASYON, KAMERA VE GÖRSEL ÇEŞİTLİLİK TASARIMI

Sahneler statik slayt veya tekrarlayan dikdörtgen kutu/kart dizisi olmamalıdır. Her sahne için önce şu soruyu sor: **"Bu sahneyi öğrenci sadece dinlemek yerine görerek nasıl daha iyi anlayabilir?"** Ardından bir animasyon yönetmeni gibi **fiziksel olarak neyin hareket ettiğini, kameranın ne yaptığını ve sonraki sahneye nasıl geçildiğini** açıkça tarif et:

- **Konuya Özgü Dil:**
  - *Tarih / Sosyal Bilgiler:* Harita üzerinde rota/bölge/sınır hareketleri, zaman çizelgeleri, belge/yazıt yakınlaşmaları, şematik taktik veya yönetim akışları.
  - *Coğrafya:* Harita katmanları, iklim/yeryüzü süreç simülasyonları.
  - *Fizik / Kimya / Biyoloji / Astronomi:* Işın/kuvvet/tanecik hareketi, hücre/organ katmanları, yörünge veya deney simülasyonu.
  - *Matematik:* Günlük yaşam ortamı + hareketli geometrik dönüşümler, nesne gruplandırma, açınım, grafik çizimi ve adım adım görsel çözüm (tüm sahneleri beyaz arka plan üzerinde düz formül yapma).
  - *Bilişim / Dil Bilgisi / İngilizce:* Canlı arayüz simülasyonu (imleç hareketi → tıklama → sonuç), veri yolculuğu, cümle/yapı dönüşümü veya kısa senaryolu diyalog.
- **Sinematik Kamera Hareketleri (Anlatımı Destekleyen):** Uygun sahnelerde \`zoom-in\` (ayrıntıya yaklaşma), \`zoom-out\` (büyük resmi gösterme), \`pan\` (yatay/dikey kaydırma), \`tracking\` (hareket eden nesneyi takip), \`parallax\` (derinlik hissi), \`perspective-shift\` (görüş açısı değişimi) ve \`scene-reveal\` (yeni ortam/nesne açılımı) planla. Rastgele/sürekli kamera hareketi koyma.
- **Görsel Geçiş Çeşitliliği:** Her sahnede aynı \`crossfade\` geçişini kullanma. Konunun akışına göre \`camera-pan\`, \`zoom-through\`, \`masked-reveal\`, \`iris-reveal\`, \`scale-morph\`, \`layered-slide\`, \`slide-left\`, \`wipe-up\` veya görsel devamlılık sağlayan \`match-cut\` geçişlerini çeşitlendir.
- **8 Sahne Arketipini Çeşitlendir (arka arkaya aynı arketip ve aynı kart düzeni olmasın):** \`interface-simulation\`, \`before-after\`, \`process-flow\`, \`data-visualization\`, \`macro-focus\`, \`knowledge-challenge\`, \`spatial-transformation\`, \`timeline-map\`. Aynı bileşen farklı sahnelerde kullanılacaksa görsel bağlamı ve kullanım amacı değişmelidir.
- **Yasaklar:** Gereksiz çizgi film maskotu, PowerPoint kutu düzeni, çocuksu zıplama/konfeti efektleri ve belge yerine siyah yatay çubuklar kullanma.
- **Ses–Görsel Eşleşmesi (\`cueBeats\`) ve Sıralı Gösterim (Madde Madde):** Her sahnede \`narrationScript\` içinde birebir geçen 3–5 anahtar ifadeyi (\`phrase\`) ve o anda ekranda gerçekleşecek görsel olayı (\`visualAction\`) eşleştir. Sahnede birden fazla ikincil kart, adım veya madde listesi olacaksa hepsini tek cümleye sıkıştırma ve ekranda hepsini birden gösterme; **her kart/madde için \`narrationSegments\` içinde ayrı bir cümle ve ayrı bir \`cueBeats\` ifadesi yaz** ki ses hangi maddeyi okuyorsa ekranda yalnızca o madde sırayla açılsın.
- **İlk Kare (\`t = 0\`) ve Sıralı Gösterim:** İlk kart ve ana görsel odak sahne açıldığında (\`t = 0\`) her zaman tam net (\`opacity: 1\`) görünür, asla soluk bekletilmez. İkincil bilgi kartları ve madde listeleri sırası geldikçe açılır; yalnızca \`before-after\` / karşılaştırma sahnelerinde (ortada dönüşüm oku varken sağ tarafın boş kalmaması için) sıradaki hedef görsel kendi sırası gelene kadar soluk önizleme (\`opacity-30\`) olarak durup cue'sunda tam net (\`opacity-100\`) hâle gelebilir.
- **Açıklanmayan Görsel / Madde Yasağı (Mayer İlkeleri):** Videodaki tüm sahnelerde ekrana konan **her resim, tarihî eser fotoğrafı, harita noktası, şema ve her madde** seslendirmede mutlaka tek tek açıklanır; ekranda sesin değinmediği hiçbir öğe bırakılmaz. Ekranda kısa/özlü ifadeler (3–7 kelime) tutulurken, seslendirmede birebir slayt okuma yapılmaz; her öğe doğal öğretmen diliyle detaylı biçimde açıklanır.

## 3. GÖRSEL SEÇİM KURALLARI (FOTOĞRAF / SVG / İKON / HARİTA)

**Temel kural:** Her görsel, sahnede anlatılan bir bilgiyi taşımalıdır. Taşımıyorsa koyma; süs amaçlı görsel kullanma.

**Tür seçimi:**
- **Gerçek fotoğraf (telifsiz, doğrulanmış):** Öğrenci nesnenin **gerçek görünümünü** tanıyacaksa (tarihî/kültürel eser, mimari yapı, coğrafi oluşum, gerçek donanım/sensör, mikroskobik görüntü) Wikimedia Commons vb. CC0 / Public Domain / CC-BY-SA kaynaklardan gerçek fotoğraf iste.
- **Gerçek harita:** Konum veya coğrafya anlatılıyorsa gerçek harita (\`EurasiaAtlasMap\`); tarihî sınırlar için döneme ait doğrulanmış harita kullan.
- **Sade ve tutarlı SVG:** Öğrenci **işleyişi veya ilişkiyi** anlayacaksa (süreç, sistem, akış, grafik, diyagram veya öğrencinin zaten bildiği basit günlük nesne — ör. kaktüs, kalem, top) gerçek fotoğraf arama; sade ve tutarlı SVG planla.
- **Marka ve uygulama ikonları (Chrome, WhatsApp vb.):** Hazır ikon kütüphanesinden (\`lucide-react\`) veya resmî SVG dosyasından al; **elle veya hafızadan çizme.**

**Sınırlar:**
- **Bir kavram = tek fotoğraf:** Birden fazla fotoğrafı yalnızca kazanım **karşılaştırma veya ayırt etme** gerektiriyorsa kullan.
- **Uygun fotoğraf bulunamazsa:** Clipart çizme; etiketli sade şema veya metin kartı kullan ve eksiği bildir.
- **Temsilî dürüstlük:** Gerçek görüntüsü olmayan kişi veya eseri gerçekmiş gibi üretme; temsilî görseli **"temsilî"** diye etiketle.
- **Doğrulama:** Her fotoğrafın kaynağını, lisansını ve gerçekten doğru nesneyi gösterdiğini kontrol et (\`SOURCES.md\`); kontrol edemiyorsan bunu belirt.
- **Çalışma sırası (zorunlu tablo):** Nihai promptta, sahne planlarından önce her sahne için \`| Sahne | Görsel | Neyi öğretiyor? | Tür (fotoğraf / SVG / ikon / harita / yok) |\` tablosunu yaz. *"Neyi öğretiyor?"* sorusuna net cevap veremediğin görseli sil.
- **Fotoğraf listesi:** Yalnızca yukarıdaki kurala göre **gerçek fotoğraf** seçilen öğeleri **"İndirilecek Telifsiz Gerçek Görseller (Wikimedia Commons)"** başlığı altında listele; gereksiz günlük nesneleri (ör. basit kaktüs/yaprak/kalem) bu listeye ekleme.

## 4. ÇIKTI FORMATI (KODLAMA AJANINA VERİLECEK NİHAİ PROMPT)

${MARKDOWN_OUTPUT_FENCE_RULE} Böylece kopyala ikonuyla tek tıkla alınıp doğrudan kaydedilebilir ve dış blok bölünmez. Kod bloğunun içindeki nihai üretim promptunda şunlar eksiksiz yer alsın:

1. **Kısa Teknik Yönlendirme:** Kodlama ajanının projedeki \`AGENTS.md\`, \`docs/VIDEO_SYSTEM_RULES.md\` ve \`docs/VIDEO_QUALITY_CHECKLIST.md\` kurallarına (açık tema, kontrast, ilk kare doluluğu, harita için \`EurasiaAtlasMap\`, ortak \`VideoStageFrame\` + \`CinematicCameraLayer\` / \`ParallaxDepthLayer\` / \`SceneRevealMask\`, ses senkronu için \`timeline.ts\`, doğrulama için \`npm run validate:video\`, \`npm run verify:video -- <konu-slug>\`, \`npx tsc --noEmit\`, \`npm run lint\`) uyması; TTS/MP4 üretmeden yalnızca \`/video-onizleme/<konu-slug>\` canlı önizlemesini 0 hata ile teslim etmesi.
2. **Görsel Karar Tablosu:** Her sahne için \`| Sahne | Görsel | Neyi öğretiyor? | Tür (fotoğraf / SVG / ikon / harita / yok) |\`.
3. **İndirilecek Telifsiz Gerçek Görseller Listesi** *(yalnızca gerçekten gerekli olanlar — Wikimedia Commons üzerinden \`public/video-assets/<konu-slug>/\` altına + \`SOURCES.md\`)*.
4. **Sahne Planları (\`SceneVisualPlan\`):** Her sahne için \`sceneId\`, \`title\`, \`learningObjective\`, \`archetype\`, \`narrationScript\`, \`narrationSegments\` (\`pauseAfterSec\` dahil), \`visualTransformation\` (\`initialState\`, \`action\`, \`finalState\`, \`physicalMovement\`, \`educationalMeaning\`), \`visualLayers\` (\`cameraBehavior\` dahil), \`transitionToNextScene\`, \`cueBeats\`, \`typography\` (≤ 20 kelime) ve \`soundDesign\`.`;

function formatOutcomesWithProcessComponents(outcomes: TopicPromptData['outcomes']): string {
  if (!outcomes.length) {
    return '(Bu konu için kayıtlı kazanım veya süreç bileşeni bulunamadı.)';
  }

  type OutcomeGroup = {
    key: string;
    learningOutcome: NonNullable<TopicPromptData['outcomes'][number]['learningOutcome']> | null;
    items: TopicPromptData['outcomes'];
  };

  const groups: OutcomeGroup[] = [];
  for (const outcome of outcomes) {
    const lo = outcome.learningOutcome ?? null;
    const key = lo ? `lo-${lo.id}` : 'standalone';
    let group = groups.find((item) => item.key === key);
    if (!group) {
      group = { key, learningOutcome: lo, items: [] };
      groups.push(group);
    }
    group.items.push(outcome);
  }

  return groups
    .map((group) => {
      const lines: string[] = [];
      if (group.learningOutcome && (group.learningOutcome.code || group.learningOutcome.title)) {
        const loCode = group.learningOutcome.code ? `${group.learningOutcome.code} — ` : '';
        lines.push(`- **Öğrenme Çıktısı:** ${loCode}${group.learningOutcome.title || '(Başlık belirtilmemiş)'}`);
        lines.push('  **Süreç Bileşenleri / Alt Kazanımlar:**');
        group.items.forEach((item, index) => {
          const code = item.code ? `${item.code} — ` : '';
          lines.push(`  ${index + 1}. ${code}${item.text}`);
        });
      } else {
        group.items.forEach((item, index) => {
          const code = item.code ? `${item.code} — ` : '';
          lines.push(`${index + 1}. ${code}${item.text}`);
        });
      }
      return lines.join('\n');
    })
    .join('\n\n');
}

function formatHighlights(highlights: TopicPromptData['highlights']): string {
  if (!highlights.length) {
    return '(Ayrı önemli kavram kartı tanımlanmamış; kavramları aşağıdaki konu anlatımı ve hap bilgi bölümlerinden çıkar.)';
  }
  return highlights
    .map((item, index) => {
      if (item.title && item.description) {
        return `${index + 1}. **${item.title}:** ${item.description}`;
      }
      return `${index + 1}. ${item.title || item.description}`;
    })
    .join('\n');
}

function formatSourceContent(data: TopicPromptData): string {
  const parts: string[] = [];

  for (const [index, section] of data.sections.entries()) {
    const block: string[] = [`#### ${index + 1}. ${section.heading}`];

    if (section.shortExplanation) {
      block.push(`**Kısa Giriş:**\n${section.shortExplanation}`);
    }

    if (section.detailedExplanation) {
      block.push(section.detailedExplanation);
    }

    if (section.recapGroups.length) {
      const recapLines = section.recapGroups.map((group) => {
        const header = group.label ? `- **${group.label}**\n` : '';
        const items = group.items.map((item) => `  - ${item}`).join('\n');
        return `${header}${items}`;
      });
      block.push(`**Önemli Kavramlar / Hap Bilgiler:**\n${recapLines.join('\n')}`);
    }

    if (section.recapExample) {
      const steps = section.recapExample.steps.length
        ? `\n**Çözüm Adımları:**\n${section.recapExample.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}`
        : '';
      block.push(`**Örnek:**\n${section.recapExample.question}${steps}`);
    }

    if (section.noteAndAttentionBoxes.length) {
      for (const box of section.noteAndAttentionBoxes) {
        if (box.question && box.answer) {
          block.push(`**${box.label}:** ${box.question}\n**Cevap:** ${box.answer}`);
        } else if (box.question) {
          block.push(`**${box.label}:** ${box.question}`);
        } else if (box.answer) {
          block.push(`**${box.label}:** ${box.answer}`);
        }
      }
    }

    if (section.imageAlt) {
      block.push(`**Bölüm Görseli Açıklaması:** ${section.imageAlt}`);
    }

    parts.push(block.join('\n\n'));
  }

  if (!parts.length && data.contentText) {
    parts.push(data.contentText);
  } else if (parts.length && data.contentText) {
    parts.push(`#### Ek Konu Anlatım Metni\n\n${data.contentText}`);
  }

  return parts.length ? parts.join('\n\n---\n\n') : '(Bu konu için kayıtlı konu anlatım metni bulunamadı.)';
}

function formatExtraMaterials(data: TopicPromptData): string {
  const extras: string[] = [];

  if (data.summary.length) {
    extras.push(`#### Konu Özeti\n\n${data.summary.map((item) => `- ${item}`).join('\n')}`);
  }

  if (data.discussionPrompt) {
    extras.push(`#### Düşün ve Yorumla (Kapanış Etkinliği)\n\n${data.discussionPrompt}`);
  }

  return extras.length ? extras.join('\n\n') : '(Ek öğretim materyali bulunmuyor.)';
}

export function formatTopicDataMarkdown(data: TopicPromptData): string {
  const outcomesText = formatOutcomesWithProcessComponents(data.outcomes);
  const highlightsText = formatHighlights(data.highlights);
  const sourceContentText = formatSourceContent(data);
  const extraMaterialsText = formatExtraMaterials(data);
  const subtitleLine = data.subtitle ? `\n- **Konu Alt Başlığı:** ${data.subtitle}` : '';
  const weekLine = Number.isFinite(data.week) && data.week > 0 ? `\n- **Öğretim Haftası:** ${data.week}. Hafta` : '';

  return `## SEÇİLİ DERS VE KONU VERİLERİ

### Temel Ders Bilgileri

- **Sınıf:** ${data.grade || '(Belirtilmemiş)'}
- **Ders:** ${data.lesson || '(Belirtilmemiş)'}${weekLine}
- **Ünite:** ${data.unit || '(Belirtilmemiş)'}
- **Konu:** ${data.topic || '(Belirtilmemiş)'}${subtitleLine}
- **Konu URL'si:** ${data.pageUrl || '(Belirtilmemiş)'}
- **Konu ID'si:** ${String(data.topicId ?? '') || '(Belirtilmemiş)'}

### MEB Kazanımları ve Süreç Bileşenleri

${outcomesText}

### Önemli Kavramlar ve Öne Çıkanlar

${highlightsText}

### Konu Anlatımının Tamamı (Alt Başlıklar, Örnekler ve Etkinlikler Dahil)

${sourceContentText}

### Ek Öğretim Materyalleri

${extraMaterialsText}`;
}

export function buildNewVideoSessionPrompt(data: TopicPromptData): string {
  return `${FIXED_MASTER_INSTRUCTION}

---

${formatTopicDataMarkdown(data)}

---

**UYGULAMA NOTU:** Tüm teknik kurallar, tasarım standartları ve doğrulama adımları projedeki \`AGENTS.md\` ve \`docs/VIDEO_SYSTEM_RULES.md\` dosyalarından okunur; çıktı yalnızca görsel karar tablosu, sahne planı, animasyon senaryosu ve gerekiyorsa Wikimedia görsel listesi odaklı olmalıdır. ${MARKDOWN_OUTPUT_FENCE_RULE}`;
}
