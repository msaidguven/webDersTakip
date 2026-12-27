'use client';

import React from 'react';
import { cueProgress, cueRemainingSec, cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AtomBondingDiagram,
  BIO_PALETTE,
  BioStage,
  BioThinkTimer,
  CellInteriorVisual,
  InfoStepCard,
  PolymerReactionDiagram,
  ReagentLabVisual,
  SixGroupsVisual,
  SpecimenPhotoCard,
  EnzymeCurveDiagram,
} from './BioMotionKit';
import {
  EnzymeMechanismVisual,
  LipidStructureVisual,
  NucleicAcidVisual,
  ProteinVisual,
  SugarStructureVisual,
} from './BioSpecializedVisuals';

/** SAHNE 11 — Karbohidratlar */
export function Scene011CarbohydrateIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'öncelikli enerji kaynaklarıdır', 0.08);
  const c1 = hasReachedCue(props, 'canlıların yapısına', 0.32);
  const c2 = hasReachedCue(props, 'yapısal destek', 0.56);
  const mainProg = cueProgress(props, 'öncelikli enerji kaynaklarıdır', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Karbohidratlar" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 11/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Enerji" detail="Glikozun enerji sürecine girmesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yapı" detail="Yapısal molekül örneği." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Hücre duvarı."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 12 — Karbohidratların Yapısı */
export function Scene012CarbohydrateElements(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'karbon', 0.08);
  const c1 = hasReachedCue(props, 'hidrojen', 0.26);
  const c2 = hasReachedCue(props, 'oksijen', 0.44);
  const c3 = hasReachedCue(props, 'azot da yer alabilir', 0.62);
  const mainProg = cueProgress(props, 'karbon', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Karbohidratların Yapısı" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 12/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <AtomBondingDiagram progress={props.progress} atoms={[
        { symbol: 'H', name: 'Hidrojen', color: '#0284C7', visible: c1 },
        { symbol: 'O', name: 'Oksijen', color: '#E11D48', visible: c2 },
        { symbol: 'N', name: 'Azot', color: '#2563EB', visible: c3 },
        
      ]} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="C" detail="C atomu." visible={true} active={c0} />
          <InfoStepCard badge="02" title="H" detail="H atomu." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="O" detail="O atomu." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="N" detail="N atomu." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 13 — Monosakkaritler */
