import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import sharp from 'sharp';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '../app/studio/schema/projectCompatibility';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';
import {
  recalculateProjectTimelineFromAudio,
  synchronizeSceneWithAzureTts,
} from '../app/studio/tts/speechVisualSync';
import type { SsmlBookmarkCue } from '../app/studio/tts/types';
import type { SceneDefinition, StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

const ROOT_DIR = process.cwd();
const PUBLIC_STUDIO_DIR = path.join(ROOT_DIR, 'public', 'studio');
const ENTRY_POINT = path.join(ROOT_DIR, 'app', 'studio', 'remotion', 'index.ts');
const QC_DIR = path.join(PUBLIC_STUDIO_DIR, 'renders', 'qc-phase5');
fs.mkdirSync(path.join(ROOT_DIR, 'studio-worker', 'renders'), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_STUDIO_DIR, 'renders'), { recursive: true });
fs.mkdirSync(QC_DIR, { recursive: true });

interface PilotSpec {
  slug: string;
  title: string;
  project: StudioProject;
  bookmarksByScene: Record<string, SsmlBookmarkCue[]>;
}

function buildPilotSpecs(): PilotSpec[] {
  // 1. SOSYAL BİLGİLER: Türkiye'nin Matematiksel Konumu
  const sosyalProject: StudioProject = {
    project: {
      id: 'phase5-pilot-sosyal-konum',
      schemaVersion: 2,
      subjectDomain: 'geography',
      title: "Türkiye'nin Matematiksel Konumu (Aşama 5 Pilot)",
      grade: 6,
      subject: 'Sosyal Bilgiler',
      unit: 'Yeryüzünde Yaşam',
      topic: "Türkiye'nin Matematiksel Konumu",
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['SB.6.3.1'],
    },
    audio: { mode: 'tts', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'sosyal_1_konum',
        title: 'Enlem ve Boylam Değerleri',
        section: 'Sosyal Bilgiler · Coğrafya',
        animationType: 'dynamic-lesson-scene',
        componentId: 'WorldMapScene',
        subjectDomain: 'geography',
        pedagogicalRole: 'visual_explanation',
        startTime: 0,
        duration: 10,
        narrationText:
          "Türkiye'nin matematiksel konumu, enlem ve boylam değerleriyle belirlenir. Ülkemiz 36-42 kuzey paralelleri ile 26-45 doğu meridyenleri arasında yer alır.",
        highlights: ['enlem', 'boylam', 'kuzey', 'doğu'],
        onScreenTexts: ['36°-42° Kuzey Paralelleri', '26°-45° Doğu Meridyenleri'],
        componentConfig: {
          kind: 'WorldMapScene',
          geoDataset: {
            datasetId: 'turkey-physical-provinces-v1',
            sourceName: 'Natural Earth 1:10m',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'modern-political',
            projection: 'anatolia-conic',
            viewport: { minLon: 24, maxLon: 46, minLat: 34, maxLat: 44 },
          },
          layerType: 'physical',
          pins: [
            {
              id: 'pin_lat_south',
              label: '36° Kuzey (Hatay)',
              lon: 36.16,
              lat: 36.0,
              category: 'milestone',
              trigger: { mode: 'bookmark', bookmark: 'bm_enlem', durationSec: 1.5 },
            },
            {
              id: 'pin_lat_north',
              label: '42° Kuzey (Sinop)',
              lon: 35.15,
              lat: 42.02,
              category: 'milestone',
              trigger: { mode: 'word-match', wordPhrase: 'paralelleri', durationSec: 1.2 },
            },
            {
              id: 'pin_lon_west',
              label: '26° Doğu (Gökçeada)',
              lon: 25.9,
              lat: 40.16,
              category: 'city',
              trigger: { mode: 'bookmark', bookmark: 'bm_boylam', durationSec: 1.5 },
            },
            {
              id: 'pin_lon_east',
              label: '45° Doğu (Iğdır)',
              lon: 44.8,
              lat: 39.92,
              category: 'city',
              trigger: { mode: 'word-match', wordPhrase: 'meridyenleri', durationSec: 1.2 },
            },
          ],
          legendItems: [
            { label: 'Enlem (36°-42° K)', color: '#38BDF8', valueText: 'Kuzey Yarım Küre' },
            { label: 'Boylam (26°-45° D)', color: '#F59E0B', valueText: 'Doğu Yarım Küre' },
          ],
        },
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: {
          titleText: "Türkiye'nin Matematiksel (Mutlak) Konumu",
          explanationText: '36°-42° Kuzey paralelleri ve 26°-45° Doğu meridyenleri.',
          badgeText: 'Sosyal Bilgiler · 6. Sınıf',
        },
        elements: [],
      },
    ],
  };

  // 2. MATEMATİK: Denklem Çözümü
  const mathProject: StudioProject = {
    project: {
      id: 'phase5-pilot-math-denklem',
      schemaVersion: 2,
      subjectDomain: 'mathematics',
      title: 'Birinci Dereceden Denklem Çözümü (Aşama 5 Pilot)',
      grade: 7,
      subject: 'Matematik',
      unit: 'Eşitlik ve Denklem',
      topic: 'Denklem Çözümü',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['MAT.7.2.2'],
    },
    audio: { mode: 'tts', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'math_1_denklem',
        title: 'Adım Adım Denklem Çözümü',
        section: 'Matematik · Cebir',
        animationType: 'dynamic-lesson-scene',
        componentId: 'EquationScene',
        subjectDomain: 'mathematics',
        pedagogicalRole: 'step_by_step',
        startTime: 0,
        duration: 10,
        narrationText:
          'Şimdi 2x + 4 = 12 denklemini çözelim. Öncelikle artı 4 sayısını karşı tarafa eksi olarak geçiririz; böylece 2x = 8 olur. Son adımda ikiye böldüğümüzde x = 4 bulunur.',
        highlights: ['denklemini', 'karşı', 'böldüğümüzde'],
        onScreenTexts: ['2x + 4 = 12', '2x = 8', 'x = 4'],
        componentConfig: {
          kind: 'EquationScene',
          initialLeft: '2x + 4',
          initialRight: '12',
          steps: [
            {
              id: 'eq_step_1',
              operationLabel: 'Sabit terimi karşıya eksi olarak geçir (-4)',
              leftExpr: '2x',
              rightExpr: '12 - 4 = 8',
              movedTerm: { term: '4', fromSide: 'left', toSide: 'right', newSign: '-' },
              trigger: { mode: 'bookmark', bookmark: 'bm_step_1', durationSec: 1.5 },
            },
            {
              id: 'eq_step_2',
              operationLabel: 'Her iki tarafı 2 ile böl (÷2)',
              leftExpr: 'x',
              rightExpr: '4',
              trigger: { mode: 'bookmark', bookmark: 'bm_step_2', durationSec: 1.5 },
            },
          ],
        },
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: {
          titleText: 'Denklem Çözümü: 2x + 4 = 12',
          explanationText: 'Bilinmeyeni yalnız bırakarak eşitliği adım adım çözelim.',
          badgeText: 'Matematik · 7. Sınıf',
        },
        elements: [],
      },
    ],
  };

  // 3. TÜRKÇE: Cümle Ögeleri
  const turkishProject: StudioProject = {
    project: {
      id: 'phase5-pilot-turkce-ogeler',
      schemaVersion: 2,
      subjectDomain: 'turkish',
      title: 'Cümle Ögeleri Çözümleme (Aşama 5 Pilot)',
      grade: 8,
      subject: 'Türkçe',
      unit: 'Dil Bilgisi',
      topic: 'Cümlenin Ögeleri',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['T.8.4.18'],
    },
    audio: { mode: 'tts', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'turkce_1_ogeler',
        title: 'Yüklem, Özne ve Nesne İlişkisi',
        section: 'Türkçe · Dil Bilgisi',
        animationType: 'dynamic-lesson-scene',
        componentId: 'SentenceAnalysisScene',
        subjectDomain: 'turkish',
        pedagogicalRole: 'core_concept',
        startTime: 0,
        duration: 10,
        narrationText:
          'Öğrenciler kütüphanede yeni kitapları dikkatle okudu. Cümlede önce okudu yüklemini buluruz. Okuyan kim sorusuna öğrenciler öznesi, neyi sorusuna ise yeni kitapları nesnesi yanıt verir.',
        highlights: ['yüklemini', 'öznesi', 'nesnesi'],
        onScreenTexts: ['Yüklem: okudu', 'Özne: Öğrenciler', 'Belirtili Nesne: yeni kitapları'],
        componentConfig: {
          kind: 'SentenceAnalysisScene',
          fullSentence: 'Öğrenciler kütüphanede yeni kitapları dikkatle okudu.',
          segments: [
            {
              id: 'seg_ozne',
              text: 'Öğrenciler',
              grammaticalRole: 'özne',
              guidingQuestion: 'Okuyan kim?',
              color: '#38BDF8',
              trigger: { mode: 'bookmark', bookmark: 'bm_ozne', durationSec: 1.4 },
            },
            {
              id: 'seg_dt',
              text: 'kütüphanede',
              grammaticalRole: 'dolaylı-tümleç',
              guidingQuestion: 'Nerede?',
              color: '#A78BFA',
              trigger: { mode: 'word-match', wordPhrase: 'kütüphanede', durationSec: 1.0 },
            },
            {
              id: 'seg_nesne',
              text: 'yeni kitapları',
              grammaticalRole: 'belirtili-nesne',
              guidingQuestion: 'Neyi okudu?',
              color: '#34D399',
              trigger: { mode: 'bookmark', bookmark: 'bm_nesne', durationSec: 1.4 },
            },
            {
              id: 'seg_zt',
              text: 'dikkatle',
              grammaticalRole: 'zarf-tümleci',
              guidingQuestion: 'Nasıl?',
              color: '#FBBF24',
              trigger: { mode: 'word-match', wordPhrase: 'dikkatle', durationSec: 1.0 },
            },
            {
              id: 'seg_yuklem',
              text: 'okudu.',
              grammaticalRole: 'yüklem',
              guidingQuestion: 'İş / Oluş bildiren sözcük',
              color: '#F43F5E',
              trigger: { mode: 'bookmark', bookmark: 'bm_yuklem', durationSec: 1.4 },
            },
          ],
        },
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: {
          titleText: 'Cümle Ögeleri: Önce Yüklem, Sonra Özne ve Nesne',
          explanationText: 'Doğru soruları yükleme sorarak cümle ögelerini ayrıştırırız.',
          badgeText: 'Türkçe · 8. Sınıf',
        },
        elements: [],
      },
    ],
  };

  return [
    {
      slug: 'phase5-sosyal-konum',
      title: 'Sosyal Bilgiler Pilotu',
      project: sosyalProject,
      bookmarksByScene: {
        sosyal_1_konum: [
          { mark: 'bm_enlem', beforePhrase: 'enlem', targetObjectId: 'pin_lat_south', description: 'Enlem Paralelleri' },
          { mark: 'bm_boylam', beforePhrase: 'boylam', targetObjectId: 'pin_lon_west', description: 'Boylam Meridyenleri' },
        ],
      },
    },
    {
      slug: 'phase5-math-denklem',
      title: 'Matematik Pilotu',
      project: mathProject,
      bookmarksByScene: {
        math_1_denklem: [
          { mark: 'bm_step_1', beforePhrase: 'karşı', targetObjectId: 'eq_step_1', description: 'Sabit Terimi Karşıya Geçir' },
          { mark: 'bm_step_2', beforePhrase: 'böldüğümüzde', targetObjectId: 'eq_step_2', description: 'İkiye Böl ve x Değerini Bul' },
        ],
      },
    },
    {
      slug: 'phase5-turkce-ogeler',
      title: 'Türkçe Pilotu',
      project: turkishProject,
      bookmarksByScene: {
        turkce_1_ogeler: [
          { mark: 'bm_yuklem', beforePhrase: 'yüklemini', targetObjectId: 'seg_yuklem', description: 'Yüklem: okudu' },
          { mark: 'bm_ozne', beforePhrase: 'öznesi', targetObjectId: 'seg_ozne', description: 'Özne: Öğrenciler' },
          { mark: 'bm_nesne', beforePhrase: 'nesnesi', targetObjectId: 'seg_nesne', description: 'Belirtili Nesne: yeni kitapları' },
        ],
      },
    },
  ];
}

