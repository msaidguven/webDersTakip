import assert from 'node:assert/strict';

import { PRESET_PROJECTS } from '../app/studio/data/presetProjects';
import { PROJECT_SCIENCE_MATH_PILOT_V2 } from '../app/studio/data/projectScienceMathPilotV2';
import {
  convertSmartSelectionToStudioScenes,
  selectSmartScenesForTopic,
  validateSmartSceneConfig,
} from '../app/studio/engine/smartSceneSelector';
import {
  getSceneRegistryEntry,
  listAllRegisteredScenes,
  resolveSceneFromRegistry,
} from '../app/studio/registry/sceneRegistry';
import {
  computeCircuitMetrics,
  computeRefractionGeometry,
  SOLAR_SYSTEM_BODIES,
} from '../app/studio/remotion/library/science/scienceMath';
import { validateProjectWithCompatibility } from '../app/studio/schema/projectCompatibility';
import { SceneComponentId } from '../app/studio/types/sceneLibraryModels';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

function main() {
  console.log('=== AŞAMA 4.2 FEN BİLİMLERİ, MATEMATİK VE AKILLI SAHNE SEÇİM MOTORU DOĞRULAMASI ===\n');

  // 1. Bilimsel matematiksel doğrulamalar
  const airToWater = computeRefractionGeometry({
    hitX: 960,
    hitY: 560,
    incidenceAngleDeg: 45,
    n1: 1.0,
    n2: 1.33,
  });
  assert.equal(airToWater.isTotalInternalReflection, false);
  assert.ok(
    airToWater.refractedAngleDeg < airToWater.incidenceAngleDeg,
    'Az yoğundan çok yoğuna geçen ışın normale yaklaşmalı (theta2 < theta1)'
  );
  assert.ok(airToWater.speedRatio < 1, 'Çok yoğun ortamda ışık hızı azalmalı');

  const tir = computeRefractionGeometry({
    hitX: 960,
    hitY: 560,
    incidenceAngleDeg: 60,
    n1: 1.5,
    n2: 1.0,
  });
  assert.equal(tir.isTotalInternalReflection, true, 'Camdan havaya 60° ile tam iç yansıma oluşmalı');

  assert.equal(SOLAR_SYSTEM_BODIES.length, 8, 'Güneş sisteminde 8 gezegen tanımlı olmalı');

  const series2 = computeCircuitMetrics({ topology: 'series', batteryVolts: 9, bulbCount: 2, isSwitchClosed: true });
  const parallel2 = computeCircuitMetrics({ topology: 'parallel', batteryVolts: 9, bulbCount: 2, isSwitchClosed: true });
  const openCirc = computeCircuitMetrics({ topology: 'series', batteryVolts: 9, bulbCount: 2, isSwitchClosed: false });
  assert.equal(openCirc.isLit, false);
  assert.equal(openCirc.totalCurrentAmps, 0);
  assert.ok(parallel2.bulbVoltage > series2.bulbVoltage, 'Paralel bağlı ampuller tam pil gerilimini almalı');
  console.log('✓ Fen Bilimleri fizik/astronomi/elektrik hesaplamaları doğrulandı.');

  // 2. SceneRegistry envanteri: 51 ready (31 legacy + 8 Aşama 4.1 + 12 Aşama 4.2)
  const phase42Ids: SceneComponentId[] = [
    'LightReflectionScene',
    'LightRefractionScene',
    'SolarSystemScene',
    'CellStructureScene',
    'ElectricCircuitScene',
    'ParticleSimulationScene',
    'ExperimentScene',
    'EquationScene',
    'FractionScene',
    'GeometryScene',
    'GraphScene',
    'StepByStepSolutionScene',
  ];

  for (const id of phase42Ids) {
    const entry = getSceneRegistryEntry(id);
    assert.ok(entry, `SceneRegistry kaydı bulunamadı: ${id}`);
    assert.equal(entry.implementationStatus, 'ready', `${id} durumu 'ready' olmalı`);
    const resolved = resolveSceneFromRegistry({
      sceneId: `check_${id}`,
      componentId: id,
      requireReadyImplementation: true,
    });
    assert.equal(resolved.ok, true, `${id} resolveSceneFromRegistry başarısız`);
  }

  const all = listAllRegisteredScenes();
  const ready = all.filter((s) => s.implementationStatus === 'ready');
  const planned = all.filter((s) => s.implementationStatus === 'planned');
  assert.equal(all.length, 67, `Toplam sahne 67 olmalı, bulunan: ${all.length}`);
  assert.ok(ready.length >= 51, `Hazır sahne en az 51 olmalı, bulunan: ${ready.length}`);
  console.log(`✓ SceneRegistry doğrulandı: Toplam=${all.length}, Ready=${ready.length}, Planned=${planned.length}.`);

  // 3. Akıllı Sahne Seçim Motoru testleri
  const testCases: { topic: string; subject: string; text: string; expected: SceneComponentId }[] = [
    {
      topic: 'Işığın Yansıması',
      subject: 'Fen Bilimleri',
      text: 'Düzlem aynaya 40 derece gelme açısıyla gelen ışın aynı açıyla yansır.',
      expected: 'LightReflectionScene',
    },
    {
      topic: 'Işığın Kırılması',
      subject: 'Fen Bilimleri',
      text: 'Işık az yoğun ortamdan çok yoğun ortama geçerken normale yaklaşarak kırılır.',
      expected: 'LightRefractionScene',
    },
    {
      topic: 'Elektrik Devreleri',
      subject: 'Fen Bilimleri',
      text: 'Seri bağlı ampuller ve pil ile kurulan elektrik devresinde anahtar kapatıldığında akım geçer.',
      expected: 'ElectricCircuitScene',
    },
    {
      topic: 'Hücrenin Yapısı',
      subject: 'Fen Bilimleri',
      text: 'Bitki hücresinde çekirdek, mitokondri, koful ve fotosentez yapan kloroplast organeli bulunur.',
      expected: 'CellStructureScene',
    },
    {
      topic: 'Güneş Sistemi',
      subject: 'Fen Bilimleri',
      text: 'Güneş sistemindeki sekiz gezegen belirli yörüngelerde dolanma hareketi yapar.',
      expected: 'SolarSystemScene',
    },
    {
      topic: 'Maddenin Hâlleri',
      subject: 'Fen Bilimleri',
      text: 'Katı, sıvı ve gaz hâlindeki maddenin tanecikleri ısıtıldıkça daha hızlı hareket eder.',
      expected: 'ParticleSimulationScene',
    },
    {
      topic: 'Bilimsel Deney',
      subject: 'Fen Bilimleri',
      text: 'Deney düzeneğinde bağımsız değişken değiştirilerek hipotez gözlemle test edilir.',
      expected: 'ExperimentScene',
    },
    {
      topic: 'Birinci Dereceden Denklemler',
      subject: 'Matematik',
      text: 'Birinci dereceden bir bilinmeyenli denklemde terimler karşı tarafa işaret değiştirerek geçer.',
      expected: 'EquationScene',
    },
    {
      topic: 'Kesirler',
      subject: 'Matematik',
      text: 'Pay ve payda ilişkisi ile denk kesirler parça-bütün modeli üzerinde gösterilir.',
      expected: 'FractionScene',
    },
    {
      topic: 'Üçgenler ve Alan',
      subject: 'Matematik',
      text: 'Üçgenin kenar uzunlukları, iç açıları ve alanı koordinat düzleminde hesaplanır.',
      expected: 'GeometryScene',
    },
    {
      topic: 'Veri Analizi',
      subject: 'Matematik',
      text: 'Sütun grafiği ve koordinat sisteminde veri noktaları aşamalı olarak çizilir.',
      expected: 'GraphScene',
    },
    {
      topic: 'Matematiksel Problem Çözümü',
      subject: 'Matematik',
      text: 'Problem çözümünde verilenler ve istenen belirlenerek adım adım hesaplama yapılır.',
      expected: 'StepByStepSolutionScene',
    },
  ];

  for (const tc of testCases) {
    const res = selectSmartScenesForTopic({
      grade: 6,
      subject: tc.subject,
      unit: 'Test Ünitesi',
      topic: tc.topic,
      outcomes: [`${tc.topic} kazanımı`],
      sourceText: tc.text,
    });
    assert.equal(res.overallValid, true, `${tc.topic} için akıllı seçim doğrulaması geçmeli`);
    assert.ok(
      res.scenes.some((s) => s.sceneType === tc.expected),
      `${tc.topic} için ${tc.expected} seçilmeliydi, seçilenler: ${res.scenes.map((s) => s.sceneType).join(', ')}`
    );
    const converted = convertSmartSelectionToStudioScenes(res, tc.topic);
    assert.ok(converted.length >= 1);
  }
  console.log('✓ Akıllı Sahne Seçim Motoru 12/12 Fen & Matematik konusunu doğru sahneye eşleştirdi.');

  // Genel konu tanı testi (zorla özel sahne atamama kuralı)
  const generalRes = selectSmartScenesForTopic({
    grade: 7,
    subject: 'Rehberlik',
    unit: 'Çalışma Alışkanlıkları',
    topic: 'Verimli Ders Çalışma Yöntemleri',
    outcomes: ['Planlı çalışma alışkanlığı geliştirir.'],
    sourceText: 'Düzenli tekrar yapmak ve çalışma planı hazırlamak öğrenme kalıcılığını artırır.',
  });
  assert.equal(generalRes.scenes[0].sceneType, 'dynamic-lesson-scene');
  assert.ok(generalRes.diagnostics.some((d) => d.code === 'NO_SPECIALIZED_MATCH_USING_GENERAL'));
  console.log('✓ Genel konu için tanı raporlu kontrollü genel sahne seçimi doğrulandı.');

  // Bilimsel tutarsızlık reddetme testi
  const badRefraction = validateSmartSceneConfig('LightRefractionScene', {
    kind: 'LightRefractionScene',
    topMedium: { name: 'Geçersiz', refractiveIndex: 0.5, tint: '#000' },
    bottomMedium: { name: 'Su', refractiveIndex: 1.33, tint: '#00F' },
    incidenceAngleDeg: 40,
    showNormalLine: true,
    showSpeedChangeParticles: true,
  });
  assert.equal(badRefraction.valid, false, 'n < 1 kırıcılık indisi reddedilmeli');
  console.log('✓ Parametre şeması ve bilimsel tutarsızlık reddetme testleri doğrulandı.');

  // 4. Pilot proje & PRESET_PROJECTS uyumluluk ve QC kontrolü
  const pilotCompat = validateProjectWithCompatibility(PROJECT_SCIENCE_MATH_PILOT_V2);
  assert.equal(pilotCompat.valid, true, `PROJECT_SCIENCE_MATH_PILOT_V2 uyumluluk doğrulaması geçmeli: ${pilotCompat.errors.join('; ')}`);
  const pilotQc = runStudioQualityCheck(PROJECT_SCIENCE_MATH_PILOT_V2);
  assert.equal(pilotQc.publishable, true, `Pilot proje QC sonucu fail olmamalı (failCount=${pilotQc.failCount})`);
  assert.ok(
    PRESET_PROJECTS.some((p) => p.id === 'science-math-v2-pilot'),
    'science-math-v2-pilot PRESET_PROJECTS içinde yer almalı'
  );
  console.log(`✓ Pilot proje (${PROJECT_SCIENCE_MATH_PILOT_V2.scenes.length} sahne) uyumluluk ve QC testlerinden geçti.`);

  console.log('\nTÜM AŞAMA 4.2 BİRİM VE ENTEGRASYON TESTLERİ (%100) BAŞARIYLA GEÇTİ.');
}

main();
