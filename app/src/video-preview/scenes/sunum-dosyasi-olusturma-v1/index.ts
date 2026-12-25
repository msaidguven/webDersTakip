import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01Problem,
  Scene02PresentationVsFile,
  Scene03PlanFirst,
  Scene04FiveSections,
} from './Scene01To04';
import {
  Scene05ThemeVsTemplate,
  Scene06ContrastAndText,
  Scene07MediaAndAlign,
  Scene08AspectRatio,
} from './Scene05To08';
import {
  Scene09TransitionVsAnimation,
  Scene10BalancedAnimation,
  Scene11CopyrightAndEthics,
  Scene12FileFormats,
} from './Scene09To12';
import {
  Scene13Evaluation,
  Scene14ConstructiveFeedback,
  Scene15BigMission,
  Scene16Quiz,
  Scene17Closing,
} from './Scene13To17';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'Sunum Dosyası Oluşturma',
  accentColor: '#0284c7',
  secondaryColor: '#0d9488',
  learningPoints: [
    'Sunumu planlamak, beş temel bölümünü ve tasarım ilkelerini uygulamak',
    'Görsel, geçiş, animasyon, telif hakkı ve dosya formatlarını doğru seçmek',
    'Hazırlanan sunumu ölçütlere göre değerlendirip yapıcı geri bildirim vermek',
  ],
  startPointTitle: '1. Adım: Bir Sunum Neden Başarısız Olur?',
  startPointHint: 'Önce sınıfta yaşanan karmaşık bir sunum örneğine yakından bakacağız.',
});

export const SUNUM_DOSYASI_OLUSTURMA_V1_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-neden-basarisiz': Scene01Problem,
  'scene-02-sunum-ve-dosya': Scene02PresentationVsFile,
  'scene-03-plan-yap': Scene03PlanFirst,
  'scene-04-bes-bolum': Scene04FiveSections,
  'scene-05-tema-ve-sablon': Scene05ThemeVsTemplate,
  'scene-06-renk-ve-metin': Scene06ContrastAndText,
  'scene-07-gorsel-yerlestir': Scene07MediaAndAlign,
  'scene-08-en-boy-orani': Scene08AspectRatio,
  'scene-09-gecis-ve-animasyon': Scene09TransitionVsAnimation,
  'scene-10-fazla-animasyon': Scene10BalancedAnimation,
  'scene-11-telif-ve-etik': Scene11CopyrightAndEthics,
  'scene-12-dosya-formatlari': Scene12FileFormats,
  'scene-13-degerlendirme': Scene13Evaluation,
  'scene-14-yapici-geri-bildirim': Scene14ConstructiveFeedback,
  'scene-15-buyuk-gorev': Scene15BigMission,
  'scene-16-kontrol-sorulari': Scene16Quiz,
  'scene-17-kapanis': Scene17Closing,
};
