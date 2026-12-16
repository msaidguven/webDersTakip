import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { auditProjectWithSceneRegistry } from '../app/studio/registry/sceneRegistry';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';
import type { StudioProject } from '../app/studio/types/scenePlan';

const root = process.cwd();
const studioDir = path.join(root, 'public', 'studio');
const projectDir = path.join(root, 'app', 'studio', 'data', 'generated', 'turkistan-ortak-miras');
const outputDir = path.join(studioDir, 'renders', 'turkistan-ortak-miras');
const frameDir = path.join(outputDir, 'qc-frames');
const entryPoint = path.join(root, 'app', 'studio', 'remotion', 'index.ts');
const mime: Record<string, string> = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };

function startStaticServer(): Promise<{ server: http.Server; port: number }> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '').split('?')[0]);
      if (!urlPath.startsWith('/studio/')) { res.statusCode = 404; res.end('Not found'); return; }
      const target = path.join(studioDir, urlPath.slice('/studio/'.length));
      if (!target.startsWith(studioDir) || !fs.existsSync(target)) { res.statusCode = 404; res.end('Missing asset'); return; }
      const stat = fs.statSync(target);
      res.setHeader('Content-Type', mime[path.extname(target).toLowerCase()] || 'application/octet-stream');
      const range = req.headers.range;
      if (range) {
        const [startText, endText] = range.replace(/bytes=/, '').split('-');
        const start = Number(startText); const end = endText ? Number(endText) : stat.size - 1;
        res.statusCode = 206; res.setHeader('Accept-Ranges', 'bytes'); res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`); res.setHeader('Content-Length', end - start + 1);
        fs.createReadStream(target, { start, end }).pipe(res);
      } else {
        res.setHeader('Content-Length', stat.size); fs.createReadStream(target).pipe(res);
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (address && typeof address === 'object') resolve({ server, port: address.port });
      else reject(new Error('Local asset server did not start'));
    });
  });
}

function rewriteProjectAudio(project: StudioProject, baseUrl: string): StudioProject {
  const copy = structuredClone(project);
  const rewrite = (url?: string) => url?.startsWith('/studio/') ? `${baseUrl}${url}` : url;
  copy.audio.url = rewrite(copy.audio.url);
  for (const scene of copy.scenes) scene.sceneAudio && (scene.sceneAudio.url = rewrite(scene.sceneAudio.url));
  return copy;
}

async function main() {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.mkdirSync(frameDir, { recursive: true });
  const files = fs.readdirSync(projectDir).filter((file) => file.endsWith('.json')).sort();
  const { server, port } = await startStaticServer();
  try {
    const baseUrl = `http://127.0.0.1:${port}`;
    const serveUrl = await bundle({ entryPoint, webpackOverride: (config) => config });
    for (const file of files) {
      const projectPath = path.join(projectDir, file);
      const project = JSON.parse(fs.readFileSync(projectPath, 'utf8')) as StudioProject;
      const parsed = validateScenePlan(project);
      if (!parsed.success) throw new Error(`${file}: invalid scene plan`);
      const audit = auditProjectWithSceneRegistry(project, { requireReadyImplementation: true });
      console.log(`[QC] ${project.project.title} · ${audit.totalScenes} scenes · registry=${audit.ok} · components=${[...new Set(project.scenes.map((scene) => scene.componentId || scene.animationType))].join(', ')}`);
      if (!audit.ok) throw new Error(audit.errors.map((item) => item.message).join(' | '));

      const projectForRender = rewriteProjectAudio(project, baseUrl);
      const composition = await selectComposition({ serveUrl, id: 'DersTakipReflectionVideo', inputProps: { studioProject: projectForRender } });
      const stem = path.basename(file, '.json');
      const duration = project.audio.durationInSeconds || composition.durationInFrames / composition.fps;
      console.log(`[Render] ${stem} · ${(duration / 60).toFixed(2)} min · ${composition.width}×${composition.height} @ ${composition.fps}fps`);
      for (const fraction of [0.18, 0.52, 0.84]) {
        const frame = Math.min(composition.durationInFrames - 1, Math.round(composition.durationInFrames * fraction));
        await renderStill({ composition, serveUrl, frame, output: path.join(frameDir, `${stem}-${Math.round(fraction * 100)}.png`), inputProps: { studioProject: projectForRender } });
      }
      const output = path.join(outputDir, `${stem}.mp4`);
      let lastProgressBucket = -1;
      await renderMedia({
        composition,
        serveUrl,
        codec: 'h264',
        crf: 18,
        concurrency: 1,
        outputLocation: output,
        inputProps: { studioProject: projectForRender },
        onProgress: ({ progress }) => {
          const pct = Math.round(progress * 100);
          const bucket = Math.floor(pct / 20);
          if (bucket > lastProgressBucket || pct === 100) {
            lastProgressBucket = bucket;
            console.log(`  ${pct}%`);
          }
        },
      });
      const stat = fs.statSync(output);
      console.log(`[Done] ${output} · ${(stat.size / 1024 / 1024).toFixed(1)} MB`);
    }
  } finally {
    server.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
