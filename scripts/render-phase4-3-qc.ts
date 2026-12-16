import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import sharp from 'sharp';

import { DEFAULT_COMPAT_SCENE_PARAMS } from '../app/studio/schema/projectCompatibility';
import { SceneComponentId } from '../app/studio/types/sceneLibraryModels';
import { SceneDefinition, StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

const ROOT_DIR = process.cwd();
const PUBLIC_STUDIO_DIR = path.join(ROOT_DIR, 'public', 'studio');
const ENTRY_POINT = path.join(ROOT_DIR, 'app', 'studio', 'remotion', 'index.ts');
const OUT_MP4_PRIMARY = path.join(
  ROOT_DIR,
  'studio-worker',
  'renders',
  'phase4-3-all-16-scenes.mp4'
);
const OUT_MP4_PUBLIC = path.join(
  PUBLIC_STUDIO_DIR,
  'renders',
  'phase4-3-all-16-scenes.mp4'
);
const QC_FRAMES_DIR = path.join(PUBLIC_STUDIO_DIR, 'renders', 'qc-phase4-3');

fs.mkdirSync(path.dirname(OUT_MP4_PRIMARY), { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4_PUBLIC), { recursive: true });
fs.mkdirSync(QC_FRAMES_DIR, { recursive: true });

function makeScene(
  idx: number,
  componentId: SceneComponentId,
  subjectDomain: SceneDefinition['subjectDomain'],
  titleText: string,
  explanationText: string,
  duration = 3
): SceneDefinition {
  return {
    id: `p43_${idx + 1}_${componentId.toLowerCase()}`,
    title: `${componentId} — ${titleText}`,
    section: `${subjectDomain}`,
    animationType: 'dynamic-lesson-scene',
    componentId,
    subjectDomain,
    pedagogicalRole: 'visual_explanation',
    startTime: idx * duration,
    duration,
    narrationText: `${titleText}: ${explanationText}`,
    params: DEFAULT_COMPAT_SCENE_PARAMS,
    overlays: {
      titleText,
      explanationText,
      badgeText: componentId,
    },
    elements: [],
  };
}

const PHASE43_ALL_16_PROJECT: StudioProject = {
  project: {
    id: 'phase4-3-all-16-qc',
    schemaVersion: 2,
    subjectDomain: 'turkish',
    title: 'Aşama 4.3 Tüm 16 Yeni Sahne Kalite Kontrolü',
    grade: 7,
    subject: 'Türkçe, Bilişim Teknolojileri ve Sosyal Bilgiler',
    unit: 'Aşama 4.3 Tam Kütüphane Doğrulaması',
    topic: '16 Yeni Parametrik v2 Sahne',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: ['TR.8.1', 'BT.6.2', 'SB.5.3'],
  },
  audio: { mode: 'none', volume: 0.95, ssmlText: '', bookmarks: [] },
  scenes: [
    makeScene(0, 'HookIntroScene', 'general-pedagogy', 'Ders Girişi: Öğrenme Yolculuğu', 'Merak uyandıran soru ve öğrenme hedefleri'),
    makeScene(1, 'SentenceAnalysisScene', 'turkish', 'Cümlenin Ögeleri Analizi', 'Yüklem, özne, nesne ve tümleç katmanları'),
    makeScene(2, 'WordHighlightScene', 'turkish', 'Sözcük Türleri ve Fiilimsiler', 'Metin içinde sözcük ve anlam vurgusu'),
    makeScene(3, 'ParagraphAnalysisScene', 'turkish', 'Paragraf Çözümleme ve Ana Düşünce', 'Giriş-gelişme-sonuç bölümleri'),
    makeScene(4, 'GrammarScene', 'turkish', 'Yazım Kuralları ve Noktalama', 'Canlı yazım hatası tespiti ve düzeltme'),
    makeScene(5, 'NetworkTopologyScene', 'informatics', 'Bilgisayar Ağları ve İnternet', 'İstemci, yönlendirici, bulut ve sunucu'),
    makeScene(6, 'DataFlowScene', 'informatics', 'Veri Paketleri ve Siber Güvenlik', 'Şifreleme ve güvenlik duvarı akışı'),
    makeScene(7, 'ComputerHardwareScene', 'informatics', '2.5D Bilgisayar Donanım Mimarisi', 'CPU, RAM, depolama ve veri yolu'),
    makeScene(8, 'AlgorithmScene', 'informatics', 'Algoritma ve Akış Şeması Yürütme', 'Karar noktaları ve değişken izleme'),
    makeScene(9, 'InterfaceSimulationScene', 'informatics', 'Dijital Vatandaşlık ve Arayüz', 'Gizlilik ve izin denetimi simülasyonu'),
    makeScene(10, 'HistoricalEventScene', 'history', 'Amasya Genelgesi ve Millî Mücadele', 'Tarihsel bağlam, karar ve sonuç'),
    makeScene(11, 'NaturalDisasterScene', 'geography', 'Türkiye Doğal Afetler ve Fay Hatları', 'Natural Earth 10m üzerinde KAF/DAF fayları'),
    makeScene(12, 'CivicScenarioScene', 'social-studies', 'Hak ve Sorumluluklarımız', 'Okul meclisi ve etkin vatandaşlık örneği'),
    makeScene(13, 'EconomicActivityScene', 'social-studies', 'Üretim, Dağıtım ve Tüketim', 'Ekonomik faaliyet zinciri ve aktörler'),
    makeScene(14, 'SummaryRecapScene', 'general-pedagogy', 'Kavram Haritası Özeti', 'Öğrenilen temel kavramların birleştirilmesi'),
    makeScene(15, 'LearningCheckScene', 'general-pedagogy', 'Öğrenme Kontrolü ve Pekiştirme', 'Düşünme süresi ve kanıtlı çözüm'),
  ],
};

async function computePixelDiff(pngPathA: string, pngPathB: string): Promise<number> {
  const [a, b] = await Promise.all([
    sharp(pngPathA).resize(320, 180).raw().toBuffer(),
    sharp(pngPathB).resize(320, 180).raw().toBuffer(),
  ]);
  let totalDiff = 0;
  for (let i = 0; i < a.length; i++) {
    totalDiff += Math.abs(a[i] - b[i]);
  }
  return totalDiff / a.length;
}

async function main() {
  console.log('=== AŞAMA 4.3 GERÇEK REMOTION CHROMIUM RENDER VE GÖRSEL KALİTE KONTROLÜ ===\n');

  const qc = runStudioQualityCheck(PHASE43_ALL_16_PROJECT);
  console.log(`Proje QC: publishable=${qc.publishable}, score=${qc.score}, failCount=${qc.failCount}`);
  assert.equal(qc.publishable, true);

  console.log('\n[1/3] Remotion webpack bundle hazırlanıyor...');
  const serveUrl = await bundle({ entryPoint: ENTRY_POINT });

  console.log('\n[2/3] 16 yeni sahne (48.0s, 1920x1080 H.264 30fps) MP4 render ediliyor...');
  const comp = await selectComposition({
    serveUrl,
    id: 'DersTakipReflectionVideo',
    inputProps: { studioProject: PHASE43_ALL_16_PROJECT },
  });

  await renderMedia({
    composition: comp,
    serveUrl,
    codec: 'h264',
    outputLocation: OUT_MP4_PRIMARY,
    inputProps: { studioProject: PHASE43_ALL_16_PROJECT },
    overwrite: true,
  });
  fs.copyFileSync(OUT_MP4_PRIMARY, OUT_MP4_PUBLIC);

  const stat = fs.statSync(OUT_MP4_PUBLIC);
  assert.ok(stat.size > 300_000, `MP4 boyutu beklenenden küçük: ${stat.size} bayt`);
  console.log(`✓ MP4 üretildi: ${OUT_MP4_PUBLIC} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);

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
    console.warn('ffprobe çalıştırılamadı:', e);
  }

  console.log('\n[3/3] 16 yeni sahnenin her biri için 1920x1080 PNG kare (18%/52%/84%) ve hareket deltası analizi...');
  const fps = 30;
  for (const scene of PHASE43_ALL_16_PROJECT.scenes) {
    const startFrame = Math.round(scene.startTime * fps);
    const durFrames = Math.max(10, Math.round(scene.duration * fps));
    const sampleFracs = [0.18, 0.52, 0.84];
    const outPaths: string[] = [];

    for (const frac of sampleFracs) {
      const frame = startFrame + Math.round(durFrames * frac);
      const outPng = path.join(QC_FRAMES_DIR, `${scene.componentId}_p${Math.round(frac * 100)}.png`);
      await renderStill({
        composition: comp,
        serveUrl,
        frame,
        output: outPng,
        inputProps: { studioProject: PHASE43_ALL_16_PROJECT },
      });
      const meta = await sharp(outPng).metadata();
      assert.equal(meta.width, 1920);
      assert.equal(meta.height, 1080);
      const stats = await sharp(outPng).stats();
      const nonEmpty = stats.channels.some((c) => c.stdev > 2);
      assert.ok(nonEmpty, `Boş/tek renk kare tespit edildi: ${outPng}`);
      outPaths.push(outPng);
    }

    const motionDelta = await computePixelDiff(outPaths[0], outPaths[2]);
    assert.ok(
      motionDelta > 0.05,
      `Sahne animasyon hareketi tespit edilemedi: ${scene.componentId} (delta=${motionDelta.toFixed(4)})`
    );
    console.log(
      `  ✓ [${scene.componentId}] 3 kare (18%/52%/84%) render edildi · hareket deltası=${motionDelta.toFixed(2)}`
    );
  }

  console.log('\n✓ TÜM 16 AŞAMA 4.3 SAHNESİ GERÇEK REMOTION CHROMIUM RENDER VE HAREKET DENETİMİNDEN GEÇTİ.');
}

main().catch((err) => {
  console.error('AŞAMA 4.3 RENDER QC HATASI:', err);
  process.exit(1);
});
