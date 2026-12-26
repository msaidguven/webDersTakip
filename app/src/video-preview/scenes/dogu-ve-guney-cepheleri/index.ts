import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  DgcScene01Acilis,
  DgcScene02DoguOrtayaCikisi,
  DgcScene03KazimKarabekir,
  DgcScene04DoguTaarruz,
  DgcScene05SarikamisKarsGumru,
  DgcScene06HarbordRaporu,
} from './Scene01To06';
import {
  DgcScene07GumruAntlasmasi,
  DgcScene08GumrununOnemi,
  DgcScene09GuneyOrtayaCikisi,
  DgcScene10KuvayiMilliye,
  DgcScene11MarasDirenisi,
  DgcScene12UrfaDirenisi,
} from './Scene07To12';
import {
  DgcScene13SahinBey,
  DgcScene14Antep11Ay,
  DgcScene15DirenisOnderleri,
  DgcScene16AnkaraAntlasmasi,
  DgcScene17SehirUnvanlari,
  DgcScene18Karsilastirma,
} from './Scene13To18';
import {
  DgcScene19OzetDogu,
  DgcScene20OzetGuney,
  DgcScene21Soru1,
  DgcScene22Soru2,
  DgcScene23Soru3,
  DgcScene24DusunYorumla,
} from './Scene19To24';

export const DOGU_VE_GUNEY_CEPHELERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-iki-cephe-iki-farkli-mucadele': DgcScene01Acilis,
  'scene-02-dogu-cephesinin-ortaya-cikisi': DgcScene02DoguOrtayaCikisi,
  'scene-03-kazim-karabekir-ve-15-kolordu': DgcScene03KazimKarabekir,
  'scene-04-dogu-cephesinde-taarruz': DgcScene04DoguTaarruz,
  'scene-05-sarikamis-kars-ve-gumru': DgcScene05SarikamisKarsGumru,
  'scene-06-general-harbord-raporu': DgcScene06HarbordRaporu,
  'scene-07-gumru-antlasmasi': DgcScene07GumruAntlasmasi,
  'scene-08-gumrunun-tarihi-onemi': DgcScene08GumrununOnemi,
  'scene-09-guney-cephesinin-ortaya-cikisi': DgcScene09GuneyOrtayaCikisi,
  'scene-10-kuvayi-milliye': DgcScene10KuvayiMilliye,
  'scene-11-maras-direnisi': DgcScene11MarasDirenisi,
  'scene-12-urfa-direnisi': DgcScene12UrfaDirenisi,
  'scene-13-antep-savunmasi-sahin-bey': DgcScene13SahinBey,
  'scene-14-antepin-11-aylik-direnisi': DgcScene14Antep11Ay,
  'scene-15-diger-direnis-onderleri': DgcScene15DirenisOnderleri,
  'scene-16-ankara-antlasmasi': DgcScene16AnkaraAntlasmasi,
  'scene-17-sehir-unvanlari': DgcScene17SehirUnvanlari,
  'scene-18-cephelerin-karsilastirilmasi': DgcScene18Karsilastirma,
  'scene-19-hizli-ozet-dogu-cephesi': DgcScene19OzetDogu,
  'scene-20-hizli-ozet-guney-cephesi': DgcScene20OzetGuney,
  'scene-21-kontrol-sorusu-1': DgcScene21Soru1,
  'scene-22-kontrol-sorusu-2': DgcScene22Soru2,
  'scene-23-kontrol-sorusu-3': DgcScene23Soru3,
  'scene-24-dusun-ve-yorumla': DgcScene24DusunYorumla,
};
