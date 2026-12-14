import { StudioProject } from '../types/scenePlan';
import { DEFAULT_REFLECTION_PROJECT } from './defaultReflectionProject';
import { PROJECT_A_LISANS_TURLERI } from './projectALisansTurleri';
import { PROJECT_B_TURKISTAN_ISLAM } from './projectBTurkistanIslam';
import { PROJECT_LISANS_TURLERI_PRO } from './projectLisansTurleriPro';
import { PROJECT_TURKISTAN_PRO } from './projectTurkistanPro';

export interface PresetProjectEntry {
  id: string;
  label: string;
  modeLabel: string;
  project: StudioProject;
}

export const PRESET_PROJECTS: PresetProjectEntry[] = [
  {
    id: 'turkistan-ilk-turk-devletleri-pro',
    label: "Sosyal · Türkistan İlk Türk Devletleri (Pro Belgesel · 79s)",
    modeLabel: 'PRO · Tarih Belgeseli',
    project: PROJECT_TURKISTAN_PRO,
  },
  {
    id: 'bilisim-lisans-turleri-pro',
    label: 'Bilişim · Lisans Türleri (Pro Belgesel · 83s)',
    modeLabel: 'PRO · Sinematik Belgesel',
    project: PROJECT_LISANS_TURLERI_PRO,
  },
  {
    id: 'fen-isigin-yansimasi',
    label: 'Fen Bilimleri · Işığın Yansıması',
    modeLabel: '1. Bilimsel Animasyon',
    project: {
      ...DEFAULT_REFLECTION_PROJECT,
      project: {
        ...DEFAULT_REFLECTION_PROJECT.project,
        id: 'fen-isigin-yansimasi',
        narrativeMode: 'scientific',
      },
    },
  },
  {
    id: 'bilisim-lisans-turleri',
    label: 'Bilişim · Lisans Türleri (Klasik Kartlar)',
    modeLabel: '2. Kavram ve Hikâye',
    project: PROJECT_A_LISANS_TURLERI,
  },
  {
    id: 'sosyal-turkistan-islam',
    label: 'Sosyal Bilgiler · Türkistan ve İslam Medeniyeti (Proje B)',
    modeLabel: '3. Tarihî Belgesel & Harita',
    project: PROJECT_B_TURKISTAN_ISLAM,
  },
];
