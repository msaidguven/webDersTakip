import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { SOLAR_ECLIPSE_PROJECT } from '../app/studio/data/projectSolarEclipse.ts';

const root = process.cwd();
const entry = path.join(root, 'app/studio/remotion/index.ts');
const outputDir = path.join(root, 'out/eclipse-stills/all-scenes');
fs.mkdirSync(outputDir, { recursive: true });

const project = structuredClone(SOLAR_ECLIPSE_PROJECT);
const manifestPath = path.join(root, 'public/studio/audio/projects/eclipse-topic/durations.json');
const durations = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : {};

let cursor = 0;
project.scenes = project.scenes.map((scene) => {
  const duration = durations[scene.id] || scene.duration;
  const next = { ...scene, startTime: cursor, duration };
  cursor += duration;
  return next;
});
project.audio.durationInSeconds = cursor;

const inputProps = { studioProject: project };
const serveUrl = await bundle({ entryPoint: entry, webpackOverride: (config) => config });
const composition = await selectComposition({ serveUrl, id: 'DersTakipReflectionVideo', inputProps });

const fps = project.project.fps || 30;
for (const scene of project.scenes) {
  const midFrame = Math.min(
    Math.max(0, composition.durationInFrames - 1),
    Math.round((scene.startTime + scene.duration * 0.5) * fps)
  );
  const file = path.join(outputDir, `${scene.id}.png`);
  await renderStill({
    serveUrl,
    composition,
    inputProps,
    frame: midFrame,
    imageFormat: 'png',
    output: file,
    chromiumOptions: { gl: 'angle' },
  });
  console.log(`Rendered ${scene.id} at frame ${midFrame}: ${file}`);
}
