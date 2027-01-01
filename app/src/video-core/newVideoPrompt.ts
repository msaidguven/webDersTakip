export interface NewVideoPromptInput {
  gradeName: string;
  lessonName: string;
  topicTitle: string;
  sectionTitle?: string;
  outcomes: string[];
  contentText: string;
  slug: string;
  topicRoute?: string;
}

export function slugifyVideoPart(value: string): string {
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
 * VIDEO_KURALLARI.md kurallarına göre sinematik yönetmenlik + teknik sigorta
 * birleşimli yeni video üretim promptu oluşturur.
 * Hem tam konu hem alt konu (bölüm) için tek kaynaktır.
 */
export function buildNewVideoPrompt(input: NewVideoPromptInput): string {
  const outcomeBlock =
    input.outcomes.length > 0
      ? input.outcomes.map((o) => `- ${o}`).join('\n')
      : '- Kazanım belirtilmedi.';

  const fullTitle = input.sectionTitle
    ? `${input.topicTitle} — ${input.sectionTitle}`
    : input.topicTitle;

  return `# YENİ VİDEO YÖNETMENLİĞİ VE UYGULAMA GÖREVİ

Sen deneyimli bir **motion graphics yönetmeni, sinematik animasyon tasarımcısı ve ileri düzey React animasyon geliştiricisisin**.
Bu çalışma hareketli bir ders sunumu değil; öğrencinin izleyerek, karşılaştırarak ve **görsel olaylar** aracılığıyla öğrendiği profesyonel bir animasyonlu eğitim filmidir.

Bu görevi proje kökündeki **\`VIDEO_KURALLARI.md\`** dosyasındaki kurallara göre yap.
Eski video sistemi, eski temalar, eski şablonlar ve \`docs/arsiv-eski-video/\` altındaki eski kurallar/promptlar **kesinlikle kullanılmayacak**.

---

## 1. Girdi Bilgileri
- **Sınıf:** ${input.gradeName}
- **Ders:** ${input.lessonName}
- **Konu:** ${fullTitle}
- **Slug:** \`${input.slug}\`
- **Önizleme Adresi:** \`/video-onizleme/${input.slug}\`
${input.topicRoute ? `- **Konu Sayfası:** \`${input.topicRoute}\`\n` : ''}
## 2. Kazanım
${outcomeBlock}

## 3. İçerik
${input.contentText.trim() || 'İçerik metni bulunamadı.'}

---

## 4. Yaratıcı Yönetmenlik (Özgürlük & Film Kalitesi)
1. **Önce Görsel Dünya, Referans Çıta ve Sahne Senaryosu:** Koda geçmeden önce görsel yoğunluk ve çizim kalitesi çıtası olarak \`app/src/videos/fotosentez/components/Chapter1Scenes.tsx\` dosyasını incele *(temasını/renklerini kopyalama, yalnızca çizim özeni çıtası al)*. Sonra bu konuya özgü görsel metafor, atmosfer, renk dili, hikâye yayı ve sahne sahne **görsel olay + dönüşüm planı** çıkar. **Her içerik bölümünü kendi ayrı dosyasında (\`Chapter1Scenes.tsx\`, \`Chapter2Scenes.tsx\`, ...) yaz; birden fazla bölümü tek dosyaya sıkıştırma.**
2. **Kesinlikle Slayt / Boş Kutu Diyagramı Üretme:**
   - Sadece başlık, ikon, kart ve açıklama kutularını sırayla ekrana getirme.
   - **Boş kutu diyagramı yasaktır:** İçinde yalnızca yazı olan iki dikdörtgen + bir kesikli çizgi koyup ekranı boş bırakma. Her sahnede kavramın gerçek fiziksel/bilimsel nesnesini (ör. antenli modem, dizüstü bilgisayar, Wi-Fi dalgaları, deney düzeneği, organel kesiti, çalışan mekanizma) çok katmanlı vektör illüstrasyonla çiz; \`t = 0\` ilk karesinde ana bağlantılar ve şekiller zaten görünür olsun.
   - Her sahneyi sabit "sol 3 maddeli kutu + sağda SVG" kalıbına hapsetme.
   - Kişi/kavram/örnek listelerini biyografi kartlarına veya ekrana dizilmiş ikon ızgarasına dönüştürme.
   - Sadece birkaç basit CSS titreşimi/dönmesi ekleyip görevi tamamlanmış sayma.
3. **Gerçek Hareket, Dönüşüm ve Kamera:** Nesneler anlamlı şekilde dönüşsün, birleşsin, kıyaslansın veya durum değiştirsin; kamera anlatımın odağına göre hareket etsin. Gerekirse konunun tonuna göre sahneler arasında görsel atmosferi değiştir.
4. **Serbest Hibrit Sahne ve Merkezi Görsel/Harita Arşivi:** Saf SVG zorunda değilsin; konuya göre tam ekran SVG, HTML/Tailwind + SVG hibriti, 2.5D derinlik katmanları ve tarih/kültür/coğrafya konularında izinli gerçek fotoğraf/harita kullanabilirsin. **Harita veya gerçek fotoğraf gereken her sahnede elle kaba poligon (ör. "temsilî Türkiye" çizimi) uydurma; önce \`npm run media:search -- "<anahtar kelimeler>"\` ile merkezi arşivi (\`data/media-archive.json\`) tara** ve mevcut gerçek haritaları (\`turkeyGeoDataset\`, \`worldGeoDataset\`, \`eurasiaPhysicalDataset\`) veya R2 fotoğraflarını (\`resolveMediaAssetUrl\`) kullan. İsteğe bağlı olarak \`app/src/video-core/motion/\` (\`CinematicCameraLayer\`, \`ParallaxDepthLayer\`, \`SceneRevealMask\`, \`CueReveal\`, \`hasReachedPhrase\`, \`phraseProgress\`) ve \`VideoSentence.transition\` geçişlerini kullan.
5. **Doğal Eğitim Dili:** ${input.gradeName} düzeyine uygun, doğal ve akıcı Türkçe kullan. Akademik tanımları olduğu gibi okumak yerine somutlaştırarak açıkla; **görselde gerçekleşmeyen bir olayı seslendirmede olmuş gibi anlatma**; gereksiz heyecanlı sunucu dilinden kaçın.

## 5. Teknik ve Pedagojik Sigortalar (Taşma, Çakışma, Ortak Oynatıcı)
1. **Klasör ve Ortak Oynatıcı:** Videoyu **\`app/src/videos/${input.slug}/\`** klasöründe geliştirip \`app/src/videos/registry.ts\` dosyasına ekle. Ayrı oynatıcı yazma; ortak \`app/src/video-core/\` oynatıcısı, altyazı alanı, bölüm gezintisi, ses ve yayınlama altyapısı otomatik devreye girer.
2. **Bölüm Akışı:** Merak uyandıran tam ekran \`intro\` → **3–6 numaralı bölüm** (her bölüm başında tam ekran \`bumper\` + \`pauseAfterSec: 0.8\`; her bölüm sonunda \`summary\` + \`quiz-question\` + **en az 4 saniye düşünmeli** \`quiz-think\` + \`quiz-answer\`) → görsel final (\`outro\`).
3. **Sınıf Dostu Mat Zemin, Taşma ve Çakışma Yasağı:**
   - **Zemin ve Tematik Arka Plan:** Akıllı tahtada güneşte parlayan simsiyah veya göz yoran çiğ \`#FFFFFF\` beyaz yerine **mat orta-açık editoryal tonlar** kullan (ör. Biyoloji/Coğrafya: \`#DFE7E1 → #CFDCD3\`, Fen/Mat/Bilişim: \`#DCE3EC → #CBD5E1\`, Tarih/Türkçe/Sosyal: \`#ECE6DA → #DFD7C8\`) + koyu yüksek kontrastlı mürekkep. Zemini düz boş bırakma; konunun dünyasını hissettiren **çok hafif (\`opacity: 0.06–0.12\`), okunabilirliği bozmayan tematik vektör arka plan** ekle (ör. Bilişim'de ince devre/PCB izleri, Biyoloji/Kimya'da hafif yaprak damarı veya altıgen kafes, Matematik/Fizik'te ince koordinat/dalga yayları, Tarih/Coğrafya'da hafif izohips/meridyen çizgileri). Koyu sahne yalnızca uzay/optik/uyarı gibi dramatik anlarda ve simsiyah yerine mat arduvaz (\`#1E293B\`) tonunda kullanılır.
   - **Çakışma & Kontrast:** Yazı ve görseller asla üst üste binmesin; çizgi/ok/halka yakınına gelen metinleri çıplak bırakma, **opak zeminli etiket (\`pill\`)** içine al veya en az \`16px\` ayır. Pasif/yanlış soru şıkları dahil metin opaklığı \`0.65\` altına düşmesin.
   - **Sığma ve Mobil 16:9 Orantılı Ölçekleme:** Masaüstü (\`1280×720\`) ve mobil (\`390×844\`) ekranlara taşmadan sığsın. 16:9 sahne mobilde bile yataydır (\`~360×202px\`); bu yüzden HTML özet/soru sahnelerinde asla \`grid-cols-1 sm:grid-cols-2\` veya sabit büyük \`rem/px\` yazı/padding kullanma — tam SVG (\`viewBox="0 0 1280 720"\`) veya \`containerType: 'inline-size'\` + \`cqw\` orantılı ölçülerle sabit \`grid-cols-2\` / \`grid-cols-3\` kur. Uzun metinlerde tek satır SVG \`<text>\` yerine satır kırabilen \`<foreignObject>\` veya HTML wrap kullan; altyazı sahneden ayrı kalsın; ilk kare (\`t = 0\`) net görünsün.
4. **İçerik Doğruluğu ve Süre:** Verilen içeriği eksiksiz işle, uydurma bilgi/veri/tarih ekleme. Sabit süre hedefi yok; süreyi anlatım metninden hesapla (dakikada ~120 kelime + düşünme/geçiş araları).
5. **Üretim Sınırı:** **Ses üretme, MP4 render etme, otomatik yayınlama.** Sesi ve yayını ben \`/video-onizleme/${input.slug}\` sayfasından yapacağım.
6. **Teslim Öncesi Doğrulama:**
   - \`npm run validate:video:v2 -- --slug ${input.slug}\` çalıştır (**0 hata**, telaffuz sözlüğü dahil).
   - \`npx tsc --noEmit\` ile tip kontrolü yap.
   - \`npm run verify:video:v2 -- ${input.slug}\` çalıştırıp \`.cache/video-qa/${input.slug}/\` içindeki masaüstü (\`1280×720\`) ve mobil (\`390×844\`) ekran görüntülerini incele (Chrome DevTools MCP yerine bu script kullanılır; taşma, çakışma, kesilme, konsol hatası yok).
`;
}
