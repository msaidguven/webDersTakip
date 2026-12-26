import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  IkdScene01GirisMerak,
  IkdScene02TalasSavasi,
  IkdScene03OrtakDegerler,
  IkdScene04Sehirlesme,
  IkdScene05IsimlerUnvanlar,
  IkdScene06KurgandanTurbeye,
  IkdScene07MedreseRibat,
} from './Scene01To07';
import {
  IkdScene08TurkIslamSanati,
  IkdScene09TurkIslamEserleri,
  IkdScene10IlkMuslumanDevletler,
  IkdScene11ResmiDil,
  IkdScene12AnadoluyaAkinlar,
  IkdScene13AniKalesi,
  IkdScene14Malazgirt,
} from './Scene08To14';
import {
  IkdScene15TuranTaktigi,
  IkdScene16Miryokefalon,
  IkdScene17Karsilastirma,
  IkdScene18IlkTurkBeylikleri,
  IkdScene19BeyliklerMimari,
  IkdScene20CakaBeyligi,
  IkdScene21HacliSeferleri,
} from './Scene15To21';
import {
  IkdScene22IzniktenKonyaya,
  IkdScene23HacliSonuclari,
  IkdScene24TurkiyeSelcukluKurulus,
  IkdScene25AlaeddinKeykubad,
  IkdScene26UluCamiIskan,
  IkdScene27Darussifa,
  IkdScene28Kervansaray,
} from './Scene22To28';
import {
  IkdScene29Sigortacilik,
  IkdScene30Kosedag,
  IkdScene31TarihselSentez,
  IkdScene32KontrolTarih,
  IkdScene33KontrolMimari,
  IkdScene34KontrolKavramlar,
  IkdScene35Kapanis,
} from './Scene29To35';

export const ISLAMIYETIN_KABULUYLE_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'islam-giris-merak': IkdScene01GirisMerak,
  'talas-savasi-751': IkdScene02TalasSavasi,
  'islamiyet-benimsenme': IkdScene03OrtakDegerler,
  'turklerde-sehirlesme': IkdScene04Sehirlesme,
  'isimler-ve-unvanlar': IkdScene05IsimlerUnvanlar,
  'kurgandan-turbeye': IkdScene06KurgandanTurbeye,
  'medrese-ve-ribat': IkdScene07MedreseRibat,
  'turk-islam-sanati': IkdScene08TurkIslamSanati,
  'turk-islam-eserleri': IkdScene09TurkIslamEserleri,
  'ilk-musluman-turk-devletleri': IkdScene10IlkMuslumanDevletler,
  'turk-islam-resmi-dil': IkdScene11ResmiDil,
  'anadoluya-ilk-akinlar': IkdScene12AnadoluyaAkinlar,
  'ani-kalesi-1064': IkdScene13AniKalesi,
  'malazgirt-savasi-1071': IkdScene14Malazgirt,
  'turan-taktigi': IkdScene15TuranTaktigi,
  'miryokefalon-1176': IkdScene16Miryokefalon,
  'malazgirt-miryokefalon-karsilastirma': IkdScene17Karsilastirma,
  'ilk-turk-beylikleri': IkdScene18IlkTurkBeylikleri,
  'beylikler-mimari-eserler': IkdScene19BeyliklerMimari,
  'caka-beyligi-denizcilik': IkdScene20CakaBeyligi,
  'hacli-seferleri': IkdScene21HacliSeferleri,
  'iznikten-konyaya': IkdScene22IzniktenKonyaya,
  'hacli-seferleri-sonuclari': IkdScene23HacliSonuclari,
  'turkiye-selcuklu-kurulus': IkdScene24TurkiyeSelcukluKurulus,
  'alaeddin-keykubad': IkdScene25AlaeddinKeykubad,
  'ulu-cami-iskan': IkdScene26UluCamiIskan,
  'darussifa-saglik': IkdScene27Darussifa,
  'kervansaray-ticaret': IkdScene28Kervansaray,
  'selcuklu-ticaret-sigortasi': IkdScene29Sigortacilik,
  'kosedag-savasi-1243': IkdScene30Kosedag,
  'genel-tarihsel-sentez': IkdScene31TarihselSentez,
  'kontrol-tarih-sorusu': IkdScene32KontrolTarih,
  'kontrol-mimari-eserler': IkdScene33KontrolMimari,
  'kontrol-kavramlar': IkdScene34KontrolKavramlar,
  'kapanis-etkinligi': IkdScene35Kapanis,
};
