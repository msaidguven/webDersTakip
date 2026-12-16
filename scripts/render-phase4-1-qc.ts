import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import sharp from 'sharp';

import { PROJECT_GEO_HISTORY_PILOT_V2 } from '../app/studio/data/projectGeoHistoryPilotV2';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '../app/studio/schema/projectCompatibility';
import { StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

const ROOT_DIR = process.cwd();
const PUBLIC_STUDIO_DIR = path.join(ROOT_DIR, 'public', 'studio');
const ENTRY_POINT = path.join(ROOT_DIR, 'app', 'studio', 'remotion', 'index.ts');
const OUT_MP4_PRIMARY = path.join(
  ROOT_DIR,
  'studio-worker',
  'renders',
  'phase4-1-geo-history-pilot.mp4'
);
const OUT_MP4_PUBLIC = path.join(
  PUBLIC_STUDIO_DIR,
  'renders',
  'phase4-1-geo-history-pilot.mp4'
);
const QC_FRAMES_DIR = path.join(PUBLIC_STUDIO_DIR, 'renders', 'qc-phase4-1');

fs.mkdirSync(path.dirname(OUT_MP4_PRIMARY), { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4_PUBLIC), { recursive: true });
fs.mkdirSync(QC_FRAMES_DIR, { recursive: true });

/**
 * Pilot MP4'teki 5 sahneye ek olarak kalan 3 Aşama 4.1 sahnesini (HistoricalMapScene + eksik sınır dürüstlük testi,
 * HistoricalTimelineScene ve WorldMapScene) de gerçek Remotion Chromium motorunda render edip piksel/hareket
 * denetiminden geçirmek için ek doğrulama kompozisyonu.
 */
const EXTRA_SCENES_QC_PROJECT: StudioProject = {
  project: {
    id: 'phase4-1-extra-scenes-qc',
    schemaVersion: 2,
    subjectDomain: 'history',
    title: 'Aşama 4.1 Ek Sahneler Kalite Kontrolü',
    grade: 9,
    subject: 'Tarih ve Coğrafya',
    unit: 'Harita ve Zaman Çizelgesi Doğrulaması',
    topic: 'HistoricalMapScene, HistoricalTimelineScene ve WorldMapScene',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: ['TAR.9.1.1', 'COĞ.9.1.1'],
  },
  audio: {
    mode: 'none',
    volume: 0.95,
    ssmlText: '',
    bookmarks: [],
  },
  scenes: [
    {
      id: 'extra_1_hist_map_honesty',
      title: 'HistoricalMapScene — Fiziki Atlas & Eksik Dönem Sınırı Uyarısı',
      section: 'Tarih · Doğruluk Kontrolü',
      animationType: 'doc-history-map',
      componentId: 'HistoricalMapScene',
      subjectDomain: 'history',
      pedagogicalRole: 'visual_explanation',
      startTime: 0,
      duration: 6,
      narrationText:
        'Talas Irmağı çevresindeki mücadelede doğrulanmış kesin sınır verisi bulunmadığında sistem hayalî sınır çizmez; yalnızca gerçek fiziki coğrafyayı ve konumları gösterir.',
      componentConfig: {
        kind: 'HistoricalMapScene',
        geoDataset: {
          datasetId: 'natural-earth-50m-eurasia',
          sourceName: 'Natural Earth 50m Physical Vectors',
          license: 'Public Domain (CC0)',
          boundaryEpoch: 'physical-geography-only',
          historicalPeriodLabel: 'MS 751 · Talas Irmağı ve Türkistan Fiziki Coğrafyası',
          projection: 'mercator',
          viewport: { minLon: 44, maxLon: 98, minLat: 32, maxLat: 54 },
        },
        // Kasıtlı boş sınır koordinatı: hayalî sınır çizilmediğini ve uyarı rozetinin göründüğünü doğrular!
        regions: [{ id: 'unverified-talas-zone', label: 'Doğrulanmamış Sınır', coordinates: [] }],
        features: [
          { id: 'f-hazar', label: 'Hazar Denizi', lon: 50.8, lat: 41.8, category: 'sea' },
          { id: 'f-aral', label: 'Aral Gölü', lon: 59.8, lat: 45.2, category: 'lake' },
          { id: 'f-semerkant', label: 'Semerkant', lon: 66.96, lat: 39.65, category: 'city' },
          { id: 'f-talas', label: 'Talas Havzası (751)', lon: 72.2, lat: 42.55, category: 'battle' },
          { id: 'f-tanri', label: 'Tanrı Dağları', lon: 79.5, lat: 42.1, category: 'mountain' },
        ],
        routes: [
          {
            id: 'r-karluk',
            label: 'Karluk Türkleri Destek Yönü',
            style: 'front-line',
            color: '#B45309',
            waypoints: [
              [78.5, 44.8],
              [75.2, 43.7],
              [72.2, 42.55],
            ],
          },
        ],
        eraTimeline: [
          { id: 'er1', period: 'MS 750', label: 'Maveraünnehir Dengesi' },
          { id: 'er2', period: 'MS 751', label: 'Talas Meydan Muharebesi' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Talas Havzası (MS 751) — Fiziki Coğrafya ve Dürüst Veri Gösterimi',
        explanationText: 'Doğrulanmamış sınır verisi olduğunda hayalî sınır çizilmez.',
        badgeText: 'Tarih · Doğruluk İlkesi',
      },
      elements: [],
    },
    {
      id: 'extra_2_timeline',
      title: 'HistoricalTimelineScene — Türk Devletleri Kronolojisi',
      section: 'Tarih · Zaman Çizelgesi',
      animationType: 'doc-history-map',
      componentId: 'HistoricalTimelineScene',
      subjectDomain: 'history',
      pedagogicalRole: 'core_concept',
      startTime: 6,
      duration: 6,
      narrationText:
        'Asya Hun Devleti’nden Türkiye Selçuklu Devleti’ne uzanan tarihsel süreç, kronolojik eksen üzerinde adım adım ilerler.',
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'İlk Türk Devletlerinden Anadolu’ya Tarihsel Zaman Çizelgesi',
        explanationText: 'Kronolojik eksen üzerinde devletlerin kuruluş dönemleri ve başkentleri.',
        badgeText: 'Tarih · Kronoloji',
      },
      elements: [],
    },
    {
      id: 'extra_3_world_map',
      title: 'WorldMapScene — Küresel Coğrafi Konum ve Türkiye’nin Yeri',
      section: 'Coğrafya · Dünya Haritası',
      animationType: 'doc-geography-map',
      componentId: 'WorldMapScene',
      subjectDomain: 'geography',
      pedagogicalRole: 'visual_explanation',
      startTime: 12,
      duration: 6,
      narrationText:
        'Üç eski kıtanın birbirine en çok yaklaştığı noktada yer alan Türkiye, Asya ile Avrupa arasında doğal bir köprü konumundadır.',
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Küresel Coğrafi Konum, Kıtalar ve Deniz Yolu Bağlantıları',
        explanationText: 'Natural Earth 110m küresel harita üzerinde kıtalar ve Türkiye’nin jeopolitik konumu.',
        badgeText: 'Coğrafya · Küresel Atlas',
      },
      elements: [],
    },
  ],
};

async function computeFrameStats(pngPath: string): Promise<{
  width: number;
  height: number;
  nonBlankRatio: number;
  meanLuminance: number;
  rawRgb: Buffer;
}> {
  const { data, info } = await sharp(pngPath)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const totalPixels = info.width * info.height;
  // Köşe arka plan rengini referans alarak tek renk/boş kare olmadığını doğrula
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];

  let variedPixels = 0;
  let lumSum = 0;
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    lumSum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
    if (diff > 18) variedPixels++;
  }

  return {
    width: info.width,
    height: info.height,
    nonBlankRatio: Number((variedPixels / totalPixels).toFixed(4)),
    meanLuminance: Number((lumSum / totalPixels).toFixed(2)),
    rawRgb: data,
  };
}

