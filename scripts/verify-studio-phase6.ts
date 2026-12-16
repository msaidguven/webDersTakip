import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildPlayerTimelineFromProject,
  chunkWordsForPlayerSubtitle,
  findActiveSceneIndexAtTime,
  formatPlayerTime,
  isConceptTokenMatch,
  resolveActiveSubtitleState,
} from '../app/studio/components/player/timelineAdapter';
import { mergeVideoProgress } from '../app/studio/components/player/progressService';
import type { StudentVideoProgressRecord } from '../app/studio/components/player/types';
import { PRESET_PROJECTS } from '../app/studio/data/presetProjects';
import { DEFAULT_COMPAT_SCENE_PARAMS, normalizeStudioProject } from '../app/studio/schema/projectCompatibility';
import type { StudioProject } from '../app/studio/types/scenePlan';

function runPhase6Tests() {
  console.log('--- AŞAMA 6 StudentScenePlayer Doğrulama Başlıyor ---');

  // 1. Format & Türkçe kavram eşleşme testleri
  assert.equal(formatPlayerTime(0), '00:00');
  assert.equal(formatPlayerTime(75.8), '01:15');
  assert.equal(formatPlayerTime(-5), '00:00');
  assert.equal(isConceptTokenMatch('Işığın', ['ışık', 'yansıma']), false);
  assert.equal(isConceptTokenMatch('Yansıması', ['yansıma']), true);
  assert.equal(isConceptTokenMatch('Enlem', ['enlem', 'boylam']), true);

  // 2. Ölçülü TTS zamanlamalı 2 sahneli test projesi + sahne geçişi altyazı temizliği
  const measuredProject: StudioProject = {
    project: {
      id: 'phase6-unit-test-project',
      schemaVersion: 2,
      subjectDomain: 'geography',
      title: 'Aşama 6 Test Projesi',
      grade: 6,
      subject: 'Sosyal Bilgiler',
      unit: 'Test Ünitesi',
      topic: 'Test Konusu',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['SB.6.3.1'],
    },
    audio: { mode: 'tts', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'scene_1',
        title: 'Giriş ve Enlem',
        section: 'Bölüm 1',
        animationType: 'dynamic-lesson-scene',
        startTime: 0,
        duration: 2, // kasıtlı eski süre: recalculateProjectTimelineFromAudio bunu 6.40s yapmalı
        highlights: ['enlem', 'paralel'],
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Giriş', explanationText: 'Test' },
        elements: [],
        sceneAudio: {
          durationSec: 6.4,
          timingSource: 'measured',
          wordTimings: [
            { word: 'Türkiye', startSec: 0.2, endSec: 0.8, source: 'azure-word-boundary' },
            { word: 'kuzey', startSec: 0.9, endSec: 1.4, source: 'azure-word-boundary' },
            { word: 'paralellerinde', startSec: 1.5, endSec: 2.3, source: 'azure-word-boundary' },
            { word: 'yer', startSec: 2.4, endSec: 2.8, source: 'azure-word-boundary' },
            { word: 'alır.', startSec: 2.9, endSec: 3.4, source: 'azure-word-boundary' },
          ],
          sentenceTimings: [
            { index: 0, text: 'Türkiye kuzey paralellerinde yer alır.', startSec: 0.2, endSec: 3.4, timingMode: 'measured' },
          ],
          bookmarkTimings: [
            { mark: 'bm_enlem', timeSec: 1.5, description: 'Paralel ve Enlem Kavramı' },
          ],
        },
      },
      {
        id: 'scene_2',
        title: 'Boylam ve Meridyen',
        section: 'Bölüm 2',
        animationType: 'dynamic-lesson-scene',
        startTime: 2,
        duration: 5,
        highlights: ['boylam'],
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Boylam', explanationText: 'Test 2' },
        elements: [],
        sceneAudio: {
          durationSec: 5.2,
          timingSource: 'measured',
          wordTimings: [
            { word: 'Doğu', startSec: 0.3, endSec: 0.8, source: 'azure-word-boundary' },
            { word: 'boylamları', startSec: 0.9, endSec: 1.6, source: 'azure-word-boundary' },
            { word: 'saati', startSec: 1.7, endSec: 2.2, source: 'azure-word-boundary' },
            { word: 'belirler.', startSec: 2.3, endSec: 3.0, source: 'azure-word-boundary' },
          ],
          sentenceTimings: [
            { index: 0, text: 'Doğu boylamları saati belirler.', startSec: 0.3, endSec: 3.0, timingMode: 'measured' },
          ],
          bookmarkTimings: [
            { mark: 'bm_boylam', timeSec: 0.9, description: 'Boylam ve Yerel Saat' },
          ],
        },
      },
    ],
  };

  const timeline = buildPlayerTimelineFromProject(measuredProject);
  assert.equal(timeline.scenes.length, 2);
  assert.equal(timeline.scenes[0].startSec, 0);
  assert.equal(timeline.scenes[0].durationSec, 6.4);
  assert.equal(timeline.scenes[1].startSec, 6.4);
  assert.equal(timeline.scenes[1].durationSec, 5.2);
  assert.equal(timeline.totalDurationSec, 11.6);
  assert.equal(timeline.bookmarks.length, 2);
  assert.equal(timeline.bookmarks[0].timeSec, 1.5);
  assert.equal(timeline.bookmarks[1].timeSec, 7.3); // 6.4 + 0.9

  // 3. Altyazı & sahne geçişi testleri
  const s1Chunks = chunkWordsForPlayerSubtitle(timeline.scenes[0].wordTimings);
  const subAt2s = resolveActiveSubtitleState(timeline.scenes[0], s1Chunks, 1.8, 'concept-highlight');
  assert.ok(subAt2s, '1.8s anında sahne 1 altyazısı aktif olmalı');
  assert.equal(subAt2s.sceneId, 'scene_1');
  assert.equal(subAt2s.mode, 'concept-highlight');

  // Sahne 1 bitip sahne 2 başladığında sahne 1 altyazısı temizlenmeli!
  const subStale = resolveActiveSubtitleState(timeline.scenes[0], s1Chunks, 6.6, 'word-highlight');
  assert.equal(subStale, null, 'Sahne geçişinde eski sahnenin altyazısı kalmamalı');

  // Sahne 2 içinde ileri/geri sarma sonrası doğru sahne ve altyazı bulunmalı
  const activeIdxAt8 = findActiveSceneIndexAtTime(timeline.scenes, 8.0, timeline.totalDurationSec);
  assert.equal(activeIdxAt8, 1);
  const s2Chunks = chunkWordsForPlayerSubtitle(timeline.scenes[1].wordTimings);
  const subAt8 = resolveActiveSubtitleState(timeline.scenes[1], s2Chunks, 7.5, 'sentence');
  assert.ok(subAt8);
  assert.equal(subAt8.activeSentence?.text, 'Doğu boylamları saati belirler.');

  // Kapalı modda null dönmeli
  assert.equal(resolveActiveSubtitleState(timeline.scenes[1], s2Chunks, 7.5, 'off'), null);

  // 4. Eksik metadata testi (hiç timing yok, boş sahne listesi dahil)
  const sparseProject: StudioProject = {
    project: {
      id: 'sparse-test',
      title: 'Eksik Metadata Testi',
      grade: 5,
      subject: 'Fen Bilimleri',
      unit: 'Ünite',
      topic: 'Konu',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: [],
    },
    audio: { mode: 'none', volume: 1, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'only_scene',
        title: 'Tek Sahne',
        section: 'Giriş',
        animationType: 'linear-propagation',
        startTime: 0,
        duration: 8,
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Başlık', explanationText: '' },
        elements: [],
      },
    ],
  };
  const sparseTimeline = buildPlayerTimelineFromProject(normalizeStudioProject(sparseProject));
  assert.equal(sparseTimeline.scenes.length, 1);
  assert.equal(
    resolveActiveSubtitleState(sparseTimeline.scenes[0], [], 2.0, 'word-highlight'),
    null
  );

  // 5. Eski v1 preset projeleriyle tam geriye dönük uyumluluk testi
  for (const preset of PRESET_PROJECTS) {
    const normalized = normalizeStudioProject(preset.project);
    const tl = buildPlayerTimelineFromProject(normalized);
    assert.ok(tl.scenes.length > 0, `${preset.id} sahne içermeli`);
    assert.ok(tl.totalDurationSec > 0, `${preset.id} süresi > 0 olmalı`);
  }

  // 6. Öğrenci ilerleme birleştirme testi (yerel + sunucu)
  const localProg: StudentVideoProgressRecord = {
    videoId: 'v1',
    lastPosition: 42.5,
    duration: 120,
    watchedPercentage: 35,
    completedSceneIds: ['s1', 's2'],
    completed: false,
    lastWatchedAt: '2026-12-15T10:00:00.000Z',
    notes: [{ id: 'n1', videoId: 'v1', sceneId: 's1', sceneTitle: 'Giriş', timeSec: 12, text: 'Önemli', createdAt: '2026-12-15T10:00:00.000Z' }],
  };
  const serverProg: StudentVideoProgressRecord = {
    studentId: 'user-1',
    videoId: 'v1',
    lastPosition: 68.0,
    duration: 120,
    watchedPercentage: 57,
    completedSceneIds: ['s1', 's3'],
    completed: false,
    lastWatchedAt: '2026-12-15T10:05:00.000Z',
    notes: [],
  };
  const merged = mergeVideoProgress(localProg, serverProg);
  assert.ok(merged);
  assert.equal(merged.lastPosition, 68.0, 'Daha güncel sunucu konumu korunmalı');
  assert.equal(merged.watchedPercentage, 57);
  assert.deepEqual(merged.completedSceneIds.sort(), ['s1', 's2', 's3']);
  assert.equal(merged.notes?.length, 1, 'Yerel not korunmalı');

  // 7. Gerçek Aşama 5 pilot MP4 dosyaları disk kontrolü
  const pilotMp4s = [
    'phase5-sosyal-konum.mp4',
    'phase5-math-denklem.mp4',
    'phase5-turkce-ogeler.mp4',
  ];
  for (const file of pilotMp4s) {
    const fullPath = path.join(process.cwd(), 'public', 'studio', 'renders', file);
    assert.ok(fs.existsSync(fullPath), `Pilot MP4 bulunmalı: ${file}`);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 1_000_000, `${file} geçerli boyutta olmalı (${stat.size} bytes)`);
  }

  console.log('✓ Tüm Aşama 6 birim ve uyumluluk kontrolleri başarıyla geçti!');
}

runPhase6Tests();
