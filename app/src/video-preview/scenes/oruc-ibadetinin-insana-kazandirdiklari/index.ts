import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  OrucScene01Acilis,
  OrucScene02ToplumsalDayanisma,
  OrucScene03IftarFitreSadaka,
  OrucScene04Empati,
  OrucScene05DusunDayanisma,
} from './Scene01To05';
import {
  OrucScene06IradeyiEgitmek,
  OrucScene07SabirVeErteleme,
  OrucScene08Karsilastirma,
  OrucScene09SukurVeNimet,
  OrucScene10BedenSagligi,
} from './Scene06To10';
import {
  OrucScene11SihhatHadisi,
  OrucScene12ManeviArinma,
  OrucScene13BuyukOzet,
  OrucScene14Kapanis,
} from './Scene11To14';

export const ORUC_IBADETI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-acilis-bir-gunluk-aclik': OrucScene01Acilis,
  'scene-02-toplumsal-dayanisma': OrucScene02ToplumsalDayanisma,
  'scene-03-iftar-fitre-sadaka': OrucScene03IftarFitreSadaka,
  'scene-04-empati-ac-olani-anlamak': OrucScene04Empati,
  'scene-05-dusun-gunluk-hayatta-dayanisma': OrucScene05DusunDayanisma,
  'scene-06-ahlaki-gelisim-ve-irade': OrucScene06IradeyiEgitmek,
  'scene-07-sabir-ve-istekleri-ertelemek': OrucScene07SabirVeErteleme,
  'scene-08-karsilastir-aninda-istek-kontrollu-bekleyis': OrucScene08Karsilastirma,
  'scene-09-sukretmek-nimetlerin-degeri': OrucScene09SukurVeNimet,
  'scene-10-beden-sagligi-ve-oruc': OrucScene10BedenSagligi,
  'scene-11-sihhat-hadisi': OrucScene11SihhatHadisi,
  'scene-12-manevi-arinma': OrucScene12ManeviArinma,
  'scene-13-buyuk-ozet-7-kazanim': OrucScene13BuyukOzet,
  'scene-14-kapanis-gunluk-hayat': OrucScene14Kapanis,
};
