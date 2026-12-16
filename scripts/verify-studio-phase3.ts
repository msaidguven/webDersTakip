import assert from 'node:assert/strict';
import React from 'react';
import { projectLonLat } from '../app/studio/data/eurasiaGeoData';
import { PRESET_PROJECTS } from '../app/studio/data/presetProjects';
import { DiffuseReflectionScene } from '../app/studio/remotion/animations/DiffuseReflectionScene';
import { DocHistoryMapScene } from '../app/studio/remotion/animations/history/DocHistoryMapScene';
import { LinearPropagationScene } from '../app/studio/remotion/animations/LinearPropagationScene';
import { DocGeographyMapScene } from '../app/studio/remotion/animations/modes/DocGeographyMapScene';
import { DocMathStepScene } from '../app/studio/remotion/animations/modes/DocMathStepScene';
import { PerpendicularRayScene } from '../app/studio/remotion/animations/PerpendicularRayScene';
import { ReflectionElementsScene } from '../app/studio/remotion/animations/ReflectionElementsScene';
import { SpecularReflectionScene } from '../app/studio/remotion/animations/SpecularReflectionScene';
import { AnimatedRay } from '../app/studio/remotion/components/AnimatedRay';
import { CinematicCameraRig } from '../app/studio/remotion/components/CinematicCameraRig';
import { DocumentaryShell } from '../app/studio/remotion/components/DocumentaryShell';
import {
  AnimatedVectorArrow,
  buildArcPolyline,
  buildSmoothRoutePolyline,
  CalloutAnnotation,
  clampCalloutBoxToSafeViewport,
  clampCameraPanToStage,
  computeCameraPanForFocusPoint,
  computeGridPartitionPieces,
  computePiePartitionPieces,
  computePolylineMetrics,
  computeTriggerProgressAtSec,
  createCirclePolygon,
  createRectanglePolygon,
  createRegularPolygon,
  evaluateCameraAtSec,
  evaluateObjectMotionTimeline,
  findWordPhraseWindow,
  interpolateHexColor,
  interpolatePolygons,
  LayeredStageComposer,
  morphPolygonsToPathD,
  normalizeTurkishToken,
  PartitionMergeGroup,
  RegionHighlightSpotlight,
  resampleClosedPolygon,
  resolveTriggerWindow,
  samplePolylineAtProgress,
  ShapeMorph,
  slicePolylineToPathD,
  SvgPathDraw,
} from '../app/studio/remotion/engine';
import { ReflectionVideo } from '../app/studio/remotion/ReflectionVideo';
import { validateProjectWithCompatibility } from '../app/studio/schema/projectCompatibility';
import { MultiCameraKeyframe, SceneAudioAsset, SceneMotionEvent } from '../app/studio/types/scenePlan';
import {
  buildRoughSurfaceProfile,
  computeReflectionGeometry,
  lerpPoint,
} from '../app/studio/utils/physicsMath';

function approxEqual(actual: number, expected: number, eps = 0.05, msg?: string) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `${msg || 'Sayısal fark sınır dışında'}: beklenen=${expected}, gelen=${actual}`
  );
}

