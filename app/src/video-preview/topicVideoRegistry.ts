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
    slug: 'yapay-zeka-araclari',
    topicRoute: '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari',
    title: 'Yapay Zekâ Araçları',
    durationSec: 778,
    sceneCount: 39,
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
];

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
