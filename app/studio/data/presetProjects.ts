import { StudioProject } from '../types/scenePlan';

export interface PresetProjectEntry {
  id: string;
  label: string;
  modeLabel: string;
  project: StudioProject;
}

const NEW_VIDEO_PROJECT: StudioProject = {
  project: {
    title: 'Yeni Video TaslaÄŸÄ±',
    grade: 6,
    subject: '',
    unit: '',
    topic: '',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: [],
  },
  audio: {
    mode: 'none',
    volume: 0.9,
    ssmlText: '',
    bookmarks: [],
  },
  scenes: [
    {
      id: 'new-video-scene-1',
      title: 'Yeni ders videosu',
      section: 'BaÅŸlangÄ±Ã§',
      animationType: 'dynamic-lesson-scene',
      startTime: 0,
      duration: 5,
      params: {
        incidenceAngleDeg: 0,
        rayCount: 1,
        raySpeed: 1,
        surfaceType: 'mirror',
        showNormal: false,
        showAngles: false,
        showLabels: false,
        showComparison: false,
        showMoonExample: false,
        incidentColor: '#FDE68A',
        reflectedColor: '#22D3EE',
        primaryColor: '#38BDF8',
        fontSize: 28,
        objectScale: 1,
        offsetX: 0,
        offsetY: 0,
        direction: 'straight-down',
      },
      overlays: {
        titleText: 'Ders URLâ€™si bekleniyor',
        explanationText: 'AI Sahne Ãœret ile konu URLâ€™sinden yeni bir video planÄ± oluÅŸtur.',
      },
      elements: [],
      visualType: 'intro_title',
    },
  ],
};

export const PRESET_PROJECTS: PresetProjectEntry[] = [
  {
    id: 'new-video',
    label: 'URLâ€™den yeni video oluÅŸtur',
    modeLabel: 'Yeni Taslak',
    project: NEW_VIDEO_PROJECT,
  },
];
