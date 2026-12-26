import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  S01CivilizationOpening,
  S02TurkistanGeography,
  S03AsianHuns,
  S04MeteHan,
  S05Gokturks,
  S06OrhunInscriptions,
  S07UyghursSettlement,
} from './Scenes01To07';
import {
  S08KutConcept,
  S09Kurultay,
  S10ToreLaw,
  S11DecimalMilitarySystem,
  S12ArmyNationTuran,
  S13Yargu,
} from './Scenes08To13';
import {
  S14OgushSocialStructure,
  S15Balbal,
  S16NomadicLife,
  S17Metalworking,
  S18UyghurMiniature,
  S19TribalNamesToday,
} from './Scenes14To19';
import {
  S20Suffa,
  S21Kuttab,
  S22MedinaCharter,
  S23PropheticMedicine,
  S24FourCaliphsInstitutions,
  S25QuranCompilation,
} from './Scenes20To25';
import {
  S26UmayyadCoinage,
  S27MawaliPolicy,
  S28AndalusiaCordoba,
  S29BaytAlHikma,
  S30IbnSinaMedicine,
  S31SamarraMosque,
  S32IslamicBookArts,
  S33QadiAlQudat,
} from './Scenes26To33';
import {
  S34CivilizationSummary,
  S35CheckTurkishStates,
  S36CheckStateSystem,
  S37CheckIslamicCivilization,
  S38FinalReflection,
} from './Scenes34To38';

export const TURKISTAN_VE_ISLAM_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  's01-civilization-opening': S01CivilizationOpening,
  's02-turkistan-geography': S02TurkistanGeography,
  's03-asian-huns': S03AsianHuns,
  's04-mete-han': S04MeteHan,
  's05-gokturks': S05Gokturks,
  's06-orhun-inscriptions': S06OrhunInscriptions,
  's07-uyghurs-settlement': S07UyghursSettlement,
  's08-kut-concept': S08KutConcept,
  's09-kurultay': S09Kurultay,
  's10-tore-law': S10ToreLaw,
  's11-decimal-military-system': S11DecimalMilitarySystem,
  's12-army-nation-turan': S12ArmyNationTuran,
  's13-yargu': S13Yargu,
  's14-ogush-social-structure': S14OgushSocialStructure,
  's15-balbal': S15Balbal,
  's16-nomadic-life': S16NomadicLife,
  's17-metalworking': S17Metalworking,
  's18-uyghur-miniature': S18UyghurMiniature,
  's19-tribal-names-today': S19TribalNamesToday,
  's20-suffa': S20Suffa,
  's21-kuttab': S21Kuttab,
  's22-medina-charter': S22MedinaCharter,
  's23-prophetic-medicine': S23PropheticMedicine,
  's24-four-caliphs-institutions': S24FourCaliphsInstitutions,
  's25-quran-compilation': S25QuranCompilation,
  's26-umayyad-coinage': S26UmayyadCoinage,
  's27-mawali-policy': S27MawaliPolicy,
  's28-andalusia-cordoba': S28AndalusiaCordoba,
  's29-bayt-al-hikma': S29BaytAlHikma,
  's30-ibn-sina-medicine': S30IbnSinaMedicine,
  's31-samarra-mosque': S31SamarraMosque,
  's32-islamic-book-arts': S32IslamicBookArts,
  's33-qadi-al-qudat': S33QadiAlQudat,
  's34-civilization-summary': S34CivilizationSummary,
  's35-check-turkish-states': S35CheckTurkishStates,
  's36-check-state-system': S36CheckStateSystem,
  's37-check-islamic-civilization': S37CheckIslamicCivilization,
  's38-final-reflection': S38FinalReflection,
};
