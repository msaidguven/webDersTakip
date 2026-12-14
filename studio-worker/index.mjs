import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const RENDERS_DIR = path.join(__dirname, 'renders');
const PUBLIC_STUDIO_DIR = path.join(ROOT_DIR, 'public', 'studio');
const ENTRY_POINT = path.join(ROOT_DIR, 'app', 'studio', 'remotion', 'index.ts');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(RENDERS_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_STUDIO_DIR, { recursive: true });

const PORT = Number(process.env.RENDER_PORT || 3100);
const app = express();

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));
app.use('/renders', express.static(RENDERS_DIR));
app.use('/studio', express.static(PUBLIC_STUDIO_DIR));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.mp3';
    cb(null, `audio-${Date.now()}${ext}`);
  },
});
const upload = multer({ storage });

const jobs = new Map();
let cachedBundleUrl = null;

function resolveAssetUrl(url) {
  if (!url || typeof url !== 'string') return url;
  if (url.startsWith('/uploads/') || url.startsWith('/studio/')) {
    return `http://localhost:${PORT}${url}`;
  }
  return url;
}

function normalizeProjectUrls(studioProject) {
  const normalized = structuredClone(studioProject);
  if (normalized.audio?.url) {
    normalized.audio.url = resolveAssetUrl(normalized.audio.url);
  }
  if (normalized.audio?.musicTrack?.url) {
    normalized.audio.musicTrack.url = resolveAssetUrl(normalized.audio.musicTrack.url);
  }
  if (Array.isArray(normalized.scenes)) {
    for (const scene of normalized.scenes) {
      if (Array.isArray(scene.assets)) {
        for (const asset of scene.assets) {
          asset.src = resolveAssetUrl(asset.src);
        }
      }
      if (scene.audioCue?.sfxUrl) {
        scene.audioCue.sfxUrl = resolveAssetUrl(scene.audioCue.sfxUrl);
      }
      if (scene.audioCue?.secondarySfxUrl) {
        scene.audioCue.secondarySfxUrl = resolveAssetUrl(scene.audioCue.secondarySfxUrl);
      }
      if (scene.sceneAudio?.url) {
        scene.sceneAudio.url = resolveAssetUrl(scene.sceneAudio.url);
      }
    }
  }
  return normalized;
}

function getQualitySettings(quality) {
  switch (quality) {
    case 'preview-720p':
      return { scale: 1280 / 1920, crf: 24, label: '1280×720 Önizleme' };
    case 'master-1080p':
      return { scale: 1, crf: 14, label: '1920×1080 Master' };
    case 'hd-1080p':
    default:
      return { scale: 1, crf: 18, label: '1920×1080 HD' };
  }
}

async function getRemotionBundle(forceRebuild = false) {
  if (cachedBundleUrl && !forceRebuild) return cachedBundleUrl;
  cachedBundleUrl = await bundle({
    entryPoint: ENTRY_POINT,
    webpackOverride: (config) => config,
  });
  return cachedBundleUrl;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'ders-takip-studio-worker-pro',
    entryPoint: ENTRY_POINT,
    publicStudioDir: PUBLIC_STUDIO_DIR,
  });
});

app.post('/api/audio/upload', upload.single('audio'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Ses dosyası bulunamadı.' });
  }
  return res.json({
    url: `/uploads/${req.file.filename}`,
    fileName: req.file.originalname,
    size: req.file.size,
  });
});

