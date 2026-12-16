import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { promisify } from 'node:util';
import { bundle } from '@remotion/bundler';
import { makeCancelSignal, renderMedia, selectComposition } from '@remotion/renderer';
import type { SupabaseClient } from '@supabase/supabase-js';
import { normalizeStudioProject } from '../schema/projectCompatibility';
import type { StudioProject } from '../types/scenePlan';
import { markRenderJobCompleted, renewRenderJobLease } from './queueConsumer';
import { findValidCachedRenderJob } from './renderCacheLookup';
import { getRenderQualitySpec, type DbRenderJobRow } from './renderJobTypes';
import { uploadRenderedMp4 } from './storageUploader';
import type { WorkerConfig } from './workerConfig';

const execFileAsync = promisify(execFile);

let cachedBundleUrl: string | null = null;
let localAssetServer: http.Server | null = null;
let localAssetBaseUrl: string | null = null;

function findRemotionBinary(name: 'ffmpeg' | 'ffprobe'): string | null {
  const exe = process.platform === 'win32' ? `${name}.exe` : name;
  const remotionDir = path.resolve(process.cwd(), 'node_modules', '@remotion');
  if (fs.existsSync(remotionDir)) {
    for (const entry of fs.readdirSync(remotionDir)) {
      if (!entry.startsWith('compositor-')) continue;
      const candidate = path.join(remotionDir, entry, exe);
      if (fs.existsSync(candidate)) {
        return candidate;
      }
    }
  }
  return name;
}

/**
 * Worker'ın Next.js sunucusuna bağımlı olmadan `/studio/...` gibi yerel `public/` varlıklarını
 * Remotion render sırasında okuyabilmesi için yalnızca `127.0.0.1` üzerinde hafif statik sunucu başlatır.
 */
