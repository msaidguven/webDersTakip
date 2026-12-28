import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  GsScene01HucreninIcindekiSifre,
  GsScene02DortHarften64Sifreye,
  GsScene03KodonVeAntikodon,
  GsScene04SantralDogma,
  GsScene05Transkripsiyon,
} from './Scene01To05';
import {
  GsScene06MrnaIslenmesi,
  GsScene07TranslasyonBaslangic,
  GsScene08RibozomApeBolgeleri,
  GsScene09PeptitBagi,
  GsScene10DurdurmaKodonlari,
} from './Scene06To10';
import {
  GsScene11Polizom,
  GsScene12GenetikMuhendisligiBiyoteknoloji,
  GsScene13GelenekselModernBiyoteknoloji,
  GsScene14GenKlonlamasi,
  GsScene15Pcr,
} from './Scene11To15';
import {
  GsScene16JelElektroforez,
  GsScene17ModelOrganizmalarIgp,
  GsScene18TransgenikGenTerapisiKlonlama,
  GsScene19BiyoteknolojiInsanHayati,
  GsScene20OzetKontrolKapanis,
} from './Scene16To20';

export const GENETIK_SIFRE_VE_PROTEIN_SENTEZI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'gs-scene-01-hucrenin-icindeki-sifre': GsScene01HucreninIcindekiSifre,
  'gs-scene-02-dort-harften-64-sifreye': GsScene02DortHarften64Sifreye,
  'gs-scene-03-kodon-ve-antikodon': GsScene03KodonVeAntikodon,
  'gs-scene-04-santral-dogma': GsScene04SantralDogma,
  'gs-scene-05-transkripsiyon': GsScene05Transkripsiyon,
  'gs-scene-06-mrna-islenmesi': GsScene06MrnaIslenmesi,
  'gs-scene-07-translasyon-baslangic': GsScene07TranslasyonBaslangic,
  'gs-scene-08-ribozom-ape-bolgeleri': GsScene08RibozomApeBolgeleri,
  'gs-scene-09-peptit-bagi': GsScene09PeptitBagi,
  'gs-scene-10-durdurma-kodonlari': GsScene10DurdurmaKodonlari,
  'gs-scene-11-polizom': GsScene11Polizom,
  'gs-scene-12-genetik-muhendisligi-biyoteknoloji': GsScene12GenetikMuhendisligiBiyoteknoloji,
  'gs-scene-13-geleneksel-modern-biyoteknoloji': GsScene13GelenekselModernBiyoteknoloji,
  'gs-scene-14-gen-klonlamasi': GsScene14GenKlonlamasi,
  'gs-scene-15-pcr': GsScene15Pcr,
  'gs-scene-16-jel-elektroforez': GsScene16JelElektroforez,
  'gs-scene-17-model-organizmalar-igp': GsScene17ModelOrganizmalarIgp,
  'gs-scene-18-transgenik-gen-terapisi-klonlama': GsScene18TransgenikGenTerapisiKlonlama,
  'gs-scene-19-biyoteknoloji-insan-hayati': GsScene19BiyoteknolojiInsanHayati,
  'gs-scene-20-ozet-kontrol-kapanis': GsScene20OzetKontrolKapanis,
};
