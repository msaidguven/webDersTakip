import type { PreviewLessonProject } from '../types';
import { IKLIM_SCENES_PART1 } from './iklim-bilesenleri/part1';
import { IKLIM_SCENES_PART2 } from './iklim-bilesenleri/part2';
import { IKLIM_SCENES_PART3 } from './iklim-bilesenleri/part3';

const ALL_SCENES = [
  ...IKLIM_SCENES_PART1,
  ...IKLIM_SCENES_PART2,
  ...IKLIM_SCENES_PART3,
];

export const iklimSistemininBilesenVeDegiskenleriProject: PreviewLessonProject = {
  id: 'preview-iklim-sisteminin-bilesen-ve-degiskenleri',
  slug: 'iklim-sisteminin-bilesen-ve-degiskenleri',
  gradeLabel: '9. Sınıf',
  subjectLabel: 'Coğrafya',
  unitLabel: 'Doğal Sistemler ve Süreçler',
  topicTitle: 'İklim Sisteminin Bileşen ve Değişkenleri',
  sourceRoute:
    'https://www.derstakip.net/9-sinif/cografya/dogal-sistemler-ve-surecler/iklim-sisteminin-bilesen-ve-degiskenleri',
  outcomes: [
    'COĞ.9.3.2.a — İklim sisteminin bileşen ve değişkenlerini belirler.',
    'COĞ.9.3.2.b — İklim sistemine ait değişkenler arasındaki ilişkileri belirler.',
  ],
  chapters: [
    {
      id: 'ch-a-dogal-bilesenler',
      title: 'A · Doğal Bileşenler',
      subtitle: 'Hidrosfer, litosfer, kriyosfer, biyosfer ve atmosfer',
      sceneIds: ALL_SCENES.slice(0, 6).map((s) => s.id),
    },
    {
      id: 'ch-b-atmosfer-katmanlari',
      title: 'B · Atmosferin Katmanları',
      subtitle: 'Troposferden ekzosfere dikey yapı',
      sceneIds: ALL_SCENES.slice(6, 13).map((s) => s.id),
    },
    {
      id: 'ch-c-sicaklik',
      title: 'C · Sıcaklık Değişkeni',
      subtitle: 'Enlem, eksen eğikliği, bakı, yükselti ve denizellik',
      sceneIds: ALL_SCENES.slice(13, 25).map((s) => s.id),
    },
    {
      id: 'ch-d-basinc',
      title: 'D · Basınç ve Merkezler',
      subtitle: 'Termik, dinamik ve Türkiye’yi etkileyen merkezler',
      sceneIds: ALL_SCENES.slice(25, 37).map((s) => s.id),
    },
    {
      id: 'ch-e-ruzgarlar',
      title: 'E · Rüzgârlar',
      subtitle: 'Sürekli, mevsimlik, yerel rüzgârlar ve fön',
      sceneIds: ALL_SCENES.slice(37, 48).map((s) => s.id),
    },
    {
      id: 'ch-f-nem-yagis',
      title: 'F · Nem ve Yağış',
      subtitle: 'Yoğuşma, yağış türleri ve Türkiye dağılışı',
      sceneIds: ALL_SCENES.slice(48, 59).map((s) => s.id),
    },
    {
      id: 'ch-gh-ozet-kontrol',
      title: 'G–H · Özet ve Kontrol',
      subtitle: 'Bütüncül özet ve çözümlü sorular',
      sceneIds: ALL_SCENES.slice(59, 67).map((s) => s.id),
    },
  ],
  scenes: ALL_SCENES,
};
