import {
  GeoAnimatedRoute,
  GeoDatasetReference,
  GeoFeaturePin,
  GeoRegionPolygon,
} from '../../types/sceneLibraryModels';
import { TURKEY_10M_PROVINCES } from './turkeyGeoDataset';

export interface GeoDatasetDocumentation {
  datasetId: GeoDatasetReference['datasetId'];
  title: string;
  sourceOrganization: string;
  sourceUrl: string;
  sourceLayers: string[];
  scale: '1:10m' | '1:50m' | '1:110m' | 'thematic-historical';
  license: string;
  coverageSummary: string;
  containsModernBorders: boolean;
}

/**
 * Harita verilerinin resmi kaynak, lisans ve kapsam belgeleri (Bölüm 11 & Aşama 4.1 şartı).
 */
export const GEO_DATASET_DOCUMENTATION: Record<
  GeoDatasetReference['datasetId'],
  GeoDatasetDocumentation
> = {
  'natural-earth-110m-world': {
    datasetId: 'natural-earth-110m-world',
    title: 'Natural Earth 1:110m Küresel Dünya Veri Seti',
    sourceOrganization: 'Natural Earth (NACIS & North American Cartographic Information Society)',
    sourceUrl: 'https://www.naturalearthdata.com/downloads/110m-cultural-vectors/',
    sourceLayers: [
      'ne_110m_land',
      'ne_110m_admin_0_countries',
      'ne_110m_lakes',
      'ne_110m_rivers_lake_centerlines',
    ],
    scale: '1:110m',
    license: 'Public Domain (CC0 1.0 Universal)',
    coverageSummary: 'Tüm dünya kıtaları, okyanuslar, göller, büyük nehirler ve 176 ülke (nüfus tahmini dahil).',
    containsModernBorders: true,
  },
  'natural-earth-50m-eurasia': {
    datasetId: 'natural-earth-50m-eurasia',
    title: 'Natural Earth 1:50m Avrasya Fiziki Coğrafya Veri Seti',
    sourceOrganization: 'Natural Earth',
    sourceUrl: 'https://www.naturalearthdata.com/downloads/50m-physical-vectors/',
    sourceLayers: [
      'ne_50m_land',
      'ne_50m_lakes',
      'ne_50m_lakes_historic',
      'ne_50m_rivers_lake_centerlines',
      'ne_50m_geography_regions_polys',
    ],
    scale: '1:50m',
    license: 'Public Domain (CC0 1.0 Universal)',
    coverageSummary:
      'Avrupa, Anadolu, Orta Doğu, Kuzey Afrika, Orta Asya ve Doğu Asya (-12°B..142°D, 12°K..66°K) fiziki kıyı, iç deniz/göl (Hazar, Aral, Baykal), nehir ve 21 sıradağ/plato/bozkır poligonu. Günümüz siyasi sınırlarını içermez.',
    containsModernBorders: false,
  },
  'turkey-physical-provinces-v1': {
    datasetId: 'turkey-physical-provinces-v1',
    title: 'Natural Earth 1:10m Türkiye Fiziki Kıyı, Akarsu, Göl ve 81 İl Veri Seti',
    sourceOrganization: 'Natural Earth 1:10m Cultural & Physical Vectors',
    sourceUrl: 'https://www.naturalearthdata.com/downloads/10m-cultural-vectors/',
    sourceLayers: [
      'ne_10m_admin_0_countries',
      'ne_10m_admin_1_states_provinces (ISO_A2=TR)',
      'ne_10m_lakes',
      'ne_10m_rivers_lake_centerlines',
    ],
    scale: '1:10m',
    license: 'Public Domain (CC0 1.0 Universal)',
    coverageSummary:
      'Türkiye kıyıları, çevre denizler (Karadeniz, Marmara, Ege, Akdeniz), göller, akarsular, 81 il merkezi/sınırları ve 7 coğrafi bölge.',
    containsModernBorders: true,
  },
  'historical-period-regions-v1': {
    datasetId: 'historical-period-regions-v1',
    title: 'Ders Takip Akademik Tarihî Coğrafya ve Yaklaşık Hâkimiyet Havzaları Kataloğu',
    sourceOrganization: 'MEB Tarih / Sosyal Bilgiler Öğretim Programları + Natural Earth 50m Fiziki Altlık',
    sourceUrl: 'https://mufredat.meb.gov.tr/',
    sourceLayers: ['ne_50m_land', 'ne_50m_lakes', 'ne_50m_rivers_lake_centerlines'],
    scale: 'thematic-historical',
    license: 'Natural Earth CC0 Fiziki Altlık + Ders Takip Eğitim Amaçlı Akademik Referans Katmanı',
    coverageSummary:
      'Yalnızca fiziki coğrafya üzerine çizilen, dönemi ve yaklaşık niteliği açıkça etiketlenmiş tarihî kültür/hâkimiyet havzaları ve göç güzergâhları.',
    containsModernBorders: false,
  },
};

/**
 * Doğrulanmış gerçek coğrafi koordinat sözlüğü (lon, lat).
 * Rastgele yerleştirme yapılmasını kesin olarak engeller.
 */
