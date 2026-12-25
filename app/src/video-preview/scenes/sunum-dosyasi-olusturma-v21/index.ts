import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  S01OkunmayanSlaytScene,
  S02SunumVeDosyasiScene,
  S03HedefKitleScene,
  S04TaslakVeBolumlerScene,
  S05TemaSablonScene,
  S06KontrastScene,
} from './Scenes01To06';
import {
  S07MetinPuntoScene,
  S08YaziTipiDenetimScene,
  S09MedyaEklemeScene,
  S10EnBoyOraniScene,
  S11SekilTabloScene,
  S12GecisAnimasyonScene,
} from './Scenes07To12';
import {
  S13OlculuEfektScene,
  S14TelifLisansScene,
  S15KaynakcaScene,
  S16FormatSorusuScene,
  S17AdVeYedekScene,
  S18DegerlendirScene,
} from './Scenes13To18';
import {
  S19GeriBildirimScene,
  S20OzetScene,
  S21Kontrol1Scene,
  S22Kontrol2Scene,
  S23KapanisScene,
} from './Scenes19To23';

export const SUNUM_DOSYASI_OLUSTURMA_V21_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  's01-okunmayan-slayt': S01OkunmayanSlaytScene,
  's02-sunum-ve-dosyasi': S02SunumVeDosyasiScene,
  's03-hedef-kitle': S03HedefKitleScene,
  's04-taslak-ve-bolumler': S04TaslakVeBolumlerScene,
  's05-tema-sablon': S05TemaSablonScene,
  's06-kontrast': S06KontrastScene,
  's07-metin-punto': S07MetinPuntoScene,
  's08-yazi-tipi-denetim': S08YaziTipiDenetimScene,
  's09-medya-ekleme': S09MedyaEklemeScene,
  's10-en-boy-orani': S10EnBoyOraniScene,
  's11-sekil-tablo': S11SekilTabloScene,
  's12-gecis-animasyon': S12GecisAnimasyonScene,
  's13-olculu-efekt': S13OlculuEfektScene,
  's14-telif-lisans': S14TelifLisansScene,
  's15-kaynakca': S15KaynakcaScene,
  's16-format-sorusu': S16FormatSorusuScene,
  's17-ad-ve-yedek': S17AdVeYedekScene,
  's18-degerlendir': S18DegerlendirScene,
  's19-geri-bildirim': S19GeriBildirimScene,
  's20-ozet': S20OzetScene,
  's21-kontrol-1': S21Kontrol1Scene,
  's22-kontrol-2': S22Kontrol2Scene,
  's23-kapanis': S23KapanisScene,
};
