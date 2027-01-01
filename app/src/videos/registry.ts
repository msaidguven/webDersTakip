import type { VideoLessonRegistryEntry } from '@/app/src/video-core/types';

/**
 * Yeni video üretim sisteminde (VIDEO_KURALLARI.md) oluşturulan tüm videoların
 * tek kayıt noktasıdır. Her video kendi `app/src/videos/<slug>/` klasöründe yaşar.
 *
 * Yayınlanma durumu (draft / published) veritabanındaki `video_lessons`
 * tablosunda tutulur; burada kayıtlı olması tek başına öğrencilere gösterileceği
 * anlamına gelmez.
 */
export const NEW_VIDEO_REGISTRY: VideoLessonRegistryEntry[] = [
  {
    slug: 'canlilik-ve-enerji',
    topicRoute: '/12-sinif/biyoloji/canlilarda-enerji-donusumleri/canlilik-ve-enerji',
    title: 'Canlılık ve Enerji',
    grade: '12. Sınıf',
    lesson: 'Biyoloji',
    chapterCount: 4,
    load: async () => (await import('./canlilik-ve-enerji')).canlilikVeEnerjiDefinition,
  },
  {
    slug: 'fotosentez',
    topicRoute: '/12-sinif/biyoloji/canlilarda-enerji-donusumleri/fotosentez',
    title: 'Fotosentez',
    grade: '12. Sınıf',
    lesson: 'Biyoloji',
    chapterCount: 4,
    load: async () => (await import('./fotosentez')).fotosentezDefinition,
  },
  {
    slug: 'bilgisayar-aglari-ve-ag-bilesenleri',
    topicRoute:
      '/5-sinif/bilisim-teknolojileri-ve-yazilim/bilgisayar-aglari-ve-iletisim/bilgisayar-aglari-ve-ag-bilesenleri',
    title: 'Bilgisayar Ağları ve Ağ Bileşenleri',
    grade: '5. Sınıf',
    lesson: 'Bilişim Teknolojileri ve Yazılım',
    chapterCount: 6,
    load: async () =>
      (await import('./bilgisayar-aglari-ve-ag-bilesenleri')).bilgisayarAglariDefinition,
  },
  {
    slug: 'tarim-uygulamalarinda-surdurulebilirlik',
    topicRoute:
      '/11-sinif/cografya/ekonomik-faaliyetler-ve-etkileri/tarim-uygulamalarinda-surdurulebilirlik',
    title: 'Tarım Uygulamalarında Sürdürülebilirlik',
    grade: '11. Sınıf',
    lesson: 'Coğrafya',
    chapterCount: 4,
    load: async () =>
      (await import('./tarim-uygulamalarinda-surdurulebilirlik'))
        .tarimSurdurulebilirlikDefinition,
  },
  {
    slug: 'elektriksel-kuvvet-ve-elektriksel-alan',
    topicRoute:
      '/11-sinif/fizik/elektrik-ve-manyetizma/elektriksel-kuvvet-ve-elektriksel-alan',
    title: 'Elektriksel Kuvvet ve Elektriksel Alan',
    grade: '11. Sınıf',
    lesson: 'Fizik',
    chapterCount: 4,
    load: async () =>
      (await import('./elektriksel-kuvvet-ve-elektriksel-alan')).elektrikselKuvvetDefinition,
  },
  {
    slug: 'yerlesmelerin-kurulusu-ve-gelisimi',
    topicRoute:
      '/10-sinif/cografya/beseri-sistemler-ve-surecler/yerlesmelerin-kurulusu-ve-gelisimi',
    title: 'Yerleşmelerin Kuruluşu ve Gelişimi',
    grade: '10. Sınıf',
    lesson: 'Coğrafya',
    chapterCount: 4,
    load: async () =>
      (await import('./yerlesmelerin-kurulusu-ve-gelisimi')).yerlesmelerinKurulusuDefinition,
  },
  {
    slug: 'enerji-kaynaklari',
    topicRoute: '/10-sinif/fizik/enerji/enerji-kaynaklari',
    title: 'Enerji Kaynakları',
    grade: '10. Sınıf',
    lesson: 'Fizik',
    chapterCount: 4,
    load: async () => (await import('./enerji-kaynaklari')).enerjiKaynaklariDefinition,
  },
  {
    slug: 'ulkemizin-turk-dunyasiyla-kulturel-is-birlikleri',
    topicRoute:
      '/6-sinif/sosyal-bilgiler/evimiz-dunya/ulkemizin-turk-dunyasiyla-kulturel-is-birlikleri',
    title: 'Ülkemizin Türk Dünyasıyla Kültürel İş birlikleri',
    grade: '6. Sınıf',
    lesson: 'Sosyal Bilgiler',
    chapterCount: 3,
    load: async () =>
      (await import('./ulkemizin-turk-dunyasiyla-kulturel-is-birlikleri'))
        .ulkemizinTurkDunyasiDefinition,
  },
];

function normalizeRoute(route: string): string {
  const clean = route.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0] || '/';
  return clean.replace(/\/+$/, '') || '/';
}

export function findNewVideoEntryBySlug(slug: string): VideoLessonRegistryEntry | null {
  return NEW_VIDEO_REGISTRY.find((entry) => entry.slug === slug) ?? null;
}

export function findNewVideoEntryByTopicRoute(topicRoute: string): VideoLessonRegistryEntry | null {
  const target = normalizeRoute(topicRoute);
  return NEW_VIDEO_REGISTRY.find((entry) => normalizeRoute(entry.topicRoute) === target) ?? null;
}