export async function ensureLocalAssetServer(publicDir: string): Promise<string> {
  if (localAssetBaseUrl && localAssetServer) return localAssetBaseUrl;

  localAssetServer = http.createServer((req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];
    const safeRel = path.posix.normalize(decodeURIComponent(rawUrl)).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(publicDir, safeRel.replace(/^\/+/, ''));

    if (!filePath.startsWith(publicDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime =
      ext === '.mp3'
        ? 'audio/mpeg'
        : ext === '.wav'
          ? 'audio/wav'
          : ext === '.png'
            ? 'image/png'
            : ext === '.jpg' || ext === '.jpeg'
              ? 'image/jpeg'
              : ext === '.svg'
                ? 'image/svg+xml'
                : ext === '.mp4'
                  ? 'video/mp4'
                  : 'application/octet-stream';

    res.setHeader('Content-Type', mime);
    fs.createReadStream(filePath).pipe(res);
  });

  await new Promise<void>((resolve) => {
    localAssetServer!.listen(0, '127.0.0.1', () => resolve());
  });

  const addr = localAssetServer.address();
  const port = typeof addr === 'object' && addr ? addr.port : 0;
  localAssetBaseUrl = `http://127.0.0.1:${port}`;
  return localAssetBaseUrl;
}

export async function closeLocalAssetServer(): Promise<void> {
  if (!localAssetServer) return;
  await new Promise<void>((resolve) => {
    localAssetServer!.close(() => resolve());
  });
  localAssetServer = null;
  localAssetBaseUrl = null;
}

function resolveAssetUrlForWorker(url: string | undefined, assetBaseUrl: string): string | undefined {
  if (!url || typeof url !== 'string') return url;
  if (url.startsWith('/studio/') || url.startsWith('/uploads/')) {
    return `${assetBaseUrl}${url}`;
  }
  return url;
}

function normalizeProjectAssetsForWorker(
  studioProject: StudioProject,
  assetBaseUrl: string
): StudioProject {
  const cloned = structuredClone(studioProject);
  if (cloned.audio?.url) {
    cloned.audio.url = resolveAssetUrlForWorker(cloned.audio.url, assetBaseUrl);
  }
  if (cloned.audio?.musicTrack?.url) {
    cloned.audio.musicTrack.url =
      resolveAssetUrlForWorker(cloned.audio.musicTrack.url, assetBaseUrl) ||
      cloned.audio.musicTrack.url;
  }
  if (Array.isArray(cloned.scenes)) {
    for (const scene of cloned.scenes) {
      if (Array.isArray(scene.assets)) {
        for (const asset of scene.assets) {
          asset.src = resolveAssetUrlForWorker(asset.src, assetBaseUrl) || asset.src;
        }
      }
      if (scene.audioCue?.sfxUrl) {
        scene.audioCue.sfxUrl = resolveAssetUrlForWorker(scene.audioCue.sfxUrl, assetBaseUrl);
      }
      if (scene.audioCue?.secondarySfxUrl) {
        scene.audioCue.secondarySfxUrl = resolveAssetUrlForWorker(
          scene.audioCue.secondarySfxUrl,
          assetBaseUrl
        );
      }
      if (scene.sceneAudio?.url) {
        scene.sceneAudio.url =
          resolveAssetUrlForWorker(scene.sceneAudio.url, assetBaseUrl) || scene.sceneAudio.url;
      }
    }
  }
  return cloned;
}

async function getRemotionBundle(entryPoint: string): Promise<string> {
  if (cachedBundleUrl && fs.existsSync(cachedBundleUrl)) {
    return cachedBundleUrl;
  }
  cachedBundleUrl = await bundle({
    entryPoint,
    webpackOverride: (config) => config,
  });
  return cachedBundleUrl;
}

/**
 * FFmpeg `-movflags +faststart` ile moov atomunu MP4 başına alır (CDN / HTTP Range seek için)
 * ve ffprobe ile video akışının geçerliliğini doğrular.
 */
async function postProcessAndVerifyMp4(
  inputPath: string,
  fastStartPath: string
): Promise<string> {
  const ffmpegBin = findRemotionBinary('ffmpeg');
  const ffprobeBin = findRemotionBinary('ffprobe');
  let finalPath = inputPath;

  if (ffmpegBin) {
    try {
      await execFileAsync(
        ffmpegBin,
        ['-y', '-i', inputPath, '-c', 'copy', '-movflags', '+faststart', fastStartPath],
        { timeout: 60_000 }
      );
      if (fs.existsSync(fastStartPath) && fs.statSync(fastStartPath).size > 10 * 1024) {
        finalPath = fastStartPath;
      }
    } catch {
      // Faststart başarısız olursa ham Remotion MP4 çıktısıyla devam et
      finalPath = inputPath;
    }
  }

  if (ffprobeBin) {
    const { stdout } = await execFileAsync(
      ffprobeBin,
      ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,width,height', '-of', 'json', finalPath],
      { timeout: 20_000 }
    );
    const parsed = JSON.parse(stdout) as { streams?: Array<{ codec_name?: string }> };
    if (!parsed.streams || parsed.streams.length === 0) {
      throw new Error('FFprobe doğrulaması başarısız: MP4 içinde geçerli video akışı bulunamadı.');
    }
  }

  return finalPath;
}

export async function processRenderJob(
  supabase: SupabaseClient,
  job: DbRenderJobRow,
  config: WorkerConfig,
  shouldStopSignal: () => boolean
): Promise<void> {
  const rawOutPath = path.join(config.tempDir, `${job.id}-raw.mp4`);
  const fastStartOutPath = path.join(config.tempDir, `${job.id}-faststart.mp4`);

  const { cancelSignal, cancel } = makeCancelSignal();
  let heartbeatTimer: NodeJS.Timeout | null = null;
  let lastProgressUpdateMs = 0;
  let lastReportedProgress = job.progress;

  try {
    // 0) Worker tarafı son dakika cache kontrolü (yarış durumunda çift render'ı önler)
    const cachedHit = await findValidCachedRenderJob(supabase, job.cache_key);
    if (cachedHit && cachedHit.output_url && cachedHit.storage_path) {
      await markRenderJobCompleted(supabase, {
        jobId: job.id,
        projectId: job.project_id,
        workerId: config.workerId,
        outputUrl: cachedHit.output_url,
        outputSize: cachedHit.output_size || 0,
        storagePath: cachedHit.storage_path,
        statusMessage: 'Önbellekteki mevcut MP4 dosyası ile tamamlandı.',
      });
      return;
    }

    // 1) Proje JSON'ını veritabanından çek
    const { data: projectRow, error: projErr } = await supabase
      .from('studio_video_projects')
      .select('id, project_json')
      .eq('id', job.project_id)
      .maybeSingle();

    if (projErr || !projectRow?.project_json) {
      throw new Error(`Proje veritabanından okunamadı (${job.project_id}).`);
    }

    const normalizedProject = normalizeStudioProject(projectRow.project_json as StudioProject);
    const assetBaseUrl = await ensureLocalAssetServer(config.publicDir);
    const workerProject = normalizeProjectAssetsForWorker(normalizedProject, assetBaseUrl);
    const qualitySpec = getRenderQualitySpec(job.quality);

    // Heartbeat zamanlayıcısı (lease yenileme + iptal/shutdown kontrolü)
    heartbeatTimer = setInterval(() => {
      if (shouldStopSignal()) {
        cancel();
        return;
      }
      void renewRenderJobLease(supabase, {
        jobId: job.id,
        workerId: config.workerId,
        leaseSeconds: config.leaseSeconds,
      })
        .then(({ stillOwned }) => {
          if (!stillOwned) {
            cancel();
          }
        })
        .catch(() => {});
    }, config.heartbeatIntervalMs);

    await renewRenderJobLease(supabase, {
      jobId: job.id,
      workerId: config.workerId,
      leaseSeconds: config.leaseSeconds,
      progress: 8,
      status: 'processing',
      statusMessage: 'Remotion video paketi hazırlanıyor...',
    });

    const serveUrl = await getRemotionBundle(config.entryPoint);

    const composition = await selectComposition({
      serveUrl,
      id: 'DersTakipReflectionVideo',
      inputProps: { studioProject: workerProject },
    });

    await renewRenderJobLease(supabase, {
      jobId: job.id,
      workerId: config.workerId,
      leaseSeconds: config.leaseSeconds,
      progress: 16,
      status: 'processing',
      statusMessage: `${qualitySpec.label} (${composition.durationInFrames} kare) render ediliyor...`,
    });

    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      crf: qualitySpec.crf,
      scale: qualitySpec.scale,
      concurrency: config.remotionConcurrency,
      outputLocation: rawOutPath,
      inputProps: { studioProject: workerProject },
      cancelSignal,
      onProgress: ({ progress, renderedFrames, encodedFrames }) => {
        if (shouldStopSignal()) {
          cancel();
          return;
        }
        const now = Date.now();
        const pct = Math.min(86, Math.round(16 + progress * 70));
        if (pct - lastReportedProgress < 4 && now - lastProgressUpdateMs < 2500) {
          return;
        }
        lastReportedProgress = pct;
        lastProgressUpdateMs = now;
        const isEncoding = encodedFrames > 0 && renderedFrames >= composition.durationInFrames;
        const msg = isEncoding
          ? `MP4 kodlanıyor (${encodedFrames}/${composition.durationInFrames})...`
          : `Kareler çiziliyor (${renderedFrames}/${composition.durationInFrames})...`;

        void renewRenderJobLease(supabase, {
          jobId: job.id,
          workerId: config.workerId,
          leaseSeconds: config.leaseSeconds,
          progress: pct,
          status: 'processing',
          statusMessage: msg,
        }).then(({ stillOwned }) => {
          if (!stillOwned) cancel();
        });
      },
    });

    await renewRenderJobLease(supabase, {
      jobId: job.id,
      workerId: config.workerId,
      leaseSeconds: config.leaseSeconds,
      progress: 89,
      status: 'processing',
      statusMessage: 'FFmpeg faststart optimizasyonu ve MP4 doğrulaması yapılıyor...',
    });

    const verifiedMp4Path = await postProcessAndVerifyMp4(rawOutPath, fastStartOutPath);

    const uploadLease = await renewRenderJobLease(supabase, {
      jobId: job.id,
      workerId: config.workerId,
      leaseSeconds: config.leaseSeconds,
      progress: 93,
      status: 'uploading',
      statusMessage: 'MP4 dosyası kalıcı depolamaya yükleniyor...',
    });

    if (!uploadLease.stillOwned) {
      throw new Error('Render işi iptal edildi veya sahipliği kaybedildi.');
    }

    const uploaded = await uploadRenderedMp4(supabase, verifiedMp4Path, job.cache_key);

    await markRenderJobCompleted(supabase, {
      jobId: job.id,
      projectId: job.project_id,
      workerId: config.workerId,
      outputUrl: uploaded.publicUrl,
      outputSize: uploaded.sizeBytes,
      storagePath: uploaded.storagePath,
      statusMessage: uploaded.reusedExisting
        ? 'MP4 önbellekten doğrulandı ve yayınlandı.'
        : `MP4 video (${qualitySpec.label}) başarıyla üretildi ve yüklendi.`,
    });
  } finally {
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer);
    }
    if (config.cleanupTempFiles) {
      for (const tmpFile of [rawOutPath, fastStartOutPath]) {
        if (fs.existsSync(tmpFile)) {
          try {
            fs.unlinkSync(tmpFile);
          } catch {
            // ignore cleanup errors
          }
        }
      }
    }
  }
}
