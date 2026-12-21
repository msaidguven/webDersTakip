import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01LearnWithData,
  Scene02DataVsInput,
  Scene03LabelingVerification,
  Scene04InputTypes,
} from './Scene01To04';
import {
  Scene05DataQuality,
  Scene06QuantityAndPrompts,
  Scene07ResearchTools,
  Scene08SearchAndTable,
} from './Scene05To08';
import {
  Scene09OfficialVerification,
  Scene10InfoTypes,
  Scene11RecordingData,
  Scene12ChartsVisualization,
} from './Scene09To12';
import {
  Scene13FullProcess,
  Scene14QuickCheck,
  Scene15SummaryMap,
  Scene16Closing,
} from './Scene13To16';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâda Verinin Rolü',
  accentColor: '#0369a1',
  secondaryColor: '#38bdf8',
  learningPoints: [
    'Veri ve girdi farkını örneklerle ayırt etmek',
    'Metin, görsel, ses ve sensör girdilerini tanımak',
    'Güvenilir veriyi bulmak, doğrulamak ve kaydetmek',
  ],
  startPointTitle: '1. Adım: Yapay Zekâ Nasıl Öğrenir?',
  startPointHint: 'Önce günlük hayattan sesli asistan, kamera ve öneri örnekleriyle başlayacağız.',
});

export const YAPAY_ZEKADA_VERININ_ROLU_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-yapay-zeka-veriyle-ogrenir': Scene01LearnWithData,
  'scene-02-yapay-zeka-girdi-veri': Scene02DataVsInput,
  'scene-03-etiketleme-ve-veri-dogrulama': Scene03LabelingVerification,
  'scene-04-yapay-zeka-girdi-turleri': Scene04InputTypes,
  'scene-05-veri-kalitesi': Scene05DataQuality,
  'scene-06-veri-miktari-ve-komutlar': Scene06QuantityAndPrompts,
  'scene-07-bilgi-toplama-araclari': Scene07ResearchTools,
  'scene-08-arama-ve-veri-duzenleme': Scene08SearchAndTable,
  'scene-09-bilgi-dogrulama-resmi-kaynaklar': Scene09OfficialVerification,
  'scene-10-bilgi-turleri': Scene10InfoTypes,
  'scene-11-bilgiyi-kaydetme': Scene11RecordingData,
  'scene-12-verileri-grafiklerle-gorsellestirme': Scene12ChartsVisualization,
  'scene-13-veri-hazirlama-sureci': Scene13FullProcess,
  'scene-14-ogrenilenleri-degerlendirme': Scene14QuickCheck,
  'scene-15-konu-ozeti': Scene15SummaryMap,
  'scene-16-kapanis': Scene16Closing,
};
