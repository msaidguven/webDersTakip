import type React from 'react';
import type { PreviewLessonProject, PreviewSceneProps } from './types';

export interface LoadedTopicVideoPreview {
  project: PreviewLessonProject;
  sceneComponents: Record<string, React.ComponentType<PreviewSceneProps>>;
  aspectRatio?: '16:9' | '9:16';
  hideStageCounter?: boolean;
  hideSyncBadge?: boolean;
  defaultVoice?: string;
  defaultShowSubtitles?: boolean;
  enableTransitionSfx?: boolean;
}

export interface TopicVideoPreviewMeta {
  slug: string;
  topicRoute: string;
  title: string;
  durationSec: number;
  sceneCount: number;
  kind?: 'full' | 'short';
  sectionSlug?: string;
  load: () => Promise<LoadedTopicVideoPreview>;
}

function normalizeTopicPath(pathOrUrl: string): string {
  const withoutOrigin = pathOrUrl.replace(/^https?:\/\/[^/]+/i, '');
  const withoutQuery = withoutOrigin.split(/[?#]/)[0] || '/';
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed || '/';
}

export const TOPIC_VIDEO_PREVIEW_REGISTRY: TopicVideoPreviewMeta[] = [
  {
    slug: 'dikdortgenin-cevre-uzunlugu-ve-alani',
    topicRoute:
      '/5-sinif/matematik/geometrik-nicelikler/dikdortgenin-cevre-uzunlugu-ve-alani',
    title: 'Dikdörtgenin Çevre Uzunluğu ve Alanı',
    durationSec: 550,
    sceneCount: 26,
    load: async () => {
      const [
        { dikdortgeninCevreUzunluguVeAlaniProject },
        { DIKDORTGENIN_CEVRE_VE_ALANI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/dikdortgeninCevreUzunluguVeAlaniProject'),
        import('./scenes/dikdortgenin-cevre-uzunlugu-ve-alani'),
      ]);
      return {
        project: dikdortgeninCevreUzunluguVeAlaniProject,
        sceneComponents: DIKDORTGENIN_CEVRE_VE_ALANI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'dogal-sayilarla-dort-islem-iceren-problem-cozme',
    topicRoute:
      '/5-sinif/matematik/sayilar-ve-nicelikler-1/dogal-sayilarla-dort-islem-iceren-problem-cozme',
    title: 'Doğal Sayılarla Dört İşlem İçeren Problem Çözme',
    durationSec: 518,
    sceneCount: 25,
    load: async () => {
      const [
        { dogalSayilarlaDortIslemProject },
        { DOGAL_SAYILARLA_DORT_ISLEM_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/dogalSayilarlaDortIslemProject'),
        import('./scenes/dogal-sayilarla-dort-islem-iceren-problem-cozme'),
      ]);
      return {
        project: dogalSayilarlaDortIslemProject,
        sceneComponents: DOGAL_SAYILARLA_DORT_ISLEM_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'sunum-dosyasi-olusturma',
    topicRoute:
      '/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma',
    title: 'Sunum Dosyası Oluşturma',
    durationSec: 455,
    sceneCount: 23,
    load: async () => {
      const [{ sunumDosyasiOlusturmaV21Project }, { SUNUM_DOSYASI_OLUSTURMA_V21_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/sunumDosyasiOlusturmaV21Project'),
          import('./scenes/sunum-dosyasi-olusturma-v21'),
        ]);
      return {
        project: sunumDosyasiOlusturmaV21Project,
        sceneComponents: SUNUM_DOSYASI_OLUSTURMA_V21_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'sunum-programlarina-giris',
    topicRoute:
      '/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-programlarina-giris',
    title: 'Sunum Programlarına Giriş',
    durationSec: 617,
    sceneCount: 20,
    load: async () => {
      const [
        { sunumProgramlarinaGirisProject },
        { SUNUM_PROGRAMLARINA_GIRIS_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/sunumProgramlarinaGirisProject'),
        import('./scenes/sunum-programlarina-giris'),
      ]);
      return {
        project: sunumProgramlarinaGirisProject,
        sceneComponents: SUNUM_PROGRAMLARINA_GIRIS_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'short-sunum-dosyasi-olusturma-sunum-dosyasi-ve-hazirlik-asamalari',
    topicRoute:
      '/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma',
    title: 'Short: Sunum Dosyası ve Hazırlık Aşamaları',
    durationSec: 55,
    sceneCount: 4,
    kind: 'short',
    sectionSlug: 'sunum-dosyasi-ve-hazirlik-asamalari',
    load: async () => {
      const [
        { shortSunumDosyasiVeHazirlikAsamalariProject },
        { SHORT_SUNUM_DOSYASI_VE_HAZIRLIK_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/shortSunumDosyasiVeHazirlikAsamalariProject'),
        import('./scenes/short-sunum-dosyasi-olusturma-sunum-dosyasi-ve-hazirlik-asamalari'),
      ]);
      return {
        project: shortSunumDosyasiVeHazirlikAsamalariProject,
        sceneComponents: SHORT_SUNUM_DOSYASI_VE_HAZIRLIK_SCENE_COMPONENTS,
        aspectRatio: '9:16',
        defaultVoice: 'gemini:Kore',
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'yapay-zekada-verinin-rolu',
    topicRoute: '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zekada-verinin-rolu',
    title: 'Yapay Zekâda Verinin Rolü',
    durationSec: 456,
    sceneCount: 16,
    load: async () => {
      const [{ yapayZekadaVerininRoluV4Project }, { YAPAY_ZEKADA_VERININ_ROLU_V4_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/yapayZekadaVerininRoluV4Project'),
          import('./scenes/yapay-zekada-verinin-rolu-v4'),
        ]);
      return {
        project: yapayZekadaVerininRoluV4Project,
        sceneComponents: YAPAY_ZEKADA_VERININ_ROLU_V4_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'yapay-zeka-araclari-bty652',
    topicRoute: '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Yapay Zekâ Araçları',
    durationSec: 516,
    sceneCount: 27,
    load: async () => ({
      project: {
        id: 'yapay-zeka-araclari-bty652',
        slug: 'yapay-zeka-araclari-bty652',
        title: 'Yapay Zekâ Araçları',
        subtitle: 'BTY.6.5.2 Animasyonlu Eğitim Filmi',
        totalDurationSec: 516,
        scenes: [],
      } as unknown as PreviewLessonProject,
      sceneComponents: {},
      hideStageCounter: true,
      hideSyncBadge: true,
      defaultVoice: 'tr-TR-Grant:MAI-Voice-2.1',
      defaultShowSubtitles: false,
    }),
  },
  {
    slug: 'yapay-zeka-araclari',
    topicRoute: '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Yapay Zekâ Araçları',
    durationSec: 758,
    sceneCount: 38,
    load: async () => {
      const [{ yapayZekaAraclariProject }, { YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/yapayZekaAraclariProject'),
          import('./scenes/yapay-zeka-araclari'),
        ]);
      return {
        project: yapayZekaAraclariProject,
        sceneComponents: YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'yapay-zeka-araclari-v2',
    topicRoute: '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Yapay Zekâ Araçları',
    durationSec: 554,
    sceneCount: 24,
    load: async () => {
      const [{ yapayZekaAraclariV2Project }, { YAPAY_ZEKA_ARACLARI_V2_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/yapayZekaAraclariV2Project'),
          import('./scenes/yapay-zeka-araclari-v2'),
        ]);
      return {
        project: yapayZekaAraclariV2Project,
        sceneComponents: YAPAY_ZEKA_ARACLARI_V2_SCENE_COMPONENTS,
      };
    },
  },
  {
    slug: 'hucre-ve-organelleri',
    topicRoute:
      '/5-sinif/fen-bilimleri/canlilarin-yapisina-yolculuk/hucre-ve-organelleri',
    title: 'Hücre ve Organelleri',
    durationSec: 498,
    sceneCount: 25,
    load: async () => {
      const [
        { hucreVeOrganelleriProject },
        { HUCRE_VE_ORGANELLERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/hucreVeOrganelleriProject'),
        import('./scenes/hucre-ve-organelleri'),
      ]);
      return {
        project: hucreVeOrganelleriProject,
        sceneComponents: HUCRE_VE_ORGANELLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'gunes-ve-ay-tutulmalari',
    topicRoute: '/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari',
    title: 'Güneş ve Ay Tutulmaları',
    durationSec: 413,
    sceneCount: 22,
    load: async () => {
      const [{ gunesVeAyTutulmalariProject }, { GUNES_VE_AY_TUTULMALARI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/gunesVeAyTutulmalariProject'),
          import('./scenes/gunes-ve-ay-tutulmalari'),
        ]);
      return {
        project: gunesVeAyTutulmalariProject,
        sceneComponents: GUNES_VE_AY_TUTULMALARI_SCENE_COMPONENTS,
        hideStageCounter: true,
        defaultVoice: 'tr-TR-Grant:MAI-Voice-2.1',
      };
    },
  },
  {
    slug: 'isigin-yansimasi',
    topicRoute: '/6-sinif/fen-bilimleri/isigin-yansimasi-ve-renkler/isigin-yansimasi',
    title: 'Işığın Yansıması',
    durationSec: 456,
    sceneCount: 20,
    load: async () => {
      const [{ isiginYansimasiProject }, { ISIGIN_YANSIMASI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/isiginYansimasiProject'),
          import('./scenes/isigin-yansimasi'),
        ]);
      return {
        project: isiginYansimasiProject,
        sceneComponents: ISIGIN_YANSIMASI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'aynalar',
    topicRoute: '/6-sinif/fen-bilimleri/isigin-yansimasi-ve-renkler/aynalar',
    title: 'Aynalar',
    durationSec: 346,
    sceneCount: 21,
    load: async () => {
      const [{ aynalarProject }, { AYNALAR_SCENE_COMPONENTS }] = await Promise.all([
        import('./data/aynalarProject'),
        import('./scenes/aynalar'),
      ]);
      return {
        project: aynalarProject,
        sceneComponents: AYNALAR_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'isigin-sogurulmasi',
    topicRoute: '/6-sinif/fen-bilimleri/isigin-yansimasi-ve-renkler/isigin-sogurulmasi',
    title: 'Işığın Soğurulması',
    durationSec: 687,
    sceneCount: 33,
    load: async () => {
      const [{ isiginSogurulmasiProject }, { ISIGIN_SOGURULMASI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/isiginSogurulmasiProject'),
          import('./scenes/isigin-sogurulmasi'),
        ]);
      return {
        project: isiginSogurulmasiProject,
        sceneComponents: ISIGIN_SOGURULMASI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'mondros-ateskes-antlasmasi-ve-isgaller',
    topicRoute:
      '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-uyanis-bagimsizlik-yolunda-atilan-adimlar/mondros-ateskes-antlasmasi-ve-isgaller',
    title: 'Mondros Ateşkes Antlaşması ve İşgaller',
    durationSec: 735,
    sceneCount: 17,
    load: async () => {
      const [{ mondrosAteskesProject }, { MONDROS_ATESKES_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/mondrosAteskesProject'),
          import('./scenes/mondros-ateskes-antlasmasi-ve-isgaller'),
        ]);
      return {
        project: mondrosAteskesProject,
        sceneComponents: MONDROS_ATESKES_SCENE_COMPONENTS,
      };
    },
  },
  {
    slug: 'namazin-insana-kazandirdiklari',
    topicRoute: '/5-sinif/din-kulturu-ve-ahlak-bilgisi/namaz/namazin-insana-kazandirdiklari',
    title: 'Namazın İnsana Kazandırdıkları',
    durationSec: 470,
    sceneCount: 17,
    load: async () => {
      const [
        { namazinInsanaKazandirdiklariProject },
        { NAMAZIN_INSANA_KAZANDIRDIKLARI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/namazinInsanaKazandirdiklariProject'),
        import('./scenes/namazin-insana-kazandirdiklari'),
      ]);
      return {
        project: namazinInsanaKazandirdiklariProject,
        sceneComponents: NAMAZIN_INSANA_KAZANDIRDIKLARI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'oruc-ibadetinin-insana-kazandirdiklari',
    topicRoute:
      '/6-sinif/din-kulturu-ve-ahlak-bilgisi/ramazan-ve-oruc/oruc-ibadetinin-insana-kazandirdiklari',
    title: 'Oruç İbadetinin İnsana Kazandırdıkları',
    durationSec: 372,
    sceneCount: 14,
    load: async () => {
      const [
        { orucIbadetininInsanaKazandirdiklariProject },
        { ORUC_IBADETI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/orucIbadetininInsanaKazandirdiklariProject'),
        import('./scenes/oruc-ibadetinin-insana-kazandirdiklari'),
      ]);
      return {
        project: orucIbadetininInsanaKazandirdiklariProject,
        sceneComponents: ORUC_IBADETI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'hava-olaylari-ve-gunluk-hayata-etkileri',
    topicRoute:
      '/9-sinif/cografya/dogal-sistemler-ve-surecler/hava-olaylari-ve-gunluk-hayata-etkileri',
    title: 'Hava Olayları ve Günlük Hayata Etkileri',
    durationSec: 576,
    sceneCount: 14,
    load: async () => {
      const [
        { havaOlaylariVeGunlukHayataEtkileriProject },
        { HAVA_OLAYLARI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/havaOlaylariVeGunlukHayataEtkileriProject'),
        import('./scenes/hava-olaylari-ve-gunluk-hayata-etkileri'),
      ]);
      return {
        project: havaOlaylariVeGunlukHayataEtkileriProject,
        sceneComponents: HAVA_OLAYLARI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'ortak-miras-ogeleri',
    topicRoute: '/5-sinif/sosyal-bilgiler/ortak-mirasimiz/ortak-miras-ogeleri',
    title: 'Ortak Miras Ögeleri',
    durationSec: 678,
    sceneCount: 21,
    load: async () => {
      const [
        { ortakMirasOgeleriProject },
        { ORTAK_MIRAS_OGELERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/ortakMirasOgeleriProject'),
        import('./scenes/ortak-miras-ogeleri'),
      ]);
      return {
        project: ortakMirasOgeleriProject,
        sceneComponents: ORTAK_MIRAS_OGELERI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'iklim-turleri',
    topicRoute: '/9-sinif/cografya/dogal-sistemler-ve-surecler/iklim-turleri',
    title: 'İklim Türleri',
    durationSec: 398,
    sceneCount: 10,
    load: async () => {
      const [{ iklimTurleriProject }, { IKLIM_TURLERI_SCENE_COMPONENTS }] = await Promise.all([
        import('./data/iklimTurleriProject'),
        import('./scenes/iklim-turleri'),
      ]);
      return {
        project: iklimTurleriProject,
        sceneComponents: IKLIM_TURLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'bir-sure-ogreniyorum-kafirun-suresi',
    topicRoute:
      '/7-sinif/din-kulturu-ve-ahlak-bilgisi/hac-umre-ve-kurban/bir-sure-ogreniyorum-kafirun-suresi',
    title: 'Bir Sure Öğreniyorum: Kâfirun Suresi',
    durationSec: 426,
    sceneCount: 9,
    load: async () => {
      const [
        { kafirunSuresiProject },
        { KAFIRUN_SURESI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/kafirunSuresiProject'),
        import('./scenes/bir-sure-ogreniyorum-kafirun-suresi'),
      ]);
      return {
        project: kafirunSuresiProject,
        sceneComponents: KAFIRUN_SURESI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'dolasim-sistemi',
    topicRoute: '/7-sinif/fen-bilimleri/vucudumuzdaki-sistemler/dolasim-sistemi',
    title: 'Dolaşım Sistemi',
    durationSec: 512,
    sceneCount: 23,
    load: async () => {
      const [{ dolasimSistemiProject }, { DOLASIM_SISTEMI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/dolasimSistemiProject'),
          import('./scenes/dolasim-sistemi'),
        ]);
      return {
        project: dolasimSistemiProject,
        sceneComponents: DOLASIM_SISTEMI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'kategorik-ve-nicel-kesikli-veri-dagilimlari',
    topicRoute:
      '/6-sinif/matematik/istatistiksel-arastirma-sureci/kategorik-ve-nicel-kesikli-veri-dagilimlari',
    title: 'Kategorik ve Nicel (Kesikli) Veri Dağılımları',
    durationSec: 767,
    sceneCount: 38,
    load: async () => {
      const [
        { kategorikVeNicelKesikliVeriDagilimlariProject },
        { KATEGORIK_VE_NICEL_KESIKLI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/kategorikVeNicelKesikliVeriDagilimlariProject'),
        import('./scenes/kategorik-ve-nicel-kesikli-veri-dagilimlari'),
      ]);
      return {
        project: kategorikVeNicelKesikliVeriDagilimlariProject,
        sceneComponents: KATEGORIK_VE_NICEL_KESIKLI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'kategorik-ve-nicel-surekli-veri-dagilimlari',
    topicRoute:
      '/7-sinif/matematik/istatistiksel-arastirma-sureci/kategorik-ve-nicel-surekli-veri-dagilimlari',
    title: 'Kategorik ve Nicel (Sürekli) Veri Dağılımları',
    durationSec: 542,
    sceneCount: 24,
    load: async () => {
      const [
        { kategorikVeNicelVeriDagilimlariProject },
        { KATEGORIK_VE_NICEL_VERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/kategorikVeNicelVeriDagilimlariProject'),
        import('./scenes/kategorik-ve-nicel-surekli-veri-dagilimlari'),
      ]);
      return {
        project: kategorikVeNicelVeriDagilimlariProject,
        sceneComponents: KATEGORIK_VE_NICEL_VERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
      };
    },
  },
  {
    slug: 'osmanli-devleti-nin-uygulamaya-koydugu-yenilikler',
    topicRoute:
      '/7-sinif/sosyal-bilgiler/ortak-mirasimiz/osmanli-devleti-nin-uygulamaya-koydugu-yenilikler',
    title: "Osmanlı Devleti'nin Uygulamaya Koyduğu Yenilikler",
    durationSec: 614,
    sceneCount: 28,
    load: async () => {
      const [{ osmanliYenilikleriProject }, { OSMANLI_YENILIKLERI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/osmanliYenilikleriProject'),
          import('./scenes/osmanli-devleti-nin-uygulamaya-koydugu-yenilikler'),
        ]);
      return {
        project: osmanliYenilikleriProject,
        sceneComponents: OSMANLI_YENILIKLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
      };
    },
  },
  {
    slug: 'turkistan-ve-islam-medeniyeti-ortak-miras',
    topicRoute:
      '/6-sinif/sosyal-bilgiler/ortak-mirasimiz/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari',
    title: "Türkistan'da Kurulan İlk Türk Devletleri ve İslam Medeniyetinin Ortak Mirasa Katkıları",
    durationSec: 690,
    sceneCount: 38,
    load: async () => {
      const [
        { turkistanVeIslamMedeniyetiProject },
        { TURKISTAN_VE_ISLAM_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/turkistanVeIslamMedeniyetiProject'),
        import(
          './scenes/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari'
        ),
      ]);
      return {
        project: turkistanVeIslamMedeniyetiProject,
        sceneComponents: TURKISTAN_VE_ISLAM_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-ortak-mirasi',
    topicRoute:
      '/6-sinif/sosyal-bilgiler/ortak-mirasimiz/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari',
    title: "Türkistan'dan İslam Medeniyetine: İnsanlığın Ortak Mirası",
    durationSec: 547,
    sceneCount: 23,
    load: async () => {
      const [
        { turkistanOrtakMirasProject },
        { TURKISTAN_ORTAK_MIRAS_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/turkistanOrtakMirasProject'),
        import('./scenes/turkistan-ortak-miras'),
      ]);
      return {
        project: turkistanOrtakMirasProject,
        sceneComponents: TURKISTAN_ORTAK_MIRAS_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
      };
    },
  },
  {
    slug: 'bilgisayar-aglari-ve-ag-bilesenleri',
    topicRoute:
      '/5-sinif/bilisim-teknolojileri-ve-yazilim/bilgisayar-aglari-ve-iletisim/bilgisayar-aglari-ve-ag-bilesenleri',
    title: 'Bilgisayar Ağları ve Ağ Bileşenleri',
    durationSec: 634,
    sceneCount: 32,
    load: async () => {
      const [
        { bilgisayarAglariVeAgBilesenleriProject },
        { BILGISAYAR_AGLARI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/bilgisayarAglariVeAgBilesenleriProject'),
        import('./scenes/bilgisayar-aglari-ve-ag-bilesenleri'),
      ]);
      return {
        project: bilgisayarAglariVeAgBilesenleriProject,
        sceneComponents: BILGISAYAR_AGLARI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'islamiyetin-kabuluyle-turklerin-sosyal-ve-kulturel-hayatlarinda-meydana-gelen-degisimler',
    topicRoute:
      '/6-sinif/sosyal-bilgiler/ortak-mirasimiz/islamiyet-in-kabuluyle-turklerin-sosyal-ve-kulturel-hayatlarinda-meydana-gelen-degisimler-xi-xiii-yuzyillar-arasinda-meydana-gelen-askeri-mucadelelerin-anadolu-nun-turklesmesi-ve-islamlasmasina-katkilari',
    title: "İslamiyet'in Kabulü, Anadolu'nun Türkleşmesi ve İslamlaşması",
    durationSec: 790,
    sceneCount: 35,
    load: async () => {
      const [
        { islamiyetinKabuluyleDegisimlerProject },
        { ISLAMIYETIN_KABULUYLE_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/islamiyetinKabuluyleDegisimlerProject'),
        import(
          './scenes/islamiyetin-kabuluyle-turklerin-sosyal-ve-kulturel-hayatlarinda-meydana-gelen-degisimler'
        ),
      ]);
      return {
        project: islamiyetinKabuluyleDegisimlerProject,
        sceneComponents: ISLAMIYETIN_KABULUYLE_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'fiziksel-ve-kimyasal-degisimler',
    topicRoute:
      '/8-sinif/fen-bilimleri/madde-ve-endustri/fiziksel-ve-kimyasal-degisimler',
    title: 'Fiziksel ve Kimyasal Değişimler',
    durationSec: 487,
    sceneCount: 22,
    load: async () => {
      const [
        { fizikselVeKimyasalDegisimlerProject },
        { FIZIKSEL_VE_KIMYASAL_DEGISIMLER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/fizikselVeKimyasalDegisimlerProject'),
        import('./scenes/fiziksel-ve-kimyasal-degisimler'),
      ]);
      return {
        project: fizikselVeKimyasalDegisimlerProject,
        sceneComponents: FIZIKSEL_VE_KIMYASAL_DEGISIMLER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'kimyasal-tepkimeler',
    topicRoute:
      '/8-sinif/fen-bilimleri/madde-ve-endustri/kimyasal-tepkimeler',
    title: 'Kimyasal Tepkimeler',
    durationSec: 346,
    sceneCount: 15,
    load: async () => {
      const [
        { kimyasalTepkimelerProject },
        { KIMYASAL_TEPKIMELER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/kimyasalTepkimelerProject'),
        import('./scenes/kimyasal-tepkimeler'),
      ]);
      return {
        project: kimyasalTepkimelerProject,
        sceneComponents: KIMYASAL_TEPKIMELER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'dogu-ve-guney-cepheleri',
    topicRoute:
      '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-bir-destan-ya-istiklal-ya-olum/dogu-ve-guney-cepheleri',
    title: 'Doğu ve Güney Cepheleri',
    durationSec: 540,
    sceneCount: 24,
    load: async () => {
      const [
        { doguVeGuneyCepheleriProject },
        { DOGU_VE_GUNEY_CEPHELERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/doguVeGuneyCepheleriProject'),
        import('./scenes/dogu-ve-guney-cepheleri'),
      ]);
      return {
        project: doguVeGuneyCepheleriProject,
        sceneComponents: DOGU_VE_GUNEY_CEPHELERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'bati-cephesi',
    topicRoute:
      '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-bir-destan-ya-istiklal-ya-olum/bati-cephesi',
    title: 'Batı Cephesi',
    durationSec: 1020,
    sceneCount: 48,
    load: async () => {
      const [
        { batiCephesiProject },
        { BATI_CEPHESI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/batiCephesiProject'),
        import('./scenes/bati-cephesi'),
      ]);
      return {
        project: batiCephesiProject,
        sceneComponents: BATI_CEPHESI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'bir-sure-taniyorum-maun-suresi-ve-anlami',
    topicRoute:
      '/8-sinif/din-kulturu-ve-ahlak-bilgisi/zekat-ve-sadaka/bir-sure-taniyorum-maun-suresi-ve-anlami',
    title: 'Bir Sure Tanıyorum: Maun Suresi ve Anlamı',
    durationSec: 387,
    sceneCount: 20,
    load: async () => {
      const [{ maunSuresiProject }, { MAUN_SURESI_SCENE_COMPONENTS }] = await Promise.all([
        import('./data/maunSuresiProject'),
        import('./scenes/bir-sure-taniyorum-maun-suresi-ve-anlami'),
      ]);
      return {
        project: maunSuresiProject,
        sceneComponents: MAUN_SURESI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'basit-olaylarin-olma-olasiligi',
    topicRoute: '/8-sinif/matematik/olasilik/basit-olaylarin-olma-olasiligi',
    title: 'Basit Olayların Olma Olasılığı',
    durationSec: 748,
    sceneCount: 41,
    load: async () => {
      const [
        { basitOlaylarinOlmaOlasiligiProject },
        { BASIT_OLAYLARIN_OLMA_OLASILIGI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/basitOlaylarinOlmaOlasiligiProject'),
        import('./scenes/basit-olaylarin-olma-olasiligi'),
      ]);
      return {
        project: basitOlaylarinOlmaOlasiligiProject,
        sceneComponents: BASIT_OLAYLARIN_OLMA_OLASILIGI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'bir-dua-ogreniyorum-iftar-duasi',
    topicRoute:
      '/6-sinif/din-kulturu-ve-ahlak-bilgisi/ramazan-ve-oruc/bir-dua-ogreniyorum-iftar-duasi',
    title: 'Bir Dua Öğreniyorum: İftar Duası',
    durationSec: 378,
    sceneCount: 16,
    load: async () => {
      const [
        { birDuaOgreniyorumIftarDuasiProject },
        { IFTAR_DUASI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/birDuaOgreniyorumIftarDuasiProject'),
        import('./scenes/bir-dua-ogreniyorum-iftar-duasi'),
      ]);
      return {
        project: birDuaOgreniyorumIftarDuasiProject,
        sceneComponents: IFTAR_DUASI_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'organik-molekuller',
    topicRoute: '/9-sinif/biyoloji/yasam/organik-molekuller',
    title: 'Organik Moleküller',
    durationSec: 1947,
    sceneCount: 120,
    load: async () => {
      const [
        { organikMolekullerProject },
        { ORGANIK_MOLEKULLER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/organikMolekullerProject'),
        import('./scenes/organik-molekuller'),
      ]);
      return {
        project: organikMolekullerProject,
        sceneComponents: ORGANIK_MOLEKULLER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'hareket-ve-hareket-turleri',
    topicRoute: '/9-sinif/fizik/kuvvet-ve-hareket/hareket-ve-hareket-turleri',
    title: 'Hareket ve Hareket Türleri',
    durationSec: 660,
    sceneCount: 30,
    load: async () => {
      const [
        { hareketVeHareketTurleriProject },
        { HAREKET_VE_HAREKET_TURLERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/hareketVeHareketTurleriProject'),
        import('./scenes/hareket-ve-hareket-turleri'),
      ]);
      return {
        project: hareketVeHareketTurleriProject,
        sceneComponents: HAREKET_VE_HAREKET_TURLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'metalik-iyonik-ve-kovalent-baglar',
    topicRoute: '/9-sinif/kimya/cesitlilik/metalik-iyonik-ve-kovalent-baglar',
    title: 'Metalik, İyonik ve Kovalent Bağlar',
    durationSec: 880,
    sceneCount: 31,
    load: async () => {
      const [
        { metalikIyonikVeKovalentBaglarProject },
        { METALIK_IYONIK_VE_KOVALENT_BAGLAR_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/metalikIyonikVeKovalentBaglarProject'),
        import('./scenes/metalik-iyonik-ve-kovalent-baglar'),
      ]);
      return {
        project: metalikIyonikVeKovalentBaglarProject,
        sceneComponents: METALIK_IYONIK_VE_KOVALENT_BAGLAR_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'iklim-sisteminin-bilesen-ve-degiskenleri',
    topicRoute: '/9-sinif/cografya/dogal-sistemler-ve-surecler/iklim-sisteminin-bilesen-ve-degiskenleri',
    title: 'İklim Sisteminin Bileşen ve Değişkenleri',
    durationSec: 1323,
    sceneCount: 67,
    load: async () => {
      const [
        { iklimSistemininBilesenVeDegiskenleriProject },
        { IKLIM_SISTEMININ_BILESEN_VE_DEGISKENLERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/iklimSistemininBilesenVeDegiskenleriProject'),
        import('./scenes/iklim-sisteminin-bilesen-ve-degiskenleri'),
      ]);
      return {
        project: iklimSistemininBilesenVeDegiskenleriProject,
        sceneComponents: IKLIM_SISTEMININ_BILESEN_VE_DEGISKENLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'hucresel-solunum',
    topicRoute: '/10-sinif/biyoloji/enerji/hucresel-solunum',
    title: 'Hücresel Solunum',
    durationSec: 818,
    sceneCount: 35,
    load: async () => {
      const [
        { hucreselSolunumProject },
        { HUCRESEL_SOLUNUM_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/hucreselSolunumProject'),
        import('./scenes/hucresel-solunum'),
      ]);
      return {
        project: hucreselSolunumProject,
        sceneComponents: HUCRESEL_SOLUNUM_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim',
    topicRoute:
      '/10-sinif/cografya/dogal-sistemler-ve-surecler/yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim',
    title: 'Yeryüzü Şekilleri ile Beşerî Faaliyetler Arasındaki Etkileşim',
    durationSec: 557,
    sceneCount: 26,
    load: async () => {
      const [
        { yeryuzuSekilleriVeBeseriFaaliyetlerProject },
        { YERYUZU_SEKILLERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/yeryuzuSekilleriVeBeseriFaaliyetlerProject'),
        import('./scenes/yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim'),
      ]);
      return {
        project: yeryuzuSekilleriVeBeseriFaaliyetlerProject,
        sceneComponents: YERYUZU_SEKILLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'mekanik-enerji',
    topicRoute: '/10-sinif/fizik/enerji/mekanik-enerji',
    title: 'Mekanik Enerji',
    durationSec: 585,
    sceneCount: 25,
    load: async () => {
      const [{ mekanikEnerjiProject }, { MEKANIK_ENERJI_SCENE_COMPONENTS }] = await Promise.all([
        import('./data/mekanikEnerjiProject'),
        import('./scenes/mekanik-enerji'),
      ]);
      return {
        project: mekanikEnerjiProject,
        sceneComponents: MEKANIK_ENERJI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon',
    topicRoute: '/10-sinif/kimya/etkilesim/gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon',
    title: 'Gaz Yasaları, İdeal Gaz Yasası ve Difüzyon',
    durationSec: 684,
    sceneCount: 29,
    load: async () => {
      const [
        { gazYasalariIdealGazYasasiVeDifuzyonProject },
        { GAZ_YASALARI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/gazYasalariIdealGazYasasiVeDifuzyonProject'),
        import('./scenes/gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon'),
      ]);
      return {
        project: gazYasalariIdealGazYasasiVeDifuzyonProject,
        sceneComponents: GAZ_YASALARI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'tarimsal-faaliyetler-ve-gida-guvencesi',
    topicRoute:
      '/11-sinif/cografya/ekonomik-faaliyetler-ve-etkileri/tarimsal-faaliyetler-ve-gida-guvencesi',
    title: 'Tarımsal Faaliyetler ve Gıda Güvencesi',
    durationSec: 402,
    sceneCount: 14,
    load: async () => {
      const [
        { tarimsalFaaliyetlerProject },
        { TARIMSAL_FAALIYETLER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/tarimsalFaaliyetlerProject'),
        import('./scenes/tarimsal-faaliyetler-ve-gida-guvencesi'),
      ]);
      return {
        project: tarimsalFaaliyetlerProject,
        sceneComponents: TARIMSAL_FAALIYETLER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'destek-ve-hareket-sistemi',
    topicRoute: '/11-sinif/biyoloji/tepki/destek-ve-hareket-sistemi',
    title: 'Destek ve Hareket Sistemi',
    durationSec: 530,
    sceneCount: 21,
    load: async () => {
      const [
        { destekVeHareketSistemiProject },
        { DESTEK_VE_HAREKET_SISTEMI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/destekVeHareketSistemiProject'),
        import('./scenes/destek-ve-hareket-sistemi'),
      ]);
      return {
        project: destekVeHareketSistemiProject,
        sceneComponents: DESTEK_VE_HAREKET_SISTEMI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'cembersel-hareket',
    topicRoute: '/11-sinif/fizik/kuvvet-ve-hareket/cembersel-hareket',
    title: 'Çembersel Hareket',
    durationSec: 760,
    sceneCount: 30,
    load: async () => {
      const [
        { cemberselHareketProject },
        { CEMBERSEL_HAREKET_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/cemberselHareketProject'),
        import('./scenes/cembersel-hareket'),
      ]);
      return {
        project: cemberselHareketProject,
        sceneComponents: CEMBERSEL_HAREKET_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'kimyasal-denge-ve-dengeyi-etkileyen-faktorler',
    topicRoute: '/11-sinif/kimya/cesitlilik/kimyasal-denge-ve-dengeyi-etkileyen-faktorler',
    title: 'Kimyasal Denge ve Dengeyi Etkileyen Faktörler',
    durationSec: 710,
    sceneCount: 28,
    load: async () => {
      const [
        { kimyasalDengeVeDengeyiEtkileyenFaktorlerProject },
        { KIMYASAL_DENGE_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/kimyasalDengeVeDengeyiEtkileyenFaktorlerProject'),
        import('./scenes/kimyasal-denge-ve-dengeyi-etkileyen-faktorler'),
      ]);
      return {
        project: kimyasalDengeVeDengeyiEtkileyenFaktorlerProject,
        sceneComponents: KIMYASAL_DENGE_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'bir-peygamber-taniyorum-hz-suayb-a-s',
    topicRoute:
      '/8-sinif/din-kulturu-ve-ahlak-bilgisi/zekat-ve-sadaka/bir-peygamber-taniyorum-hz-suayb-a-s',
    title: 'Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)',
    durationSec: 400,
    sceneCount: 19,
    load: async () => {
      const [
        { birPeygamberTaniyorumHzSuaybProject },
        { HZ_SUAYB_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/birPeygamberTaniyorumHzSuaybProject'),
        import('./scenes/bir-peygamber-taniyorum-hz-suayb-a-s'),
      ]);
      return {
        project: birPeygamberTaniyorumHzSuaybProject,
        sceneComponents: HZ_SUAYB_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'veri-analizi',
    topicRoute: '/8-sinif/matematik/veri-isleme/veri-analizi',
    title: 'Veri Analizi',
    durationSec: 360,
    sceneCount: 18,
    load: async () => {
      const [{ veriAnaliziProject }, { VERI_ANALIZI_SCENE_COMPONENTS }] = await Promise.all([
        import('./data/veriAnaliziProject'),
        import('./scenes/veri-analizi'),
      ]);
      return {
        project: veriAnaliziProject,
        sceneComponents: VERI_ANALIZI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'yapay-zeka-araclari-ile-model-gelistirme',
    topicRoute:
      '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari-ile-model-gelistirme',
    title: 'Yapay Zekâ Araçları ile Model Geliştirme',
    durationSec: 699,
    sceneCount: 41,
    load: async () => {
      const [
        { yapayZekaAraclariIleModelGelistirmeProject },
        { YAPAY_ZEKA_MODEL_GELISTIRME_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/yapayZekaAraclariIleModelGelistirmeProject'),
        import('./scenes/yapay-zeka-araclari-ile-model-gelistirme'),
      ]);
      return {
        project: yapayZekaAraclariIleModelGelistirmeProject,
        sceneComponents: YAPAY_ZEKA_MODEL_GELISTIRME_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'sevr-antlasmasi-ve-tepkiler',
    topicRoute:
      '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-uyanis-bagimsizlik-yolunda-atilan-adimlar/sevr-antlasmasi-ve-tepkiler',
    title: 'Sevr Antlaşması ve Tepkiler',
    durationSec: 488,
    sceneCount: 23,
    load: async () => {
      const [
        { sevrAntlasmasiVeTepkilerProject },
        { SEVR_ANTLASMASI_VE_TEPKILER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/sevrAntlasmasiVeTepkilerProject'),
        import('./scenes/sevr-antlasmasi-ve-tepkiler'),
      ]);
      return {
        project: sevrAntlasmasiVeTepkilerProject,
        sceneComponents: SEVR_ANTLASMASI_VE_TEPKILER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'ulkemize-komsu-devletler',
    topicRoute:
      '/5-sinif/sosyal-bilgiler/evimiz-dunya/ulkemize-komsu-devletler',
    title: 'Ülkemize Komşu Devletler',
    durationSec: 540,
    sceneCount: 27,
    load: async () => {
      const [
        { ulkemizeKomsuDevletlerProject },
        { ULKEMIZE_KOMSU_DEVLETLER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/ulkemizeKomsuDevletlerProject'),
        import('./scenes/ulkemize-komsu-devletler'),
      ]);
      return {
        project: ulkemizeKomsuDevletlerProject,
        sceneComponents: ULKEMIZE_KOMSU_DEVLETLER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'periyodik-sistem',
    topicRoute:
      '/8-sinif/fen-bilimleri/madde-ve-endustri/periyodik-sistem',
    title: 'Periyodik Sistem',
    durationSec: 816,
    sceneCount: 34,
    load: async () => {
      const [
        { periyodikSistemProject },
        { PERIYODIK_SISTEM_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/periyodikSistemProject'),
        import('./scenes/periyodik-sistem'),
      ]);
      return {
        project: periyodikSistemProject,
        sceneComponents: PERIYODIK_SISTEM_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'lisans-turleri',
    topicRoute:
      '/6-sinif/bilisim-teknolojileri-ve-yazilim/bilisim-etigi-ve-siber-guvenlik/lisans-turleri',
    title: 'Lisans Türleri',
    durationSec: 568,
    sceneCount: 22,
    load: async () => {
      const [
        { lisansTurleriProject },
        { LISANS_TURLERI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/lisansTurleriProject'),
        import('./scenes/lisans-turleri'),
      ]);
      return {
        project: lisansTurleriProject,
        sceneComponents: LISANS_TURLERI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'denetleyici-ve-duzenleyici-sistemler',
    topicRoute:
      '/6-sinif/fen-bilimleri/canlilarda-sistemler/denetleyici-ve-duzenleyici-sistemler',
    title: 'Denetleyici ve Düzenleyici Sistemler',
    durationSec: 825,
    sceneCount: 37,
    load: async () => {
      const [
        { denetleyiciVeDuzenleyiciSistemlerProject },
        { DENETLEYICI_VE_DUZENLEYICI_SISTEMLER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/denetleyiciVeDuzenleyiciSistemlerProject'),
        import('./scenes/denetleyici-ve-duzenleyici-sistemler'),
      ]);
      return {
        project: denetleyiciVeDuzenleyiciSistemlerProject,
        sceneComponents: DENETLEYICI_VE_DUZENLEYICI_SISTEMLER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'hac-ve-kurban-ibadetinin-kulturumuze-yansimalari',
    topicRoute:
      '/7-sinif/din-kulturu-ve-ahlak-bilgisi/hac-umre-ve-kurban/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari',
    title: 'Hac ve Kurban İbadetinin Kültürümüze Yansımaları',
    durationSec: 575,
    sceneCount: 20,
    load: async () => {
      const [
        { hacVeKurbanKulturProject },
        { HAC_KURBAN_KULTUR_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/hacVeKurbanKulturProject'),
        import('./scenes/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari'),
      ]);
      return {
        project: hacVeKurbanKulturProject,
        sceneComponents: HAC_KURBAN_KULTUR_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'bir-dua-ogreniyorum-tahiyyat-duasi',
    topicRoute:
      '/5-sinif/din-kulturu-ve-ahlak-bilgisi/namaz/bir-dua-ogreniyorum-tahiyyat-duasi',
    title: 'Bir Dua Öğreniyorum: Tahiyyat Duası',
    durationSec: 323,
    sceneCount: 16,
    load: async () => {
      const [
        { birDuaOgreniyorumTahiyyatDuasiProject },
        { TAHIYYAT_DUASI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/birDuaOgreniyorumTahiyyatDuasiProject'),
        import('./scenes/bir-dua-ogreniyorum-tahiyyat-duasi'),
      ]);
      return {
        project: birDuaOgreniyorumTahiyyatDuasiProject,
        sceneComponents: TAHIYYAT_DUASI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'uzunluk-olcme',
    topicRoute: '/6-sinif/matematik/sayilar-ve-nicelikler-2/uzunluk-olcme',
    title: 'Uzunluk Ölçme',
    durationSec: 600,
    sceneCount: 17,
    load: async () => {
      const [{ uzunlukOlcmeProject }, { UZUNLUK_OLCME_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/uzunlukOlcmeProject'),
          import('./scenes/uzunluk-olcme'),
        ]);
      return {
        project: uzunlukOlcmeProject,
        sceneComponents: UZUNLUK_OLCME_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'genetik-sifre-ve-protein-sentezi',
    topicRoute:
      '/12-sinif/biyoloji/genden-proteine/genetik-sifre-ve-protein-sentezi',
    title: 'Genetik Şifre ve Protein Sentezi',
    durationSec: 676,
    sceneCount: 20,
    load: async () => {
      const [
        { genetikSifreVeProteinSenteziProject },
        { GENETIK_SIFRE_VE_PROTEIN_SENTEZI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/genetikSifreVeProteinSenteziProject'),
        import('./scenes/genetik-sifre-ve-protein-sentezi'),
      ]);
      return {
        project: genetikSifreVeProteinSenteziProject,
        sceneComponents: GENETIK_SIFRE_VE_PROTEIN_SENTEZI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi',
    topicRoute:
      '/6-sinif/turkce/farkli-dunyalar/unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi',
    title: 'Ünlü Ses Olayları – Ünlü Düşmesi, Daralması ve Türemesi',
    durationSec: 363,
    sceneCount: 14,
    load: async () => {
      const [{ unluSesOlaylariProject }, { UNLU_SES_OLAYLARI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/unluSesOlaylariProject'),
          import('./scenes/unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi'),
        ]);
      return {
        project: unluSesOlaylariProject,
        sceneComponents: UNLU_SES_OLAYLARI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'solunum-sistemi',
    topicRoute:
      '/7-sinif/fen-bilimleri/vucudumuzdaki-sistemler/solunum-sistemi',
    title: 'Solunum Sistemi',
    durationSec: 465,
    sceneCount: 24,
    load: async () => {
      const [{ solunumSistemiProject }, { SOLUNUM_SISTEMI_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/solunumSistemiProject'),
          import('./scenes/solunum-sistemi'),
        ]);
      return {
        project: solunumSistemiProject,
        sceneComponents: SOLUNUM_SISTEMI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'din-anlayisindaki-yorum-farkliliklari',
    topicRoute:
      '/7-sinif/din-kulturu-ve-ahlak-bilgisi/islam-dusuncesinde-yorumlar/din-anlayisindaki-yorum-farkliliklari',
    title: 'Din Anlayışındaki Yorum Farklılıkları',
    durationSec: 509,
    sceneCount: 20,
    load: async () => {
      const [
        { dinAnlayisindakiYorumFarkliliklariProject },
        { DIN_ANLAYISI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/dinAnlayisindakiYorumFarkliliklariProject'),
        import('./scenes/din-anlayisindaki-yorum-farkliliklari'),
      ]);
      return {
        project: dinAnlayisindakiYorumFarkliliklariProject,
        sceneComponents: DIN_ANLAYISI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'din-birey-ve-toplum',
    topicRoute:
      '/8-sinif/din-kulturu-ve-ahlak-bilgisi/din-ve-hayat/din-birey-ve-toplum',
    title: 'Din, Birey ve Toplum',
    durationSec: 736,
    sceneCount: 37,
    load: async () => {
      const [{ dinBireyVeToplumProject }, { DIN_BIREY_VE_TOPLUM_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/dinBireyVeToplumProject'),
          import('./scenes/din-birey-ve-toplum'),
        ]);
      return {
        project: dinBireyVeToplumProject,
        sceneComponents: DIN_BIREY_VE_TOPLUM_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'fermantasyon-ve-enerji-metabolizma-iliskisi',
    topicRoute:
      '/10-sinif/biyoloji/enerji/fermantasyon-ve-enerji-metabolizma-iliskisi',
    title: 'Fermantasyon ve Enerji-Metabolizma İlişkisi',
    durationSec: 495,
    sceneCount: 22,
    load: async () => {
      const [
        { fermantasyonVeEnerjiMetabolizmaProject },
        { FERMANTASYON_VE_ENERJI_METABOLIZMA_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/fermantasyonVeEnerjiMetabolizmaProject'),
        import('./scenes/fermantasyon-ve-enerji-metabolizma-iliskisi'),
      ]);
      return {
        project: fermantasyonVeEnerjiMetabolizmaProject,
        sceneComponents: FERMANTASYON_VE_ENERJI_METABOLIZMA_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'siir-bilgisi-dize-dortluk-ve-ahenk',
    topicRoute:
      '/6-sinif/turkce/farkli-dunyalar/siir-bilgisi-dize-dortluk-ve-ahenk',
    title: 'Şiir Bilgisi: Dize, Dörtlük ve Ahenk',
    durationSec: 230,
    sceneCount: 13,
    load: async () => {
      const [
        { siirBilgisiDizeDortlukVeAhenkProject },
        { SIIR_BILGISI_DIZE_DORTLUK_VE_AHENK_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/siirBilgisiDizeDortlukVeAhenkProject'),
        import('./scenes/siir-bilgisi-dize-dortluk-ve-ahenk'),
      ]);
      return {
        project: siirBilgisiDizeDortlukVeAhenkProject,
        sceneComponents: SIIR_BILGISI_DIZE_DORTLUK_VE_AHENK_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'basit-harmonik-hareket',
    topicRoute: '/12-sinif/fizik/basit-harmonik-hareket/basit-harmonik-hareket',
    title: 'Basit Harmonik Hareket',
    durationSec: 506,
    sceneCount: 15,
    load: async () => {
      const [
        { basitHarmonikHareketProject },
        { BASIT_HARMONIK_HAREKET_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/basitHarmonikHareketProject'),
        import('./scenes/basit-harmonik-hareket'),
      ]);
      return {
        project: basitHarmonikHareketProject,
        sceneComponents: BASIT_HARMONIK_HAREKET_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'dalgalarda-kirinim-girisim-ve-doppler-olayi',
    topicRoute:
      '/12-sinif/fizik/dalga-mekanigi/dalgalarda-kirinim-girisim-ve-doppler-olayi',
    title: 'Dalgalarda Kırınım, Girişim ve Doppler Olayı',
    durationSec: 1120,
    sceneCount: 44,
    load: async () => {
      const [
        { dalgalardaKirinimGirisimVeDopplerOlayiProject },
        { DALGALARDA_KIRINIM_GIRISIM_DOPPLER_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/dalgalardaKirinimGirisimVeDopplerOlayiProject'),
        import('./scenes/dalgalarda-kirinim-girisim-ve-doppler-olayi'),
      ]);
      return {
        project: dalgalardaKirinimGirisimVeDopplerOlayiProject,
        sceneComponents: DALGALARDA_KIRINIM_GIRISIM_DOPPLER_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'yapay-zeka-araclari-ve-gelisimi',
    topicRoute:
      '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Yapay Zekâ Araçları ve Gelişimi',
    durationSec: 295,
    sceneCount: 10,
    sectionSlug: 'yapay-zeka-araclari-ve-gelisimi',
    load: async () => {
      const [
        { yapayZekaAraclariVeGelisimiProject },
        { YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/yapayZekaAraclariVeGelisimiProject'),
        import('./scenes/yapay-zeka-araclari-ve-gelisimi'),
      ]);
      return {
        project: yapayZekaAraclariVeGelisimiProject,
        sceneComponents: YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'amaca-uygun-yapay-zeka-aracini-belirleme',
    topicRoute:
      '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Amaca Uygun Yapay Zekâ Aracını Belirleme',
    durationSec: 305,
    sceneCount: 14,
    sectionSlug: 'amaca-uygun-yapay-zeka-aracini-belirleme',
    load: async () => {
      const [
        { amacaUygunYapayZekaAraciniBelirlemeProject },
        { AMACA_UYGUN_YAPAY_ZEKA_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/amacaUygunYapayZekaAraciniBelirlemeProject'),
        import('./scenes/amaca-uygun-yapay-zeka-aracini-belirleme'),
      ]);
      return {
        project: amacaUygunYapayZekaAraciniBelirlemeProject,
        sceneComponents: AMACA_UYGUN_YAPAY_ZEKA_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
  {
    slug: 'yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi',
    topicRoute:
      '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Yapay Zekâ Araçlarını Kullanma ve Komut (Prompt) Yazımı',
    durationSec: 280,
    sceneCount: 14,
    sectionSlug: 'yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi',
    load: async () => {
      const [
        { yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject },
        { PROMPT_YAZIMI_SCENE_COMPONENTS },
      ] = await Promise.all([
        import('./data/yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject'),
        import('./scenes/yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi'),
      ]);
      return {
        project: yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject,
        sceneComponents: PROMPT_YAZIMI_SCENE_COMPONENTS,
        hideStageCounter: true,
        hideSyncBadge: true,
        defaultShowSubtitles: true,
        enableTransitionSfx: true,
      };
    },
  },
];

export function findTopicVideoPreviewBySlug(slug: string | null | undefined): TopicVideoPreviewMeta | null {
  if (!slug) return null;
  const clean = slug.trim();
  return TOPIC_VIDEO_PREVIEW_REGISTRY.find((item) => item.slug === clean) ?? null;
}

export function findTopicVideoPreview(topicPath: string | null | undefined): TopicVideoPreviewMeta | null {
  if (!topicPath) return null;
  const normalized = normalizeTopicPath(topicPath);
  return (
    TOPIC_VIDEO_PREVIEW_REGISTRY.find(
      (item) => item.kind !== 'short' && normalizeTopicPath(item.topicRoute) === normalized,
    ) ?? null
  );
}

export function findTopicSectionShortVideo(
  topicPath: string | null | undefined,
  sectionSlug: string | null | undefined,
): TopicVideoPreviewMeta | null {
  if (!topicPath || !sectionSlug) return null;
  const normalized = normalizeTopicPath(topicPath);
  return (
    TOPIC_VIDEO_PREVIEW_REGISTRY.find(
      (item) =>
        item.kind === 'short' &&
        item.sectionSlug === sectionSlug &&
        normalizeTopicPath(item.topicRoute) === normalized,
    ) ?? null
  );
}
