import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { PROJECT_SCIENCE_MATH_PILOT_V2 } from '../app/studio/data/projectScienceMathPilotV2.ts';

const root = process.cwd();
const entry = path.join(root, 'app/studio/remotion/index.ts');
const output = path.join(root, 'out/eclipse-stills');
fs.mkdirSync(output, { recursive: true });
const project = structuredClone(PROJECT_SCIENCE_MATH_PILOT_V2);
project.project.id = 'eclipse-stills';
project.project.title = 'Solar eclipse scene stills';
project.scenes = [{
  id: 'eclipse-3d', title: 'Solar Eclipse 3D', section: 'Science', animationType: 'dynamic-lesson-scene',
  componentId: 'SolarEclipseScene3D', subjectDomain: 'science', pedagogicalRole: 'visual_explanation',
  startTime: 0, duration: 5, narrationText: '',
  componentConfig: { kind: 'SolarEclipseScene3D' }, params: PROJECT_SCIENCE_MATH_PILOT_V2.scenes[0].params,
  overlays: { titleText: 'Solar eclipse', explanationText: 'Umbra cone', badgeText: 'Science' }, elements: [],
}];
project.audio.durationInSeconds = 0;
const inputProps = { studioProject: project };
const serveUrl = await bundle({ entryPoint: entry, webpackOverride: (config) => config });
const composition = await selectComposition({ serveUrl, id: 'DersTakipReflectionVideo', inputProps });
let success = false;
for (const gl of ['angle', 'swangle', 'egl']) {
  try {
    console.log(`Attempting chromiumOptions.gl=${gl}`);
    for (const frame of [0, 30, 60, 90, 120]) {
      const file = path.join(output, `solar-eclipse-3d-${frame}.png`);
      await renderStill({ serveUrl, composition, inputProps, frame, imageFormat: 'png', output: file, chromiumOptions: { gl } });
      console.log(`Rendered frame ${frame}: ${file}`);
    }
    console.log(`SUCCESS gl=${gl}`);
    success = true;
    break;
  } catch (error) {
    console.error(`FAILED gl=${gl}`);
    console.error(error?.stack || String(error));
  }
}
if (!success) process.exitCode = 1;
