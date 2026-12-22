import plan from '../../../docs/tutulma-sahne-plani.json';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '../schema/projectCompatibility';
import type { StudioProject, SceneDefinition } from '../types/scenePlan';

const NARRATIONS = plan.scenes;
const THREE_D_SCENES = new Set(['sahne-01', 'sahne-02', 'sahne-05']);

const scenes: SceneDefinition[] = NARRATIONS.map((item, index) => {
  const is3D = THREE_D_SCENES.has(item.id);
  const section =
    index < 4
      ? 'Güneş Tutulması'
      : index < 7
        ? 'Ay Tutulması'
        : index < 9
          ? 'Tutulma Modelleri ve Astronomi Çalışmaları'
          : 'Konu Özeti';

  return {
    id: item.id,
    title: item.title,
    section,
    animationType: 'dynamic-lesson-scene',
    componentId: is3D ? 'SolarEclipseScene3D' : 'SolarEclipseScene',
    subjectDomain: 'science',
    pedagogicalRole: index === 9 ? 'quick_recap' : 'visual_explanation',
    componentConfig: is3D ? { kind: 'SolarEclipseScene3D' } : { kind: 'SolarEclipseScene' },
    startTime: NARRATIONS.slice(0, index).reduce((sum, prior) => sum + prior.durationHintSec, 0),
    duration: item.durationHintSec,
    narrationText: item.narration,
    learningObjective: item.visual,
    visualDirection: item.visual,
    visualType: index === 9 ? 'summary_recap' : 'science_model',
    compositionArchetype: index === 9 ? 'concept-infographic' : 'science-simulation',
    params: DEFAULT_COMPAT_SCENE_PARAMS,
    overlays: {
      titleText: item.title,
      explanationText: item.visual,
      badgeText: 'Fen Bilimleri · 6. Sınıf',
    },
    onScreenTexts: [item.title],
    elements: [],
  };
});

export const SOLAR_ECLIPSE_PROJECT: StudioProject = {
  project: {
    id: 'gunes-ve-ay-tutulmalari-6-sinif',
    schemaVersion: 2,
    subjectDomain: 'science',
    title: 'Güneş ve Ay Tutulmaları',
    grade: 6,
    subject: 'Fen Bilimleri',
    unit: 'Güneş Sistemi ve Tutulmalar',
    topic: 'Güneş ve Ay Tutulmaları',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: plan.outcomes,
    sourceUrl: plan.sourceUrl,
    status: 'draft',
  },
  audio: {
    mode: 'tts',
    volume: 0.95,
    ssmlText: '',
    bookmarks: [],
    timingSource: 'measured',
  },
  scenes,
};