export function Scene013CarbohydrateMonosaccharide(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'en küçük yapı birimleridir', 0.08);
  const c1 = hasReachedCue(props, 'Beş karbonlu', 0.32);
  const c2 = hasReachedCue(props, 'altı karbonlu', 0.56);
  const mainProg = cueProgress(props, 'en küçük yapı birimleridir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Monosakkaritler" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 13/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="pentose-compare" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Monosakkarit" detail="Tek şeker modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Pentoz: 5 C" detail="Pentoz." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Heksoz: 6 C" detail="Heksoz." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 14 — Riboz */
export function Scene014CarbohydrateRibose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'beş karbonlu bir şekerdir', 0.08);
  const c1 = hasReachedCue(props, 'RNA\'nın yapısında', 0.32);
  const c2 = hasReachedCue(props, 'ATP molekülünün yapısına', 0.56);
  const mainProg = cueProgress(props, 'beş karbonlu bir şekerdir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Riboz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 14/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="riboz" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Riboz" detail="Beş karbon vurgusu." visible={true} active={c0} />
          <InfoStepCard badge="02" title="RNA" detail="RNA modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="ATP" detail="ATP modeli." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 15 — Deoksiriboz */
export function Scene015CarbohydrateDeoxyribose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'bir oksijen atomu eksiktir', 0.08);
  const c1 = hasReachedCue(props, 'DNA\'nın yapısında', 0.32);
  const c2 = hasReachedCue(props, 'küçük kimyasal fark', 0.56);
  const mainProg = cueProgress(props, 'bir oksijen atomu eksiktir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Deoksiriboz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 15/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="deoksiriboz" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Riboz" detail="O atomunun eksik konumu." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Deoksiriboz" detail="DNA modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="1 O eksik" detail="Karşılaştırma." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 16 — Üç Önemli Heksoz */
export function Scene016CarbohydrateHexoses(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Glikoz', 0.08);
  const c1 = hasReachedCue(props, 'fruktoz', 0.22);
  const c2 = hasReachedCue(props, 'galaktoz', 0.37);
  const c3 = hasReachedCue(props, 'C6H12O6', 0.51);
  const c4 = hasReachedCue(props, 'dizilişleri farklıdır', 0.66);
  const mainProg = cueProgress(props, 'Glikoz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Üç Önemli Heksoz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 16/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="hexoses" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikoz" detail="İlk molekül." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Fruktoz" detail="İkinci molekül." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Galaktoz" detail="Üçüncü molekül." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="C₆H₁₂O₆" detail="Molekül formülü." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 17 — Glikoz */
export function Scene017CarbohydrateGlucose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'kan şekeri', 0.08);
  const c1 = hasReachedCue(props, 'üzüm şekeri', 0.32);
  const c2 = hasReachedCue(props, 'enerji elde etmek', 0.56);
  const mainProg = cueProgress(props, 'kan şekeri', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Glikoz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 17/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="hexoses" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikoz" detail="Kan dolaşımı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kan şekeri" detail="Üzüm fotoğrafı." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Üzüm şekeri" detail="Hücre içi enerji simülasyonu." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 18 — Fruktoz */
export function Scene018CarbohydrateFructose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'meyve şekeri', 0.08);
  const c1 = hasReachedCue(props, 'meyvelerde bulunur', 0.32);
  const c2 = hasReachedCue(props, 'molekül yapısı farklıdır', 0.56);
  const mainProg = cueProgress(props, 'meyve şekeri', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Fruktoz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 18/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="hexoses" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Fruktoz" detail="Meyve fotoğrafı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Meyve şekeri" detail="Meyvelerin yakınlaşması." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="İzomer karşılaştırması."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 19 — Galaktoz */
export function Scene019CarbohydrateGalactose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Galaktoz', 0.08);
  const c1 = hasReachedCue(props, 'glikozla birlikte', 0.26);
  const c2 = hasReachedCue(props, 'laktozun oluşumuna', 0.44);
  const c3 = hasReachedCue(props, 'süt ve süt ürünleri', 0.62);
  const mainProg = cueProgress(props, 'Galaktoz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Galaktoz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 19/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="hexoses" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Galaktoz" detail="Molekül." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Laktoz" detail="Glikoz modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Birleşme."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Süt fotoğrafı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 20 — Disakkaritler */
export function Scene020CarbohydrateDisaccharide(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'İki monosakkarit', 0.08);
  const c1 = hasReachedCue(props, 'glikozit bağıyla birleştiğinde', 0.26);
  const c2 = hasReachedCue(props, 'disakkarit oluşur', 0.44);
  const c3 = hasReachedCue(props, 'su açığa çıkar', 0.62);
  const mainProg = cueProgress(props, 'İki monosakkarit', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Disakkaritler" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 20/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="disaccharide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="2 Monosakkarit" detail="İki şeker." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Glikozit bağı" detail="Bağ oluşumu." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Disakkarit" detail="Yeni molekül." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="H₂O."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 21 — Maltoz */
export function Scene021CarbohydrateMaltose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'iki glikoz molekülünün', 0.08);
  const c1 = hasReachedCue(props, 'birleşmesiyle oluşur', 0.26);
  const c2 = hasReachedCue(props, 'Arpa şekeri', 0.44);
  const c3 = hasReachedCue(props, 'bir su molekülü', 0.62);
  const mainProg = cueProgress(props, 'iki glikoz molekülünün', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Maltoz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 21/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="disaccharide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikoz + Glikoz" detail="İki glikoz." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Maltoz" detail="Birleşme." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Arpa görseli."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Su."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 22 — Sükroz */
export function Scene022CarbohydrateSucrose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'glikoz ve fruktozun', 0.08);
  const c1 = hasReachedCue(props, 'birleşmesiyle oluşur', 0.32);
  const c2 = hasReachedCue(props, 'çay şekeri', 0.56);
  const mainProg = cueProgress(props, 'glikoz ve fruktozun', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sükroz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 22/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="disaccharide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikoz + Fruktoz" detail="İki molekül." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Sükroz" detail="Bağ oluşumu." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Şeker görseli."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 23 — Laktoz */
export function Scene023CarbohydrateLactose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'bir glikoz', 0.08);
  const c1 = hasReachedCue(props, 'bir galaktoz', 0.26);
  const c2 = hasReachedCue(props, 'birleşmesiyle oluşur', 0.44);
  const c3 = hasReachedCue(props, 'süt şekeri', 0.62);
  const mainProg = cueProgress(props, 'bir glikoz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Laktoz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 23/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="disaccharide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikoz + Galaktoz" detail="Glikoz." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Laktoz" detail="Galaktoz." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Laktoz."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Süt fotoğrafı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 24 — Disakkaritleri Tanıyalım */
export function Scene024CarbohydrateDisaccharideCompare(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Maltoz iki glikozdan oluşur', 0.08);
  const c1 = hasReachedCue(props, 'Sükroz glikoz ve fruktozdan oluşur', 0.26);
  const c2 = hasReachedCue(props, 'Laktoz ise glikoz ve galaktozun', 0.44);
  const c3 = hasReachedCue(props, 'glikozit bağı', 0.62);
  const mainProg = cueProgress(props, 'Maltoz iki glikozdan oluşur', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Disakkaritleri Tanıyalım" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 24/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="disaccharide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Maltoz: G + G" detail="Maltoz modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Sükroz: G + F" detail="Sükroz modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Laktoz: G + Gal" detail="Laktoz modeli." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Ortak bağ vurgusu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 25 — Polisakkaritler */
export function Scene025CarbohydratePolysaccharide(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çok sayıda glikoz molekülü', 0.08);
  const c1 = hasReachedCue(props, 'polisakkaritler oluşur', 0.26);
  const c2 = hasReachedCue(props, 'enerji depolayabilir', 0.44);
  const c3 = hasReachedCue(props, 'canlıların yapısına katılabilir', 0.62);
  const mainProg = cueProgress(props, 'çok sayıda glikoz molekülü', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Polisakkaritler" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 25/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="polysaccharide-branch" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Polisakkarit" detail="Glikozlar." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Depo" detail="Zincir." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Yapısal" detail="Depo yapısı." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Yapısal zincir."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 26 — Nişasta */
export function Scene026CarbohydrateStarch(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'bitkilerin glikozu depolamak', 0.08);
  const c1 = hasReachedCue(props, 'polisakkarittir', 0.26);
  const c2 = hasReachedCue(props, 'Patates ve tahıllar', 0.44);
  const c3 = hasReachedCue(props, 'nişasta depo yapılarında', 0.62);
  const mainProg = cueProgress(props, 'bitkilerin glikozu depolamak', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Nişasta" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 26/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Nişasta" detail="Glikoz zinciri." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Bitkisel depo" detail="Nişasta modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Gerçek besin fotoğrafları."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Amiloplast görüntüsü."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 27 — Glikojen */
export function Scene027CarbohydrateGlycogen(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'hayvanlarda ve mantarlarda', 0.08);
  const c1 = hasReachedCue(props, 'karaciğer ve kas hücrelerinde', 0.32);
  const c2 = hasReachedCue(props, 'glikoz elde etmek', 0.56);
  const mainProg = cueProgress(props, 'hayvanlarda ve mantarlarda', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Glikojen" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 27/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="polysaccharide-branch" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikojen" detail="Hayvan ve mantar hücreleri." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Karaciğer" detail="İki hücresel bölge." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kas" detail="Zincirin parçalanması." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 28 — Bitkisel ve Hayvansal Depo */
export function Scene028CarbohydrateStorageCompare(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Bitkiler glikozu nişasta olarak', 0.08);
  const c1 = hasReachedCue(props, 'Hayvanlar ve mantarlar ise glikojen', 0.32);
  const c2 = hasReachedCue(props, 'glikoz birimlerinden oluşur', 0.56);
  const mainProg = cueProgress(props, 'Bitkiler glikozu nişasta olarak', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Bitkisel ve Hayvansal Depo" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 28/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Bitki: Nişasta" detail="Nişasta." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Hayvan / Mantar: Glikojen" detail="Glikojen." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Ortak yapı."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 29 — Selüloz */
export function Scene029CarbohydrateCellulose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'bitki hücre duvarının', 0.08);
  const c1 = hasReachedCue(props, 'dayanıklılık kazandırır', 0.26);
  const c2 = hasReachedCue(props, 'selülozu parçalayamaz', 0.44);
  const c3 = hasReachedCue(props, 'bağırsak hareketlerinin', 0.62);
  const mainProg = cueProgress(props, 'bitki hücre duvarının', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Selüloz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 29/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Selüloz" detail="Hücre duvarı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Bitki hücre duvarı" detail="Liflerin sıkı düzeni." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Lif" detail="Sindirim enzimlerinin bağlanamaması." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Liflerin sindirim kanalında ilerlemesi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 30 — Sindirilemeyen Lif */
export function Scene030CarbohydrateCelluloseDigestion(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'selülozu glikoza parçalayamaz', 0.08);
  const c1 = hasReachedCue(props, 'lifli besinler', 0.26);
  const c2 = hasReachedCue(props, 'bağırsak içeriğinin ilerlemesine', 0.44);
  const c3 = hasReachedCue(props, 'kabızlığın önlenmesini', 0.62);
  const mainProg = cueProgress(props, 'selülozu glikoza parçalayamaz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sindirilemeyen Lif" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 30/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="polysaccharide-branch" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Sindirilemez" detail="Enzim etkisizliği." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Ancak lif sağlar" detail="Lifli besin fotoğrafı." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Hareket animasyonu."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Düzenli bağırsak hareketi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 31 — Otçullarda Selüloz */
export function Scene031CarbohydrateCelluloseHerbivores(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'otçul memeliler', 0.08);
  const c1 = hasReachedCue(props, 'mikroorganizmalar', 0.32);
  const c2 = hasReachedCue(props, 'selülozun parçalanmasına', 0.56);
  const mainProg = cueProgress(props, 'otçul memeliler', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Otçullarda Selüloz" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 31/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="polysaccharide-branch" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Otçullar" detail="Otçul memeli fotoğrafı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Mikroorganizmalar" detail="Mikroskobik canlılar." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Lif zincirinin çözülmesi."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 32 — Kitin */
export function Scene032CarbohydrateChitin(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'azot içeren', 0.08);
  const c1 = hasReachedCue(props, 'polisakkarittir', 0.26);
  const c2 = hasReachedCue(props, 'eklem bacaklıların dış iskeletinde', 0.44);
  const c3 = hasReachedCue(props, 'mantarların hücre duvarında', 0.62);
  const mainProg = cueProgress(props, 'azot içeren', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Kitin" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 32/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Kitin" detail="Azot atomu." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Azot içerir" detail="Kitin zinciri." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Yapısal" detail="Gerçek dış iskelet fotoğrafı." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Mantar hücre duvarı fotoğrafı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 33 — Kitin ve Cerrahi İplik */
export function Scene033CarbohydrateChitinApplication(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Kitin ve türevleri', 0.08);
  const c1 = hasReachedCue(props, 'biyoteknolojide', 0.26);
  const c2 = hasReachedCue(props, 'cerrahi ameliyat ipliklerinin', 0.44);
  const c3 = hasReachedCue(props, 'sağlık alanında', 0.62);
  const mainProg = cueProgress(props, 'Kitin ve türevleri', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Kitin ve Cerrahi İplik" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 33/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Kitin" detail="Molekül." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Biyomalzeme" detail="Biyomalzeme." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Gerçek iplik fotoğrafı."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Uygulama."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 34 — Karbohidratları Hatırlayalım */
export function Scene034CarbohydrateSummary(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Monosakkaritler', 0.08);
  const c1 = hasReachedCue(props, 'Disakkaritler', 0.32);
  const c2 = hasReachedCue(props, 'Polisakkaritler', 0.56);
  const mainProg = cueProgress(props, 'Monosakkaritler', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Karbohidratları Hatırlayalım" eyebrow="9. Sınıf · Biyoloji · KARBOHİDRATLAR" rightTag="Sahne 34/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="polysaccharide-branch" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Mono: 1" detail="Tek birim." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Di: 2" detail="İki birim." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Poli: Çok" detail="Uzun zincir." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}
