import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildPedagogicalSsml,
  escapeSsmlText,
  validateSsmlXml,
} from '../app/studio/tts/ssmlBuilder';
import {
  framesToMs,
  msToFrames,
  normalizeAzureTimings,
  secToFrames,
  ticksToMs,
  ticksToSec,
  validateTimingIntegrity,
} from '../app/studio/tts/timingEngine';
import { synthesizeWithAzureTts } from '../app/studio/tts/azureSpeechService';
import {
  assembleSceneSyncFromTts,
  recalculateProjectTimelineFromAudio,
  synchronizeSceneWithAzureTts,
} from '../app/studio/tts/speechVisualSync';
import {
  computeTriggerProgressAtSec,
  resolveTriggerWindow,
} from '../app/studio/remotion/engine/syncTimelineEngine';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '../app/studio/schema/projectCompatibility';
import type { SceneDefinition, StudioProject } from '../app/studio/types/scenePlan';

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

async function runUnitTests() {
  console.log('=== A. BİRİM TESTLERİ (OFFLINE / DETERMINİSTİK) ===');

  // 1. Tick -> ms -> frame dönüşümleri
  assert.equal(ticksToMs(500_000), 50);
  assert.equal(ticksToMs(19_750_000), 1975);
  assert.equal(ticksToSec(53_250_000), 5.325);
  assert.equal(msToFrames(1000, 30), 30);
  assert.equal(msToFrames(500, 30), 15);
  assert.equal(msToFrames(1000, 60), 60);
  assert.equal(secToFrames(2.5, 30), 75);
  assert.equal(framesToMs(30, 30), 1000);
  console.log('  [PASS] 1. Tick -> ms -> saniye -> frame dönüşümleri (30fps & 60fps)');

  // 2. XML escaping & SSML doğrulaması
  const escaped = escapeSsmlText('5 < 10 & "x > 3" \'test\'');
  assert.equal(escaped, '5 &lt; 10 &amp; &quot;x &gt; 3&quot; &apos;test&apos;');

  const ssmlRes = buildPedagogicalSsml({
    text: "Türkiye'nin matematiksel konumu, enlem ve boylam değerleriyle belirlenir. Peki enlem nedir?",
    voice: 'tr-TR-AhmetNeural',
    emphasisWords: ['enlem', 'boylam'],
    sceneStartBookmark: 'scene_1',
    bookmarks: [
      { mark: 'bm_enlem', beforePhrase: 'enlem', targetObjectId: 'lat_lines' },
      { mark: 'bm_boylam', beforePhrase: 'boylam', targetObjectId: 'lon_lines' },
    ],
  });
  assert.equal(ssmlRes.validation.valid, true, ssmlRes.validation.errors.join(', '));
  assert.deepEqual(ssmlRes.declaredBookmarks, ['scene_1', 'bm_enlem', 'bm_boylam']);
  assert.ok(ssmlRes.ssml.includes('<bookmark mark="bm_enlem"/>'));
  assert.ok(ssmlRes.ssml.includes('<break time="'));

  const invalidSsml = validateSsmlXml('<speak><bookmark mark="dup"/><bookmark mark="dup"/></speak>');
  assert.equal(invalidSsml.valid, false);
  console.log('  [PASS] 2. SSML XML escaping, pedagojik duraklama & bookmark doğrulaması');

  // 3. Ham Azure olaylarından kelime, cümle, bookmark ve bütünlük doğrulaması
  const norm = normalizeAzureTimings({
    rawWords: [
      { text: 'Türkiye', audioOffsetTicks: 500_000, durationTicks: 5_000_000, boundaryType: 'WordBoundary', textOffset: 0, wordLength: 7 },
      { text: 'enlem', audioOffsetTicks: 10_000_000, durationTicks: 4_000_000, boundaryType: 'WordBoundary', textOffset: 10, wordLength: 5 },
      { text: 'boylam', audioOffsetTicks: 15_000_000, durationTicks: 4_500_000, boundaryType: 'WordBoundary', textOffset: 16, wordLength: 6 },
      { text: 'Türkiye enlem boylam.', audioOffsetTicks: 500_000, durationTicks: 19_000_000, boundaryType: 'SentenceBoundary', textOffset: 0, wordLength: 21 },
    ],
    rawBookmarks: [
      { mark: 'scene_1', audioOffsetTicks: 0 },
      { mark: 'bm_enlem', audioOffsetTicks: 9_800_000 },
    ],
    rawVisemes: [{ visemeId: 4, audioOffsetTicks: 500_000 }],
    plainText: 'Türkiye enlem boylam.',
    sceneId: 'sc_geo',
    fps: 30,
    highlights: ['enlem', 'boylam'],
    bookmarkObjectMap: { bm_enlem: 'lat_lines' },
  });

  assert.equal(norm.wordTimings.length, 3);
  assert.equal(norm.wordTimings[1].isHighlightedConcept, true);
  assert.equal(norm.wordTimings[1].startFrame, 30); // 1000ms @ 30fps = 30
  assert.equal(norm.sentenceTimings.length, 1);
  assert.equal(norm.bookmarkTimings[1].targetObjectId, 'lat_lines');

  const integrityOk = validateTimingIntegrity({
    audioDurationMs: 2100,
    wordTimings: norm.wordTimings,
    sentenceTimings: norm.sentenceTimings,
    bookmarkTimings: norm.bookmarkTimings,
    expectedBookmarks: ['scene_1', 'bm_enlem'],
  });
  assert.equal(integrityOk.valid, true);

  const integrityMissingBm = validateTimingIntegrity({
    audioDurationMs: 2100,
    wordTimings: norm.wordTimings,
    sentenceTimings: norm.sentenceTimings,
    bookmarkTimings: norm.bookmarkTimings,
    expectedBookmarks: ['scene_1', 'bm_enlem', 'bm_missing'],
  });
  assert.equal(integrityMissingBm.valid, false);
  console.log('  [PASS] 3. Kelime/cümle/bookmark normalizasyonu ve bütünlük denetimi');

  // 4. SyncTrigger + Sahne olay sıralaması + Zaman çizelgesi yeniden hizalama
  const audioAsset = {
    durationSec: 2.1,
    wordTimings: norm.wordTimings,
    bookmarkTimings: norm.bookmarkTimings,
    sentenceTimings: norm.sentenceTimings,
  };
  const bmWin = resolveTriggerWindow(
    { mode: 'bookmark', bookmark: 'bm_enlem', durationSec: 0.8 },
    audioAsset
  );
  assert.equal(bmWin.found, true);
  assert.equal(bmWin.source, 'bookmark');
  assert.equal(bmWin.startSec, 0.98);

  const wordWin = resolveTriggerWindow(
    { mode: 'word-match', wordPhrase: 'boylam', durationSec: 0.7 },
    audioAsset
  );
  assert.equal(wordWin.found, true);
  assert.equal(wordWin.source, 'word-boundary');
  assert.equal(wordWin.startSec, 1.5);

  const progressMid = computeTriggerProgressAtSec({
    currentSec: 1.85,
    trigger: { mode: 'word-match', wordPhrase: 'boylam', durationSec: 0.7 },
    audio: audioAsset,
    easing: 'linear',
  });
  assert.equal(progressMid.active, true);
  assert.ok(progressMid.progress > 0.45 && progressMid.progress < 0.55);

  const dummyScene: SceneDefinition = {
    id: 'sc_geo',
    title: 'Matematiksel Konum',
    section: 'Sosyal',
    animationType: 'dynamic-lesson-scene',
    componentId: 'WorldMapScene',
    subjectDomain: 'geography',
    startTime: 0,
    duration: 5,
    narrationText: 'Türkiye enlem boylam.',
    highlights: ['enlem', 'boylam'],
    params: DEFAULT_COMPAT_SCENE_PARAMS,
    overlays: { titleText: 'Konum', explanationText: 'Enlem ve boylam' },
    elements: [],
    sceneAudio: { ...audioAsset, timingSource: 'measured' },
  };
  const mockProject: StudioProject = {
    project: {
      id: 'p_test',
      title: 'Test',
      grade: 6,
      subject: 'Sosyal Bilgiler',
      unit: '1',
      topic: 'Konum',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['SB.6.3.1'],
    },
    audio: { mode: 'tts', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [dummyScene, { ...dummyScene, id: 'sc_geo_2', startTime: 5, duration: 4 }],
  };
  const aligned = recalculateProjectTimelineFromAudio(mockProject);
  assert.equal(aligned.scenes[0].duration, 2.1);
  assert.equal(aligned.scenes[1].startTime, 2.1);
  assert.equal(aligned.audio.durationInSeconds, 4.2);
  console.log('  [PASS] 4. SyncTrigger çözümleme ve gerçek ses süresine göre sahne hizalama');
}

async function runRealAzureIntegrationTests() {
  console.log('\n=== B. GERÇEK AZURE SPEECH SDK ENTEGRASYON TESTLERİ ===');
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) {
    console.log('  [SKIPPED] AZURE_SPEECH_KEY / AZURE_SPEECH_REGION tanımlı değil; gerçek API testi atlandı.');
    return;
  }

  // 1. Gerçek TTS + WordBoundary + SSML Bookmark + Önbellek testi
  const testText =
    "Türkiye'nin matematiksel konumu, enlem ve boylam değerleriyle belirlenir. Paraleller doğu-batı yönünde uzanır.";

  const firstRun = await synthesizeWithAzureTts({
    text: testText,
    sceneId: 'int_test_geo',
    voice: 'tr-TR-AhmetNeural',
    format: 'mp3',
    fps: 30,
    emphasisWords: ['enlem', 'boylam'],
    highlights: ['enlem', 'boylam'],
    sceneStartBookmark: 'int_enter',
    bookmarks: [
      { mark: 'bm_enlem', beforePhrase: 'enlem', targetObjectId: 'parallels' },
      { mark: 'bm_boylam', beforePhrase: 'boylam', targetObjectId: 'meridians' },
    ],
    forceRefresh: true,
  });

  assert.equal(firstRun.fromCache, false);
  assert.ok(firstRun.audioBuffer.length > 5000);
  assert.ok(firstRun.durationSec > 3);
  assert.ok(firstRun.wordTimings.length >= 10);
  assert.equal(firstRun.bookmarkTimings.length, 3);
  assert.equal(firstRun.integrity.valid, true);
  assert.ok(firstRun.publicAudioUrl && fs.existsSync(firstRun.audioFilePath!));

  const bmEnlem = firstRun.bookmarkTimings.find((b) => b.mark === 'bm_enlem');
  const bmBoylam = firstRun.bookmarkTimings.find((b) => b.mark === 'bm_boylam');
  assert.ok(bmEnlem && bmBoylam && bmBoylam.timeMs > bmEnlem.timeMs);

  // 2. Önbellek (Cache Hit) doğrulaması — ikinci çağrıda Azure'a gitmemeli
  const secondRun = await synthesizeWithAzureTts({
    text: testText,
    sceneId: 'int_test_geo',
    voice: 'tr-TR-AhmetNeural',
    format: 'mp3',
    fps: 30,
    emphasisWords: ['enlem', 'boylam'],
    highlights: ['enlem', 'boylam'],
    sceneStartBookmark: 'int_enter',
    bookmarks: [
      { mark: 'bm_enlem', beforePhrase: 'enlem', targetObjectId: 'parallels' },
      { mark: 'bm_boylam', beforePhrase: 'boylam', targetObjectId: 'meridians' },
    ],
  });
  assert.equal(secondRun.fromCache, true);
  assert.equal(secondRun.cacheKey, firstRun.cacheKey);
  assert.equal(secondRun.wordTimings.length, firstRun.wordTimings.length);

  // 3. EmelNeural kadın sesi doğrulaması
  const emelRun = await synthesizeWithAzureTts({
    text: 'Cümlede işi yapan ögeye özne denir.',
    sceneId: 'int_test_emel',
    voice: 'tr-TR-EmelNeural',
    format: 'mp3',
    fps: 30,
    highlights: ['özne'],
    sceneStartBookmark: 'emel_enter',
  });
  assert.equal(emelRun.voice, 'tr-TR-EmelNeural');
  assert.ok(emelRun.wordTimings.length >= 5);

  // 4. Sahne senkronizasyonu uçtan uca testi
  const scene: SceneDefinition = {
    id: 'int_scene_turkish',
    title: 'Cümle Ögeleri',
    section: 'Türkçe',
    animationType: 'dynamic-lesson-scene',
    componentId: 'SentenceAnalysisScene',
    subjectDomain: 'turkish',
    startTime: 0,
    duration: 5,
    narrationText: 'Öğretmen tahtaya güzel bir cümle yazdı. Burada yazdı yüklem, öğretmen ise öznedir.',
    highlights: ['yüklem', 'özne'],
    params: DEFAULT_COMPAT_SCENE_PARAMS,
    overlays: { titleText: 'Cümle Ögeleri', explanationText: 'Yüklem ve özne' },
    elements: [],
  };
  const synced = await synchronizeSceneWithAzureTts({ scene });
  assert.equal(synced.scene.sceneAudio?.timingSource, 'measured');
  assert.ok((synced.scene.sceneAudio?.wordTimings?.length ?? 0) >= 10);
  assert.ok((synced.scene.sceneAudio?.bookmarkTimings?.length ?? 0) >= 2);
  assert.ok(synced.assembly.unifiedEvents.some((e) => e.category === 'scene_enter'));
  assert.ok(synced.assembly.unifiedEvents.some((e) => e.category === 'concept_reveal'));
  assert.ok(synced.assembly.unifiedEvents.some((e) => e.category === 'scene_exit'));

  console.log(
    `  [PASS] Gerçek Azure SDK: ${firstRun.wordTimings.length} kelime, ${firstRun.bookmarkTimings.length} bookmark, süre=${firstRun.durationSec}s, cacheHit=${secondRun.fromCache}, EmelNeural=${emelRun.durationSec}s`
  );
}

async function main() {
  loadEnvLocal();
  await runUnitTests();
  await runRealAzureIntegrationTests();
  console.log('\n[OK] Aşama 5 birim ve entegrasyon testleri başarıyla tamamlandı.');
}

main().catch((err) => {
  console.error('[FAIL]', err);
  process.exit(1);
});
