import type React from 'react';
import type { PreviewLessonProject, PreviewSceneProps } from './types';

export interface LoadedTopicVideoPreview {
  project: PreviewLessonProject;
  sceneComponents: Record<string, React.ComponentType<PreviewSceneProps>>;
  hideStageCounter?: boolean;
  defaultVoice?: string;
}

export interface TopicVideoPreviewMeta {
  slug: string;
  topicRoute: string;
  title: string;
  durationSec: number;
  sceneCount: number;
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
    durationSec: 593,
    sceneCount: 18,
    load: async () => {
      const [{ sunumDosyasiOlusturmaProject }, { SUNUM_DOSYASI_OLUSTURMA_SCENE_COMPONENTS }] =
        await Promise.all([
          import('./data/sunumDosyasiOlusturmaProject'),
          import('./scenes/sunum-dosyasi-olusturma'),
        ]);
      return {
        project: sunumDosyasiOlusturmaProject,
        sceneComponents: SUNUM_DOSYASI_OLUSTURMA_SCENE_COMPONENTS,
        hideStageCounter: true,
      };
    },
  },
  {
    slug: 'short-sunum-dosyasi-olusturma-sunum-dosyasi-ve-hazirlik-asamalari',
    topicRoute:
      '/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma#short-sunum-dosyasi-ve-hazirlik-asamalari',
    title: 'Short: Sunum Dosyası ve Hazırlık Aşamaları',
    durationSec: 55,
    sceneCount: 4,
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
];

export function findTopicVideoPreview(topicPath: string | null | undefined): TopicVideoPreviewMeta | null {
  if (!topicPath) return null;
  const normalized = normalizeTopicPath(topicPath);
  return TOPIC_VIDEO_PREVIEW_REGISTRY.find((item) => item.topicRoute === normalized) ?? null;
}
