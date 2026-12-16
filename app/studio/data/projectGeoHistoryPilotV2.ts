import { CENTRAL_ASIA_MIGRATION_REFERENCE } from './geo/geoCatalog';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '../schema/projectCompatibility';
import { StudioProject } from '../types/scenePlan';

/**
 * Aşama 4.1 Gerçek Coğrafi Veri Tabanlı Tarih & Coğrafya Sahne Kütüphanesi Pilot Projesi.
 * Hem tarayıcı önizlemesinde (`/studio/izle/geo-history-v2-pilot` ve `/studio`) hem de
 * Remotion gerçek 1080p MP4 render ve kare bazlı görsel kalite kontrolünde kullanılır.
 */
export const PROJECT_GEO_HISTORY_PILOT_V2: StudioProject = {
  project: {
    id: 'geo-history-v2-pilot',
    schemaVersion: 2,
    subjectDomain: 'history',
    title: 'Orta Asya’dan Göçler ve Türkiye Coğrafyası — v2 Harita Motoru Pilotu',
    grade: 9,
    subject: 'Tarih ve Coğrafya',
    unit: 'İlk ve Orta Çağlarda Türk Dünyası & Türkiye Fiziki Coğrafyası',
    topic: 'Türklerin Orta Asya’dan Göçleri ve Türkiye Harita Katmanları',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    renderQuality: 'hd-1080p',
    outcomes: [
      'TAR.9.2.1: Türklerin Orta Asya’dan göçlerinin coğrafi nedenlerini ve ana göç güzergâhlarını harita üzerinde analiz eder.',
      'COĞ.9.1.2: Türkiye’nin konumunu, yükselti basamaklarını ve iklim kuşaklarını gerçek harita katmanlarıyla yorumlar.',
    ],
  },
  audio: {
    mode: 'none',
    volume: 0.95,
    ssmlText: '',
    bookmarks: [],
    musicTrack: {
      enabled: false,
      volume: 0,
    },
  },
  scenes: [
    {
      id: 'gh_1_migration',
      title: '1. Türklerin Orta Asya’dan Göçleri (MigrationRouteScene)',
      section: 'Tarih · Göç Güzergâhları',
      animationType: 'doc-history-map',
      componentId: 'MigrationRouteScene',
      subjectDomain: 'history',
      pedagogicalRole: 'visual_explanation',
      startTime: 0,
      duration: 9,
      narrationText:
        'Türklerin ana yurdu olan Orta Asya; doğuda Kingan Dağları, batıda Hazar Denizi, güneyde Tanrı Dağları ve kuzeyde Altay Dağları ile çevrili geniş bir bozkır coğrafyasıdır. İklim değişiklikleri ve nüfus artışı nedeniyle Türk toplulukları Karadeniz kuzeyi, Maveraünnehir üzerinden Anadolu, Sibirya ve Doğu Asya yönlerine göç etmiştir.',
      cameraTimeline: [
        {
          id: 'cam_homeland',
          trigger: { mode: 'time-sec', atSec: 0, durationSec: 1.0 },
          x: 0,
          y: 0,
          zoom: 1.05,
          easing: 'ease-out',
        },
        {
          id: 'cam_otuken_focus',
          trigger: { mode: 'time-sec', atSec: 2.4, durationSec: 2.2 },
          x: 0,
          y: 0,
          zoom: 1.32,
          focusLonLat: [88.0, 46.5],
          easing: 'ease-in-out',
        },
        {
          id: 'cam_west_routes',
          trigger: { mode: 'time-sec', atSec: 5.5, durationSec: 2.4 },
          x: 0,
          y: 0,
          zoom: 1.24,
          focusLonLat: [54.0, 43.0],
          easing: 'ease-in-out',
        },
      ],
      componentConfig: {
        kind: 'MigrationRouteScene',
        geoDataset: {
          datasetId: 'natural-earth-50m-eurasia',
          sourceName: 'Natural Earth 50m Physical Vectors',
          license: 'Public Domain (CC0)',
          boundaryEpoch: 'physical-geography-only',
          historicalPeriodLabel: 'MÖ II. Binyıl – MS XI. Yüzyıl',
          projection: 'mercator',
          viewport: { minLon: 20, maxLon: 128, minLat: 24, maxLat: 60 },
        },
        homelandRegion: CENTRAL_ASIA_MIGRATION_REFERENCE.homeland,
        physicalLandmarks: CENTRAL_ASIA_MIGRATION_REFERENCE.landmarks,
        migrationRoutes: CENTRAL_ASIA_MIGRATION_REFERENCE.routes,
        causesCallouts: [
          { id: 'c1', text: 'Kuraklık ve otlakların azalması' },
          { id: 'c2', text: 'Nüfus artışı ve bağımsızlık tutkusu' },
        ],
        eraTimeline: [
          { id: 'e1', period: 'ANA YURT', label: 'Orta Asya Bozkırları' },
          { id: 'e2', period: 'KUZEY KOLU', label: 'Karadeniz Kuzeyi & Avrupa' },
          { id: 'e3', period: 'BATI KOLU', label: 'Horasan & Anadolu' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Türklerin Orta Asya’dan Göç Güzergâhları',
        explanationText:
          'Hazar Denizi, Aral Gölü, Altay ve Tanrı Dağları arasında şekillenen ana yurttan dört ana yöne gerçekleşen göç hareketleri.',
        badgeText: '9. Sınıf · Tarih',
      },
      elements: [],
    },
    {
      id: 'gh_2_territory',
      title: '2. Orta Asya’da Hâkimiyet Değişimi (TerritoryChangeScene)',
      section: 'Tarih · Dönemsel Değişim',
      animationType: 'doc-history-map',
      componentId: 'TerritoryChangeScene',
      subjectDomain: 'history',
      pedagogicalRole: 'visual_explanation',
      startTime: 9,
      duration: 6,
      narrationText:
        'Orta Asya’da sırasıyla Asya Hun, Göktürk ve Uygur devletleri kurulmuş; Ötüken ve Karabalgasun merkezli hâkimiyet alanları dönemler boyunca şekil değiştirmiştir.',
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Asya Hun, Göktürk ve Uygur Hâkimiyet Havzaları',
        explanationText: 'Günümüz sınırları kullanılmadan, fiziki coğrafya üzerinde dönemsel hâkimiyet değişimi.',
        badgeText: 'Tarih · Sınır Evrimi',
      },
      elements: [],
    },
    {
      id: 'gh_3_turkey_elevation',
      title: '3. Türkiye Fiziki Yükselti Basamakları (ElevationScene)',
      section: 'Coğrafya · Türkiye Fiziki Haritası',
      animationType: 'doc-geography-map',
      componentId: 'ElevationScene',
      subjectDomain: 'geography',
      pedagogicalRole: 'visual_explanation',
      startTime: 15,
      duration: 7,
      narrationText:
        'Türkiye’de batıdan doğuya doğru gidildikçe ortalama yükselti artar. Ege ve Marmara kıyı ovaları yeşil tonlarla gösterilirken, İç Anadolu platosu turuncu ve Doğu Anadolu yüksek dağlık kuşağı kahverengi basamaklara ulaşır.',
      cameraTimeline: [
        {
          id: 'cam_tr_wide',
          trigger: { mode: 'time-sec', atSec: 0, durationSec: 1.0 },
          x: 0,
          y: 0,
          zoom: 1.0,
          easing: 'ease-out',
        },
        {
          id: 'cam_tr_east',
          trigger: { mode: 'time-sec', atSec: 3.4, durationSec: 2.2 },
          x: 0,
          y: 0,
          zoom: 1.28,
          focusLonLat: [40.5, 39.5],
          easing: 'ease-in-out',
        },
      ],
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Türkiye Yükselti Basamakları ve Batı–Doğu Kesiti',
        explanationText: 'Natural Earth 10m Türkiye kıyıları, gölleri, akarsuları ve yükselti profili.',
        badgeText: '9. Sınıf · Coğrafya',
      },
      elements: [],
    },
    {
      id: 'gh_4_turkey_climate',
      title: '4. Türkiye İklim Bölgeleri ve Hava Akımları (ClimateMapScene)',
      section: 'Coğrafya · İklim Kuşakları',
      animationType: 'doc-geography-map',
      componentId: 'ClimateMapScene',
      subjectDomain: 'geography',
      pedagogicalRole: 'visual_explanation',
      startTime: 22,
      duration: 6,
      narrationText:
        'Üç tarafının denizlerle çevrili olması ve dağların uzanış doğrultusu Türkiye’de Karadeniz, Akdeniz ve Karasal iklim tiplerinin aynı anda görülmesini sağlar.',
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Türkiye İklim Tipleri ve Denizel Hava Kütleleri',
        explanationText: '81 il katmanı üzerinde iklim bölgeleri ve hareketli rüzgâr sistemleri.',
        badgeText: 'Coğrafya · İklim',
      },
      elements: [],
    },
    {
      id: 'gh_5_world_pop',
      title: '5. Küresel Nüfus Yoğunluğu Dağılışı (PopulationMapScene)',
      section: 'Coğrafya · Beşerî Coğrafya',
      animationType: 'doc-geography-map',
      componentId: 'PopulationMapScene',
      subjectDomain: 'geography',
      pedagogicalRole: 'visual_explanation',
      startTime: 28,
      duration: 6,
      narrationText:
        'Dünya nüfusu iklimin elverişli, su kaynaklarının ve sanayinin gelişmiş olduğu Güney ve Doğu Asya ile Batı Avrupa’da yoğunlaşırken; çöller ve kutup çevresinde seyrektir.',
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Dünya Nüfus Yoğunluğu Dağılışı (Natural Earth 110m)',
        explanationText: '176 ülke poligonu üzerinde gerçek nüfus yoğunluğu koroplet katmanı.',
        badgeText: 'Coğrafya · Nüfus',
      },
      elements: [],
    },
  ],
};
