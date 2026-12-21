import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01Intro,
  Scene02Signing,
  Scene03Article7,
  Scene04Articles5And12,
} from './Scene01To04';
import {
  Scene05Article24,
  Scene06FirstOccupations,
  Scene07ParisConference,
  Scene08IzmirHasanTahsin,
} from './Scene05To08';
import {
  Scene09BristolReport,
  Scene10IstanbulGov,
  Scene11MustafaKemal,
  Scene12PeoplesAttitude,
} from './Scene09To12';
import {
  Scene13KuvayiMilliye,
  Scene14Comparison,
  Scene15Reflection,
  Scene16Summary,
} from './Scene13To16';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '8. Sınıf',
  subjectLabel: 'T.C. İnkılap Tarihi ve Atatürkçülük',
  unitLabel: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
  topicTitle: 'Mondros Ateşkes Antlaşması ve İşgaller',
  accentColor: '#1e3a5f',
  secondaryColor: '#d97706',
  learningPoints: [
    'Antlaşmanın 7., 24. ve diğer ağır maddelerini analiz etmek',
    'Musul, İstanbul ve İzmir işgallerinin sürecini kavramak',
    'Osmanlı yönetimi, Mustafa Kemal ve halkın tutumunu karşılaştırmak',
  ],
  startPointTitle: '1. Adım: Bir Antlaşma, Bir Milletin Geleceği',
  startPointHint: 'Önce 30 Ekim 1918’in neden tarihî bir dönüm noktası olduğuyla başlayacağız.',
});

export const MONDROS_ATESKES_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-giris': Scene01Intro,
  'scene-02-mondros-imzalanmasi': Scene02Signing,
  'scene-03-mondros-7-madde': Scene03Article7,
  'scene-04-mondros-5-ve-12-maddeler': Scene04Articles5And12,
  'scene-05-mondros-24-madde': Scene05Article24,
  'scene-06-isgaller-musul-istanbul': Scene06FirstOccupations,
  'scene-07-paris-baris-konferansi': Scene07ParisConference,
  'scene-08-izmir-isgali-hasan-tahsin': Scene08IzmirHasanTahsin,
  'scene-09-amiral-bristol-raporu': Scene09BristolReport,
  'scene-10-istanbul-hukumeti-tutumu': Scene10IstanbulGov,
  'scene-11-mustafa-kemal-tutumu': Scene11MustafaKemal,
  'scene-12-halkin-tutumu': Scene12PeoplesAttitude,
  'scene-13-kuvayi-milliye': Scene13KuvayiMilliye,
  'scene-14-tutumlarin-karsilastirilmasi': Scene14Comparison,
  'scene-15-sen-olsan': Scene15Reflection,
  'scene-16-konu-ozeti-ve-kapanis': Scene16Summary,
};
