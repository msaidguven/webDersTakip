import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01DailyLifeProblem,
  Scene02TopicIntro,
  Scene03ServitudeAwareness,
  Scene04ProtectionFromWrong,
} from './Scene01To04';
import {
  Scene05RiverMetaphor,
  Scene06WuduAndCleanliness,
  Scene07TimeDiscipline,
  Scene08PatienceAndResilience,
} from './Scene05To08';
import {
  Scene09TransitionToSocial,
  Scene10UnityAndEquality,
  Scene11CooperationAndAid,
  Scene12MosqueEducation,
} from './Scene09To12';
import {
  Scene13DailyLifeReflection,
  Scene14ThinkingActivity,
  Scene15SummaryMindMap,
  Scene16QuizAndClosing,
} from './Scene13To16';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Namaz',
  topicTitle: 'Namazın İnsana Kazandırdıkları',
  accentColor: '#0F766E',
  secondaryColor: '#D97706',
  learningPoints: [
    'Namazın bireysel hayatımıza kazandırdığı değerleri keşfetmek',
    'Cemaatle namazın birlik, eşitlik ve dayanışma etkisini kavramak',
    'Öğrendiklerimizi günlük yaşam davranışlarımıza yansıtmak',
  ],
  startPointTitle: '1. Adım: Namaz hayatımıza neler kazandırır?',
  startPointHint: 'Günlük yaşamımızdaki temizlik ve zaman düzeni sorusuyla başlıyoruz.',
});

export const NAMAZIN_INSANA_KAZANDIRDIKLARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-gunluk-hayattan-sorun': Scene01DailyLifeProblem,
  'scene-02-konunun-tanitilmasi': Scene02TopicIntro,
  'scene-03-kulluk-bilinci': Scene03ServitudeAwareness,
  'scene-04-kotuluklerden-koruma': Scene04ProtectionFromWrong,
  'scene-05-manevi-arinma': Scene05RiverMetaphor,
  'scene-06-abdest-ve-temizlik': Scene06WuduAndCleanliness,
  'scene-07-zaman-disiplini': Scene07TimeDiscipline,
  'scene-08-sabir-ve-direnc': Scene08PatienceAndResilience,
  'scene-09-toplumsal-gecis': Scene09TransitionToSocial,
  'scene-10-birlik-ve-esitlik': Scene10UnityAndEquality,
  'scene-11-yardimlasma-ve-dayanisma': Scene11CooperationAndAid,
  'scene-12-camilerde-egitim': Scene12MosqueEducation,
  'scene-13-gunluk-hayatla-iliskilendirme': Scene13DailyLifeReflection,
  'scene-14-dusunme-etkinligi': Scene14ThinkingActivity,
  'scene-15-kisa-ozet': Scene15SummaryMindMap,
  'scene-16-kontrol-sorulari-ve-kapanis': Scene16QuizAndClosing,
};
