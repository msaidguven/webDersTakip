import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01MerakKancasi,
  Scene02SunumVeDosya,
  Scene03PlanlamaVeHedefKitle,
  Scene04BesTemelBolum,
  Scene05SablonVeTema,
} from './Scene01To05';
import {
  Scene06KontrastVeTipografi,
  Scene07MetinKutusuVeYazim,
  Scene08CokluOrtamVeHizalama,
  Scene09EnBoyOrani,
  Scene10GecisVeAnimasyon,
} from './Scene06To10';
import {
  Scene11EfektleriOlculuKullan,
  Scene12TelifVeEtik,
  Scene13KaynakcaSlaydi,
  Scene14DosyaFormatlari,
  Scene15KaydetmeVeYedekleme,
} from './Scene11To15';
import {
  Scene16SunumuDegerlendir,
  Scene17YapiciGeriBildirim,
  Scene18SonKontrol1,
  Scene19SonKontrol2,
} from './Scene16To19';

export const SUNUM_DOSYASI_OLUSTURMA_V5_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  's5-01-merak-kancasi': Scene01MerakKancasi,
  's5-02-sunum-ve-dosya': Scene02SunumVeDosya,
  's5-03-planlama-ve-hedef-kitle': Scene03PlanlamaVeHedefKitle,
  's5-04-bes-temel-bolum': Scene04BesTemelBolum,
  's5-05-sablon-ve-tema': Scene05SablonVeTema,
  's5-06-kontrast-ve-tipografi': Scene06KontrastVeTipografi,
  's5-07-metin-kutusu-ve-yazim': Scene07MetinKutusuVeYazim,
  's5-08-coklu-ortam-ve-hizalama': Scene08CokluOrtamVeHizalama,
  's5-09-en-boy-orani': Scene09EnBoyOrani,
  's5-10-gecis-ve-animasyon': Scene10GecisVeAnimasyon,
  's5-11-efektleri-olculu-kullan': Scene11EfektleriOlculuKullan,
  's5-12-telif-ve-etik': Scene12TelifVeEtik,
  's5-13-kaynakca-slaydi': Scene13KaynakcaSlaydi,
  's5-14-dosya-formatlari': Scene14DosyaFormatlari,
  's5-15-kaydetme-ve-yedekleme': Scene15KaydetmeVeYedekleme,
  's5-16-sunumu-degerlendir': Scene16SunumuDegerlendir,
  's5-17-yapici-geri-bildirim': Scene17YapiciGeriBildirim,
  's5-18-son-kontrol-1': Scene18SonKontrol1,
  's5-19-son-kontrol-2': Scene19SonKontrol2,
};
