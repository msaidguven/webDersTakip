import type { buildTopicPromptData } from './topicPromptData';
import { formatTopicDataMarkdown } from './videoSessionPrompt';

type TopicPromptData = ReturnType<typeof buildTopicPromptData>;

const SLIDE_MASTER_INSTRUCTION = `# DERS TAKİP – ÖZEL GÖRSEL SLAYT SUNUMU HAZIRLAMA GÖREVİ

Sen kıdemli bir öğretim tasarımcısı, grafik/infografik tasarımcısı ve React/SVG frontend mühendisisin.

Görevin, aşağıda verilen ders bilgilerini, MEB kazanımlarını ve konu anlatımının tamamını analiz ederek Ders Takip platformunun \`/slayt-onizleme/<konu-slug>\` altyapısında (ve konu sayfasındaki **Slaytlar** aracında) çalışacak **estetik, görsel şekilli, infografik odaklı 16:9 slayt sunumu** üretmektir.

## ÇALIŞMA ADIMLARI (ZORUNLU)

### 1. Adım — Önce \`slayt_plan.md\` Oluştur ve Oku
Kod yazmaya başlamadan önce \`app/src/slide-preview/plans/<konu-slug>-slayt-plan.md\` (kısa referansla \`slayt_plan.md\`) dosyasını oluştur. Bu planda şunlar yer almalı:
- Konunun hedef yaş grubu, öğrenme hedefleri ve kavram haritası.
- Slayt sayısı ve her slayt için:
  - Slayt ID'si ve başlığı
  - Düzen tipi (\`cover\`, \`objectives\`, \`concepts\`, \`comparison\`, \`process\`, \`infographic\`, \`diagram\`, \`example\`, \`summary\`, \`discussion\`)
  - Slaytta yer alacak **eksiksiz bilgi maddeleri** (hiçbir kritik ders bilgisi veya uyarı atlanmamalı!)
  - Slayta özel çizilecek **SVG görsel/şema/illüstrasyon** kompozisyonu.

Ardından bu \`slayt_plan.md\` dosyasını okuyarak uygulamaya geç.

### 2. Adım — Tasarım ve Pedagoji Kuralları
1. **Tek Seferde Tam Görünüm:** Her slayt açıldığında üzerindeki tüm metinler, kartlar, şemalar ve görseller **tek seferde, tam opaklıkta (\`opacity: 1\`) görünür** olmalıdır. Öğretmeni madde madde tıklamaya zorlayan gizli/soluk metinler kullanma.
2. **Sıfır Bilgi Kaybı:** Kaynak metindeki önemli kavramlar, örnekler, dikkat kutuları ve kazanımlar eksiksiz sunulmalı; ancak ekran "metin duvarına" dönüşmemeli — kısa, vurucu kartlar ve görsel hiyerarşi kullanılmalıdır.
3. **Konuya Özgü Zengin Görseller & Şekiller:** Her slaytın tasarım dili konunun doğasına uygun olmalı (ör. Bilişim/Yapay Zekâ için veri akış diyagramları, arayüz maketleri, karşılaştırma tabloları; Fen için deney/ışın/hücre çizimleri; Matematik için geometrik şekiller; Tarih için harita/zaman çizelgesi). Düz beyaz kutu içinde sadece madde listesi bırakma!
4. **Statik Netlik (Video Gibi Hareket Ettirme):** Kamera yakınlaşması, öğelerin solup kaybolması gibi video zaman çizelgesi hareketleri yapma. Slaytlar akıllı tahtada okunaklı, net, yüksek kontrastlı ve sabit yerleşimli olmalıdır.
5. **16:9 Orana Tam Sığma:** Her slayt bileşeni \`h-full w-full\` 16:9 sahne içine taşmadan, kaydırma çubuğu çıkarmadan ferah biçimde sığmalıdır.

### 3. Adım — Teknik Entegrasyon (\`slide-preview\`)
Önce aşağıdaki mevcut altyapı dosyalarını incele:
- \`app/src/slide-preview/types.ts\`
- \`app/src/slide-preview/topicSlideRegistry.ts\`
- \`app/src/slide-preview/components/CustomSlideDeckPlayer.tsx\`
- \`app/slayt-onizleme/[slug]/page.tsx\`

Ardından:
1. Slayt projesini ve bileşenlerini \`app/src/slide-preview/decks/<konu-slug>/\` altında oluştur.
2. \`app/src/slide-preview/topicSlideRegistry.ts\` içindeki \`TOPIC_SLIDE_PREVIEW_REGISTRY\` dizisine kaydet (\`slug\`, \`topicRoute\`, \`title\`, \`slideCount\`, \`load\`).
3. \`npx tsc --noEmit\` ve \`npx eslint\` ile doğrula.
4. Kullanıcıya \`http://localhost:3000/slayt-onizleme/<konu-slug>\` önizleme adresini ve konu sayfasındaki **Slaytlar** butonundan açılabildiğini bildir.`;

export function buildNewSlideSessionPrompt(data: TopicPromptData): string {
  return `${SLIDE_MASTER_INSTRUCTION}

---

${formatTopicDataMarkdown(data)}`;
}