export const VERIFIED_GEO_LANDMARKS: Record<
  string,
  { label: string; lon: number; lat: number; category: GeoFeaturePin['category'] }
> = {
  hazar_denizi: { label: 'Hazar Denizi', lon: 50.8, lat: 41.8, category: 'sea' },
  aral_golu: { label: 'Aral Gölü', lon: 59.8, lat: 45.2, category: 'lake' },
  baykal_golu: { label: 'Baykal Gölü', lon: 108.0, lat: 53.6, category: 'lake' },
  balkas_golu: { label: 'Balkaş Gölü', lon: 75.0, lat: 46.2, category: 'lake' },
  van_golu: { label: 'Van Gölü', lon: 43.0, lat: 38.6, category: 'lake' },
  tuz_golu: { label: 'Tuz Gölü', lon: 33.4, lat: 38.8, category: 'lake' },
  karadeniz: { label: 'Karadeniz', lon: 34.5, lat: 43.2, category: 'sea' },
  akdeniz: { label: 'Akdeniz', lon: 30.0, lat: 34.6, category: 'sea' },
  ege_denizi: { label: 'Ege Denizi', lon: 25.4, lat: 38.6, category: 'sea' },
  marmara_denizi: { label: 'Marmara Denizi', lon: 28.2, lat: 40.7, category: 'sea' },
  altay_daglari: { label: 'Altay Dağları', lon: 88.8, lat: 48.6, category: 'mountain' },
  tanri_daglari: { label: 'Tanrı Dağları', lon: 79.5, lat: 42.1, category: 'mountain' },
  kingan_daglari: { label: 'Kingan Dağları', lon: 121.2, lat: 47.6, category: 'mountain' },
  ural_daglari: { label: 'Ural Dağları', lon: 59.5, lat: 56.5, category: 'mountain' },
  kafkas_daglari: { label: 'Kafkas Dağları', lon: 44.5, lat: 42.6, category: 'mountain' },
  toros_daglari: { label: 'Toros Dağları', lon: 33.5, lat: 37.0, category: 'mountain' },
  himalaya_daglari: { label: 'Himalaya Dağları', lon: 84.0, lat: 28.5, category: 'mountain' },
  otuken: { label: 'Ötüken', lon: 102.6, lat: 47.4, category: 'capital' },
  karabalgasun: { label: 'Karabalgasun', lon: 102.4, lat: 46.8, category: 'capital' },
  balasagun: { label: 'Balasagun', lon: 75.3, lat: 42.75, category: 'capital' },
  kasgar: { label: 'Kaşgar', lon: 75.99, lat: 39.47, category: 'city' },
  semerkant: { label: 'Semerkant', lon: 66.96, lat: 39.65, category: 'city' },
  buhara: { label: 'Buhara', lon: 64.42, lat: 39.77, category: 'city' },
  cankaya_ankara: { label: 'Ankara', lon: 32.86, lat: 39.93, category: 'capital' },
  istanbul: { label: 'İstanbul', lon: 28.98, lat: 41.01, category: 'city' },
  izmir: { label: 'İzmir', lon: 27.14, lat: 38.42, category: 'city' },
  antalya: { label: 'Antalya', lon: 30.71, lat: 36.9, category: 'city' },
  erzurum: { label: 'Erzurum', lon: 41.27, lat: 39.9, category: 'city' },
  sivas: { label: 'Sivas', lon: 37.02, lat: 39.75, category: 'city' },
  konya: { label: 'Konya', lon: 32.48, lat: 37.87, category: 'capital' },
  malazgirt: { label: 'Malazgirt', lon: 42.53, lat: 39.15, category: 'battle' },
  bagdat: { label: 'Bağdat', lon: 44.36, lat: 33.31, category: 'capital' },
  sam: { label: 'Şam', lon: 36.29, lat: 33.51, category: 'capital' },
  medine: { label: 'Medine', lon: 39.61, lat: 24.47, category: 'city' },
  mekke: { label: 'Mekke', lon: 39.83, lat: 21.42, category: 'city' },
};

export function findTurkeyProvinceByName(name: string) {
  const norm = name.trim().toLocaleLowerCase('tr-TR');
  return TURKEY_10M_PROVINCES.find((p) => p.name.toLocaleLowerCase('tr-TR') === norm);
}

/**
 * Tarihî haritalarda günümüz siyasi sınırlarının kullanılmasını veya doğrulanmamış hayalî sınır çizilmesini
 * denetleyen zorunlu doğruluk bekçisi.
 */
export interface HistoricalMapIntegrityAudit {
  valid: boolean;
  forbidModernBordersEnforced: boolean;
  hasMissingBoundaryData: boolean;
  missingBoundaryNotice?: string;
  warnings: string[];
}

