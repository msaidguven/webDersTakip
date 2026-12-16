import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import sharp from 'sharp';
import { CENTRAL_ASIA_MIGRATION_REFERENCE } from '../app/studio/data/geo/geoCatalog';
import {
  DEFAULT_COMPAT_SCENE_PARAMS,
  normalizeStudioProject,
} from '../app/studio/schema/projectCompatibility';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';
import {
  recalculateProjectTimelineFromAudio,
  synchronizeSceneWithAzureTts,
} from '../app/studio/tts/speechVisualSync';
import type { SceneDefinition, StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';
import { computeRenderCacheKey } from '../app/studio/worker/cacheKey';
import { uploadRenderedMp4 } from '../app/studio/worker/storageUploader';
import { createWorkerSupabaseClient, loadEnvFiles } from '../app/studio/worker/workerConfig';

loadEnvFiles();

const ROOT_DIR = process.cwd();
const PUBLIC_STUDIO_DIR = path.join(ROOT_DIR, 'public', 'studio');
const ENTRY_POINT = path.join(ROOT_DIR, 'app', 'studio', 'remotion', 'index.ts');
const QC_DIR = path.join(PUBLIC_STUDIO_DIR, 'renders', 'qc-phase9');

fs.mkdirSync(path.join(PUBLIC_STUDIO_DIR, 'renders'), { recursive: true });
fs.mkdirSync(path.join(ROOT_DIR, 'studio-worker', 'renders'), { recursive: true });
fs.mkdirSync(QC_DIR, { recursive: true });

async function computePixelDiffRatio(pngA: string, pngB: string): Promise<number> {
  const a = await sharp(pngA).resize(320, 180).raw().toBuffer();
  const b = await sharp(pngB).resize(320, 180).raw().toBuffer();
  let diffSum = 0;
  for (let i = 0; i < a.length; i++) {
    diffSum += Math.abs(a[i] - b[i]);
  }
  return diffSum / (a.length * 255);
}

function buildFenIsikYansimasiProject(): StudioProject {
  const scenes: SceneDefinition[] = [
    {
      id: 'isik_1_kaynak',
      title: '1. Karanlık Ortamda Işık Kaynağı',
      section: 'Fen Bilimleri · Işığın Yansıması',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'hook_intro',
      visualType: 'science_model',
      startTime: 0,
      duration: 7,
      narrationText:
        'Karanlık bir odada ışık kaynağı açıldığında, etrafımızdaki cisimleri ancak kaynaktan çıkan ışınlar sayesinde görebiliriz.',
      highlights: ['ışık kaynağı', 'cisimleri'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'dark-room-source',
        ambientDarkness: 0.92,
        incidenceAngleDeg: 35,
        rayCount: 5,
        surfaceType: 'flat-mirror',
        showLightSource: true,
        showNormalLine: false,
        showAngleArcs: false,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '1. Karanlık Ortamda Işık Kaynağı',
        explanationText: 'Görme olayının gerçekleşmesi için ışık kaynağından çıkan ışınların cisimlere ulaşması gerekir.',
        badgeText: '5. Sınıf Fen · Optik',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.04, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'isik_2_dogrusal',
      title: '2. Işığın Doğrusal Yayılması',
      section: 'Fen Bilimleri · Doğrusal Yayılma',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'visual_explanation',
      visualType: 'science_model',
      startTime: 7,
      duration: 7,
      narrationText:
        'Bir ışık kaynağından çıkan ışınlar, saydam ve homojen bir ortamda her yöne doğrusal yollar izleyerek yayılır.',
      highlights: ['doğrusal', 'homojen', 'her yöne'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'linear-propagation',
        ambientDarkness: 0.85,
        incidenceAngleDeg: 30,
        rayCount: 7,
        surfaceType: 'flat-mirror',
        showLightSource: true,
        showNormalLine: false,
        showAngleArcs: false,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '2. Işığın Doğrusal Yayılması',
        explanationText: 'Işık bir engelle karşılaşmadığı sürece düz çizgiler boyunca ilerler.',
        badgeText: '5. Sınıf Fen · Doğrusal Yayılma',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.04, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'isik_3_ayna',
      title: '3. Işığın Aynaya Ulaşması',
      section: 'Fen Bilimleri · Yansıma Başlangıcı',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'visual_explanation',
      visualType: 'science_model',
      startTime: 14,
      duration: 7,
      narrationText:
        'Doğrusal olarak ilerleyen ışık ışını düzlem aynaya çarptığında yön değiştirerek geldiği ortama geri döner.',
      highlights: ['düzlem aynaya', 'yön değiştirerek', 'geri döner'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'mirror-arrival',
        ambientDarkness: 0.84,
        incidenceAngleDeg: 40,
        rayCount: 1,
        surfaceType: 'flat-mirror',
        showLightSource: true,
        showNormalLine: true,
        showAngleArcs: false,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '3. Işığın Aynaya Ulaşması',
        explanationText: 'Işığın parlak bir yüzeye çarpıp geldiği ortama geri dönmesine yansıma denir.',
        badgeText: '5. Sınıf Fen · Yansıma',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.03, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'isik_4_acilar',
      title: '4. Gelme ve Yansıma Açıları',
      section: 'Fen Bilimleri · Yansıma Kanunları',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'step_by_step',
      visualType: 'science_model',
      startTime: 21,
      duration: 8,
      narrationText:
        'Yüzeye dik çizilen normal doğrusu ile gelen ışının yaptığı gelme açısı, her zaman yansıma açısına eşittir.',
      highlights: ['normal', 'gelme açısı', 'yansıma açısına eşittir'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'angle-laws',
        ambientDarkness: 0.85,
        incidenceAngleDeg: 42,
        rayCount: 1,
        surfaceType: 'flat-mirror',
        showLightSource: true,
        showNormalLine: true,
        showAngleArcs: true,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '4. Gelme Açısı = Yansıma Açısı',
        explanationText: 'Gelen ışın, normal ve yansıyan ışın aynı düzlemdedir; açılar daima eşittir.',
        badgeText: 'Yansıma Kanunları',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.04, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'isik_5_yuzeyler',
      title: '5. Düzgün ve Dağınık Yansıma',
      section: 'Fen Bilimleri · Yüzey Karşılaştırması',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'visual_explanation',
      visualType: 'comparison',
      startTime: 29,
      duration: 8,
      narrationText:
        'Düzgün yüzeylerde paralel ışınlar paralel yansırken, pürüzlü yüzeylerde ışınlar farklı yönlere dağılarak dağınık yansıma oluşturur.',
      highlights: ['paralel yansırken', 'pürüzlü', 'dağınık yansıma'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'smooth-vs-rough',
        ambientDarkness: 0.82,
        incidenceAngleDeg: 38,
        rayCount: 4,
        surfaceType: 'split-comparison',
        showLightSource: true,
        showNormalLine: true,
        showAngleArcs: false,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '5. Düzgün ve Dağınık Yansıma',
        explanationText: 'Ayna ve durgun suda net görüntü oluşur; duvar ve buruşuk folyoda görüntü bulanıktır.',
        badgeText: 'Karşılaştırma',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.03, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'isik_6_gunluk',
      title: '6. Günlük Yaşamdan Örnekler',
      section: 'Fen Bilimleri · Günlük Yaşam',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'daily_life_link',
      visualType: 'science_experiment',
      startTime: 37,
      duration: 7,
      narrationText:
        'Günlük yaşamda banyo aynası, araç yan aynaları ve periskoplar ışığın düzgün yansıma özelliğinden yararlanır.',
      highlights: ['banyo aynası', 'araç yan aynaları', 'periskoplar'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'daily-life-mirrors',
        ambientDarkness: 0.78,
        incidenceAngleDeg: 35,
        rayCount: 2,
        surfaceType: 'flat-mirror',
        showLightSource: true,
        showNormalLine: false,
        showAngleArcs: false,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '6. Günlük Yaşamdan Yansıma Örnekleri',
        explanationText: 'Düz, çukur ve tümsek aynalar trafikte, diş hekimliğinde ve optik araçlarda kullanılır.',
        badgeText: 'Günlük Yaşam',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.03, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'isik_7_ozet',
      title: '7. Animasyonlu Özet',
      section: 'Fen Bilimleri · Özet',
      animationType: 'dynamic-lesson-scene',
      componentId: 'LightReflectionScene',
      subjectDomain: 'science',
      pedagogicalRole: 'quick_recap',
      visualType: 'summary_recap',
      startTime: 44,
      duration: 7,
      narrationText:
        'Özetle ışık doğrusal yayılır, pürüzsüz yüzeylerden düzgün yansır ve gelme açısı her zaman yansıma açısına eşittir.',
      highlights: ['doğrusal yayılır', 'düzgün yansır', 'eşittir'],
      componentConfig: {
        kind: 'LightReflectionScene',
        stageVariant: 'animated-summary',
        ambientDarkness: 0.85,
        incidenceAngleDeg: 40,
        rayCount: 3,
        surfaceType: 'flat-mirror',
        showLightSource: true,
        showNormalLine: true,
        showAngleArcs: true,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '7. Özet: Işığın Yansıması',
        explanationText: 'Doğrusal Yayılma · Gelme Açısı = Yansıma Açısı · Düzgün ve Dağınık Yansıma',
        badgeText: 'Ders Özeti',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.02, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
  ];

  return {
    project: {
      id: 'phase9-fen-isigin-yansimasi',
      schemaVersion: 2,
      subjectDomain: 'science',
      title: '5. Sınıf Fen Bilimleri: Işığın Yansıması (7 Sahne Tam Pilot)',
      grade: 5,
      subject: 'Fen Bilimleri',
      unit: 'Işığın Yayılması',
      topic: 'Işığın Yansıması',
      narrativeMode: 'scientific',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      renderQuality: 'hd-1080p',
      outcomes: ['FB.5.5.2.1: Işığın yansıma kanunlarını deneyle keşfeder ve günlük yaşamla ilişkilendirir.'],
      status: 'draft',
    },
    audio: {
      mode: 'tts',
      volume: 0.95,
      ssmlText: '',
      bookmarks: [],
      musicTrack: { enabled: false, volume: 0 },
    },
    scenes,
  };
}

function buildTarihOrtaAsyaGocleriProject(): StudioProject {
  const scenes: SceneDefinition[] = [
    {
      id: 'goc_1_anayurt',
      title: '1. Ana Yurt Orta Asya ve Fiziki Coğrafya',
      section: 'Tarih · Coğrafi Zemin',
      animationType: 'doc-history-map',
      componentId: 'MigrationRouteScene',
      subjectDomain: 'history',
      pedagogicalRole: 'hook_intro',
      visualType: 'historical_map',
      startTime: 0,
      duration: 9,
      narrationText:
        'Türklerin ana yurdu Orta Asya; doğuda Kingan Dağları, batıda Hazar Denizi, güneyde Tanrı Dağları ve kuzeyde Altay Dağları ile çevrili bozkır coğrafyasıdır.',
      highlights: ['Orta Asya', 'Kingan', 'Hazar Denizi', 'Altay'],
      cameraTimeline: [
        {
          id: 'cam_1',
          trigger: { mode: 'time-sec', atSec: 0, durationSec: 1.2 },
          x: 0,
          y: 0,
          zoom: 1.05,
          easing: 'ease-out',
        },
        {
          id: 'cam_2',
          trigger: { mode: 'time-sec', atSec: 3.0, durationSec: 2.5 },
          x: 0,
          y: 0,
          zoom: 1.28,
          focusLonLat: [88.0, 46.5],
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
          { id: 'e1', period: 'ANA YURT', label: 'Ötüken & Bozkır Kuşağı' },
          { id: 'e2', period: 'GÖÇ', label: 'Kuzey ve Batı Kolları' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '1. Türklerin Ana Yurdu Orta Asya',
        explanationText: 'Hazar Denizi, Aral Gölü, Altay, Tanrı ve Kingan Dağları arasındaki bozkır kuşağı.',
        badgeText: 'Tarih · Natural Earth Fiziki Harita',
      },
      elements: [],
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'goc_2_devletler',
      title: '2. Orta Asya’da Kurulan İlk Türk Devletleri',
      section: 'Tarih · Hâkimiyet Alanları',
      animationType: 'doc-history-map',
      componentId: 'TerritoryChangeScene',
      subjectDomain: 'history',
      pedagogicalRole: 'visual_explanation',
      visualType: 'historical_map',
      startTime: 9,
      duration: 8,
      narrationText:
        'Asya Hun Devleti Ötüken merkezli kuruldu; ardından I. ve II. Göktürk devletleri ile Uygurlar Orta Asya siyasi birliğini sağladı.',
      highlights: ['Ötüken', 'Göktürk', 'Uygurlar'],
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '2. İlk Türk Devletlerinin Yayılış Alanı',
        explanationText: 'Asya Hun, Göktürk ve Uygur dönemlerinde Avrasya bozkırlarındaki siyasi hâkimiyet.',
        badgeText: 'Tarih · Dönemsel Değişim',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.05, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
    {
      id: 'goc_3_zaman',
      title: '3. Göçler ve Devletler Zaman Çizelgesi',
      section: 'Tarih · Kronoloji',
      animationType: 'doc-history-timeline',
      componentId: 'HistoricalTimelineScene',
      subjectDomain: 'history',
      pedagogicalRole: 'quick_recap',
      visualType: 'timeline',
      startTime: 17,
      duration: 8,
      narrationText:
        'Milattan önce iki yüz yirmide Asya Hunları ile başlayan süreç, üç yüz yetmiş beş Kavimler Göçü ve beş yüz elli iki Göktürk Devleti ile devam etti.',
      highlights: ['MÖ 220', '375 Kavimler Göçü', '552 Göktürk'],
      componentConfig: {
        kind: 'HistoricalTimelineScene',
        eraTitle: 'Orta Asya Türk Tarihi Kronolojisi',
        events: [
          { id: 't1', dateLabel: 'MÖ 220', title: 'Asya Hun Devleti', summary: 'Teoman ve Mete Han döneminde Ötüken merkezli birlik.' },
          { id: 't2', dateLabel: '375', title: 'Kavimler Göçü', summary: 'Batı Hunlarının Avrupa’ya ilerleyişi.' },
          { id: 't3', dateLabel: '552', title: 'I. Göktürk Devleti', summary: 'Türk adıyla kurulan ilk devlet.' },
          { id: 't4', dateLabel: '744', title: 'Uygur Devleti', summary: 'Yerleşik hayat ve Karabalgasun merkezi.' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: '3. Orta Asya’dan Göçler Zaman Çizelgesi',
        explanationText: 'MÖ 220 Asya Hun’dan 744 Uygurlara uzanan temel tarihsel dönüm noktaları.',
        badgeText: 'Tarih · Kronoloji',
      },
      elements: [],
      camera: { startX: 0, startY: 0, startZoom: 1, endX: 0, endY: 0, endZoom: 1.02, easing: 'ease-in-out' },
      transitionIn: 'crossfade',
      transitionOut: 'crossfade',
    },
  ];

  return {
    project: {
      id: 'phase9-tarih-orta-asya-gocleri',
      schemaVersion: 2,
      subjectDomain: 'history',
      title: 'Tarih: Türklerin Orta Asya’dan Göçleri (Aşama 9 Pilot)',
      grade: 9,
      subject: 'Tarih',
      unit: 'İlk ve Orta Çağlarda Türk Dünyası',
      topic: 'Türklerin Orta Asya’dan Göçleri',
      narrativeMode: 'historical-doc',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      renderQuality: 'hd-1080p',
      outcomes: ['TAR.9.2.1: Türklerin Orta Asya’dan göçlerinin nedenlerini ve güzergâhlarını analiz eder.'],
      status: 'draft',
    },
    audio: {
      mode: 'tts',
      volume: 0.95,
      ssmlText: '',
      bookmarks: [],
      musicTrack: { enabled: false, volume: 0 },
    },
    scenes,
  };
}

async function main() {
  const supabase = createWorkerSupabaseClient();
  const specs = [
    { slug: 'phase9-fen-isigin-yansimasi', project: buildFenIsikYansimasiProject() },
    { slug: 'phase9-tarih-orta-asya-gocleri', project: buildTarihOrtaAsyaGocleriProject() },
  ];

  const prepared: Array<{ slug: string; project: StudioProject; words: number; durationSec: number }> = [];

  for (const spec of specs) {
    console.log(`\n1) Azure TTS sentezleniyor: ${spec.slug}`);
    const syncedScenes: SceneDefinition[] = [];
    for (const sc of spec.project.scenes) {
      const midAnchor = sc.highlights?.[1] || (sc.narrationText || '').split(/\s+/)[3] || 've';
      const { scene } = await synchronizeSceneWithAzureTts({
        scene: sc,
        voice: 'tr-TR-AhmetNeural',
        format: 'mp3',
        fps: 30,
        explicitBookmarks: [
          {
            mark: `bm_${sc.id}`,
            beforePhrase: midAnchor,
            description: sc.title,
          },
        ],
      });
      syncedScenes.push(scene);
    }

    const aligned = normalizeStudioProject(
      recalculateProjectTimelineFromAudio({
        ...spec.project,
        scenes: syncedScenes,
      })
    );

    const validated = validateScenePlan(aligned);
    assert.equal(
      validated.success,
      true,
      `Şema hatası (${spec.slug}): ${validated.success ? '' : JSON.stringify(validated.error.issues.slice(0, 5))}`
    );

    const qc = runStudioQualityCheck(aligned);
    assert.equal(qc.publishable, true, `QC hatası (${spec.slug}): ${JSON.stringify(qc.items.filter((i) => i.status === 'fail'))}`);

    prepared.push({
      slug: spec.slug,
      project: aligned,
      words: syncedScenes.reduce((acc, s) => acc + (s.sceneAudio?.wordTimings?.length ?? 0), 0),
      durationSec: aligned.audio.durationInSeconds ?? 10,
    });
  }

  console.log('\n2) Remotion bundle oluşturuluyor...');
  const serveUrl = await bundle({
    entryPoint: ENTRY_POINT,
    webpackOverride: (config) => config,
  });

  const bundleAudioDir = path.join(serveUrl, 'studio', 'audio', 'cache');
  fs.mkdirSync(bundleAudioDir, { recursive: true });
  for (const p of prepared) {
    for (const sc of p.project.scenes) {
      const url = sc.sceneAudio?.url;
      if (url && url.startsWith('/studio/audio/cache/')) {
        const fn = path.basename(url);
        const src = path.join(PUBLIC_STUDIO_DIR, 'audio', 'cache', fn);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.join(bundleAudioDir, fn));
      }
    }
  }

  const results: Array<{
    slug: string;
    durationSec: number;
    words: number;
    mp4SizeMB: number;
    storageUrl: string;
    frames: string[];
    delta12: number;
    delta23: number;
  }> = [];

  for (const item of prepared) {
    console.log(`\n3) 1080p MP4 render başlıyor: ${item.slug} (${item.durationSec}s)`);
    const composition = await selectComposition({
      serveUrl,
      id: 'DersTakipReflectionVideo',
      inputProps: { studioProject: item.project },
    });

    const outMp4Public = path.join(PUBLIC_STUDIO_DIR, 'renders', `${item.slug}.mp4`);
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      outputLocation: outMp4Public,
      inputProps: { studioProject: item.project },
      crf: 18,
      overwrite: true,
    });
    fs.copyFileSync(outMp4Public, path.join(ROOT_DIR, 'studio-worker', 'renders', `${item.slug}.mp4`));

    const cacheKey = computeRenderCacheKey(item.project, 'hd-1080p');
    const uploaded = await uploadRenderedMp4(supabase, outMp4Public, cacheKey);

    await supabase.from('studio_video_projects').upsert(
      {
        id: item.slug,
        title: item.project.project.title,
        grade: item.project.project.grade,
        subject: item.project.project.subject,
        unit: item.project.project.unit,
        topic: item.project.project.topic,
        status: 'draft',
        project_json: item.project,
        rendered_video_url: uploaded.publicUrl,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );

    const fractions = [0.18, 0.52, 0.84];
    const frames: string[] = [];
    for (let i = 0; i < fractions.length; i++) {
      const f = Math.max(
        0,
        Math.min(composition.durationInFrames - 1, Math.round(composition.durationInFrames * fractions[i]))
      );
      const pngPath = path.join(QC_DIR, `${item.slug}-f${i + 1}-${f}.png`);
      await renderStill({
        composition,
        serveUrl,
        frame: f,
        output: pngPath,
        inputProps: { studioProject: item.project },
      });
      frames.push(pngPath);
    }

    const delta12 = Number((await computePixelDiffRatio(frames[0], frames[1])).toFixed(4));
    const delta23 = Number((await computePixelDiffRatio(frames[1], frames[2])).toFixed(4));
    assert.ok(delta12 > 0.002, `${item.slug}: Kare 1-2 arasında hareket yok`);
    assert.ok(delta23 > 0.002, `${item.slug}: Kare 2-3 arasında hareket yok`);

    results.push({
      slug: item.slug,
      durationSec: item.durationSec,
      words: item.words,
      mp4SizeMB: Number((uploaded.sizeBytes / (1024 * 1024)).toFixed(2)),
      storageUrl: uploaded.publicUrl,
      frames,
      delta12,
      delta23,
    });
  }

  console.log('\n=== AŞAMA 9 PİLOT RENDER RAPORU ===');
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error('[FAIL]', err);
  process.exit(1);
});
