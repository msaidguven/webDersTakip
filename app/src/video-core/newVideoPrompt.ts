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
 * VIDEO_KURALLARI.md kurallarına göre yeni video üretim promptu oluşturur.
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

  return `# YENİ VİDEO ÜRETİM GÖREVİ

Bu görevi proje kökündeki **\`VIDEO_KURALLARI.md\`** dosyasındaki kurallara göre yap.
Eski video sistemi, eski temalar, eski şablonlar ve \`docs/arsiv-eski-video/\` altındaki eski kurallar/promptlar **kesinlikle kullanılmayacak**.

## Girdi Bilgileri
- **Sınıf:** ${input.gradeName}
- **Ders:** ${input.lessonName}
- **Konu:** ${fullTitle}
- **Slug:** \`${input.slug}\`
- **Önizleme Adresi:** \`/video-onizleme/${input.slug}\`
${input.topicRoute ? `- **Konu Sayfası:** \`${input.topicRoute}\`\n` : ''}
## Kazanım
${outcomeBlock}

## İçerik
${input.contentText.trim() || 'İçerik metni bulunamadı.'}

## Yapılacaklar (Özet)
1. Koda geçmeden **önce** konuya özgü görsel fikir ve sahne planı çıkar (eski videoların temasını ve yerleşimini kopyalama).
2. Videoyu **\`app/src/videos/${input.slug}/\`** klasöründe kendi tasarımı ve animasyonlarıyla geliştir; \`app/src/videos/registry.ts\` dosyasına ekle.
3. Ortak çekirdekten (\`app/src/video-core/\`) yalnızca oynatıcı, altyazı, bölüm gezintisi, ses ve yayınlama altyapısını kullan.
4. Slayt değil animasyon yap: nesneler dönüşsün, kamera anlamlı hareket etsin.
5. 3–6 numaralı bölüm, ilerleme çubuğu, her bölüm sonunda özet, soru ve **4 saniye düşünme süresi** olsun.
6. İçerik eksiksiz olsun, uydurma bilgi ekleme. Sabit süre hedefi yok; süreyi anlatım metninden hesapla (dakikada ~120 kelime + aralar).
7. Yazı görselin üstüne gelmesin; ekranda en fazla başlık + 3 madde olsun; altyazı alanı sahneden ayrı olsun.
8. Simgeler SVG; tarih, kültür, coğrafya konularında izinli gerçek fotoğraf ve doğru harita kullan.
9. **Ses üretme, MP4 render etme, otomatik yayınlama.** Sesi ve yayını ben \`/video-onizleme/${input.slug}\` sayfasından yapacağım.
10. Teslimden önce masaüstü ve mobil ekran görüntüsü kontrolü yap.
`;
}
