import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  HkScene01Acilis,
  HkScene02Hazirlik,
  HkScene03HelallikUgurlama,
  HkScene04HaciKapisi,
  HkScene05ZemzemHurma,
} from './Scene01To05';
import {
  HkScene06ToplumsalKazanimlar,
  HkScene07TesrikZaman,
  HkScene08TesrikAnlam,
  HkScene09BayramSabahi,
  HkScene10ArifeCicegi,
} from './Scene06To10';
import {
  HkScene11PaylasmaYardimlasma,
  HkScene12AkikaKurbani,
  HkScene13AdakKurbani,
  HkScene14SukurKurbani,
  HkScene15KurbanKarsilastirma,
} from './Scene11To15';
import {
  HkScene16SosyalHayattaKurban,
  HkScene17SosyalMerasimAnlami,
  HkScene18EtPaylasimDikkat,
  HkScene19GenelOzet,
  HkScene20KontrolKapanis,
} from './Scene16To20';

export const HAC_KURBAN_KULTUR_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'hac-kultur-acilis': HkScene01Acilis,
  'hac-yolculugu-hazirlik': HkScene02Hazirlik,
  'hac-helallik-ugurlama': HkScene03HelallikUgurlama,
  'haci-kapisi-gelenegi': HkScene04HaciKapisi,
  'hac-donus-ikram': HkScene05ZemzemHurma,
  'hac-toplumsal-kazanımlar': HkScene06ToplumsalKazanimlar,
  'tesrik-tekbiri-zaman': HkScene07TesrikZaman,
  'tesrik-tekbiri-anlam': HkScene08TesrikAnlam,
  'bayram-namazi-bayramlasma': HkScene09BayramSabahi,
  'arife-cicegi': HkScene10ArifeCicegi,
  'bayram-paylasma-yardimlasma': HkScene11PaylasmaYardimlasma,
  'akika-kurbani': HkScene12AkikaKurbani,
  'adak-kurbani': HkScene13AdakKurbani,
  'sukur-kurbani': HkScene14SukurKurbani,
  'kurban-turleri-karsilastirma': HkScene15KurbanKarsilastirma,
  'sosyal-hayatta-kurban': HkScene16SosyalHayattaKurban,
  'sosyal-merasim-anlami': HkScene17SosyalMerasimAnlami,
  'kurban-et-paylasim-dikkat': HkScene18EtPaylasimDikkat,
  'genel-konu-ozeti': HkScene19GenelOzet,
  'cozumlu-kontrol-etkinligi': HkScene20KontrolKapanis,
};