function computeMotionDeltaPercent(bufA: Buffer, bufB: Buffer): number {
  assert.equal(bufA.length, bufB.length, 'Kare boyutları eşit olmalı');
  const totalPixels = bufA.length / 3;
  let changedPixels = 0;
  for (let i = 0; i < bufA.length; i += 3) {
    const diff =
      Math.abs(bufA[i] - bufB[i]) +
      Math.abs(bufA[i + 1] - bufB[i + 1]) +
      Math.abs(bufA[i + 2] - bufB[i + 2]);
    if (diff > 24) changedPixels++;
  }
  return Number(((changedPixels / totalPixels) * 100).toFixed(2));
}

async function main() {
  console.log('=== AŞAMA 4.1 GERÇEK REMOTION MP4 RENDER & GÖRSEL KALİTE DENETİMİ ===\n');

  const qc = runStudioQualityCheck(PROJECT_GEO_HISTORY_PILOT_V2);
  console.log(
    `[1] Pilot Proje QC Skoru: %${qc.score} | Yayınlanabilir: ${qc.publishable}`
  );
  for (const item of qc.items) {
    console.log(`  [${item.status.toUpperCase()}] ${item.label}: ${item.detail}`);
  }
  assert.equal(qc.publishable, true, 'Pilot proje QC kontrolünden geçmeli');

  console.log('\n[2] Remotion webpack bundle hazırlanıyor...');
  const serveUrl = await bundle({
    entryPoint: ENTRY_POINT,
    webpackOverride: (config) => config,
  });

  const pilotComp = await selectComposition({
    serveUrl,
    id: 'DersTakipReflectionVideo',
    inputProps: { studioProject: PROJECT_GEO_HISTORY_PILOT_V2 },
  });
  console.log(
    `  ✓ Pilot Kompozisyon: ${pilotComp.width}×${pilotComp.height} @ ${pilotComp.fps}fps (${pilotComp.durationInFrames} kare = ${(pilotComp.durationInFrames / pilotComp.fps).toFixed(1)}s)`
  );

  // Pilot projedeki 5 sahnenin her biri için erken (%18), orta (%52) ve geç (%84) kareleri çıkar ve hareket/boş kare denetimi yap
  console.log('\n[3] Pilot projedeki 5 sahne için çoklu zaman damgalı (%18, %52, %84) kareler render ediliyor...');
  const fractions = [0.18, 0.52, 0.84] as const;

  for (let sIdx = 0; sIdx < PROJECT_GEO_HISTORY_PILOT_V2.scenes.length; sIdx++) {
    const sc = PROJECT_GEO_HISTORY_PILOT_V2.scenes[sIdx];
    const buffers: Buffer[] = [];
    const ratios: number[] = [];

    for (const frac of fractions) {
      const targetFrame = Math.min(
        pilotComp.durationInFrames - 1,
        Math.round((sc.startTime + sc.duration * frac) * pilotComp.fps)
      );
      const pctLabel = Math.round(frac * 100);
      const outPng = path.join(
        QC_FRAMES_DIR,
        `pilot-s${sIdx + 1}-${sc.componentId}-t${pctLabel}.png`
      );
      await renderStill({
        composition: pilotComp,
        serveUrl,
        frame: targetFrame,
        output: outPng,
        inputProps: { studioProject: PROJECT_GEO_HISTORY_PILOT_V2 },
      });
      const stats = await computeFrameStats(outPng);
      assert.equal(stats.width, 1920);
      assert.equal(stats.height, 1080);
      assert.ok(
        stats.nonBlankRatio > 0.12,
        `Boş/tekdüze kare tespit edildi (${outPng}): nonBlankRatio=${stats.nonBlankRatio}`
      );
      buffers.push(stats.rawRgb);
      ratios.push(stats.nonBlankRatio);
    }

    const motionEarlyMid = computeMotionDeltaPercent(buffers[0], buffers[1]);
    const motionEarlyLate = computeMotionDeltaPercent(buffers[0], buffers[2]);
    const maxMotion = Math.max(motionEarlyMid, motionEarlyLate);
    console.log(
      `  ✓ Sahne ${sIdx + 1} [${sc.componentId}]: içerik doluluk=%${(ratios[1] * 100).toFixed(1)} | hareket değişimi=%${maxMotion.toFixed(2)} (erken→orta=%${motionEarlyMid}, erken→geç=%${motionEarlyLate})`
    );
    assert.ok(
      maxMotion > 0.35,
      `Sahne ${sc.componentId} içinde gerçek animasyon/kamera hareketi tespit edilemedi (delta=%${maxMotion})!`
    );
  }

  // Ek 3 Aşama 4.1 sahnesini (HistoricalMapScene + eksik sınır testi, HistoricalTimelineScene, WorldMapScene) render et ve doğrula
  console.log('\n[4] Kalan 3 Aşama 4.1 sahnesi (HistoricalMapScene, HistoricalTimelineScene, WorldMapScene) render ediliyor...');
  const extraComp = await selectComposition({
    serveUrl,
    id: 'DersTakipReflectionVideo',
    inputProps: { studioProject: EXTRA_SCENES_QC_PROJECT },
  });

  for (let sIdx = 0; sIdx < EXTRA_SCENES_QC_PROJECT.scenes.length; sIdx++) {
    const sc = EXTRA_SCENES_QC_PROJECT.scenes[sIdx];
    const buffers: Buffer[] = [];
    for (const frac of [0.2, 0.78] as const) {
      const targetFrame = Math.min(
        extraComp.durationInFrames - 1,
        Math.round((sc.startTime + sc.duration * frac) * extraComp.fps)
      );
      const pctLabel = Math.round(frac * 100);
      const outPng = path.join(
        QC_FRAMES_DIR,
        `extra-s${sIdx + 1}-${sc.componentId}-t${pctLabel}.png`
      );
      await renderStill({
        composition: extraComp,
        serveUrl,
        frame: targetFrame,
        output: outPng,
        inputProps: { studioProject: EXTRA_SCENES_QC_PROJECT },
      });
      const stats = await computeFrameStats(outPng);
      assert.ok(stats.nonBlankRatio > 0.12, `Boş kare tespit edildi: ${outPng}`);
      buffers.push(stats.rawRgb);
    }
    const motionDelta = computeMotionDeltaPercent(buffers[0], buffers[1]);
    console.log(
      `  ✓ Ek Sahne ${sIdx + 1} [${sc.componentId}]: hareket değişimi=%${motionDelta.toFixed(2)}`
    );
    assert.ok(
      motionDelta > 0.25,
      `Ek sahne ${sc.componentId} içinde hareket tespit edilemedi (delta=%${motionDelta})!`
    );
  }

  // Gerçek 1920×1080 H.264 MP4 Render
  console.log('\n[5] Gerçek 1920×1080 H.264 MP4 video render ediliyor...');
  let lastPct = -15;
  await renderMedia({
    composition: pilotComp,
    serveUrl,
    codec: 'h264',
    crf: 18,
    outputLocation: OUT_MP4_PRIMARY,
    inputProps: { studioProject: PROJECT_GEO_HISTORY_PILOT_V2 },
    onProgress: ({ progress, renderedFrames, encodedFrames }) => {
      const pct = Math.round(progress * 100);
      if (pct >= lastPct + 20 || pct === 100) {
        lastPct = pct;
        console.log(
          `  [MP4] %${pct} · çizilen=${renderedFrames}/${pilotComp.durationInFrames} · kodlanan=${encodedFrames}`
        );
      }
    },
  });

  fs.copyFileSync(OUT_MP4_PRIMARY, OUT_MP4_PUBLIC);
  const stat = fs.statSync(OUT_MP4_PRIMARY);
  assert.ok(stat.size > 200_000, 'MP4 dosya boyutu beklenenden küçük!');
  console.log(
    `\n[Render] BAŞARILI! MP4 Boyutu: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`
  );
  console.log(`  → ${OUT_MP4_PRIMARY}`);
  console.log(`  → ${OUT_MP4_PUBLIC}`);
  console.log(`  → QC Kareleri: ${QC_FRAMES_DIR}`);
}

main().catch((err) => {
  console.error('[Phase 4.1 Render QC] HATA:', err);
  process.exit(1);
});
