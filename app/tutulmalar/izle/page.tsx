import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { StudentScenePlayer } from '@/app/studio/components/StudentScenePlayer';
import { SOLAR_ECLIPSE_PROJECT } from '@/app/studio/data/projectSolarEclipse';

export const dynamic = 'force-dynamic';

export default function SolarEclipsePreviewPage() {
  const project = structuredClone(SOLAR_ECLIPSE_PROJECT);
  const audioDir = path.join(process.cwd(), 'public/studio/audio/projects/eclipse-topic');
  const manifestPath = path.join(audioDir, 'durations.json');
  const durations = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Record<string, number> : {};
  let cursor = 0;
  project.scenes = project.scenes.map((scene) => {
    const duration = durations[scene.id] || scene.duration;
    scene.startTime = cursor;
    scene.duration = duration;
    if (durations[scene.id] && fs.existsSync(path.join(audioDir, `${scene.id}.wav`))) {
      scene.sceneAudio = {
        url: `/studio/audio/projects/eclipse-topic/${scene.id}.wav`, durationSec: duration,
        provider: 'gemini', voice: 'Kore', timingSource: 'measured',
      };
    }
    cursor += duration;
    return scene;
  });
  project.audio.durationInSeconds = cursor;
  project.audio.timingSource = Object.keys(durations).length === project.scenes.length ? 'measured' : 'estimated';

  return <main style={{ minHeight: '100vh', background: '#020617', color: '#e2e8f0' }}>
    <div style={{ padding: '12px 24px' }}><Link href="/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari">← Konu sayfasına dön</Link></div>
    <StudentScenePlayer project={project} videoId={project.project.id} isDraftPreview />
  </main>;
}
