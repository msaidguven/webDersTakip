import type React from 'react';
import type { CustomSlideProps, LoadedCustomSlidePreview } from '../../types';
import { yapayZekadaVerininRoluProject } from './project';
import Slide01Cover from './slides/Slide01Cover';
import Slide02Objectives from './slides/Slide02Objectives';
import Slide03AiSystems from './slides/Slide03AiSystems';
import Slide04DataVsInput from './slides/Slide04DataVsInput';
import Slide05LabelingVerification from './slides/Slide05LabelingVerification';
import Slide06InputTypes from './slides/Slide06InputTypes';
import Slide07InputExamples from './slides/Slide07InputExamples';
import Slide08Quality from './slides/Slide08Quality';
import Slide09DiversityAmount from './slides/Slide09DiversityAmount';
import Slide10Prompt from './slides/Slide10Prompt';
import Slide11Tools from './slides/Slide11Tools';
import Slide12Keywords from './slides/Slide12Keywords';
import Slide13OfficialVerification from './slides/Slide13OfficialVerification';
import Slide14InfoTypes from './slides/Slide14InfoTypes';
import Slide15StorageTable from './slides/Slide15StorageTable';
import Slide16Charts from './slides/Slide16Charts';
import Slide17Summary from './slides/Slide17Summary';
import Slide18Discussion from './slides/Slide18Discussion';

export const yapayZekadaVerininRoluSlides: Record<string, React.ComponentType<CustomSlideProps>> = {
  'slide-01-kapak': Slide01Cover,
  'slide-02-kazanimlar': Slide02Objectives,
  'slide-03-yapay-zeka': Slide03AiSystems,
  'slide-04-veri-girdi': Slide04DataVsInput,
  'slide-05-etiketleme-dogrulama': Slide05LabelingVerification,
  'slide-06-girdi-turleri': Slide06InputTypes,
  'slide-07-girdi-ornekleri': Slide07InputExamples,
  'slide-08-veri-kalitesi': Slide08Quality,
  'slide-09-cesitlilik-miktar': Slide09DiversityAmount,
  'slide-10-etkili-komut': Slide10Prompt,
  'slide-11-bilgi-araclari': Slide11Tools,
  'slide-12-anahtar-sozcuk': Slide12Keywords,
  'slide-13-resmi-dogrulama': Slide13OfficialVerification,
  'slide-14-bilgi-turleri': Slide14InfoTypes,
  'slide-15-kaydetme-tablo': Slide15StorageTable,
  'slide-16-grafikler': Slide16Charts,
  'slide-17-ozet': Slide17Summary,
  'slide-18-tartisma': Slide18Discussion,
};

export const yapayZekadaVerininRoluPreview: LoadedCustomSlidePreview = {
  project: yapayZekadaVerininRoluProject,
  slideComponents: yapayZekadaVerininRoluSlides,
};
