import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  DhsScene01GizliMekanizma,
  DhsScene02UcTemelYapi,
  DhsScene03EklemlerDonmeNoktasi,
  DhsScene04KaslarKuvvetUretir,
  DhsScene05BiyolojikKaldirac,
  DhsScene06GunlukHareketler,
  DhsScene07SinirSistemiKomutu,
} from './Scene01To07';
import {
  DhsScene08SomatikSinirSistemi,
  DhsScene09KapiMekanizmasi,
  DhsScene10EsikSiddeti,
  DhsScene11YaHepYaHic,
  DhsScene12NoromuskulerKavsak,
  DhsScene13AsetilkolinUyarim,
  DhsScene14BotoksEtkisi,
} from './Scene08To14';
import {
  DhsScene15EgzersizSonrasiKaslar,
  DhsScene16KasMikroHasari,
  DhsScene17LaktatYanigisi,
  DhsScene18BilgileriBirlestirelim,
  DhsScene19KontrolSorusu1,
  DhsScene20KontrolSorusu2,
  DhsScene21KapanisRobotTasarimi,
} from './Scene15To21';

export const DESTEK_VE_HAREKET_SISTEMI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'dhs-scene-01-gizli-mekanizma': DhsScene01GizliMekanizma,
  'dhs-scene-02-uc-temel-yapi': DhsScene02UcTemelYapi,
  'dhs-scene-03-eklemler-donme-noktasi': DhsScene03EklemlerDonmeNoktasi,
  'dhs-scene-04-kaslar-kuvvet-uretir': DhsScene04KaslarKuvvetUretir,
  'dhs-scene-05-biyolojik-kaldirac': DhsScene05BiyolojikKaldirac,
  'dhs-scene-06-gunluk-hareketler': DhsScene06GunlukHareketler,
  'dhs-scene-07-sinir-sistemi-komutu': DhsScene07SinirSistemiKomutu,
  'dhs-scene-08-somatik-sinir-sistemi': DhsScene08SomatikSinirSistemi,
  'dhs-scene-09-kapi-mekanizmasi': DhsScene09KapiMekanizmasi,
  'dhs-scene-10-esik-siddeti': DhsScene10EsikSiddeti,
  'dhs-scene-11-ya-hep-ya-hic': DhsScene11YaHepYaHic,
  'dhs-scene-12-noromuskuler-kavsak': DhsScene12NoromuskulerKavsak,
  'dhs-scene-13-asetilkolin-uyarim': DhsScene13AsetilkolinUyarim,
  'dhs-scene-14-botoks-etkisi': DhsScene14BotoksEtkisi,
  'dhs-scene-15-egzersiz-sonrasi-kaslar': DhsScene15EgzersizSonrasiKaslar,
  'dhs-scene-16-kas-mikro-hasari': DhsScene16KasMikroHasari,
  'dhs-scene-17-laktat-yanilgisi': DhsScene17LaktatYanigisi,
  'dhs-scene-18-bilgileri-birlestirelim': DhsScene18BilgileriBirlestirelim,
  'dhs-scene-19-kontrol-sorusu-1': DhsScene19KontrolSorusu1,
  'dhs-scene-20-kontrol-sorusu-2': DhsScene20KontrolSorusu2,
  'dhs-scene-21-kapanis-robot-tasarimi': DhsScene21KapanisRobotTasarimi,
};