async function computePixelDiffRatio(pngPathA: string, pngPathB: string): Promise<number> {
  const a = await sharp(pngPathA).resize(320, 180).raw().toBuffer();
  const b = await sharp(pngPathB).resize(320, 180).raw().toBuffer();
  let diffSum = 0;
  for (let i = 0; i < a.length; i++) {
    diffSum += Math.abs(a[i] - b[i]);
  }
  return diffSum / (a.length * 255);
}

async function main() {
  loadEnvLocal();
  const specs = buildPilotSpecs();

  console.log('1) Pilotlar için Azure Neural TTS ve zamanlama senkronizasyonu hazırlanıyor...');
  const preparedPilots: {
    spec: PilotSpec;
    alignedProject: StudioProject;
    totalSec: number;
    totalWords: number;
    totalBookmarks: number;
  }[] = [];

  for (const spec of specs) {
    console.log(`   - ${spec.title} (${spec.slug})`);
    const syncedScenes: SceneDefinition[] = [];
    for (const sc of spec.project.scenes) {
      const { scene } = await synchronizeSceneWithAzureTts({
        scene: sc,
        voice: 'tr-TR-AhmetNeural',
        format: 'mp3',
        fps: 30,
        explicitBookmarks: spec.bookmarksByScene[sc.id],
      });
      syncedScenes.push(scene);
    }

    const alignedProject = recalculateProjectTimelineFromAudio({
      ...spec.project,
      scenes: syncedScenes,
    });

    const schemaCheck = validateScenePlan(alignedProject);
    assert.equal(
      schemaCheck.success,
      true,
      `Şema doğrulaması başarısız (${spec.slug}): ${JSON.stringify(schemaCheck)}`
    );

    const qc = runStudioQualityCheck(alignedProject);
    assert.equal(qc.publishable, true, `QC başarısız (${spec.slug}): ${JSON.stringify(qc)}`);
    assert.equal(qc.failCount, 0, `QC failCount > 0 (${spec.slug}): ${JSON.stringify(qc)}`);

    preparedPilots.push({
      spec,
      alignedProject,
      totalSec: alignedProject.audio.durationInSeconds ?? 10,
      totalWords: syncedScenes.reduce((acc, s) => acc + (s.sceneAudio?.wordTimings?.length ?? 0), 0),
      totalBookmarks: syncedScenes.reduce((acc, s) => acc + (s.sceneAudio?.bookmarkTimings?.length ?? 0), 0),
    });
  }

  console.log('\n2) Remotion bundle oluşturuluyor...');
  const serveUrl = await bundle({
    entryPoint: ENTRY_POINT,
    webpackOverride: (config) => config,
  });

  // Ses dosyalarını Remotion bundle sunucu dizinine kopyala
  const bundleAudioDir = path.join(serveUrl, 'studio', 'audio', 'cache');
  fs.mkdirSync(bundleAudioDir, { recursive: true });
  for (const p of preparedPilots) {
    for (const sc of p.alignedProject.scenes) {
      const url = sc.sceneAudio?.url;
      if (url && url.startsWith('/studio/audio/cache/')) {
        const fileName = path.basename(url);
        const srcFile = path.join(PUBLIC_STUDIO_DIR, 'audio', 'cache', fileName);
        if (fs.existsSync(srcFile)) {
          fs.copyFileSync(srcFile, path.join(bundleAudioDir, fileName));
        }
      }
    }
  }

  const summaryReport: {
    slug: string;
    durationSec: number;
    wordCount: number;
    bookmarkCount: number;
    mp4PublicPath: string;
    mp4SizeMB: number;
    frames: string[];
    motionDelta12: number;
    motionDelta23: number;
  }[] = [];

  for (const { spec, alignedProject, totalSec, totalWords, totalBookmarks } of preparedPilots) {
    console.log(`\n3) Render ediliyor: ${spec.title} (${spec.slug})`);

    const composition = await selectComposition({
      serveUrl,
      id: 'DersTakipReflectionVideo',
      inputProps: { studioProject: alignedProject },
    });

    const outMp4Public = path.join(PUBLIC_STUDIO_DIR, 'renders', `${spec.slug}.mp4`);
    const outMp4Worker = path.join(ROOT_DIR, 'studio-worker', 'renders', `${spec.slug}.mp4`);

    console.log(`   MP4 render başlıyor (${totalSec}s, ${composition.durationInFrames} kare)...`);
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      outputLocation: outMp4Public,
      inputProps: { studioProject: alignedProject },
      crf: 18,
      overwrite: true,
    });
    fs.copyFileSync(outMp4Public, outMp4Worker);

    const stat = fs.statSync(outMp4Public);
    const mp4SizeMB = Number((stat.size / (1024 * 1024)).toFixed(2));

    // %18, %52, %84 zaman noktalarından PNG kare çıkar
    const fractions = [0.18, 0.52, 0.84];
    const frames: string[] = [];
    for (let i = 0; i < fractions.length; i++) {
      const f = Math.max(
        0,
        Math.min(composition.durationInFrames - 1, Math.round(composition.durationInFrames * fractions[i]))
      );
      const pngPath = path.join(QC_DIR, `${spec.slug}-f${i + 1}-${f}.png`);
      await renderStill({
        composition,
        serveUrl,
        frame: f,
        output: pngPath,
        inputProps: { studioProject: alignedProject },
      });
      frames.push(pngPath);
    }

    const motionDelta12 = Number((await computePixelDiffRatio(frames[0], frames[1])).toFixed(4));
    const motionDelta23 = Number((await computePixelDiffRatio(frames[1], frames[2])).toFixed(4));
    assert.ok(motionDelta12 > 0.002, `${spec.slug}: Kare 1-2 arasında görsel hareket algılanmadı!`);
    assert.ok(motionDelta23 > 0.002, `${spec.slug}: Kare 2-3 arasında görsel hareket algılanmadı!`);

    summaryReport.push({
      slug: spec.slug,
      durationSec: totalSec,
      wordCount: totalWords,
      bookmarkCount: totalBookmarks,
      mp4PublicPath: outMp4Public,
      mp4SizeMB,
      frames,
      motionDelta12,
      motionDelta23,
    });
  }

  console.log('\n=== AŞAMA 5 PİLOT RENDER ÖZETİ ===');
  console.log(JSON.stringify(summaryReport, null, 2));
}

main().catch((err) => {
  console.error('[FAIL]', err);
  process.exit(1);
});
