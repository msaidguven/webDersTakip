import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import sharp from 'sharp';

import { PROJECT_SCIENCE_MATH_PILOT_V2 } from '../app/studio/data/projectScienceMathPilotV2';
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
  'phase4-2-science-math-pilot.mp4'
);
const OUT_MP4_PUBLIC = path.join(
  PUBLIC_STUDIO_DIR,
  'renders',
  'phase4-2-science-math-pilot.mp4'
);
const QC_FRAMES_DIR = path.join(PUBLIC_STUDIO_DIR, 'renders', 'qc-phase4-2');

fs.mkdirSync(path.dirname(OUT_MP4_PRIMARY), { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4_PUBLIC), { recursive: true });
fs.mkdirSync(QC_FRAMES_DIR, { recursive: true });

/**
 * Pilot MP4 dışındaki kalan 6 Aşama 4.2 sahnesini (SolarSystemScene, CellStructureScene,
 * ParticleSimulationScene, ExperimentScene, GeometryScene, StepByStepSolutionScene)
 * gerçek Remotion Chromium motorunda render edip piksel/hareket denetiminden geçirmek için ek proje.
 */
const EXTRA_SCENES_QC_PROJECT: StudioProject = {
  project: {
    id: 'phase4-2-extra-scenes-qc',
    schemaVersion: 2,
    subjectDomain: 'science',
    title: 'Aşama 4.2 Ek Sahneler Kalite Kontrolü',
    grade: 6,
    subject: 'Fen Bilimleri ve Matematik',
    unit: 'Ek Sahne Doğrulaması',
    topic: 'Güneş Sistemi, Hücre, Tanecik, Deney, Geometri ve Problem Çözümü',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: ['FB.6.1.1', 'MAT.6.3.1'],
  },
  audio: {
    mode: 'none',
    volume: 0.95,
    ssmlText: '',
    bookmarks: [],
  },
  scenes: [
    {
      id: 'extra_1_solar_system',
      title: 'SolarSystemScene — Güneş Sistemi ve Gezegenler',
      section: 'Fen · Astronomi',
      animationType: 'dynamic-lesson-scene',
      componentId: 'SolarSystemScene',
      subjectDomain: 'science',
      pedagogicalRole: 'visual_explanation',
      startTime: 0,
      duration: 5,
      narrationText: 'Güneş sistemindeki gezegenler eliptik yörüngelerde dolanma hareketi yapar.',
      componentConfig: {
        kind: 'SolarSystemScene',
        scaleMode: 'educational-readable',
        focusBodies: ['Dünya', 'Mars', 'Jüpiter', 'Satürn'],
        orbitalSpeedMultiplier: 1.5,
        showOrbits: true,
        showInfoCallouts: true,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Güneş Sistemi: Gezegenler ve Yörüngeler',
        explanationText: 'İç ve dış gezegenlerin ölçekli yörünge modeli.',
        badgeText: 'Fen · Astronomi',
      },
      elements: [],
    },
    {
      id: 'extra_2_cell',
      title: 'CellStructureScene — Bitki Hücresi ve Organeller',
      section: 'Fen · Biyoloji',
      animationType: 'dynamic-lesson-scene',
      componentId: 'CellStructureScene',
      subjectDomain: 'science',
      pedagogicalRole: 'core_concept',
      startTime: 5,
      duration: 5,
      narrationText: 'Bitki hücresinde çekirdek, mitokondri, kloroplast ve koful gibi organeller bulunur.',
      componentConfig: {
        kind: 'CellStructureScene',
        cellType: 'plant',
        organelles: [
          { id: 'cekirdek', name: 'Çekirdek', functionSummary: 'Hücrenin yönetim ve kalıtım merkezidir.' },
          { id: 'mitokondri', name: 'Mitokondri', functionSummary: 'Hücre için enerji (ATP) üretir.' },
          { id: 'kloroplast', name: 'Kloroplast', functionSummary: 'Işık enerjisiyle fotosentez yapar.' },
          { id: 'koful', name: 'Koful', functionSummary: 'Su ve atık maddeleri depolar.' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Bitki Hücresi ve Temel Organeller',
        explanationText: 'Hücre duvarı, hücre zarı, sitoplazma ve organellerin görevleri.',
        badgeText: 'Fen · Biyoloji',
      },
      elements: [],
    },
    {
      id: 'extra_3_particles',
      title: 'ParticleSimulationScene — Maddenin Hâlleri',
      section: 'Fen · Madde',
      animationType: 'dynamic-lesson-scene',
      componentId: 'ParticleSimulationScene',
      subjectDomain: 'science',
      pedagogicalRole: 'visual_explanation',
      startTime: 10,
      duration: 5,
      narrationText: 'Katı, sıvı ve gaz hâlindeki maddenin tanecik hareketleri sıcaklıkla değişir.',
      componentConfig: {
        kind: 'ParticleSimulationScene',
        states: ['solid', 'liquid', 'gas'],
        temperatureC: 25,
        animateHeatingOrCooling: 'heating',
        particleCount: 36,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Maddenin Tanecikli Yapısı: Katı, Sıvı, Gaz',
        explanationText: 'Tanecikler arası mesafe ve kinetik enerji karşılaştırması.',
        badgeText: 'Fen · Madde',
      },
      elements: [],
    },
    {
      id: 'extra_4_experiment',
      title: 'ExperimentScene — Kontrollü Deney Süreci',
      section: 'Fen · Deney',
      animationType: 'dynamic-lesson-scene',
      componentId: 'ExperimentScene',
      subjectDomain: 'science',
      pedagogicalRole: 'experiment_or_case',
      startTime: 15,
      duration: 5,
      narrationText: 'Bağımsız değişken değiştirilerek bağımlı değişkendeki etki gözlemlenir.',
      componentConfig: {
        kind: 'ExperimentScene',
        experimentTitle: 'Sıcaklığın Çözünme Hızına Etkisi',
        hypothesis: 'Sıcaklık arttıkça şekerin suda çözünme hızı artar.',
        variables: {
          independent: 'Su sıcaklığı (°C)',
          dependent: 'Çözünme süresi (sn)',
          controlled: ['Su miktarı (100 mL)', 'Şeker kütlesi (10 g)'],
        },
        materials: ['2 Beherglas', 'Termometre', 'Kronometre', 'Küp şeker'],
        safetyNotes: ['Sıcak su ile çalışırken dikkatli olunmalıdır.'],
        stages: [
          { id: 's1', phase: 'setup', label: 'Düzenek Kurulumu', visualNote: 'Soğuk ve sıcak su kapları hazırlanır.' },
          { id: 's2', phase: 'action', label: 'Şekerlerin Eklenmesi', visualNote: 'Eşit kütleli şekerler aynı anda bırakılır.' },
          { id: 's3', phase: 'observation', label: 'Süre Ölçümü', visualNote: 'Sıcak suda daha hızlı çözündüğü gözlemlenir.' },
          { id: 's4', phase: 'conclusion', label: 'Bilimsel Sonuç', visualNote: 'Sıcaklık arttıkça tanecik hareketi artar, çözünme hızlanır.' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Bilimsel Deney: Sıcaklığın Çözünme Hızına Etkisi',
        explanationText: 'Hipotez, değişkenler, gözlem ve sonuç adımları.',
        badgeText: 'Fen · Deney',
      },
      elements: [],
    },
    {
      id: 'extra_5_geometry',
      title: 'GeometryScene — Üçgen ve Alan Ölçümü',
      section: 'Matematik · Geometri',
      animationType: 'dynamic-lesson-scene',
      componentId: 'GeometryScene',
      subjectDomain: 'mathematics',
      pedagogicalRole: 'visual_explanation',
      startTime: 20,
      duration: 5,
      narrationText: 'Üçgenin alanı taban uzunluğu ile yüksekliğin çarpımının yarısına eşittir.',
      componentConfig: {
        kind: 'GeometryScene',
        shapes: [
          {
            id: 'tri-1',
            shapeType: 'triangle',
            dimensionsLabel: 'Taban: 10 cm · Yükseklik: 6 cm · Alan: 30 cm²',
            highlightedEdgesOrAngles: ['60°', '60°', '60°'],
          },
        ],
        transformations: [
          { id: 't1', type: 'measure-perimeter', label: 'Kenar ve açı ölçümleri' },
          { id: 't2', type: 'fill-area', label: 'Üçgenin iç bölge (Alan) dolgusu' },
        ],
        showCoordinateGrid: true,
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Geometri: Üçgenin Kenarları, Açıları ve Alanı',
        explanationText: 'Koordinat düzleminde üçgenin yükseklik ve alan gösterimi.',
        badgeText: 'Matematik · Geometri',
      },
      elements: [],
    },
    {
      id: 'extra_6_step_by_step',
      title: 'StepByStepSolutionScene — Adım Adım Problem Çözümü',
      section: 'Matematik · Problem',
      animationType: 'dynamic-lesson-scene',
      componentId: 'StepByStepSolutionScene',
      subjectDomain: 'mathematics',
      pedagogicalRole: 'step_by_step',
      startTime: 25,
      duration: 5,
      narrationText: 'Bir araç saatte 60 km hızla 3 saatte 180 km yol alır.',
      componentConfig: {
        kind: 'StepByStepSolutionScene',
        domain: 'mathematics',
        problemStatement: 'Saatte 60 km sabit hızla giden bir araç 3 saatte kaç km yol alır?',
        givens: [
          { label: 'Hız (v)', value: '60 km/sa' },
          { label: 'Süre (t)', value: '3 saat' },
        ],
        goal: 'Alınan toplam yolu (x) bulmak',
        steps: [
          { id: 'st1', stepNumber: 1, expression: 'x = v × t', explanation: 'Yol = Hız × Zaman bağıntısı yazılır.' },
          { id: 'st2', stepNumber: 2, expression: 'x = 60 × 3', explanation: 'Verilen değerler yerine konur.' },
          { id: 'st3', stepNumber: 3, expression: 'x = 180 km', explanation: 'Araç 3 saatte 180 km yol alır.' },
        ],
      },
      params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: {
        titleText: 'Adım Adım Problem Çözümü: Yol = Hız × Zaman',
        explanationText: 'Verilenler, istenen ve işlem adımları sırayla gösterilir.',
        badgeText: 'Matematik · Problem',
      },
      elements: [],
    },
  ],
};

async function analyzeFrame(pngPath: string) {
  const { data, info } = await sharp(pngPath).raw().toBuffer({ resolveWithObject: true });
  let sum = 0;
  let sumSq = 0;
  const pixelCount = info.width * info.height;
  for (let i = 0; i < data.length; i += info.channels) {
    const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    sum += lum;
    sumSq += lum * lum;
  }
  const mean = sum / pixelCount;
  const stdDev = Math.sqrt(Math.max(0, sumSq / pixelCount - mean * mean));
  return { width: info.width, height: info.height, mean, stdDev };
}

async function computePixelDiff(pngA: string, pngB: string) {
  const bufA = await sharp(pngA).raw().toBuffer();
  const bufB = await sharp(pngB).raw().toBuffer();
  let diffSum = 0;
  const len = Math.min(bufA.length, bufB.length);
  for (let i = 0; i < len; i++) {
    diffSum += Math.abs(bufA[i] - bufB[i]);
  }
  return diffSum / len;
}

async function inspectProjectFrames(params: {
  serveUrl: string;
  project: StudioProject;
  prefix: string;
}) {
  const { serveUrl, project, prefix } = params;
  const comp = await selectComposition({
    serveUrl,
    id: 'DersTakipReflectionVideo',
    inputProps: { studioProject: project },
  });

  const fps = comp.fps;
  for (const scene of project.scenes) {
    const startFrame = Math.round(scene.startTime * fps);
    const durFrames = Math.max(10, Math.round(scene.duration * fps));
    const sampleFrames = [
      { tag: '18pct', frame: startFrame + Math.round(durFrames * 0.18) },
      { tag: '52pct', frame: startFrame + Math.round(durFrames * 0.52) },
      { tag: '84pct', frame: startFrame + Math.round(durFrames * 0.84) },
    ];

    const outPaths: string[] = [];
    for (const s of sampleFrames) {
      const outPng = path.join(QC_FRAMES_DIR, `${prefix}_${scene.id}_${s.tag}.png`);
      await renderStill({
        composition: comp,
        serveUrl,
        output: outPng,
        frame: Math.min(comp.durationInFrames - 1, Math.max(0, s.frame)),
        inputProps: { studioProject: project },
      });
      const stats = await analyzeFrame(outPng);
      assert.equal(stats.width, 1920);
      assert.equal(stats.height, 1080);
      assert.ok(stats.stdDev > 8, `Boş/tekdüze kare tespit edildi: ${outPng} (stdDev=${stats.stdDev.toFixed(2)})`);
      outPaths.push(outPng);
    }

    const motionDelta = await computePixelDiff(outPaths[0], outPaths[2]);
    assert.ok(
      motionDelta > 0.05,
      `Sahne animasyon hareketi tespit edilemedi: ${scene.id} (delta=${motionDelta.toFixed(4)})`
    );
    console.log(
      `  ✓ [${scene.componentId}] 3 kare (18%/52%/84%) render edildi · hareket deltası=${motionDelta.toFixed(2)}`
    );
  }
}

async function main() {
  console.log('=== AŞAMA 4.2 GERÇEK REMOTION CHROMIUM RENDER VE GÖRSEL KALİTE KONTROLÜ ===\n');

  const qcPilot = runStudioQualityCheck(PROJECT_SCIENCE_MATH_PILOT_V2);
  console.log(`Pilot QC Durumu: publishable=${qcPilot.publishable}, score=${qcPilot.score}, failCount=${qcPilot.failCount}`);
  assert.equal(qcPilot.publishable, true);

  console.log('\n[1/4] Remotion webpack bundle hazırlanıyor...');
  const serveUrl = await bundle({ entryPoint: ENTRY_POINT });

  console.log('\n[2/4] Pilot Fen + Matematik 1080p H.264 MP4 render ediliyor...');
  const pilotComp = await selectComposition({
    serveUrl,
    id: 'DersTakipReflectionVideo',
    inputProps: { studioProject: PROJECT_SCIENCE_MATH_PILOT_V2 },
  });

  await renderMedia({
    composition: pilotComp,
    serveUrl,
    codec: 'h264',
    outputLocation: OUT_MP4_PRIMARY,
    inputProps: { studioProject: PROJECT_SCIENCE_MATH_PILOT_V2 },
    overwrite: true,
  });
  fs.copyFileSync(OUT_MP4_PRIMARY, OUT_MP4_PUBLIC);

  const stat = fs.statSync(OUT_MP4_PUBLIC);
  assert.ok(stat.size > 200_000, `MP4 boyutu beklenenden küçük: ${stat.size} bayt`);
  console.log(`✓ MP4 üretildi: ${OUT_MP4_PUBLIC} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);

  // FFprobe video stream verification
  try {
    const ffprobeOut = execFileSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-select_streams',
        'v:0',
        '-show_entries',
        'stream=codec_name,width,height,r_frame_rate,duration',
        '-of',
        'json',
        OUT_MP4_PUBLIC,
      ],
      { encoding: 'utf-8' }
    );
    console.log(`✓ FFprobe doğrulaması:\n${ffprobeOut.trim()}`);
  } catch (e) {
    console.warn('ffprobe çalıştırılamadı (Remotion render başarılı):', e);
  }

  console.log('\n[3/4] Pilot sahneler (6 sahne × 3 zaman noktası) PNG kare analizi...');
  await inspectProjectFrames({
    serveUrl,
    project: PROJECT_SCIENCE_MATH_PILOT_V2,
    prefix: 'pilot',
  });

  console.log('\n[4/4] Kalan 6 Aşama 4.2 sahnesi (6 sahne × 3 zaman noktası) PNG kare analizi...');
  await inspectProjectFrames({
    serveUrl,
    project: EXTRA_SCENES_QC_PROJECT,
    prefix: 'extra',
  });

  console.log('\n✓ TÜM 12 AŞAMA 4.2 SAHNESİ GERÇEK REMOTION CHROMIUM RENDER VE HAREKET DENETİMİNDEN GEÇTİ.');
}

main().catch((err) => {
  console.error('AŞAMA 4.2 RENDER QC HATASI:', err);
  process.exit(1);
});
