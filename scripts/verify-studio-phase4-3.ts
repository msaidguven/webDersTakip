import assert from 'node:assert/strict';

import { PRESET_PROJECTS } from '../app/studio/data/presetProjects';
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
import { DEFAULT_COMPAT_SCENE_PARAMS, validateProjectWithCompatibility } from '../app/studio/schema/projectCompatibility';
import { SceneComponentId } from '../app/studio/types/sceneLibraryModels';
import { StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

function main() {
  console.log('=== AŞAMA 4.3 TÜRKÇE, BİLİŞİM, SOSYAL BİLGİLER & ORTAK SAHNE DOĞRULAMASI ===\n');

  const phase43Ids: SceneComponentId[] = [
    'SentenceAnalysisScene',
    'WordHighlightScene',
    'ParagraphAnalysisScene',
    'GrammarScene',
    'NetworkTopologyScene',
    'DataFlowScene',
    'ComputerHardwareScene',
    'AlgorithmScene',
    'InterfaceSimulationScene',
    'HistoricalEventScene',
    'NaturalDisasterScene',
    'CivicScenarioScene',
    'EconomicActivityScene',
    'HookIntroScene',
    'SummaryRecapScene',
    'LearningCheckScene',
  ];

  for (const id of phase43Ids) {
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
  assert.equal(ready.length, 67, `Hazır sahne 67/67 (%100) olmalı, bulunan: ${ready.length}`);
  assert.equal(planned.length, 0, `Planlı kalan sahne 0 olmalı, bulunan: ${planned.length}`);
  console.log(`✓ SceneRegistry %100 hazır: Toplam=${all.length}, Ready=${ready.length}, Planned=${planned.length}.`);

  // Türkçe, Bilişim ve Sosyal Bilgiler Akıllı Sahne Seçim Testleri
  const testCases: { grade: number; topic: string; subject: string; text: string; expected: SceneComponentId }[] = [
    {
      grade: 8,
      topic: 'Cümlenin Ögeleri',
      subject: 'Türkçe',
      text: 'Cümle ögeleri bulunurken önce yüklem belirlenir, ardından özne, nesne ve dolaylı tümleç soruları sorulur.',
      expected: 'SentenceAnalysisScene',
    },
    {
      grade: 8,
      topic: 'Fiilimsiler ve Sözcükte Anlam',
      subject: 'Türkçe',
      text: 'İsim-fiil, sıfat-fiil ve zarf-fiil ekleri fiil köklerine gelerek sözcük türünü değiştirir.',
      expected: 'WordHighlightScene',
    },
    {
      grade: 7,
      topic: 'Paragrafta Ana Düşünce',
      subject: 'Türkçe',
      text: 'Paragrafın giriş, gelişme ve sonuç bölümleri incelenerek ana düşünce ve yardımcı düşünceler bulunur.',
      expected: 'ParagraphAnalysisScene',
    },
    {
      grade: 6,
      topic: 'Yazım Kuralları ve Noktalama',
      subject: 'Türkçe',
      text: 'Bağlaç olan de/da ve soru eki mı/mi her zaman kendinden önceki sözcükten ayrı yazılır.',
      expected: 'GrammarScene',
    },
    {
      grade: 6,
      topic: 'Algoritma ve Akış Şemaları',
      subject: 'Bilişim Teknolojileri',
      text: 'Algoritma adımları akış şemasında karar noktaları, döngü ve değişkenlerle gösterilir.',
      expected: 'AlgorithmScene',
    },
    {
      grade: 5,
      topic: 'Bilgisayar Donanım Birimleri',
      subject: 'Bilişim Teknolojileri',
      text: 'İşlemci (CPU), ana bellek (RAM), depolama ve giriş çıkış birimleri anakart üzerinde çalışır.',
      expected: 'ComputerHardwareScene',
    },
    {
      grade: 6,
      topic: 'Bilgisayar Ağları ve İnternet',
      subject: 'Bilişim Teknolojileri',
      text: 'LAN ve WAN ağlarında modem, yönlendirici ve sunucu arasında IP protokolüyle bağlantı kurulur.',
      expected: 'NetworkTopologyScene',
    },
    {
      grade: 7,
      topic: 'Siber Güvenlik ve Veri Paketleri',
      subject: 'Bilişim Teknolojileri',
      text: 'İnternette veri paketleri şifreleme ile korunur ve güvenlik duvarı zararlı trafiği engeller.',
      expected: 'DataFlowScene',
    },
    {
      grade: 6,
      topic: 'Dijital Vatandaşlık ve Veri Tabanı',
      subject: 'Bilişim Teknolojileri',
      text: 'Dijital vatandaşlık kuralları gizlilik ayarlarını ve telif haklarını korumayı gerektirir.',
      expected: 'InterfaceSimulationScene',
    },
    {
      grade: 8,
      topic: 'Amasya Genelgesi ve Millî Mücadele',
      subject: 'T.C. İnkılap Tarihi',
      text: 'Amasya Genelgesi ile milletin bağımsızlığını yine milletin azim ve kararının kurtaracağı ilan edildi.',
      expected: 'HistoricalEventScene',
    },
    {
      grade: 5,
      topic: 'Doğal Afetler ve Deprem Bilinci',
      subject: 'Sosyal Bilgiler',
      text: 'Türkiye fay hatları üzerinde yer aldığı için deprem, heyelan ve erozyon risklerine karşı önlem alınmalıdır.',
      expected: 'NaturalDisasterScene',
    },
    {
      grade: 5,
      topic: 'Hak ve Sorumluluklarımız',
      subject: 'Sosyal Bilgiler',
      text: 'Demokratik toplumda vatandaşlık hak ve sorumluluklarını bilmek toplumsal düzeni güçlendirir.',
      expected: 'CivicScenarioScene',
    },
    {
      grade: 5,
      topic: 'Üretim, Dağıtım ve Tüketim',
      subject: 'Sosyal Bilgiler',
      text: 'Tarım ve sanayi ürünlerinin üretim, dağıtım ve tüketim aşamaları ekonomik faaliyetleri oluşturur.',
      expected: 'EconomicActivityScene',
    },
  ];

  for (const tc of testCases) {
    const res = selectSmartScenesForTopic({
      grade: tc.grade,
      subject: tc.subject,
      unit: 'Aşama 4.3 Testi',
      topic: tc.topic,
      outcomes: [`${tc.topic} kazanımı`],
      sourceText: tc.text,
      includePedagogicalFraming: true,
    });
    assert.equal(res.overallValid, true, `${tc.topic} doğrulaması geçmeli`);
    assert.ok(res.relationType.length > 0);
    assert.ok(res.visualProcess.length > 0);
    assert.ok(
      res.scenes.some((s) => s.sceneType === tc.expected),
      `${tc.topic} için ${tc.expected} seçilmeliydi, seçilenler: ${res.scenes.map((s) => s.sceneType).join(', ')}`
    );
    assert.equal(res.scenes[0].sceneType, 'HookIntroScene', 'Pedagojik çerçeve girişte HookIntroScene olmalı');
    assert.equal(
      res.scenes[res.scenes.length - 1].sceneType,
      'SummaryRecapScene',
      'Pedagojik çerçeve sonda SummaryRecapScene olmalı'
    );
    const converted = convertSmartSelectionToStudioScenes(res, tc.topic);
    assert.ok(converted.length >= 3);
  }
  console.log(`✓ Akıllı Sahne Seçim Motoru ${testCases.length}/${testCases.length} Türkçe, Bilişim ve Sosyal konusunu doğru eşleştirdi.`);

  // Öğrenme Kontrolü şema doğrulaması
  const checkValidation = validateSmartSceneConfig('LearningCheckScene', {
    kind: 'LearningCheckScene',
    curiosityQuestion: 'Aşağıdakilerden hangisi bağlaç olan de/da yazımına uygundur?',
    keyTakeaways: [
      { id: 'o1', title: 'Kitabı masada unuttum; yarın sen de getir.', visualIcon: 'correct' },
      { id: 'o2', title: 'Yarınki toplantıya sende katıl.', visualIcon: 'distractor' },
    ],
  });
  assert.equal(checkValidation.valid, true);

  // Pilot Aşama 4.3 projesi uyumluluk ve QC testi
  const pilot43: StudioProject = {
    project: {
      id: 'phase4-3-pilot-v2',
      schemaVersion: 2,
      subjectDomain: 'turkish',
      title: 'Aşama 4.3 Çoklu Ders Pilotu',
      grade: 7,
      subject: 'Türkçe, Bilişim ve Sosyal Bilgiler',
      unit: 'Karma Doğrulama',
      topic: 'Cümle Ögeleri, Algoritma, Doğal Afetler ve Ekonomi',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: ['TR.7.1', 'BT.6.2', 'SB.5.3'],
    },
    audio: { mode: 'none', volume: 0.95, ssmlText: '', bookmarks: [] },
    scenes: [
      {
        id: 'p43_1',
        title: 'Giriş',
        section: 'Giriş',
        animationType: 'dynamic-lesson-scene',
        componentId: 'HookIntroScene',
        subjectDomain: 'turkish',
        pedagogicalRole: 'hook_intro',
        startTime: 0,
        duration: 4,
        narrationText: 'Bugün cümle ögeleri, algoritma ve toplumsal yaşamı birlikte inceliyoruz.',
        componentConfig: {
          kind: 'HookIntroScene',
          curiosityQuestion: 'Bir cümlenin ögeleri ile bir algoritmanın adımları arasında nasıl bir düzen vardır?',
          keyTakeaways: [
            { id: 't1', title: 'Cümle Ögeleri' },
            { id: 't2', title: 'Algoritma Akışı' },
          ],
        },
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Çoklu Ders Pilotu', explanationText: 'Merak sorusu' },
        elements: [],
      },
      {
        id: 'p43_2',
        title: 'Cümle Ögeleri',
        section: 'Türkçe',
        animationType: 'dynamic-lesson-scene',
        componentId: 'SentenceAnalysisScene',
        subjectDomain: 'turkish',
        pedagogicalRole: 'step_by_step',
        startTime: 4,
        duration: 5,
        narrationText: 'Önce yüklemi bulur, ardından özne ve nesne sorularını sorarız.',
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Cümlenin Ögeleri', explanationText: 'Yüklem ve diğer ögeler' },
        elements: [],
      },
      {
        id: 'p43_3',
        title: 'Algoritma Akışı',
        section: 'Bilişim',
        animationType: 'dynamic-lesson-scene',
        componentId: 'AlgorithmScene',
        subjectDomain: 'informatics',
        pedagogicalRole: 'step_by_step',
        startTime: 9,
        duration: 5,
        narrationText: 'Algoritmada karar noktaları ve değişkenler sırayla yürütülür.',
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Algoritma ve Akış Şeması', explanationText: 'Karar noktaları' },
        elements: [],
      },
      {
        id: 'p43_4',
        title: 'Özet',
        section: 'Özet',
        animationType: 'dynamic-lesson-scene',
        componentId: 'SummaryRecapScene',
        subjectDomain: 'general-pedagogy',
        pedagogicalRole: 'quick_recap',
        startTime: 14,
        duration: 4,
        narrationText: 'Öğrendiğimiz temel kavramları özetleyelim.',
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Kavram Haritası Özeti', explanationText: 'Genel tekrar' },
        elements: [],
      },
    ],
  };

  const compat = validateProjectWithCompatibility(pilot43, { requireReadyImplementation: true });
  assert.equal(compat.valid, true, `Pilot43 uyumluluk hatası: ${compat.errors.join(', ')}`);
  const qc = runStudioQualityCheck(pilot43);
  assert.equal(
    qc.publishable,
    true,
    `Pilot43 QC hatası: ${qc.items.filter((i) => i.status === 'fail').map((i) => i.detail).join(', ')}`
  );
  assert.ok(PRESET_PROJECTS.length >= 6);
  console.log('✓ Aşama 4.3 pilot projesi uyumluluk ve QC testlerinden geçti.');
  console.log('\nTÜM AŞAMA 4.3 BİRİM VE ENTEGRASYON TESTLERİ (%100) BAŞARIYLA GEÇTİ.');
}

main();
