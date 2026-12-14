import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { PROJECT_TURKISTAN_PRO } from '../app/studio/data/projectTurkistanPro';
import { StudioProject } from '../app/studio/types/scenePlan';
import { runStudioQualityCheck } from '../app/studio/utils/qualityControl';

const ROOT_DIR = process.cwd();
const PUBLIC_STUDIO_DIR = path.join(ROOT_DIR, 'public', 'studio');
const ENTRY_POINT = path.join(ROOT_DIR, 'app', 'studio', 'remotion', 'index.ts');
const OUT_MP4_PRIMARY = path.join(ROOT_DIR, 'studio-worker', 'renders', 'turkistan-pilot-pro.mp4');
const OUT_MP4_PUBLIC = path.join(PUBLIC_STUDIO_DIR, 'renders', 'turkistan-pilot-pro.mp4');
const QC_FRAMES_DIR = path.join(PUBLIC_STUDIO_DIR, 'renders', 'qc-frames');

fs.mkdirSync(path.dirname(OUT_MP4_PRIMARY), { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4_PUBLIC), { recursive: true });
fs.mkdirSync(QC_FRAMES_DIR, { recursive: true });

const MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

function startStaticServer(): Promise<{ server: http.Server; port: number }> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '').split('?')[0]);
      if (!urlPath.startsWith('/studio/')) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      const rel = urlPath.slice('/studio/'.length);
      const filePath = path.join(PUBLIC_STUDIO_DIR, rel);
      if (!filePath.startsWith(PUBLIC_STUDIO_DIR) || !fs.existsSync(filePath)) {
        res.statusCode = 404;
        res.end('Missing asset');
        return;
      }
      const stat = fs.statSync(filePath);
      const ext = path.extname(filePath).toLowerCase();
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      res.setHeader('Accept-Ranges', 'bytes');

      const range = req.headers.range;
      if (range) {
        const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
        const start = parseInt(startStr, 10);
        const end = endStr ? parseInt(endStr, 10) : stat.size - 1;
        res.statusCode = 206;
        res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
        res.setHeader('Content-Length', end - start + 1);
        fs.createReadStream(filePath, { start, end }).pipe(res);
      } else {
        res.setHeader('Content-Length', stat.size);
        fs.createReadStream(filePath).pipe(res);
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (addr && typeof addr === 'object') resolve({ server, port: addr.port });
      else reject(new Error('Could not bind static asset server'));
    });
  });
}

function rewriteUrls(project: StudioProject, baseUrl: string): StudioProject {
  const copy = structuredClone(project);
  const mapUrl = (u?: string) => (u && u.startsWith('/studio/') ? `${baseUrl}${u}` : u);
  copy.audio.url = mapUrl(copy.audio.url);
  if (copy.audio.musicTrack) copy.audio.musicTrack.url = mapUrl(copy.audio.musicTrack.url);
  for (const s of copy.scenes) {
    s.assets?.forEach((a) => {
      a.src = mapUrl(a.src) || a.src;
    });
    if (s.audioCue) {
      s.audioCue.sfxUrl = mapUrl(s.audioCue.sfxUrl);
      s.audioCue.secondarySfxUrl = mapUrl(s.audioCue.secondarySfxUrl);
    }
  }
  return copy;
}

async function main() {
  console.log('[QC] Türkistan Pilotu Kalite Kontrolü çalıştırılıyor...');
  const qc = runStudioQualityCheck(PROJECT_TURKISTAN_PRO);
  console.log(`[QC] Skor: %${qc.score} · Yayınlanabilir: ${qc.publishable} · İnsan Onayı: ${qc.needsHumanReview}`);
  for (const item of qc.items) {
    console.log(`  [${item.status.toUpperCase()}] ${item.label}: ${item.detail}`);
  }
  if (!qc.publishable) {
    throw new Error('Kalite kontrol başarısız! Render durduruldu.');
  }

  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    const projectForRender = rewriteUrls(PROJECT_TURKISTAN_PRO, baseUrl);
    console.log('[Render] Remotion bundle hazırlanıyor...');
    const serveUrl = await bundle({
      entryPoint: ENTRY_POINT,
      webpackOverride: (config) => config,
    });

    const composition = await selectComposition({
      serveUrl,
      id: 'DersTakipReflectionVideo',
      inputProps: { studioProject: projectForRender },
    });
    console.log(
      `[Render] Kompozisyon: ${composition.width}×${composition.height} @ ${composition.fps}fps (${composition.durationInFrames} kare = ${(composition.durationInFrames / composition.fps).toFixed(2)}s)`
    );

    const sampleFractions = [0.55, 0.72, 0.55, 0.55, 0.55, 0.72];
    for (let i = 0; i < projectForRender.scenes.length; i++) {
      const sc = projectForRender.scenes[i];
      const targetFrame = Math.min(
        composition.durationInFrames - 1,
        Math.round((sc.startTime + sc.duration * sampleFractions[i]) * composition.fps)
      );
      const stillPath = path.join(QC_FRAMES_DIR, `turkistan-${i + 1}.png`);
      await renderStill({
        composition,
        serveUrl,
        frame: targetFrame,
        output: stillPath,
        inputProps: { studioProject: projectForRender },
      });
      console.log(`  ✓ Türkistan Sahne ${i + 1} (frame ${targetFrame}) → ${stillPath}`);
    }

    console.log('[Render] 1920×1080 H.264 MP4 render başlıyor...');
    let lastPct = -10;
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      crf: 18,
      outputLocation: OUT_MP4_PRIMARY,
      inputProps: { studioProject: projectForRender },
      onProgress: ({ progress, renderedFrames, encodedFrames }) => {
        const pct = Math.round(progress * 100);
        if (pct >= lastPct + 10 || pct === 100) {
          lastPct = pct;
          console.log(`  [MP4] %${pct} · çizilen=${renderedFrames}/${composition.durationInFrames} · kodlanan=${encodedFrames}`);
        }
      },
    });

    fs.copyFileSync(OUT_MP4_PRIMARY, OUT_MP4_PUBLIC);
    const stat = fs.statSync(OUT_MP4_PRIMARY);
    console.log(`[Render] BAŞARILI! Boyut: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`  → ${OUT_MP4_PRIMARY}`);
    console.log(`  → ${OUT_MP4_PUBLIC}`);
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error('[Render] HATA:', err);
  process.exit(1);
});
