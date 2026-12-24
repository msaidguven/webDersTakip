import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01ZamaninIzleri,
  Scene02GecmistenKalanDegerler,
  Scene03UcFarkliTarihiVarlik,
  Scene04EserMiNesneMi,
  Scene05UnescoIleTanisalim,
} from './Scene01To05';
import {
  Scene06SomutVeSomutOlmayan,
  Scene07DunyaninOrtakMirasi,
  Scene08TurkiyeninMirasHaritasi,
  Scene09NemrutDagi,
  Scene10KapadokyaVePamukkale,
} from './Scene06To10';
import {
  Scene11KarainVeSafranbolu,
  Scene12CayKulturu,
  Scene13NedenKorumaliyiz,
  Scene14MirasiKimKoruyor,
  Scene15GeleneklerNasilYasatilir,
} from './Scene11To15';
import {
  Scene16TeknolojiyleGecmisiKorumak,
  Scene17SenDeMirasinKoruyucususun,
  Scene18OgrendiklerimiziPaylasalim,
  Scene19BuyukTekrar,
  Scene20KendiniDene,
} from './Scene16To20';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Sosyal Bilgiler',
  unitLabel: 'Ortak Mirasımız',
  topicTitle: 'Ortak Miras Ögeleri',
  accentColor: '#1e3a5f',
  secondaryColor: '#d97706',
  learningPoints: [
    'Tarihî mekân, eser ve nesne arasındaki farkları kavramak',
    'Somut ve somut olmayan mirası dünya ve Türkiye örnekleriyle tanımak',
    'Ortak mirası koruma yollarını ve kendi sorumluluğunu keşfetmek',
  ],
  startPointTitle: 'Zamanın İzinde – Ortak Mirasın Peşinde',
  startPointHint: 'Önce bir saray, bir halı ve bir geleneğin ortak noktasını keşfedeceğiz.',
});

export const ORTAK_MIRAS_OGELERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-zamanin-izleri': Scene01ZamaninIzleri,
  'scene-02-gecmisten-kalan-degerler': Scene02GecmistenKalanDegerler,
  'scene-03-uc-farkli-tarihi-varlik': Scene03UcFarkliTarihiVarlik,
  'scene-04-eser-mi-nesne-mi': Scene04EserMiNesneMi,
  'scene-05-unesco-ile-tanisalim': Scene05UnescoIleTanisalim,
  'scene-06-somut-ve-somut-olmayan': Scene06SomutVeSomutOlmayan,
  'scene-07-dunyanin-ortak-mirasi': Scene07DunyaninOrtakMirasi,
  'scene-08-turkiyenin-miras-haritasi': Scene08TurkiyeninMirasHaritasi,
  'scene-09-nemrut-dagi': Scene09NemrutDagi,
  'scene-10-kapadokya-ve-pamukkale': Scene10KapadokyaVePamukkale,
  'scene-11-karain-ve-safranbolu': Scene11KarainVeSafranbolu,
  'scene-12-cay-kulturu': Scene12CayKulturu,
  'scene-13-neden-korumaliyiz': Scene13NedenKorumaliyiz,
  'scene-14-mirasi-kim-koruyor': Scene14MirasiKimKoruyor,
  'scene-15-gelenekler-nasil-yasatilir': Scene15GeleneklerNasilYasatilir,
  'scene-16-teknolojiyle-gecmisi-korumak': Scene16TeknolojiyleGecmisiKorumak,
  'scene-17-sen-de-mirasin-koruyucususun': Scene17SenDeMirasinKoruyucususun,
  'scene-18-ogrendiklerimizi-paylasalim': Scene18OgrendiklerimiziPaylasalim,
  'scene-19-buyuk-tekrar': Scene19BuyukTekrar,
  'scene-20-kendini-dene': Scene20KendiniDene,
};
