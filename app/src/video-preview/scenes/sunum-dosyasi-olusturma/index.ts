import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01BadPresentation,
  Scene02PresentationVsFile,
  Scene03AudienceAndPurpose,
  Scene04OutlineAndFiveSections,
  Scene05TemplateVsTheme,
} from './Scene01To05';
import {
  Scene06ColorContrast,
  Scene07TextBoxAndFonts,
  Scene08SpellCheck,
  Scene09Multimedia,
  Scene10AlignmentAndLayout,
} from './Scene06To10';
import {
  Scene11AspectRatio,
  Scene12TransitionVsAnimation,
  Scene13BalancedEffects,
  Scene14CopyrightAndEthics,
  Scene15BibliographySlide,
} from './Scene11To15';
import {
  Scene16FileFormats,
  Scene17SaveAndBackup,
  Scene18EvaluationChecklist,
  Scene19ConstructiveFeedback,
  Scene20InteractiveQuestion,
  Scene21FinalSummary,
} from './Scene16To21';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'SUNUM DOSYASI OLUŞTURMA',
  accentColor: '#0284c7',
  secondaryColor: '#0d9488',
  learningPoints: [
    'Çevremizi Koruyalım sunumunu sıfırdan planlayıp tasarlamak',
    'Görsel, oran, efekt, telif hakkı ve dosya formatlarını doğru seçmek',
    'Hazırlanan sunumu ölçütlere göre değerlendirip yapıcı geri bildirim vermek',
  ],
  startPointTitle: 'İlk Adım: Kötü Sunum Problemi',
  startPointHint: 'Önce karışık bir sunumda nelerin yanlış gittiğine birlikte bakalım.',
});

export const SUNUM_DOSYASI_OLUSTURMA_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-kotu-sunum-problemi': Scene01BadPresentation,
  'scene-02-sunum-ve-dosya': Scene02PresentationVsFile,
  'scene-03-amac-ve-hedef-kitle': Scene03AudienceAndPurpose,
  'scene-04-icerik-taslagi-bes-bolum': Scene04OutlineAndFiveSections,
  'scene-05-sablon-ve-tema': Scene05TemplateVsTheme,
  'scene-06-renk-kontrasti': Scene06ColorContrast,
  'scene-07-metin-kutusu-punto': Scene07TextBoxAndFonts,
  'scene-08-yazim-denetimi': Scene08SpellCheck,
  'scene-09-gorsel-coklu-ortam': Scene09Multimedia,
  'scene-10-hizalama-ve-duzen': Scene10AlignmentAndLayout,
  'scene-11-en-boy-orani': Scene11AspectRatio,
  'scene-12-gecis-ve-animasyon': Scene12TransitionVsAnimation,
  'scene-13-olculu-efekt': Scene13BalancedEffects,
  'scene-14-telif-hakki-etik': Scene14CopyrightAndEthics,
  'scene-15-kaynakca-slaydi': Scene15BibliographySlide,
  'scene-16-dosya-formatlari': Scene16FileFormats,
  'scene-17-kaydetme-ve-yedekleme': Scene17SaveAndBackup,
  'scene-18-sunumun-degerlendirilmesi': Scene18EvaluationChecklist,
  'scene-19-yapici-geri-bildirim': Scene19ConstructiveFeedback,
  'scene-20-etkilesimli-soru': Scene20InteractiveQuestion,
  'scene-21-genel-ozet': Scene21FinalSummary,
};
