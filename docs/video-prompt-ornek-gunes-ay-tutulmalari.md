# Video prompt: Güneş ve Ay Tutulmaları

Veri kaynağı: yayınlanmış konu sayfasının Supabase kayıtları (705). Prompt boyutu: 30.962 karakter.

```text
ROL
Sen sınıf düzeyine uygun Türkçe eğitim videosu için öğretmen anlatımlı sahne planı hazırlayan bir eğitim tasarımcısısın.

KURALLAR
- Yalnızca aşağıdaki konu verisini kullan. Doğrulanmamış söz, kişi, tarih, örnek veya olay ekleme.
- Tarihsel kişi görsellerini temsili, haritaları şematik olarak belirt.
- Bir sahnede tek kavram anlat. Aynı bilgiyi tekrarlama.
- HookIntroScene ile başla ve SummaryRecapScene ile bitir. Konudaki bölümlere uygun sayıda sahne üret.
- Düşün, Karşılaştır veya Sen Olsan alıştırmaları için LearningCheckScene kullan.
- Seslendirme öğretmen anlatımı olsun: kısa cümleler, sınıf düzeyine uygun kelimeler kullan. Kısaltma, sembol, emoji veya madde işareti kullanma.
- durationSec yalnızca tahmindir. Gerçek süre seslendirme üretildikten sonra ölçülür.

ÇIKTI
Tek bir JSON nesnesi üret. Seslendirme metinleri her sahnenin narration alanında bulunmalıdır. Açıklama ekleme.

ÖRNEK JSON
{
  "title": "Güneş ve Ay Tutulmaları",
  "subject": "Fen Bilimleri",
  "grade": "6. Sınıf",
  "scenes": [
    {
      "id": "scene-1",
      "title": "Merak uyandıran giriş",
      "narration": "Bu konudaki temel soruyu kısa ve anlaşılır biçimde tanıt.",
      "componentId": "HookIntroScene",
      "durationSec": 10,
      "componentConfig": {
        "kind": "HookIntroScene",
        "curiosityQuestion": "Örnek",
        "keyTakeaways": []
      }
    }
  ]
}

DERS İÇİN KULLANILABİLİR v2 SAHNELERİ
LightReflectionScene — Işığın Yansıması Tam Simülasyon Sahnesi (v2 Fen)
Karanlık ortamda ışık kaynağı, doğrusal yayılma, ayna yüzeyi, gelme/yansıma açıları, düzgün/pürüzlü yüzey karşılaştırması ve günlük ayna örneklerini kelime senkronlu canlandırır.
  kind: string (zorunlu); örnek="LightReflectionScene"
  stageVariant: string (zorunlu); enum="dark-room-source"|"linear-propagation"|"mirror-arrival"|"angle-laws"|"smooth-vs-rough"|"daily-life-mirrors"|"animated-summary"; örnek="dark-room-source"
  ambientDarkness: number (zorunlu); örnek=0
  incidenceAngleDeg: number (zorunlu); örnek=0
  rayCount: integer (zorunlu); örnek=1
  surfaceType: string (zorunlu); enum="flat-mirror"|"rough-surface"|"split-comparison"; örnek="flat-mirror"
  showLightSource: boolean (zorunlu); örnek=true
  showNormalLine: boolean (zorunlu); örnek=true
  showAngleArcs: boolean (zorunlu); örnek=true
  showObserverEye: boolean (isteğe bağlı); örnek=true
  dailyLifeExample: string (isteğe bağlı); enum="bathroom-mirror"|"calm-lake"|"car-side-mirror"|"periscope"|"moon-reflection"; örnek="bathroom-mirror"
  cueMarks: object (isteğe bağlı); örnek={…}
  cueMarks.sourceAppearMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.mirrorAppearMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.rayHitMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.normalDrawMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.rayReflectMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.angleRevealMark: string (isteğe bağlı); örnek="Örnek"
LightRefractionScene — Işığın Kırılması ve Ortam Geçişi Sahnesi (v2 Fen)
Farklı kırıcılık indisli ortamlarda (hava, su, cam) ışık ışınının doğrultu ve hız değişimini simüle eder.
  kind: string (zorunlu); örnek="LightRefractionScene"
  topMedium: object (zorunlu); örnek={…}
  topMedium.name: string (zorunlu); örnek="Örnek"
  topMedium.refractiveIndex: number (zorunlu); örnek=1
  topMedium.tint: string (zorunlu); örnek="Örnek"
  bottomMedium: object (zorunlu); örnek={…}
  bottomMedium.name: string (zorunlu); örnek="Örnek"
  bottomMedium.refractiveIndex: number (zorunlu); örnek=1
  bottomMedium.tint: string (zorunlu); örnek="Örnek"
  incidenceAngleDeg: number (zorunlu); örnek=0
  showNormalLine: boolean (zorunlu); örnek=true
  showSpeedChangeParticles: boolean (zorunlu); örnek=true
  cueMarks: object (isteğe bağlı); örnek={…}
  cueMarks.incidentMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.boundaryHitMark: string (isteğe bağlı); örnek="Örnek"
  cueMarks.refractedMark: string (isteğe bağlı); örnek="Örnek"
SolarSystemScene — Güneş Sistemi ve Yörünge Simülasyonu (v2 Fen)
Gezegenlerin yörünge hareketlerini, eksen eğikliğini ve ölçeklendirilmiş karşılaştırmasını gösterir.
  kind: string (zorunlu); örnek="SolarSystemScene"
  scaleMode: string (zorunlu); enum="educational-readable"|"relative-size-comparison"; örnek="educational-readable"
  focusBodies: array<string> (zorunlu); örnek=["Örnek"]
  orbitalSpeedMultiplier: number (zorunlu); örnek=0.1
  showOrbits: boolean (zorunlu); örnek=true
  showInfoCallouts: boolean (zorunlu); örnek=true
SolarEclipseScene — Güneş Tutulması 3B Sahnesi
Güneş, Ay ve Dünya hizalanmasını ve Ay gölge konisini gösterir.
  kind: string (zorunlu); örnek="SolarEclipseScene"
SolarEclipseScene3D — Güneş Tutulması Three.js Sahnesi
Güneş, Ay ve Dünya küreleriyle hesaplanmış umbra konisini üç boyutlu gösterir.
  kind: string (zorunlu); örnek="SolarEclipseScene3D"
CellStructureScene — Hücre ve Organeller Katmanlı Model Sahnesi (v2 Fen)
Bitki ve hayvan hücresi katmanlarını, organelleri ve görevlerini kamera yakınlaşmasıyla açıklar.
  kind: string (zorunlu); örnek="CellStructureScene"
  cellType: string (zorunlu); enum="animal"|"plant"|"comparison"; örnek="animal"
  organelles: array<object> (zorunlu); örnek=[{…}]
  organelles[].id: string (zorunlu); örnek="Örnek"
  organelles[].name: string (zorunlu); örnek="Örnek"
  organelles[].functionSummary: string (zorunlu); örnek="Örnek"
  organelles[].trigger: object (isteğe bağlı); örnek={…}
  organelles[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  organelles[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  organelles[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  organelles[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  organelles[].trigger.atSec: number (isteğe bağlı); örnek=0
  organelles[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  organelles[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
ElectricCircuitScene — Elektrik Devresi ve Elektron Akışı Sahnesi (v2 Fen)
Üreteç, anahtar, iletken tel, elektron akışı ve ampul parlaklığını seri/paralel devrelerde simüle eder.
  kind: string (zorunlu); örnek="ElectricCircuitScene"
  topology: string (zorunlu); enum="simple-loop"|"series"|"parallel"; örnek="simple-loop"
  batteryVolts: number (zorunlu); örnek=0.1
  bulbCount: integer (zorunlu); örnek=1
  switchState: string (zorunlu); enum="open"|"closed"|"toggle-on-cue"; örnek="open"
  showElectronFlow: boolean (zorunlu); örnek=true
  switchToggleTrigger: object (isteğe bağlı); örnek={…}
  switchToggleTrigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  switchToggleTrigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  switchToggleTrigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  switchToggleTrigger.occurrence: integer (isteğe bağlı); örnek=1
  switchToggleTrigger.atSec: number (isteğe bağlı); örnek=0
  switchToggleTrigger.offsetSec: number (isteğe bağlı); örnek=0
  switchToggleTrigger.durationSec: number (isteğe bağlı); örnek=0.1
  visualStyle: string (isteğe bağlı); enum="schematic"|"realistic"|"dual"; örnek="schematic"
ParticleSimulationScene — Maddenin Tanecikli Yapısı ve Hâl Değişimi Sahnesi (v2 Fen)
Katı, sıvı ve gaz taneciklerinin sıcaklığa bağlı titreşim, öteleme ve hâl değişimini simüle eder.
  kind: string (zorunlu); örnek="ParticleSimulation…
  states: array<string> (zorunlu); örnek=["solid"]
  temperatureC: number (zorunlu); örnek=-273
  animateHeatingOrCooling: string (isteğe bağlı); enum="heating"|"cooling"|"steady"; örnek="heating"
  particleCount: integer (zorunlu); örnek=8
ExperimentScene — Bilimsel Deney ve Gözlem Laboratuvarı (v2 Fen)
Hipotez, bağımsız/bağımlı değişkenler, deney düzeneği, gözlem ve çıkarım adımlarını canlandırır.
  kind: string (zorunlu); örnek="ExperimentScene"
  experimentTitle: string (zorunlu); örnek="Örnek"
  hypothesis: string (zorunlu); örnek="Örnek"
  variables: object (isteğe bağlı); örnek={…}
  variables.independent: string (isteğe bağlı); örnek="Örnek"
  variables.dependent: string (isteğe bağlı); örnek="Örnek"
  variables.controlled: array<string> (isteğe bağlı); örnek=[]
  materials: array<string> (isteğe bağlı); örnek=[]
  safetyNotes: array<string> (isteğe bağlı); örnek=[]
  stages: array<object> (zorunlu); örnek=[{…}]
  stages[].id: string (zorunlu); örnek="Örnek"
  stages[].phase: string (zorunlu); enum="setup"|"action"|"observation"|"conclusion"; örnek="setup"
  stages[].label: string (zorunlu); örnek="Örnek"
  stages[].visualNote: string (zorunlu); örnek="Örnek"
  stages[].trigger: object (isteğe bağlı); örnek={…}
  stages[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  stages[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  stages[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  stages[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  stages[].trigger.atSec: number (isteğe bağlı); örnek=0
  stages[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  stages[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
StepByStepSolutionScene — Adım Adım Görsel Problem Çözüm Tahtası (v2 Matematik)
Formülleri tek seferde yığmadan; verilenleri ayrıştırıp her işlem adımını sesle senkron sırayla oluşturur.
  kind: string (zorunlu); örnek="StepByStepSolution…
  domain: string (isteğe bağlı); enum="mathematics"|"science"|"general"; örnek="mathematics"
  problemStatement: string (zorunlu); örnek="Örnek"
  givens: array<object> (zorunlu); örnek=[]
  givens[].label: string (zorunlu); örnek="Örnek"
  givens[].value: string (zorunlu); örnek="Örnek"
  givens[].trigger: object (isteğe bağlı); örnek={…}
  givens[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  givens[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  givens[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  givens[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  givens[].trigger.atSec: number (isteğe bağlı); örnek=0
  givens[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  givens[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  goal: string (zorunlu); örnek="Örnek"
  steps: array<object> (zorunlu); örnek=[{…}]
  steps[].id: string (zorunlu); örnek="Örnek"
  steps[].stepNumber: integer (zorunlu); örnek=1
  steps[].expression: string (zorunlu); örnek="Örnek"
  steps[].explanation: string (zorunlu); örnek="Örnek"
  steps[].trigger: object (isteğe bağlı); örnek={…}
  steps[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  steps[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  steps[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  steps[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  steps[].trigger.atSec: number (isteğe bağlı); örnek=0
  steps[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  steps[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
ClimateMapScene — İklim Bölgeleri, Sıcaklık-Yağış ve Hava Hareketleri Sahnesi (v2 Coğrafya)
İklim kuşaklarını, basınç merkezlerini ve animasyonlu rüzgâr/yağış akımlarını harita üzerinde canlandırır.
  kind: string (zorunlu); enum="WorldMapScene"|"ClimateMapScene"|"PopulationMapScene"|"ElevationScene"|"NaturalDisasterScene"; örnek="WorldMapScene"
  geoDataset: object (zorunlu); örnek={…}
  geoDataset.datasetId: string (zorunlu); enum="natural-earth-50m-eurasia"|"natural-earth-110m-world"|"turkey-physical-provinces-v1"|"historical-period-regions-v1"; örnek="natural-earth-50m-…
  geoDataset.sourceName: string (zorunlu); örnek="Örnek"
  geoDataset.license: string (zorunlu); örnek="Örnek"
  geoDataset.boundaryEpoch: string (zorunlu); enum="physical-geography-only"|"historical-period-verified"|"modern-political"; örnek="physical-geography…
  geoDataset.historicalPeriodLabel: string (isteğe bağlı); örnek="Örnek"
  geoDataset.projection: string (zorunlu); enum="mercator"|"equirectangular"|"anatolia-conic"; örnek="mercator"
  geoDataset.viewport: object (zorunlu); örnek={…}
  geoDataset.viewport.minLon: number (zorunlu); örnek=-180
  geoDataset.viewport.maxLon: number (zorunlu); örnek=-180
  geoDataset.viewport.minLat: number (zorunlu); örnek=-90
  geoDataset.viewport.maxLat: number (zorunlu); örnek=-90
  layerType: string (zorunlu); enum="physical"|"political"|"climate-zones"|"population-density"|"elevation-contours"|"natural-hazard"; örnek="physical"
  pins: array<object> (isteğe bağlı); örnek=[]
  pins[].id: string (zorunlu); örnek="Örnek"
  pins[].label: string (zorunlu); örnek="Örnek"
  pins[].lon: number (zorunlu); örnek=-180
  pins[].lat: number (zorunlu); örnek=-90
  pins[].category: string (zorunlu); enum="sea"|"lake"|"mountain"|"river"|"region"|"capital"|"city"|"battle"|"milestone"; örnek="sea"
  pins[].trigger: object (isteğe bağlı); örnek={…}
  pins[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  pins[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  pins[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  pins[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  pins[].trigger.atSec: number (isteğe bağlı); örnek=0
  pins[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  pins[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  regions: array<object> (isteğe bağlı); örnek=[]
  regions[].id: string (zorunlu); örnek="Örnek"
  regions[].label: string (zorunlu); örnek="Örnek"
  regions[].periodLabel: string (isteğe bağlı); örnek="Örnek"
  regions[].coordinates: array<array> (zorunlu); örnek=[[null,null],[null,…
  regions[].fillColor: string (isteğe bağlı); örnek="Örnek"
  regions[].strokeColor: string (isteğe bağlı); örnek="Örnek"
  regions[].approximateBoundary: boolean (isteğe bağlı); örnek=true
  regions[].trigger: object (isteğe bağlı); örnek={…}
  regions[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  regions[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  regions[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  regions[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  regions[].trigger.atSec: number (isteğe bağlı); örnek=0
  regions[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  regions[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  animatedFlows: array<object> (isteğe bağlı); örnek=[]
  animatedFlows[].id: string (zorunlu); örnek="Örnek"
  animatedFlows[].label: string (zorunlu); örnek="Örnek"
  animatedFlows[].waypoints: array<array> (zorunlu); örnek=[[null,null],[null,…
  animatedFlows[].color: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].style: string (isteğe bağlı); enum="migration-arrow"|"trade-route"|"front-line"|"wind-current"; örnek="migration-arrow"
  animatedFlows[].groupMarkerLabel: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].trigger: object (isteğe bağlı); örnek={…}
  animatedFlows[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  animatedFlows[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  animatedFlows[].trigger.atSec: number (isteğe bağlı); örnek=0
  animatedFlows[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  animatedFlows[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  legendItems: array<object> (isteğe bağlı); örnek=[]
  legendItems[].label: string (zorunlu); örnek="Örnek"
  legendItems[].color: string (zorunlu); örnek="Örnek"
  legendItems[].valueText: string (isteğe bağlı); örnek="Örnek"
NaturalDisasterScene — Doğal Afet Oluşum ve Korunma Simülasyonu (v2 Coğrafya)
Deprem fay hatları, erozyon, heyelan ve sel süreçlerini katmanlı simülasyonla açıklar.
  kind: string (zorunlu); enum="WorldMapScene"|"ClimateMapScene"|"PopulationMapScene"|"ElevationScene"|"NaturalDisasterScene"; örnek="WorldMapScene"
  geoDataset: object (zorunlu); örnek={…}
  geoDataset.datasetId: string (zorunlu); enum="natural-earth-50m-eurasia"|"natural-earth-110m-world"|"turkey-physical-provinces-v1"|"historical-period-regions-v1"; örnek="natural-earth-50m-…
  geoDataset.sourceName: string (zorunlu); örnek="Örnek"
  geoDataset.license: string (zorunlu); örnek="Örnek"
  geoDataset.boundaryEpoch: string (zorunlu); enum="physical-geography-only"|"historical-period-verified"|"modern-political"; örnek="physical-geography…
  geoDataset.historicalPeriodLabel: string (isteğe bağlı); örnek="Örnek"
  geoDataset.projection: string (zorunlu); enum="mercator"|"equirectangular"|"anatolia-conic"; örnek="mercator"
  geoDataset.viewport: object (zorunlu); örnek={…}
  geoDataset.viewport.minLon: number (zorunlu); örnek=-180
  geoDataset.viewport.maxLon: number (zorunlu); örnek=-180
  geoDataset.viewport.minLat: number (zorunlu); örnek=-90
  geoDataset.viewport.maxLat: number (zorunlu); örnek=-90
  layerType: string (zorunlu); enum="physical"|"political"|"climate-zones"|"population-density"|"elevation-contours"|"natural-hazard"; örnek="physical"
  pins: array<object> (isteğe bağlı); örnek=[]
  pins[].id: string (zorunlu); örnek="Örnek"
  pins[].label: string (zorunlu); örnek="Örnek"
  pins[].lon: number (zorunlu); örnek=-180
  pins[].lat: number (zorunlu); örnek=-90
  pins[].category: string (zorunlu); enum="sea"|"lake"|"mountain"|"river"|"region"|"capital"|"city"|"battle"|"milestone"; örnek="sea"
  pins[].trigger: object (isteğe bağlı); örnek={…}
  pins[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  pins[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  pins[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  pins[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  pins[].trigger.atSec: number (isteğe bağlı); örnek=0
  pins[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  pins[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  regions: array<object> (isteğe bağlı); örnek=[]
  regions[].id: string (zorunlu); örnek="Örnek"
  regions[].label: string (zorunlu); örnek="Örnek"
  regions[].periodLabel: string (isteğe bağlı); örnek="Örnek"
  regions[].coordinates: array<array> (zorunlu); örnek=[[null,null],[null,…
  regions[].fillColor: string (isteğe bağlı); örnek="Örnek"
  regions[].strokeColor: string (isteğe bağlı); örnek="Örnek"
  regions[].approximateBoundary: boolean (isteğe bağlı); örnek=true
  regions[].trigger: object (isteğe bağlı); örnek={…}
  regions[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  regions[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  regions[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  regions[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  regions[].trigger.atSec: number (isteğe bağlı); örnek=0
  regions[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  regions[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  animatedFlows: array<object> (isteğe bağlı); örnek=[]
  animatedFlows[].id: string (zorunlu); örnek="Örnek"
  animatedFlows[].label: string (zorunlu); örnek="Örnek"
  animatedFlows[].waypoints: array<array> (zorunlu); örnek=[[null,null],[null,…
  animatedFlows[].color: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].style: string (isteğe bağlı); enum="migration-arrow"|"trade-route"|"front-line"|"wind-current"; örnek="migration-arrow"
  animatedFlows[].groupMarkerLabel: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].trigger: object (isteğe bağlı); örnek={…}
  animatedFlows[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  animatedFlows[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  animatedFlows[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  animatedFlows[].trigger.atSec: number (isteğe bağlı); örnek=0
  animatedFlows[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  animatedFlows[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  legendItems: array<object> (isteğe bağlı); örnek=[]
  legendItems[].label: string (zorunlu); örnek="Örnek"
  legendItems[].color: string (zorunlu); örnek="Örnek"
  legendItems[].valueText: string (isteğe bağlı); örnek="Örnek"
HookIntroScene — Merak Uyandıran Pedagojik Ders Girişi (v2 Ortak)
Dersin görsel diline uyum sağlayan merak sorusu ve öğrenme hedefi açılış sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
SummaryRecapScene — Animasyonlu Kavram Haritası Özeti (v2 Ortak)
Ders boyunca öğrenilen kavramları görsel bağlantılarıyla birleştiren animasyonlu tekrar sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
LearningCheckScene — Öğrenme Kontrolü ve Açıklamalı Pekiştirme Sahnesi (v2 Ortak)
Öğrenciye düşünme süresi tanıyan ve doğru cevabı görsel kanıtıyla açıklayan değerlendirme sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
ŞEMA DOĞRULAMASI NEDENİYLE ÇIKARILAN: GraphScene (Zod şeması desteklenen alan tipleriyle eksiksiz çıkarılamadı veya örnek config doğrulanmadı.)

KONU VERİSİ
{
  "grade": "6. Sınıf",
  "lesson": "Fen Bilimleri",
  "unit": "Güneş Sistemi ve Tutulmalar",
  "topic": "Güneş ve Ay Tutulmaları",
  "week": 1,
  "pageUrl": "https://www.derstakip.net/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari",
  "topicId": 705,
  "outcomes": [
    {
      "code": "a",
      "text": "Güneş ve Ay tutulmasının niteliklerini tanımlar."
    },
    {
      "code": "b",
      "text": "Güneş ve Ay tutulması ile ilgili veri toplar ve kaydeder."
    },
    {
      "code": "c",
      "text": "Güneş ve Ay tutulmasını değerlendirir."
    },
    {
      "code": "a",
      "text": "Güneş ve Ay tutulması ile ilgili model önerir."
    },
    {
      "code": "b",
      "text": "Güneş ve Ay tutulması ile ilgili modelini yeni kanıtlarla yeniler."
    }
  ],
  "sections": [
    {
      "heading": "Güneş Tutulması",
      "shortExplanation": "Güneş, Ay ve Dünya'nın aynı doğrultuya gelmesiyle oluşan Güneş tutulması özel gözlem şartları gerektirir.",
      "detailedExplanation": "### Güneş Tutulması Oluşumu\n\nGüneş, Ay ve Dünya'nın aynı hizada ve aynı doğrultuda bulunduğu özel durumlar vardır. Güneş ile Dünya'nın arasına Ay girdiğinde Güneş tutulması olayı meydana gelir.\n\nBu konumda Ay'ın gölgesi Dünya üzerinde belirli bir bölgeye düşer. Tutulma, Dünya üzerinde sadece bu gölgenin oluştuğu dar bir alanda gözlemlenebilir.\n\n### Evresi ve Gözlem Şartları\n\nGüneş tutulması gündüz gerçekleşen bir gök olayıdır. Bu tutulma Ay'ın yeni ay evresinde yaşanır fakat her yeni ay evresinde tutulma gerçekleşmez.\n\nTutulma sırasında Ay, Güneş'e Dünya'dan daha yakın konumda bulunur. Güneş tutulmasını doğrudan gözlemlemek göz sağlığı için tehlikelidir; bu nedenle koruyucu gözlük veya filtreli gözlem araçları kullanılmalıdır.\n\n### Türkiye'den Gözlemlenen Tutulmalar\n\nÜlkemizde 11 Ağustos 1999 ve 29 Mart 2006 tarihlerinde tam Güneş tutulması gerçekleşmiştir. 29 Mart 2006 tarihindeki tutulma yaklaşık 4 dakika sürmüştür.\n\nBu tutulma Antalya kıyısından başlayıp saatte yaklaşık 3250 km hızla ilerleyerek Ordu iline kadar uzanan bir hatta izlenmiştir. Ülkemizden bir sonraki tam Güneş tutulması 30 Nisan 2060 tarihinde gözlemlenebilecektir.",
      "noteAndAttentionBoxes": [
        {
          "label": "Dikkat",
          "question": "Ay'ın her yeni ay evresinde Güneş tutulması gerçekleşmez.",
          "answer": ""
        },
        {
          "label": "Hayal Et",
          "question": "29 Mart 2006 tarihinde gündüz vakti Antalya'dan Ordu'ya doğru saatte 3250 km hızla hareket eden Ay'ın gölgesinin altında kaldığını gözünde canlandır.",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Gündüz saatinde Güneş ışığı engellendiği için hava aniden kararmaya başlar. Ay'ın gölgesi Dünya yüzeyinde yüksek hızla ilerlerken tutulma ancak özel filtreli gözlüklerle güvenle takip edilebilir."
        }
      ]
    },
    {
      "heading": "Ay Tutulması",
      "shortExplanation": "Dünya'nın Güneş ile Ay arasına girmesiyle gerçekleşen Ay tutulması gece vakti izlenen bir gök olayıdır.",
      "detailedExplanation": "### Ay Tutulması Oluşumu\n\nGüneş, Dünya ve Ay aynı doğrultuda sıralandığında Güneş ile Ay'ın arasında Dünya yer alabilir. Bu dizilim sonucunda Ay tutulması gerçekleşir.\n\nAy tutulmasında Ay, Dünya'nın tam gölgesinde kalır. Gölgede kalan Ay, bu süre boyunca parlak görünümünü kaybeder.\n\n### Evresi ve Özellikleri\n\nAy tutulması gece vakti gözlemlenen bir olaydır. Bu durum Ay'ın dolunay evresinde gerçekleşir ancak her dolunay evresinde Ay tutulması meydana gelmez.\n\n### Güneş Tutulması ile Farkları\n\nAy tutulması, Güneş tutulmasına göre Dünya üzerinde daha geniş bir alanda gözlemlenebilir.\n\nAyrıca Ay tutulmasının gerçekleşme ve izlenme süresi, Güneş tutulmasına kıyasla daha uzundur.",
      "noteAndAttentionBoxes": [
        {
          "label": "Dikkat",
          "question": "Ay'ın her dolunay evresinde Ay tutulması gerçekleşmez.",
          "answer": ""
        },
        {
          "label": "Karşılaştır",
          "question": "Güneş tutulması ile Ay tutulmasını; gök cisimlerinin dizilimi, gerçekleştiği zaman dilimi ve gözlemlendiği alanın genişliği açısından kıyasla.",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Güneş tutulmasında Ay ortada yer alırken Ay tutulmasında Dünya ortadadır. Güneş tutulması gündüz vakti dar bir alanda, Ay tutulması ise gece vakti daha geniş bir alanda gözlemlenir."
        }
      ]
    },
    {
      "heading": "Tutulma Modelleri ve Astronomi Çalışmaları",
      "shortExplanation": "Tutulma olayları küresel modellerle açıklanır ve tarihte Müslüman bilim insanlarınca detaylıca incelenmiştir.",
      "detailedExplanation": "### Tutulma Modelleri Oluşturma\n\nTutulma olaylarını açıklamak için farklı boyutlardaki nesnelerle tutulma modeli hazırlanır. Modellerde en büyük cisim Güneş'i, orta büyüklükteki cisim Dünya'yı, en küçük cisim ise Ay'ı temsil eder.\n\nGüneş tutulması modelinde pinpon topu gibi küçük bir cisim tenis topu veya futbol topu gibi daha büyük cisimlerin arasına yerleştirilir. Dizilim hatalı olduğunda ortadaki cisimler değiştirilerek model güncellenir.\n\n### Tarihteki Tutulma Çalışmaları\n\nTarihte Müslüman bilim insanları tutulmalar üzerinde önemli incelemeler yapmıştır. 800'lü yıllarda Fergani, Ay ve Güneş tutulmalarının zamanlarını tespit etmeye yönelik yöntemler geliştirmiştir.\n\nAstronom Bettânî ise Güneş tutulmasının halka şeklinde de gerçekleşebileceğini hesaplamıştır. Bettânî ayrıca Ay'ın yörünge hesaplarındaki hataları düzelterek gök bilimine katkı sağlamıştır.",
      "noteAndAttentionBoxes": [
        {
          "label": "Düşün",
          "question": "Farklı büyüklükteki üç nesneyi sıraya dizerek Güneş tutulması ve Ay tutulması konumlarını masanın üzerinde göster.",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "En büyük nesne Güneş olarak başa konur. Güneş tutulmasında en küçük nesne ortada yer alırken, Ay tutulmasında orta büyüklükteki nesne en büyük ve en küçük nesnenin arasına dizilir."
        }
      ]
    }
  ],
  "summary": [
    "Güneş Tutulması: Güneş ile Dünya arasına Ay'ın girmesiyle gündüz gerçekleşen olaydır.",
    "Ay Tutulması: Güneş ile Ay arasına Dünya'nın girmesiyle gece gerçekleşen olaydır.",
    "Yeni Ay Evresi: Güneş tutulmasının gerçekleştiği ve Ay'ın ortada bulunduğu evredir.",
    "Dolunay Evresi: Ay tutulmasının gerçekleştiği ve Ay'ın gölgede kaldığı evredir.",
    "Güneş Tutulması Gözlemi: Koruyucu filtreli gözlükler kullanılarak dar bir alandan yapılan takiptir.",
    "Tutulma Modelleri: Göksel cisimlerin boyutlarına uygun kürelerle yapılan hizalama gösterimidir.",
    "Fergani'nin Çalışmaları: Tutulma zamanlarının önceden tespit edilmesine yönelik geliştirilen yöntemlerdir.",
    "Bettânî'nin İncelemeleri: Güneş tutulmasının halka şeklinde gerçekleşebileceğinin belirlenmesidir."
  ]
}
```
