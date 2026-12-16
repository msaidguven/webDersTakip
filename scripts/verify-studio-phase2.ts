import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { PRESET_PROJECTS } from '../app/studio/data/presetProjects';
import {
  auditProjectWithSceneRegistry,
  listAllRegisteredScenes,
  listScenesForSubject,
  resolveSceneFromRegistry,
} from '../app/studio/registry/sceneRegistry';
import {
  DEFAULT_COMPAT_SCENE_PARAMS,
  validateProjectWithCompatibility,
} from '../app/studio/schema/projectCompatibility';
import { StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

function loadEnvLocal() {
  if (!fs.existsSync('.env.local')) return;
  const lines = fs.readFileSync('.env.local', 'utf8').split(/\r?\n/);
  for (const l of lines) {
    const idx = l.indexOf('=');
    if (idx > 0 && !l.trim().startsWith('#')) {
      const k = l.slice(0, idx).trim();
      const v = l.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

async function main() {
  loadEnvLocal();
  console.log('=== AŞAMA 2 DOĞRULAMA VE GERİYE DÖNÜK UYUMLULUK TESTLERİ ===\n');

  // 1. Registry Envanter Kontrolü (Tek bir sahne bile kayıt dışı kalamaz)
  const allScenes = listAllRegisteredScenes();
  const readyLegacyOrGeneric = allScenes.filter(
    (s) => s.generation !== 'library-v2' && s.implementationStatus === 'ready'
  );
  const allV2Scenes = allScenes.filter((s) => s.generation === 'library-v2');
  const readyV2Scenes = allV2Scenes.filter((s) => s.implementationStatus === 'ready');
  console.log(
    `[1] SceneRegistry Envanteri: Toplam=${allScenes.length} | Korunan v1/Pro=${readyLegacyOrGeneric.length} | v2 Kütüphane=${allV2Scenes.length} (Hazır=${readyV2Scenes.length})`
  );
  assert.equal(readyLegacyOrGeneric.length, 31, 'Mevcut 31 sahnenin tamamı ready olarak korunmalı');
  assert.equal(allV2Scenes.length, 36, '36 parametrik v2 kütüphane sahnesinin tamamı kayıtlı olmalı');
  assert.ok(readyV2Scenes.length >= 8, 'Aşama 4.1 ile en az 8 Tarih/Coğrafya v2 sahnesi ready olmalı');

  // 2. Kural 1 & 7: Yerleşik PRESET_PROJECTS Uyumluluk Testi
  for (const preset of PRESET_PROJECTS) {
    const res = validateProjectWithCompatibility(preset.project, {
      requireReadyImplementation: true,
    });
    assert.equal(
      res.valid,
      true,
      `Preset proje "${preset.id}" uyumluluk doğrulamasından geçemedi: ${res.errors.join(', ')}`
    );
    const expectedSchemaVer = preset.project.project.schemaVersion === 2 ? 2 : 1;
    assert.equal(res.normalizedProject?.project.schemaVersion, expectedSchemaVer);
    const qc = runStudioQualityCheck(res.normalizedProject!);
    const regQc = qc.items.find((i) => i.id === 'qc-scene-registry');
    assert.equal(regQc?.status, 'pass', `Preset "${preset.id}" QC registry kontrolünden geçmeli`);
  }
  console.log(
    `[2] Yerleşik ${PRESET_PROJECTS.length} PRESET_PROJECTS geriye dönük uyumluluk testi: BAŞARILI (${PRESET_PROJECTS.length}/${PRESET_PROJECTS.length})`
  );

  // 3. Kural 7: Supabase Veritabanındaki Gerçek Projelerle Uyumluluk Testi
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY) {
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY
    );
    const { data, error } = await sb
      .from('studio_video_projects')
      .select('id, status, project_json');
    assert.equal(error, null, `Supabase okuma hatası: ${error?.message}`);
    for (const row of data ?? []) {
      const res = validateProjectWithCompatibility(row.project_json, {
        requireReadyImplementation: true,
      });
      assert.equal(
        res.valid,
        true,
        `DB projesi "${row.id}" doğrulamadan geçemedi: ${res.errors.join(', ')}`
      );
    }
    console.log(
      `[3] Supabase studio_video_projects tablosundaki mevcut kayıtlar testi: BAŞARILI (${data?.length ?? 0}/${data?.length ?? 0})`
    );
  }

  // 4. Kural 4: Kayıt dışı ve henüz uygulanmamış sahnelerde SESSİZ KART DÜŞÜŞÜ ENGELLEME Testi
  const unknownRes = resolveSceneFromRegistry({
    sceneId: 'test_unknown',
    componentId: 'NonExistentSlideCardScene',
    lessonSubjectDomain: 'science',
  });
  assert.equal(unknownRes.ok, false);
  if (!unknownRes.ok) {
    assert.equal(unknownRes.error.code, 'UNKNOWN_SCENE_COMPONENT');
  }

  const plannedScenes = listAllRegisteredScenes().filter((s) => s.implementationStatus === 'planned');
  if (plannedScenes.length > 0) {
    const plannedStrictRes = resolveSceneFromRegistry({
      sceneId: 'test_planned',
      componentId: plannedScenes[0].id,
      lessonSubjectDomain: plannedScenes[0].primaryDomain,
      requireReadyImplementation: true,
    });
    assert.equal(plannedStrictRes.ok, false);
    if (!plannedStrictRes.ok) {
      assert.equal(plannedStrictRes.error.code, 'UNIMPLEMENTED_SCENE_COMPONENT');
    }
  } else {
    // Aşama 4.3 sonrası 36/36 v2 sahnesi ready durumundadır
    const readyCheck = resolveSceneFromRegistry({
      sceneId: 'test_ready_turkish',
      componentId: 'SentenceAnalysisScene',
      lessonSubjectDomain: 'turkish',
      requireReadyImplementation: true,
    });
    assert.equal(readyCheck.ok, true);
  }

  const invalidConfigRes = resolveSceneFromRegistry({
    sceneId: 'test_bad_cfg',
    componentId: 'LightReflectionScene',
    lessonSubjectDomain: 'science',
    requireReadyImplementation: false,
    componentConfig: {
      kind: 'LightReflectionScene',
      stageVariant: 'angle-laws',
      incidenceAngleDeg: 145, // max 80 dışına çıkarak şema hatası üretmeli
    },
  });
  assert.equal(invalidConfigRes.ok, false);
  if (!invalidConfigRes.ok) {
    assert.equal(invalidConfigRes.error.code, 'INVALID_COMPONENT_CONFIG');
  }
  console.log('[4] Kural 4 (Sessiz kart düşüşünü engelleme & eksik sahne raporlama): BAŞARILI');

  // 5. Kural 3: Ders Türlerine Göre Farklı Görsel Dil ve Alan Uyumsuzluğu Testi
  const domains = [
    'science',
    'history',
    'mathematics',
    'geography',
    'informatics',
    'turkish',
    'social-studies',
  ] as const;
  for (const dom of domains) {
    const scenesForDom = listScenesForSubject(dom, { includeGenericFallback: false });
    assert.ok(scenesForDom.length >= 2, `${dom} alanı için en az 2 özel sahne kayıtlı olmalı`);
    assert.equal(
      scenesForDom.some((s) => s.id === 'dynamic-lesson-scene'),
      false,
      `${dom} listesinde dynamic-lesson-scene varsayılan olarak yer almamalı`
    );
  }

  const crossDomainMismatch = resolveSceneFromRegistry({
    sceneId: 'math_with_map',
    componentId: 'doc-history-map',
    lessonSubjectDomain: 'mathematics',
    requireReadyImplementation: true,
  });
  assert.equal(crossDomainMismatch.ok, true);
  if (crossDomainMismatch.ok) {
    assert.equal(crossDomainMismatch.warnings[0]?.code, 'SUBJECT_DOMAIN_MISMATCH');
  }
  console.log('[5] Kural 3 (Derslere özel sahne ayrımı ve alan uyumsuzluğu uyarısı): BAŞARILI');

  // 6. Kural 2: v2 Projede Tüm Sahnelerin DynamicLessonScene'e Yıkılmasını Engelleme Testi
  const collapsedV2Project: StudioProject = {
    project: {
      id: 'bad-v2-generic-collapse',
      schemaVersion: 2,
      subjectDomain: 'science',
      title: 'Hatalı Genel Kart Projesi',
      grade: 5,
      subject: 'Fen Bilimleri',
      unit: 'Işığın Yayılması',
      topic: 'Işığın Yansıması',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['FB.5.5.2.1'],
    },
    audio: { mode: 'none', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [1, 2, 3, 4].map((n) => ({
      id: `s_${n}`,
      title: `Sahne ${n}`,
      section: 'Bölüm',
      animationType: 'dynamic-lesson-scene',
      componentId: 'dynamic-lesson-scene',
      startTime: (n - 1) * 10,
      duration: 10,
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: { titleText: `Başlık ${n}`, explanationText: 'Açıklama metni' },
      elements: [],
    })),
  };

  const collapsedAudit = auditProjectWithSceneRegistry(collapsedV2Project);
  assert.equal(collapsedAudit.ok, false);
  assert.equal(
    collapsedAudit.errors.some((e) => e.code === 'GENERIC_SCENE_OVERUSE'),
    true,
    'v2 projede tüm sahnelerin dynamic-lesson-scene olmasına izin verilmemeli'
  );
  console.log('[6] Kural 2 (v2 projelerin DynamicLessonScene içine yığılmasını engelleme): BAŞARILI');

  // 7. Kural 5: Parametrik v2 Fen & Tarih Örnek Sahne Şeması Doğrulaması (Tasarım Modu)
  const sampleV2DesignProject: StudioProject = {
    project: {
      id: 'v2-design-contract-test',
      schemaVersion: 2,
      subjectDomain: 'science',
      title: '5. Sınıf Fen — Işığın Yansıması (v2 Veri Modeli Testi)',
      grade: 5,
      subject: 'Fen Bilimleri',
      unit: 'Işığın Dünyası',
      topic: 'Işığın Yansıması',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['FB.5.5.2.1: Işığın düzgün ve pürüzlü yüzeylerdeki yansımasını gözlemler.'],
    },
    audio: { mode: 'tts', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'refl_01',
        title: '1. Karanlık Ortamda Işık Kaynağı',
        section: 'Giriş',
        animationType: 'linear-propagation',
        componentId: 'LightReflectionScene',
        pedagogicalRole: 'hook_intro',
        startTime: 0,
        duration: 14.2,
        narrationText: 'Işık düzgün yüzeylere çarptığında yansır.',
        sceneAudio: {
          provider: 'azure',
          voice: 'tr-TR-AhmetNeural',
          durationSec: 14.2,
          timingSource: 'measured',
          wordTimings: [
            { word: 'Işık', startSec: 0.2, endSec: 0.65, source: 'azure-word-boundary' },
            { word: 'düzgün', startSec: 0.72, endSec: 1.18, source: 'azure-word-boundary' },
            { word: 'yüzeylere', startSec: 1.2, endSec: 1.84, source: 'azure-word-boundary' },
            { word: 'çarptığında', startSec: 1.88, endSec: 2.58, source: 'azure-word-boundary' },
            { word: 'yansır', startSec: 2.62, endSec: 3.25, source: 'azure-word-boundary' },
          ],
          bookmarkTimings: [
            { mark: 'cue_source', timeSec: 0.2, targetObjectId: 'light_01' },
            { mark: 'cue_mirror', timeSec: 0.72, targetObjectId: 'mirror_01' },
            { mark: 'cue_hit', timeSec: 1.88, targetObjectId: 'incident_ray' },
            { mark: 'cue_reflect', timeSec: 2.62, targetObjectId: 'reflected_ray' },
          ],
        },
        componentConfig: {
          kind: 'LightReflectionScene',
          stageVariant: 'angle-laws',
          ambientDarkness: 0.88,
          incidenceAngleDeg: 40,
          rayCount: 1,
          surfaceType: 'flat-mirror',
          showLightSource: true,
          showNormalLine: true,
          showAngleArcs: true,
          cueMarks: {
            sourceAppearMark: 'cue_source',
            mirrorAppearMark: 'cue_mirror',
            rayHitMark: 'cue_hit',
            rayReflectMark: 'cue_reflect',
          },
        },
        motionTimeline: [
          {
            id: 'm1',
            targetObjectId: 'light_01',
            action: 'appear',
            trigger: { mode: 'bookmark', bookmark: 'cue_source' },
          },
          {
            id: 'm2',
            targetObjectId: 'mirror_01',
            action: 'appear',
            trigger: { mode: 'bookmark', bookmark: 'cue_mirror' },
          },
        ],
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: {
          titleText: 'Işığın Aynadan Yansıması',
          explanationText: 'Işık düzgün yüzeylere çarptığında yansır.',
        },
        elements: [],
      },
    ],
  };

  const v2DesignCheck = validateProjectWithCompatibility(sampleV2DesignProject, {
    requireReadyImplementation: false,
  });
  assert.equal(
    v2DesignCheck.valid,
    true,
    `v2 parametrik tasarım şeması doğrulamadan geçemedi: ${v2DesignCheck.errors.join(', ')}`
  );
  console.log('[7] Kural 5 (v2 parametrik sahne + WordBoundary & SSML Bookmark veri sözleşmesi): BAŞARILI');

  console.log('\nTÜM AŞAMA 2 TESTLERİ (%100) BAŞARIYLA GEÇTİ.');
}

main().catch((err) => {
  console.error('TEST HATASI:', err);
  process.exit(1);
});
