import fs from 'node:fs';
import path from 'node:path';
import Link from "@/app/src/components/AppLink";
import { StudentScenePlayer } from '@/app/studio/components/StudentScenePlayer';
import { SOLAR_ECLIPSE_PROJECT } from '@/app/studio/data/projectSolarEclipse';

export const dynamic = 'force-dynamic';

interface TimingFileEntry {
  sentences?: Array<{ index: number; text: string; startSec: number; endSec: number }>;
  words?: Array<{ text: string; startMs: number; endMs: number }>;
}

export default function SolarEclipsePreviewPage() {
  const project = structuredClone(SOLAR_ECLIPSE_PROJECT);
  const audioDir = path.join(process.cwd(), 'public/studio/audio/projects/eclipse-topic');
  const manifestPath = path.join(audioDir, 'durations.json');
  const timingsPath = path.join(audioDir, 'timings.json');

  const durations = fs.existsSync(manifestPath)
    ? (JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Record<string, number>)
    : {};
  const timings = fs.existsSync(timingsPath)
    ? (JSON.parse(fs.readFileSync(timingsPath, 'utf8')) as Record<string, TimingFileEntry>)
    : {};

  let cursor = 0;
  let allMeasured = true;

  project.scenes = project.scenes.map((scene) => {
    const audioExists = fs.existsSync(path.join(audioDir, `${scene.id}.wav`));
    const measuredDuration = durations[scene.id];
    const duration = audioExists && measuredDuration ? measuredDuration : scene.duration;
    if (!audioExists || !measuredDuration) {
      allMeasured = false;
    }

    scene.startTime = cursor;
    scene.duration = duration;

    const sceneTiming = timings[scene.id];

    if (audioExists && measuredDuration) {
      scene.sceneAudio = {
        url: `/studio/audio/projects/eclipse-topic/${scene.id}.wav`,
        durationSec: duration,
        provider: 'gemini',
        voice: 'Kore',
        timingSource: 'measured',
        sentenceTimings: sceneTiming?.sentences?.map((s) => ({
          index: s.index,
          text: s.text,
          startSec: s.startSec,
          endSec: s.endSec,
          timingMode: 'measured' as const,
        })),
        wordTimings: sceneTiming?.words?.map((w) => ({
          word: w.text,
          startSec: w.startMs / 1000,
          endSec: w.endMs / 1000,
          source: 'measured-sentence' as const,
        })),
      };
    }

    if (sceneTiming?.sentences) {
      scene.syncCues = sceneTiming.sentences.map((s) => ({
        id: `cue-${s.index}`,
        text: s.text,
        startSec: s.startSec,
        endSec: s.endSec,
        action: 'highlight' as const,
        timingMode: 'measured' as const,
      }));
    }

    cursor += duration;
    return scene;
  });

  project.audio.durationInSeconds = cursor;
  project.audio.timingSource = allMeasured ? 'measured' : 'estimated';

  return (
    <main style={{ minHeight: '100vh', background: '#020617', color: '#e2e8f0' }}>
      <div style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari">
          ← Konu sayfasına dön
        </Link>
        {!allMeasured && (
          <span style={{ fontSize: 13, color: '#fbbf24' }}>
            Gemini TTS seslendirmesi bekleniyor (GEMINI_API_KEY_VIDEOSES1 tanımlandığında sesler üretilir).
          </span>
        )}
      </div>
      <StudentScenePlayer project={project} videoId={project.project.id} isDraftPreview />
    </main>
  );
}