function enqueueRenderJob(studioProject, res) {
  if (!studioProject || !Array.isArray(studioProject.scenes) || studioProject.scenes.length === 0) {
    return res.status(400).json({ error: 'Geçerli bir sahne planı gönderilmedi.' });
  }

  const quality = studioProject.project?.renderQuality || 'hd-1080p';
  const qualitySpec = getQualitySettings(quality);
  const safeSlug = String(studioProject.project?.id || 'ders-takip-video')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-');

  const jobId = `job_${Date.now()}`;
  const initialJob = {
    jobId,
    status: 'queued',
    progress: 4,
    quality,
    downloadName: `${safeSlug}.mp4`,
    message: `Render işi kuyruğa alındı (${qualitySpec.label})...`,
  };
  jobs.set(jobId, initialJob);
  res.json(initialJob);

  (async () => {
    try {
      const normalizedProject = normalizeProjectUrls(studioProject);

      jobs.set(jobId, {
        ...initialJob,
        status: 'bundling',
        progress: 12,
        message: 'Remotion video paketi hazırlanıyor...',
      });

      const serveUrl = await getRemotionBundle();

      const composition = await selectComposition({
        serveUrl,
        id: 'DersTakipReflectionVideo',
        inputProps: { studioProject: normalizedProject },
      });

      const outFileName = `${jobId}.mp4`;
      const outputLocation = path.join(RENDERS_DIR, outFileName);

      jobs.set(jobId, {
        ...initialJob,
        status: 'rendering',
        progress: 22,
        message: `${qualitySpec.label} (${composition.durationInFrames} kare) render ediliyor...`,
      });

      await renderMedia({
        composition,
        serveUrl,
        codec: 'h264',
        crf: qualitySpec.crf,
        scale: qualitySpec.scale,
        outputLocation,
        inputProps: { studioProject: normalizedProject },
        onProgress: ({ progress, renderedFrames, encodedFrames }) => {
          const pct = Math.min(98, Math.round(22 + progress * 76));
          const isEncoding = encodedFrames > 0 && renderedFrames >= composition.durationInFrames;
          jobs.set(jobId, {
            ...initialJob,
            status: isEncoding ? 'encoding' : 'rendering',
            progress: pct,
            message: isEncoding
              ? `MP4 video kodlanıyor (${encodedFrames}/${composition.durationInFrames})...`
              : `Kareler çiziliyor (${renderedFrames}/${composition.durationInFrames})...`,
          });
        },
      });

      jobs.set(jobId, {
        ...initialJob,
        status: 'done',
        progress: 100,
        message: `MP4 video (${qualitySpec.label}) başarıyla oluşturuldu!`,
        outputUrl: `/renders/${outFileName}`,
        downloadUrl: `/api/render/${jobId}/download`,
      });
    } catch (err) {
      console.error('Render error:', err);
      jobs.set(jobId, {
        ...initialJob,
        status: 'error',
        progress: 0,
        message: 'Video render sırasında hata oluştu.',
        error: err instanceof Error ? err.message : String(err),
      });
    }
  })();
}

app.post('/api/render', (req, res) => {
  return enqueueRenderJob(req.body, res);
});

app.post('/api/render-scene', (req, res) => {
  const { studioProject, sceneId } = req.body || {};
  if (!studioProject || !Array.isArray(studioProject.scenes) || !sceneId) {
    return res.status(400).json({ error: 'studioProject ve sceneId zorunludur.' });
  }
  const target = studioProject.scenes.find((s) => s.id === sceneId);
  if (!target) {
    return res.status(404).json({ error: 'Belirtilen sahne projede bulunamadı.' });
  }

  const isolatedProject = {
    ...studioProject,
    project: {
      ...studioProject.project,
      id: `${studioProject.project?.id || 'ders-takip'}-${target.id}`,
    },
    audio: {
      ...studioProject.audio,
      url: target.sceneAudio?.url ? undefined : studioProject.audio?.url,
      durationInSeconds: target.sceneAudio?.durationSec || target.duration,
    },
    scenes: [
      {
        ...target,
        startTime: 0,
      },
    ],
  };

  return enqueueRenderJob(isolatedProject, res);
});

app.get('/api/render/:jobId', (req, res) => {
  const job = jobs.get(req.params.jobId);
  if (!job) {
    return res.status(404).json({ error: 'Render işi bulunamadı.' });
  }
  return res.json(job);
});

app.get('/api/render/:jobId/download', (req, res) => {
  const job = jobs.get(req.params.jobId);
  const filePath = path.join(RENDERS_DIR, `${req.params.jobId}.mp4`);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'MP4 dosyası bulunamadı.' });
  }
  return res.download(filePath, job?.downloadName || 'ders-takip-video.mp4');
});

app.listen(PORT, () => {
  console.log(`[Ders Takip Studio Worker Pro] http://localhost:${PORT} adresinde çalışıyor`);
});
