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

/** SAHNE 101 — Besinleri Nasıl Tanırız? */
export function Scene101FoodAnalysisIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'hangi organik moleküllerin', 0.08);
  const c1 = hasReachedCue(props, 'kimyasal ayıraçlardan', 0.32);
  const c2 = hasReachedCue(props, 'renk değişimi', 0.56);
  const mainProg = cueProgress(props, 'hangi organik moleküllerin', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Besinleri Nasıl Tanırız?" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 101/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Ayıraç" targetName="Besin Örneği" startColor="#E0F2FE" endColor="#0D9488" endLabel="Renk Değişimi" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Besin" detail="Besin özütü." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Ayıraç" detail="Ayıraç." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Renk değişimi" detail="Renk dönüşümü." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 102 — Lugol ve Nişasta */
export function Scene102FoodLugolStarch(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Lugol çözeltisi', 0.08);
  const c1 = hasReachedCue(props, 'nişasta bulunan örneğe', 0.26);
  const c2 = hasReachedCue(props, 'mavi-mor renk', 0.44);
  const c3 = hasReachedCue(props, 'nişasta bulunduğuna', 0.62);
  const mainProg = cueProgress(props, 'Lugol çözeltisi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Lugol ve Nişasta" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 102/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SpecimenPhotoCard imageFile="potato-amyloplasts.jpg" alt="Patates dokusunda Lugol ile boyanmış nişasta amiloplastları" captionLabel="Patates Dokusu · Nişasta Tanecikleri" badge="Lugol + Nişasta" zoomProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Lugol" detail="Lugol şişesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Nişasta: Mavi-mor" detail="Besin özütü." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Renk değişimi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Pozitif sonuç."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 103 — Glikojen ve Lugol */
export function Scene103FoodLugolGlycogen(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'glikojenle etkileştiğinde', 0.08);
  const c1 = hasReachedCue(props, 'kahverengi-kırmızı', 0.32);
  const c2 = hasReachedCue(props, 'hangi polisakkaritin', 0.56);
  const mainProg = cueProgress(props, 'glikojenle etkileştiğinde', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Glikojen ve Lugol" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 103/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SugarStructureVisual variant="polysaccharide-branch" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Glikojen" detail="Glikojen örneği." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kahverengi-kırmızı" detail="Renk dönüşümü." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Karşılaştırma."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 104 — Selüloz Ayıracı */
export function Scene104FoodCelluloseTest(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Selülozun belirlenmesinde', 0.08);
  const c1 = hasReachedCue(props, 'iyotlu çinko klorür', 0.32);
  const c2 = hasReachedCue(props, 'açık mavi veya yeşil', 0.56);
  const mainProg = cueProgress(props, 'Selülozun belirlenmesinde', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Selüloz Ayıracı" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 104/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SpecimenPhotoCard imageFile="plant-cell-wall.jpg" alt="Bitki hücre duvarı mikroskobik görünümü" captionLabel="Bitki Hücre Duvarı (Selüloz)" badge="Mikroskop · Selüloz" zoomProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Selüloz" detail="Selüloz." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Açık mavi-yeşil" detail="Reaktif." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Renk değişimi."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 105 — Benedict Testi */
export function Scene105FoodBenedictGlucose(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Benedict çözeltisi', 0.08);
  const c1 = hasReachedCue(props, 'glikoz ve fruktoz', 0.26);
  const c2 = hasReachedCue(props, 'Deney tüpü ısıtıldığında', 0.44);
  const c3 = hasReachedCue(props, 'kiremit kırmızısı', 0.62);
  const mainProg = cueProgress(props, 'Benedict çözeltisi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Benedict Testi" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 105/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Benedict" targetName="Glikoz" startColor="#38BDF8" endColor="#DC2626" endLabel="Kiremit Kırmızısı" reactionProgress={mainProg} needsHeat  />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Benedict" detail="Benedict." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Isıtma" detail="Şeker molekülleri." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kiremit kırmızısı" detail="Isıtma." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sonuç."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 106 — Fehling Çözeltisi */
export function Scene106FoodFehling(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Fehling çözeltisi', 0.08);
  const c1 = hasReachedCue(props, 'indirgen şekerlerin', 0.26);
  const c2 = hasReachedCue(props, 'ısıtma sonucunda', 0.44);
  const c3 = hasReachedCue(props, 'kiremit kırmızısı', 0.62);
  const mainProg = cueProgress(props, 'Fehling çözeltisi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Fehling Çözeltisi" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 106/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Fehling" targetName="İndirgen Şeker" startColor="#2563EB" endColor="#C2410C" endLabel="Kiremit Kırmızısı" reactionProgress={mainProg} needsHeat  />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Fehling" detail="Reaktif." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kiremit kırmızısı" detail="Glikoz." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Isıtma."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sonuç."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 107 — Barfoed Reaktifi */
export function Scene107FoodBarfoed(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Barfoed reaktifi', 0.08);
  const c1 = hasReachedCue(props, 'monosakkaritlerin', 0.32);
  const c2 = hasReachedCue(props, 'kırmızı renkli sonuç', 0.56);
  const mainProg = cueProgress(props, 'Barfoed reaktifi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Barfoed Reaktifi" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 107/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Barfoed" targetName="Monosakkarit" startColor="#38BDF8" endColor="#B91C1C" endLabel="Kırmızı Çökelek" reactionProgress={mainProg} needsHeat  />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Barfoed" detail="Reaktif." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Monosakkarit: Kırmızı" detail="Monosakkarit." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Sonuç."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 108 — Biüret ve Protein */
export function Scene108FoodBiuret(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Biüret reaktifi', 0.08);
  const c1 = hasReachedCue(props, 'peptit bağlarının', 0.26);
  const c2 = hasReachedCue(props, 'mor renk oluşur', 0.44);
  const c3 = hasReachedCue(props, 'protein bulunduğu', 0.62);
  const mainProg = cueProgress(props, 'Biüret reaktifi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Biüret ve Protein" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 108/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Biüret" targetName="Protein" startColor="#60A5FA" endColor="#7C3AED" endLabel="Menekşe / Mor" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Biüret" detail="Biüret." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Protein: Mor" detail="Protein zinciri." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Mor renk."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Pozitif sonuç."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 109 — Nitrik Asit */
export function Scene109FoodNitricAcid(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Nitrik asit', 0.08);
  const c1 = hasReachedCue(props, 'proteinlerle etkileştiğinde', 0.32);
  const c2 = hasReachedCue(props, 'sarı renk', 0.56);
  const mainProg = cueProgress(props, 'Nitrik asit', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Nitrik Asit" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 109/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Nitrik Asit" targetName="Protein" startColor="#F1F5F9" endColor="#FACC15" endLabel="Sarı Renk" reactionProgress={mainProg} needsHeat  />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Nitrik asit" detail="Reaktif." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Sarı" detail="Protein." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Renk dönüşümü."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 110 — Ninhidrin */
export function Scene110FoodNinhydrin(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Ninhidrin reaktifi', 0.08);
  const c1 = hasReachedCue(props, 'serbest amino asitlerin', 0.26);
  const c2 = hasReachedCue(props, 'mor renk oluşabilir', 0.44);
  const c3 = hasReachedCue(props, 'farklı renk sonuçları', 0.62);
  const mainProg = cueProgress(props, 'Ninhidrin reaktifi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Ninhidrin" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 110/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Ninhidrin" targetName="Amino Asit" startColor="#E2E8F0" endColor="#9333EA" endLabel="Mor-Mavi" reactionProgress={mainProg} needsHeat  />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Ninhidrin" detail="Ninhidrin." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Amino asit: Mor" detail="Amino asit." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Mor renk."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Renk varyasyonu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 111 — Protein Analizinde Diğer Ayıraçlar */
export function Scene111FoodProteinIndicators(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Coomassie mavisi G-250', 0.08);
  const c1 = hasReachedCue(props, 'proteinlerle etkileşerek', 0.26);
  const c2 = hasReachedCue(props, 'mavi renk', 0.44);
  const c3 = hasReachedCue(props, 'farklı analiz yöntemleri', 0.62);
  const mainProg = cueProgress(props, 'Coomassie mavisi G-250', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Protein Analizinde Diğer Ayıraçlar" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 111/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="folding" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Coomassie G-250" detail="Boya." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Mavi" detail="Protein." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Sonuç."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Laboratuvar."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 112 — Sudan III ve Sudan IV */
export function Scene112FoodSudan(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Sudan III', 0.08);
  const c1 = hasReachedCue(props, 'Sudan IV', 0.26);
  const c2 = hasReachedCue(props, 'yağlarla etkileşerek', 0.44);
  const c3 = hasReachedCue(props, 'kırmızı veya turuncu', 0.62);
  const mainProg = cueProgress(props, 'Sudan III', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sudan III ve Sudan IV" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 112/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Sudan III / IV" targetName="Lipit" startColor="#FEF3C7" endColor="#E11D48" endLabel="Kırmızı Yağ Tabakası" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Sudan III / IV" detail="Boya." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kırmızı-turuncu" detail="Boya." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Yağ damlası."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Renk değişimi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 113 — Osmik Asit */
export function Scene113FoodOsmicAcid(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Osmik asit', 0.08);
  const c1 = hasReachedCue(props, 'doymamış yağ asitleriyle', 0.32);
  const c2 = hasReachedCue(props, 'siyah veya koyu kahverengi', 0.56);
  const mainProg = cueProgress(props, 'Osmik asit', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Osmik Asit" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 113/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Osmik Asit" targetName="Doymamış Yağ" startColor="#F1F5F9" endColor="#1E293B" endLabel="Siyah Renk" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Osmik asit" detail="Reaktif." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Siyah / Koyu kahverengi" detail="Çift bağ modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Renk değişimi."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 114 — Ayıraçların Özeti */
export function Scene114FoodIndicatorsSummary(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Lugol nişastayı', 0.08);
  const c1 = hasReachedCue(props, 'Benedict ve Fehling', 0.22);
  const c2 = hasReachedCue(props, 'Biüret protein', 0.37);
  const c3 = hasReachedCue(props, 'Sudan boyaları', 0.51);
  const c4 = hasReachedCue(props, 'kendine özgü bir sonuç', 0.66);
  const mainProg = cueProgress(props, 'Lugol nişastayı', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Ayıraçların Özeti" eyebrow="9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR" rightTag="Sahne 114/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Ayıraç" targetName="Besin Örneği" startColor="#E0F2FE" endColor="#0D9488" endLabel="Renk Değişimi" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Lugol: Nişasta" detail="Mavi-mor." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Benedict: Şeker" detail="Kiremit kırmızısı." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Biüret: Protein" detail="Mor." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sudan: Lipit" detail="Kırmızı-turuncu." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
