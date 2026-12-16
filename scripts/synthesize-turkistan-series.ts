import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { assembleSceneSyncFromTts, recalculateProjectTimelineFromAudio } from '../app/studio/tts/speechVisualSync';
import { synthesizeWithAzureTts } from '../app/studio/tts/azureSpeechService';
import { toSpeech } from '../app/src/lib/narration/speech';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';
import type { StudioProject } from '../app/studio/types/scenePlan';

const dir = path.join(process.cwd(), 'app', 'studio', 'data', 'generated', 'turkistan-ortak-miras');
dotenv.config({ path: '.env.local', quiet: true });

async function main() {
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.json')).sort();
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const project = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as StudioProject;
    console.log(`[TTS] ${project.project.title}`);
    for (let index = 0; index < project.scenes.length; index += 1) {
      const scene = project.scenes[index];
      if (scene.sceneAudio?.timingSource === 'measured') continue;
      const spokenText = toSpeech(scene.narrationText || scene.overlays.explanationText);
      const tts = await synthesizeWithAzureTts({
        text: spokenText,
        sceneId: scene.id,
        voice: 'tr-TR-AhmetNeural',
        format: 'mp3',
        fps: 30,
        emphasisWords: scene.highlights || [],
        highlights: scene.highlights || [],
        bookmarks: [],
        autoPedagogicalPauses: true,
        useCache: true,
      });
      const assembly = assembleSceneSyncFromTts(scene, tts);
      const synchronized = {
        ...scene,
        duration: Number(Math.max(1.5, tts.durationSec).toFixed(2)),
        sceneAudio: {
          url: tts.publicAudioUrl,
          durationSec: tts.durationSec,
          voice: tts.voice,
          provider: 'azure' as const,
          textHash: tts.cacheKey,
          timingSource: 'measured' as const,
          sentenceTimings: tts.sentenceTimings.map((item) => ({ index: item.index, text: item.text, startSec: item.startSec, endSec: item.endSec, timingMode: item.timingMode })),
          wordTimings: tts.wordTimings.map((item) => ({ word: item.word, startSec: item.startSec, endSec: item.endSec, charOffset: item.charOffset, charLength: item.charLength, source: item.source })),
          bookmarkTimings: tts.bookmarkTimings.map((item) => ({ mark: item.mark, timeSec: item.timeSec, targetObjectId: item.targetObjectId, description: item.description })),
          ssmlWithBookmarks: tts.ssml,
          storageMode: tts.publicAudioUrl ? 'public-static' as const : 'inline-data' as const,
          generatedAt: new Date().toISOString(),
        },
        syncCues: assembly.syncCues.length ? assembly.syncCues : scene.syncCues,
        motionTimeline: assembly.motionEvents.length ? assembly.motionEvents : scene.motionTimeline,
      };
      project.scenes[index] = synchronized;
      fs.writeFileSync(fullPath, `${JSON.stringify(project, null, 2)}\n`, 'utf8');
      console.log(`  ${index + 1}/${project.scenes.length} · ${synchronized.title} · ${synchronized.duration}s`);
    }
    const aligned = recalculateProjectTimelineFromAudio(project);
    aligned.audio.mode = 'none';
    aligned.audio.url = undefined;
    aligned.audio.musicTrack = { enabled: false, label: 'Müzik kapalı', volume: 0 };
    const validated = validateScenePlan(aligned);
    if (!validated.success) {
      throw new Error(`${file}: ${validated.error.issues.slice(0, 5).map((issue) => `${issue.path.join('.')}: ${issue.message}`).join(' | ')}`);
    }
    fs.writeFileSync(fullPath, `${JSON.stringify(validated.data, null, 2)}\n`, 'utf8');
    console.log(`[TTS] Tamamlandı: ${validated.data.audio.durationInSeconds}s ölçülmüş ses`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