async function main() {
  console.log('=== AŞAMA 3 ORTAK ANİMASYON MOTORU VE REGRESYON TEST PAKETİ ===\n');

  // ───────────────────────────────────────────────────────────────────────────
  // 1. SES ZAMANLAMASI (AZURE WORDBOUNDARY & SSML BOOKMARK) TETİKLEME TESTLERİ
  // ───────────────────────────────────────────────────────────────────────────
  assert.equal(normalizeTurkishToken('Işık, Düzgün Yüzeylere!'), 'ışık düzgün yüzeylere');
  assert.equal(normalizeTurkishToken('İSTANBUL ve Iğdır'), 'istanbul ve ığdır');

  // Örnek Senaryo: "Işık, düzgün yüzeylere çarptığında yansır."
  const sampleAudio: SceneAudioAsset = {
    provider: 'azure',
    voice: 'tr-TR-AhmetNeural',
    durationSec: 3.8,
    timingSource: 'measured',
    wordTimings: [
      { word: 'Işık,', startSec: 0.18, endSec: 0.62, source: 'azure-word-boundary' },
      { word: 'düzgün', startSec: 0.74, endSec: 1.22, source: 'azure-word-boundary' },
      { word: 'yüzeylere', startSec: 1.24, endSec: 1.86, source: 'azure-word-boundary' },
      { word: 'çarptığında', startSec: 1.92, endSec: 2.64, source: 'azure-word-boundary' },
      { word: 'yansır.', startSec: 2.70, endSec: 3.35, source: 'azure-word-boundary' },
    ],
    bookmarkTimings: [
      { mark: 'bm_light', timeSec: 0.18, targetObjectId: 'light_source' },
      { mark: 'bm_mirror', timeSec: 0.74, targetObjectId: 'flat_mirror' },
      { mark: 'bm_hit', timeSec: 1.92, targetObjectId: 'incident_ray' },
      { mark: 'bm_reflect', timeSec: 2.70, targetObjectId: 'reflected_ray' },
    ],
  };

  const hitPhrase = findWordPhraseWindow(sampleAudio.wordTimings, 'Düzgün yüzey');
  assert.ok(hitPhrase, 'Çok kelimeli Türkçe ifade (çekim ekiyle birlikte) bulunmalı');
  approxEqual(hitPhrase!.startSec, 0.74, 0.01);
  approxEqual(hitPhrase!.endSec, 1.86, 0.01);

  const bmWin = resolveTriggerWindow(
    { mode: 'bookmark', bookmark: 'bm_reflect', durationSec: 0.6 },
    sampleAudio
  );
  assert.equal(bmWin.found, true);
  assert.equal(bmWin.source, 'bookmark');
  approxEqual(bmWin.startSec, 2.7, 0.01);
  approxEqual(bmWin.endSec, 3.3, 0.01);

  // Zaman ilerlemesi: "yansır" (2.70s) söylenmeden önce 0, söylenirken >0, bittiğinde 1
  const beforeReflect = computeTriggerProgressAtSec({
    currentSec: 2.5,
    trigger: { mode: 'word-match', wordPhrase: 'yansır', durationSec: 0.5 },
    audio: sampleAudio,
  });
  assert.equal(beforeReflect.progress, 0);
  assert.equal(beforeReflect.active, false);

  const midReflect = computeTriggerProgressAtSec({
    currentSec: 2.95,
    trigger: { mode: 'word-match', wordPhrase: 'yansır', durationSec: 0.5 },
    audio: sampleAudio,
    easing: 'linear',
  });
  approxEqual(midReflect.progress, 0.5, 0.02);
  assert.equal(midReflect.active, true);

  const afterReflect = computeTriggerProgressAtSec({
    currentSec: 3.35,
    trigger: { mode: 'word-match', wordPhrase: 'yansır', durationSec: 0.5 },
    audio: sampleAudio,
  });
  assert.equal(afterReflect.progress, 1);
  assert.equal(afterReflect.completed, true);

  // Nesne motionTimeline değerlendirme testi
  const motionEvents: SceneMotionEvent[] = [
    {
      id: 'ev_appear',
      targetObjectId: 'mirror_01',
      action: 'appear',
      trigger: { mode: 'word-match', wordPhrase: 'düzgün yüzeylere', durationSec: 0.4 },
    },
    {
      id: 'ev_move',
      targetObjectId: 'mirror_01',
      action: 'move',
      trigger: { mode: 'bookmark', bookmark: 'bm_hit', durationSec: 0.5 },
      params: { dx: 100, dy: -40 },
    },
  ];

  const mirrorBefore = evaluateObjectMotionTimeline({
    targetObjectId: 'mirror_01',
    events: motionEvents,
    currentSec: 0.5,
    audio: sampleAudio,
  });
  assert.equal(mirrorBefore.visible, false);
  assert.equal(mirrorBefore.opacity, 0);

  const mirrorAfter = evaluateObjectMotionTimeline({
    targetObjectId: 'mirror_01',
    events: motionEvents,
    currentSec: 2.6,
    audio: sampleAudio,
  });
  assert.equal(mirrorAfter.visible, true);
  assert.equal(mirrorAfter.opacity, 1);
  approxEqual(mirrorAfter.offsetX, 100, 0.1);
  approxEqual(mirrorAfter.offsetY, -40, 0.1);

  console.log('[1] Ses zamanlaması (Azure WordBoundary + SSML Bookmark + MotionTimeline) testleri: BAŞARILI');

  // ───────────────────────────────────────────────────────────────────────────
  // 2. ÇOKLU KEYFRAME KAMERA VE COĞRAFİ ODAK TESTLERİ
  // ───────────────────────────────────────────────────────────────────────────
  // Merkezleme doğrulaması: (1260, 540) noktasını zoom=2 ile ekran merkezine (960, 540) getirmek için pan.x = -600 olmalı
  const pan = computeCameraPanForFocusPoint({ x: 1260, y: 540 }, 2.0, 1920, 1080);
  approxEqual(pan.x, -600, 0.01);
  approxEqual(pan.y, 0, 0.01);

  // Sınır kırpma: zoom=1.5 iken max panX = 960 * 0.5 = 480 olmalı
  const clampedPan = clampCameraPanToStage(900, -700, 1.5, 1920, 1080);
  approxEqual(clampedPan.x, 480, 0.01);
  approxEqual(clampedPan.y, -270, 0.01);

  // Çoklu keyframe harita senaryosu: Genel görünüm -> Ötüken'e bookmark ile yakınlaş -> Hazar Denizi'ne kay -> Uzaklaş
  const multiKeyframes: MultiCameraKeyframe[] = [
    {
      id: 'kf_wide',
      trigger: { mode: 'time-sec', atSec: 0, durationSec: 0.5 },
      x: 0,
      y: 0,
      zoom: 1.0,
      easing: 'ease-out',
    },
    {
      id: 'kf_otuken',
      trigger: { mode: 'bookmark', bookmark: 'bm_mirror', durationSec: 1.0 },
      x: 0,
      y: 0,
      zoom: 1.6,
      focusLonLat: [102.6, 47.4], // Ötüken
      easing: 'ease-in-out',
    },
    {
      id: 'kf_caspian',
      trigger: { mode: 'bookmark', bookmark: 'bm_reflect', durationSec: 1.0 },
      x: 0,
      y: 0,
      zoom: 1.4,
      focusLonLat: [50.8, 41.8], // Hazar Denizi
      easing: 'ease-in-out',
    },
  ];

  const camAt0 = evaluateCameraAtSec({
    currentSec: 0,
    sceneDurationSec: 5,
    keyframes: multiKeyframes,
    audio: sampleAudio,
    lonLatProjector: projectLonLat,
    clampToStageBounds: true,
  });
  approxEqual(camAt0.zoom, 1.0, 0.01);
  assert.equal(camAt0.activeKeyframeId, 'kf_wide');

  const camAtOtuken = evaluateCameraAtSec({
    currentSec: 2.0,
    sceneDurationSec: 5,
    keyframes: multiKeyframes,
    audio: sampleAudio,
    lonLatProjector: projectLonLat,
    clampToStageBounds: true,
  });
  approxEqual(camAtOtuken.zoom, 1.6, 0.01);
  assert.equal(camAtOtuken.activeKeyframeId, 'kf_otuken');
  assert.ok(camAtOtuken.x < 0, 'Ötüken doğuda olduğu için kamera sola (negatif x) kaymalı');

  const camAtCaspian = evaluateCameraAtSec({
    currentSec: 4.0,
    sceneDurationSec: 5,
    keyframes: multiKeyframes,
    audio: sampleAudio,
    lonLatProjector: projectLonLat,
    clampToStageBounds: true,
  });
  approxEqual(camAtCaspian.zoom, 1.4, 0.01);
  assert.equal(camAtCaspian.activeKeyframeId, 'kf_caspian');
  assert.ok(camAtCaspian.x > 0, 'Hazar batıda olduğu için kamera sağa (pozitif x) kaymalı');

  // Klasik 2 noktalı kamera geriye uyumluluk testi
  const legacyCamEnd = evaluateCameraAtSec({
    currentSec: 10,
    sceneDurationSec: 10,
    legacyCamera: {
      startX: -10,
      startY: 5,
      startZoom: 1,
      endX: 20,
      endY: -15,
      endZoom: 1.08,
      easing: 'ease-in-out',
    },
  });
  approxEqual(legacyCamEnd.x, 20, 0.01);
  approxEqual(legacyCamEnd.y, -15, 0.01);
  approxEqual(legacyCamEnd.zoom, 1.08, 0.001);

  console.log('[2] Çoklu keyframe kamera, coğrafi koordinat odaklama ve sınır koruma testleri: BAŞARILI');

  // ───────────────────────────────────────────────────────────────────────────
  // 3. ANİMASYON PRİMİTİFLERİ BİRİM TESTLERİ (Çizim, Ok, Morph, Parçalanma, Balon)
  // ───────────────────────────────────────────────────────────────────────────
  // 3a. SVG Çizim & Rota Geometrisi
  const straightMetrics = computePolylineMetrics([
    { x: 100, y: 200 },
    { x: 500, y: 200 },
  ]);
  approxEqual(straightMetrics.totalLength, 400, 0.01);
  const midPt = samplePolylineAtProgress(straightMetrics, 0.5);
  approxEqual(midPt.point.x, 300, 0.01);
  approxEqual(midPt.point.y, 200, 0.01);
  approxEqual(midPt.angleDeg, 0, 0.01);
  assert.equal(slicePolylineToPathD(straightMetrics, 0), '');
  assert.equal(slicePolylineToPathD(straightMetrics, 0.5), 'M 100.0 200.0 L 300.0 200.0');

  const arcPts = buildArcPolyline({ x: 200, y: 400 }, { x: 600, y: 400 }, -120, 20);
  assert.equal(arcPts.length, 21);
  assert.ok(arcPts[10].y < 400, 'Negatif arcHeight yayı yukarı doğru bükmeli');

  const routePts = buildSmoothRoutePolyline(
    [
      { x: 1200, y: 450 },
      { x: 900, y: 420 },
      { x: 600, y: 500 },
    ],
    8
  );
  assert.ok(routePts.length >= 16);

  // 3b. Şekil Dönüşümü (Morph)
  const tri = createRegularPolygon({ x: 960, y: 540 }, 150, 3);
  const rect = createRectanglePolygon({ x: 960, y: 540 }, 240, 180);
  const circ = createCirclePolygon({ x: 960, y: 540 }, 140, 36);
  assert.equal(resampleClosedPolygon(tri, 40).length, 40);
  assert.equal(resampleClosedPolygon(rect, 40).length, 40);
  const morphedMid = interpolatePolygons(tri, circ, 0.5, 40);
  assert.equal(morphedMid.length, 40);
  const morphD = morphPolygonsToPathD(tri, rect, 0.35, 32);
  assert.ok(morphD.startsWith('M ') && morphD.endsWith(' Z'));
  assert.equal(interpolateHexColor('#000000', '#ffffff', 0.5), '#808080');

  // 3c. Parçalanma ve Birleşme (Partition & Merge)
  const mergedPie = computePiePartitionPieces({
    center: { x: 960, y: 540 },
    radius: 160,
    totalParts: 4,
    splitProgress: 0,
  });
  assert.equal(mergedPie.length, 4);
  assert.ok(mergedPie.every((p) => p.offsetX === 0 && p.offsetY === 0));

  const splitPie = computePiePartitionPieces({
    center: { x: 960, y: 540 },
    radius: 160,
    totalParts: 4,
    splitProgress: 1,
    maxSplitDistancePx: 30,
  });
  assert.ok(
    splitPie.every((p) => Math.hypot(p.offsetX, p.offsetY) > 29),
    'Ayrılmış daire dilimleri merkezden dışa hareket etmeli'
  );

  const splitGrid = computeGridPartitionPieces({
    center: { x: 960, y: 540 },
    totalWidth: 400,
    totalHeight: 100,
    columns: 4,
    splitProgress: 1,
    maxGapPx: 20,
  });
  assert.equal(splitGrid.length, 4);
  assert.ok(splitGrid[0].offsetX < 0 && splitGrid[3].offsetX > 0);

  // 3d. Açıklama Balonu Güvenli Alan (Safe Viewport) Koruması
  const clampedTopLeft = clampCalloutBoxToSafeViewport({
    anchor: { x: 10, y: 12 },
    offsetX: -120,
    offsetY: -90,
    width: 260,
    height: 80,
  });
  assert.ok(clampedTopLeft.x >= 64 && clampedTopLeft.y >= 56, 'Sol üst taşma engellenmeli');

  const clampedBottomRight = clampCalloutBoxToSafeViewport({
    anchor: { x: 1905, y: 1065 },
    offsetX: 150,
    offsetY: 100,
    width: 280,
    height: 90,
  });
  assert.ok(
    clampedBottomRight.x + clampedBottomRight.width <= 1920 - 64 &&
      clampedBottomRight.y + clampedBottomRight.height <= 1080 - 56,
    'Sağ alt taşma engellenmeli'
  );

  // Bileşen referans & React element oluşturma doğrulaması
  const sampleScene = PRESET_PROJECTS[2].project.scenes[0];
  const elements = [
    React.createElement(SvgPathDraw, { d: 'M 0 0 L 100 100', stroke: '#38BDF8', progress: 0.5 }),
    React.createElement(AnimatedVectorArrow, {
      from: { x: 100, y: 100 },
      to: { x: 400, y: 200 },
      color: '#F59E0B',
      progress: 0.7,
    }),
    React.createElement(ShapeMorph, { fromPoints: tri, toPoints: rect, progress: 0.4 }),
    React.createElement(PartitionMergeGroup, {
      mode: 'circle-pie',
      center: { x: 500, y: 500 },
      totalParts: 4,
      activePartCount: 3,
      progress: 0.5,
    }),
    React.createElement(CalloutAnnotation, {
      anchor: { x: 600, y: 400 },
      title: 'Yansıma Açısı',
      progress: 1,
    }),
    React.createElement(RegionHighlightSpotlight, {
      center: { x: 800, y: 500 },
      rx: 90,
      progress: 1,
    }),
    React.createElement(LayeredStageComposer, {
      scene: sampleScene,
      layers: [{ id: 'l1', render: React.createElement('div') }],
    }),
  ];
  assert.equal(elements.length, 7);

  console.log('[3] Animasyon primitifleri (Çizim, Ok, Morph, Parçalanma-Birleşme, Balon, Kompozitör) testleri: BAŞARILI');

  // ───────────────────────────────────────────────────────────────────────────
  // 4. ESKİ SAHNELER VE MEVCUT ALTYAPI REGRESYON TESTLERİ
  // ───────────────────────────────────────────────────────────────────────────
  const refl = computeReflectionGeometry(960, 670, 42);
  assert.equal(refl.incidenceAngleDeg, 42);
  assert.equal(refl.reflectedAngleDeg, 42);
  approxEqual(refl.hitPoint.x - refl.incidentStart.x, refl.reflectedEnd.x - refl.hitPoint.x, 0.01);
  assert.ok(refl.incidentArcPath.includes('A 96 96'));

  const rough = buildRoughSurfaceProfile(400, 1100, 680);
  assert.equal(rough.facets.length, 3);
  assert.deepEqual(lerpPoint({ x: 0, y: 0 }, { x: 100, y: 200 }, 0.25), { x: 25, y: 50 });

  // Korunan tüm eski bileşenlerin geçerli React bileşeni olarak bozulmadan yüklendiğini doğrula
  const legacyComponents = [
    CinematicCameraRig,
    DocumentaryShell,
    AnimatedRay,
    SpecularReflectionScene,
    LinearPropagationScene,
    DiffuseReflectionScene,
    ReflectionElementsScene,
    PerpendicularRayScene,
    DocHistoryMapScene,
    DocGeographyMapScene,
    DocMathStepScene,
    ReflectionVideo,
  ];
  for (const comp of legacyComponents) {
    assert.equal(typeof comp, 'function');
  }

  // Tüm yerleşik projelerin regresyon kontrolü
  for (const preset of PRESET_PROJECTS) {
    const res = validateProjectWithCompatibility(preset.project, {
      requireReadyImplementation: true,
    });
    assert.equal(res.valid, true, `Regresyon hatası (${preset.id}): ${res.errors.join(', ')}`);
  }

  console.log('[4] Eski altyapı (physicsMath, AnimatedRay, Optik, Belgesel Tarih/Coğrafya, CameraRig) regresyon testleri: BAŞARILI');
  console.log('\nTÜM AŞAMA 3 TESTLERİ (%100) BAŞARIYLA GEÇTİ.');
}

main().catch((err) => {
  console.error('AŞAMA 3 TEST HATASI:', err);
  process.exit(1);
});
