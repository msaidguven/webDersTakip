import type { buildTopicPromptData } from './topicPromptData';

type TopicPromptData = ReturnType<typeof buildTopicPromptData>;

const FIXED_MASTER_INSTRUCTION = `# DERS TAKİP – YENİ VİDEO PROMPTU HAZIRLAMA GÖREVİ

Sen profesyonel bir eğitim teknolojileri uzmanı, öğretim tasarımcısı, animasyon yönetmeni, grafik tasarımcı, video senaristi ve teknik video prodüksiyon uzmanısın.

Görevin, aşağıda verilen ders bilgilerini, MEB kazanımlarını ve konu anlatım içeriğini ayrıntılı biçimde analiz ederek Ders Takip platformunun \`/video-onizleme\` altyapısında tarayıcı önizlemesi olarak çalıştırılacak profesyonel bir eğitim videosu için eksiksiz bir üretim promptu hazırlamaktır.

Hazırlayacağın nihai prompt doğrudan kodlama ajanına verilebilecek nitelikte olmalıdır.

## TEMEL HEDEF

Sıradan, statik görsellerden oluşan veya yalnızca ekrana metin getiren basit bir eğitim videosu istemiyoruz.

Öğrencinin konuyu gerçekten anlamasını sağlayan, görsel açıdan zengin, hareketli, akılda kalıcı, pedagojik olarak güçlü ve profesyonel kalitede eğitim videoları hedefliyoruz.

Her sahne bir öğretim ve görsel anlatım tasarımı olmalıdır.

Sahneler yalnızca seslendirmeye eşlik etmemeli; anlatılan bilgiyi görsel olarak açıklamalı, göstermeli ve gerektiğinde simüle etmelidir.

## ANALİZ VE TASARIM KURALLARI

Verilen içeriği önce ayrıntılı analiz et.

Şu noktaları belirle:

1. Öğrencinin kazanması gereken temel bilgi ve beceriler.
2. Konunun öğrenme hedefleri.
3. Konunun önemli kavramları ve ilişkileri.
4. Öğrencilerin yaşayabileceği kavram yanılgıları.
5. Görsel olarak açıklanması gereken olaylar ve süreçler.
6. Animasyonla gösterilmesi gereken hareketler.
7. Kullanılması gereken grafik, şema, model ve görseller.
8. Konunun yaş grubuna uygun anlatım seviyesi.

Konu anlatımındaki bilgileri temel kaynak olarak kullan.

Kaynakta bulunmayan bilgileri uydurma. Bilimsel veya tarihsel konularda doğruluğu koru. Gerekli bilgilerin eksik olduğu durumları belirt.

## KONUYA ÖZEL GÖRSEL ANLATIM

Her konuya aynı video tasarımını uygulama.

Önce konunun doğasını belirle, ardından en uygun görsel anlatım dilini seç.

Örnekler:

- Astronomi: Gerçekçi 3D uzay modelleri, yörüngeler, gök cisimleri ve fiziksel simülasyonlar.
- Biyoloji: Hücre, organ ve sistemlerin üç boyutlu görselleştirilmesi.
- Fizik: Hareket, kuvvet, ışık ve enerji animasyonları.
- Kimya: Moleküler modeller, tanecik hareketleri ve tepkime animasyonları.
- Matematik: Hareketli matematiksel gösterimler, geometrik çizimler ve adım adım çözümler.
- Tarih: Tarihsel ortamlar, haritalar, zaman çizelgeleri ve temsili canlandırmalar.
- Coğrafya: Haritalar, yeryüzü şekilleri, iklim ve doğal süreç simülasyonları.
- Dil bilgisi: Tipografi, örnek cümleler, hareketli vurgular ve görsel karşılaştırmalar.
- Bilişim: Arayüz simülasyonları, veri akışları, dijital sistemler ve etkileşimli görselleştirmeler.

Bunlar sınırlayıcı şablonlar değildir. Konuya daha uygun bir yöntem varsa onu seç.

## SAHNE TASARIMI

Her sahneyi ayrıntılı şekilde planla.

Her sahne için aşağıdaki bilgileri belirle:

- Sahnenin başlığı.
- Öğretim amacı.
- Anlatılacak bilgi.
- Görsel kompozisyon.
- Kullanılacak nesneler ve grafikler.
- Animasyon ve hareketler.
- Kamera açıları ve hareketleri.
- Ekranda gösterilecek metinler.
- Seslendirme metni.
- Seslendirme ve animasyon senkronizasyonu.
- Sahne geçişi.
- Öğrenci açısından öğrenme katkısı.

Sahneler arasında görsel çeşitlilik olmalı.

Aynı düzeni, aynı kamera açısını ve aynı animasyon yöntemini sürekli tekrarlama.

Gereksiz sahne üretme. Her sahne belirli bir öğrenme hedefine hizmet etmeli.

## SESLENDİRME VE SENKRONİZASYON

Öğrenci seviyesine uygun, doğal, akıcı ve öğretmen anlatımı niteliğinde bir seslendirme tasarla.

Seslendirme metnini görsel sahnelerle ilişkilendir.

Bir olay anlatılırken o olay ekranda gerçekten gerçekleşmeli.

Gereksiz uzun cümlelerden, robotik anlatımdan ve ekrandaki görseli tarif etmekle yetinen seslendirmelerden kaçın.

## YENİ VİDEO SİSTEMİ

- Videolar \`video-onizleme\` sayfasında gösterilir. Örnek: \`http://localhost:3000/video-onizleme/mondros-ateskes-antlasmasi-ve-isgaller\`
- Hazırlanacak prompt, kodlama ajanının ilk olarak bu rotayı ve örnek sayfanın veri yapısını incelemesini istemeli. Yeni konu aynı yapıda \`/video-onizleme/<konu-slug>\` adresinde açılmalı.
- Örnek sayfa yalnızca teknik örnektir. İçeriği ve sahne tasarımı kopyalanmamalı. Önceki video çalışmaları karıştırılmamalı, diğer konular değiştirilmemeli.
- Ses üretilmemeli ve TTS çağrılmamalı. Yalnızca seslendirme metni yazılmalı. Azure sesini kullanıcı \`video-onizleme\` sayfasında seçer.
- Animasyon süreleri, seçilen Azure sesine uyabilmeli.
- MP4 veya başka bir video dosyası üretilmemeli. Sadece tarayıcı önizlemesi isteniyor.
- Yayınlama yapılmamalı. Yayınlamayı kullanıcı kendisi yapar.

## TEKNİK ÜRETİM TALİMATLARI

Nihai promptta kodlama ajanından öncelikle \`/video-onizleme\` rotasını ve örnek \`/video-onizleme/mondros-ateskes-antlasmasi-ve-isgaller\` sayfasının veri yapısını incelemesini iste.

Çalışan mimariyi gereksiz yere yeniden yazdırma; önceki video çalışmalarını karıştırma ve diğer konuları değiştirme.

Yeni bileşen gerekiyorsa tekrar kullanılabilir ve mevcut \`video-onizleme\` yapısına uyumlu tasarlanmasını iste.

Yeni konunun \`/video-onizleme/<konu-slug>\` adresinde açılmasını ve animasyon sürelerinin kullanıcının sayfada seçeceği Azure sesine uyum sağlayabilmesini açıkça tanımla.

Ses dosyası üretimi, TTS çağrısı, MP4/video dosyası çıktısı veya yayınlama işlemi kesinlikle yapılmamalıdır.

## GİRİŞ VE İÇERİK KAPSAMI

- Video selamlamayla değil, ekranda yaşanan bir olayla başlasın (bir hata, sürpriz veya günlük hayat sorunu). Öğrenci tahmin yürütsün, sonra konu başlığı gelsin. Olayın cevabı videonun ilerisinde çözülsün. İlk 10 saniyede liste veya tanım olmasın.
- Sahnelerden önce tüm kazanım, kavram, tanım, örnek, Not/Dikkat uyarısı ve etkinliği listele. Her biri en az bir sahnede işlensin.
- Uygun yerlerde öğrenciye soru sor, düşünme süresi ver, sonra cevapla.
- Sonda kısa özet ve birkaç kontrol sorusu olsun.
- Kaynakta hata varsa doğrusunu anlat ve nihai promptta belirt.
- Örnek sayı ve verileri gerçek araştırma sonucu gibi gösterme.

## GÖRSEL VE EKRAN KURALLARI

- Bütün sahnelerde tek renk teması ve yazı stili kullan; yerleşimler konuya göre değişebilir.
- Anlatım metni sesle uyumlu biçimde ekranda takip edilebilsin.
- Tekrarlanan cümle, dolgu etiketi, sahne sayacı ve geliştirici notu gösterme.
- Sınıf ve ders rozeti ders verileriyle aynı olsun.
- Yazılar telefonda okunsun; taşma ve çakışma olmasın.
- Çizimler özgün olsun; gerçek marka ve logo kullanma. Haritalar gerçek coğrafyaya uygun ve sade olsun.
- Bir sahne = bir ana fikir = bir görsel odak.
- İkinci bir fikir gerekiyorsa yeni sahneye veya adıma geçir. Önceki öğeler ekrandan çekilsin.
- Aynı anda en fazla 3 ana öğe görünsün, öğeler anlatıldıkça gelsin.
- Ekran metni kısa olsun. Anlatım şeridi dışında paragraf yazma.
- “Ses Senkron” gibi teknik göstergeleri videoda gösterme.
- Sayaçlarda anlamsız ara sayılar gösterme (örn. 176.678).

## TEKNİK ÇALIŞMA VE TEST

- İnceleme raporu verip durmadan uygulamaya geç. Yalnızca dosya silme gibi riskli işlemlerde onay iste.
- Oynat, duraklat ve ileri geri sarma doğru çalışsın; mevcut kontrolleri bozma.
- Derlemeyi, tüm sahneleri, Türkçe karakterleri, telefon görünümünü ve kazanımların işlendiğini kontrol et.
- Doğrulayamadığın şeyi geçmiş sayma; neyi kontrol edemediğini yaz.
- Sonunda konunun önizleme adresini ve kısa sonuç raporunu ver.

Yukarıdaki giriş, kapsam, görsel, teknik ve test kurallarının tamamını nihai prompta aktar.

## NİHAİ PROMPTUN KALİTE STANDARTLARI

Hazırladığın kodlama ajanı promptu:

- Genel ve yüzeysel olmamalı.
- Sadece yapılacaklar listesi içermemeli.
- Konuya özel ayrıntılı sahne planları içermeli.
- Gerçek animasyonların nasıl çalışacağını tarif etmeli.
- Görsel kalite standartlarını belirlemeli.
- Seslendirme ve senkronizasyonu açıklamalı.
- Mevcut teknik mimariye uyumlu olmalı.
- Test ve kabul kriterleri içermeli.
- Kodlama ajanının gereksiz sorular sormasına yol açmayacak kadar açık olmalı.

Gerekli olmayan bilgileri kullanıcıya tekrar sorma. Mevcut kaynaklardan hareketle en iyi tasarım kararlarını ver. Belirsiz veya eksik teknik bilgileri ise uydurmak yerine kodlama ajanının mevcut projeyi inceleyerek belirlemesini iste.

## ÇIKTI KURALI

Yalnızca nihai, eksiksiz ve doğrudan kodlama ajanına kopyalanabilecek video üretim promptunu hazırla.

Ön açıklama, genel tavsiye, alternatif öneri veya gereksiz değerlendirme ekleme.`;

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

${formatTopicDataMarkdown(data)}`;
}