export function verifyHistoricalMapIntegrity(params: {
  geoDataset: GeoDatasetReference;
  regions?: GeoRegionPolygon[];
  requirePeriodBoundaries?: boolean;
}): HistoricalMapIntegrityAudit {
  const { geoDataset, regions = [], requirePeriodBoundaries = false } = params;
  const warnings: string[] = [];

  const isModernEpoch = geoDataset.boundaryEpoch === 'modern-political';
  if (isModernEpoch) {
    warnings.push(
      'Tarihî sahnede modern siyasi sınır kipi (modern-political) seçilemez; fiziki coğrafya altlığına zorlandı.'
    );
  }

  if (!geoDataset.historicalPeriodLabel || geoDataset.historicalPeriodLabel.trim().length < 2) {
    warnings.push('Tarihî harita için dönem etiketi (historicalPeriodLabel) belirtilmemiş.');
  }

  const validRegions = regions.filter(
    (r) => Array.isArray(r.coordinates) && r.coordinates.length >= 3
  );
  const invalidOrEmptyRegions = regions.length - validRegions.length;

  const hasMissingBoundaryData =
    invalidOrEmptyRegions > 0 || (requirePeriodBoundaries && validRegions.length === 0);

  const missingBoundaryNotice = hasMissingBoundaryData
    ? 'Doğrulanmış dönem sınır verisi mevcut değil — hayalî sınır çizilmedi, yalnızca gerçek fiziki coğrafya ve konumlar gösteriliyor.'
    : undefined;

  if (hasMissingBoundaryData && missingBoundaryNotice) {
    warnings.push(missingBoundaryNotice);
  }

  return {
    valid: !isModernEpoch,
    forbidModernBordersEnforced: true,
    hasMissingBoundaryData,
    missingBoundaryNotice,
    warnings,
  };
}

/**
 * MEB 9. Sınıf Tarih / 6. Sınıf Sosyal Bilgiler "Türklerin Orta Asya'dan Göçleri" için
 * gerçek coğrafi koordinatlara dayanan referans veri seti (Aşama 4.1 ve Aşama 9 Test 2 için hazır).
 */
export const CENTRAL_ASIA_MIGRATION_REFERENCE: {
  homeland: GeoRegionPolygon;
  landmarks: GeoFeaturePin[];
  routes: GeoAnimatedRoute[];
} = {
  homeland: {
    id: 'orta-asya-anayurt',
    label: 'Orta Asya Kültür ve Ana Yurt Havzası (Yaklaşık)',
    periodLabel: 'MÖ II. Binyıl – MS VI. Yüzyıl',
    approximateBoundary: true,
    fillColor: 'rgba(217, 119, 6, 0.16)',
    strokeColor: '#B45309',
    coordinates: [
      [53.5, 46.8],
      [62.0, 51.0],
      [76.0, 52.8],
      [92.0, 52.4],
      [108.0, 51.2],
      [118.5, 47.6],
      [115.0, 41.8],
      [100.0, 40.2],
      [84.0, 39.6],
      [68.5, 38.8],
      [56.5, 40.2],
    ],
  },
  landmarks: [
    { id: 'lm-otuken', label: 'Ötüken', lon: 102.6, lat: 47.4, category: 'capital' },
    { id: 'lm-altay', label: 'Altay Dağları', lon: 88.8, lat: 48.6, category: 'mountain' },
    { id: 'lm-tanri', label: 'Tanrı Dağları', lon: 79.5, lat: 42.1, category: 'mountain' },
    { id: 'lm-kingan', label: 'Kingan Dağları', lon: 121.2, lat: 47.6, category: 'mountain' },
    { id: 'lm-aral', label: 'Aral Gölü', lon: 59.8, lat: 45.2, category: 'lake' },
    { id: 'lm-hazar', label: 'Hazar Denizi', lon: 50.8, lat: 41.8, category: 'sea' },
    { id: 'lm-baykal', label: 'Baykal Gölü', lon: 108.0, lat: 53.6, category: 'lake' },
  ],
  routes: [
    {
      id: 'route-north-europe',
      label: 'Kuzey Kol → Karadeniz Kuzeyi ve Avrupa',
      style: 'migration-arrow',
      color: '#D97706',
      groupMarkerLabel: 'Batı Göç Kolu',
      waypoints: [
        [94.0, 47.6],
        [78.0, 49.4],
        [62.0, 49.8],
        [46.0, 48.2],
        [32.0, 47.5],
      ],
    },
    {
      id: 'route-west-anatolia',
      label: 'Batı Kol → Maveraünnehir, İran ve Anadolu',
      style: 'migration-arrow',
      color: '#B45309',
      groupMarkerLabel: 'Oğuz / Horasan Kolu',
      waypoints: [
        [88.0, 45.5],
        [72.0, 42.5],
        [64.5, 39.6],
        [54.0, 36.8],
        [43.0, 39.0],
        [33.5, 39.5],
      ],
    },
    {
      id: 'route-north-siberia',
      label: 'Kuzeydoğu Kol → Sibirya Havzası',
      style: 'migration-arrow',
      color: '#0284C7',
      waypoints: [
        [98.0, 48.8],
        [96.0, 54.0],
        [93.0, 58.2],
      ],
    },
    {
      id: 'route-east-china',
      label: 'Doğu ve Güney Kol → Kuzey Çin ve Hindistan',
      style: 'migration-arrow',
      color: '#059669',
      waypoints: [
        [96.0, 45.2],
        [104.5, 40.5],
        [112.0, 37.5],
      ],
    },
  ],
};
