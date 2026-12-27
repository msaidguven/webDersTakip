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

/** SAHNE 86 — Nükleik Asitler */
export function Scene086NucleicIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'genetik bilginin depolanmasını', 0.08);
  const c1 = hasReachedCue(props, 'aktarılmasını sağlar', 0.26);
  const c2 = hasReachedCue(props, 'DNA ve RNA', 0.44);
  const c3 = hasReachedCue(props, 'hücresel faaliyetlerin yönetilmesinde', 0.62);
  const mainProg = cueProgress(props, 'genetik bilginin depolanmasını', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Nükleik Asitler" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 86/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="DNA" detail="DNA." visible={true} active={c0} />
          <InfoStepCard badge="02" title="RNA" detail="RNA." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="İki molekül."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Hücre."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 87 — Nükleotit */
export function Scene087NucleicNucleotide(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'nükleotittir', 0.08);
  const c1 = hasReachedCue(props, 'fosfat grubu', 0.22);
  const c2 = hasReachedCue(props, 'beş karbonlu bir şeker', 0.37);
  const c3 = hasReachedCue(props, 'azotlu organik bir baz', 0.51);
  const c4 = hasReachedCue(props, 'bir araya gelerek', 0.66);
  const mainProg = cueProgress(props, 'nükleotittir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Nükleotit" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 87/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Fosfat + Şeker + Baz" detail="Nükleotit." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Fosfat."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Pentoz."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Baz."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 88 — Azotlu Bazlar */
export function Scene088NucleicBases(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Adenin ve guanin', 0.08);
  const c1 = hasReachedCue(props, 'çift halkalı pürin', 0.26);
  const c2 = hasReachedCue(props, 'Sitozin, timin ve urasil', 0.44);
  const c3 = hasReachedCue(props, 'tek halkalı pirimidin', 0.62);
  const mainProg = cueProgress(props, 'Adenin ve guanin', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Azotlu Bazlar" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 88/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Pürin: A, G" detail="İki pürin." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Pirimidin: C, T, U" detail="İki halka." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Üç pirimidin."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Tek halka."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 89 — DNA */
export function Scene089NucleicDna(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çift iplikli sarmal', 0.08);
  const c1 = hasReachedCue(props, 'deoksiriboz şekeri', 0.22);
  const c2 = hasReachedCue(props, 'adenin, timin', 0.37);
  const c3 = hasReachedCue(props, 'guanin, sitozin', 0.51);
  const c4 = hasReachedCue(props, 'genetik bilgisini depolar', 0.66);
  const mainProg = cueProgress(props, 'çift iplikli sarmal', 0.05, 0.78, 3.0);
  return (
    <BioStage title="DNA" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 89/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="DNA" detail="DNA modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Çift sarmal" detail="Şeker." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="A, T, G, C" detail="Bazlar." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Bazlar."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 90 — DNA'da Baz Eşleşmesi */
export function Scene090NucleicDnaPairing(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'adenin timinle eşleşir', 0.08);
  const c1 = hasReachedCue(props, 'iki hidrojen bağı', 0.22);
  const c2 = hasReachedCue(props, 'Guanin ise sitozinle', 0.37);
  const c3 = hasReachedCue(props, 'üç hidrojen bağı', 0.51);
  const c4 = hasReachedCue(props, 'tamamlayıcılığını sağlar', 0.66);
  const mainProg = cueProgress(props, 'adenin timinle eşleşir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="DNA\'da Baz Eşleşmesi" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 90/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="A = T" detail="A-T." visible={true} active={c0} />
          <InfoStepCard badge="02" title="2 bağ" detail="İki bağ." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="G ≡ C" detail="G-C." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="3 bağ" detail="Üç bağ." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 91 — DNA'da Baz Dengesi */
export function Scene091NucleicDnaRatio(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'her adenin bir timinle', 0.08);
  const c1 = hasReachedCue(props, 'her guanin bir sitozinle', 0.22);
  const c2 = hasReachedCue(props, 'toplam adenin ve guanin', 0.37);
  const c3 = hasReachedCue(props, 'timin ve sitozin miktarına eşittir', 0.51);
  const c4 = hasReachedCue(props, 'A artı G', 0.66);
  const mainProg = cueProgress(props, 'her adenin bir timinle', 0.05, 0.78, 3.0);
  return (
    <BioStage title="DNA\'da Baz Dengesi" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 91/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="A + G = C + T" detail="A-T." visible={true} active={c0} />
          <InfoStepCard badge="02" title="G-C."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Pürin."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Pirimidin."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 92 — RNA */
export function Scene092NucleicRna(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'tek iplikli', 0.08);
  const c1 = hasReachedCue(props, 'riboz şekeri', 0.22);
  const c2 = hasReachedCue(props, 'urasil', 0.37);
  const c3 = hasReachedCue(props, 'protein sentezinde', 0.51);
  const c4 = hasReachedCue(props, 'genetik bilginin kullanılmasına', 0.66);
  const mainProg = cueProgress(props, 'tek iplikli', 0.05, 0.78, 3.0);
  return (
    <BioStage title="RNA" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 92/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="RNA" detail="Tek zincir." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Tek iplik" detail="Riboz." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="A, U, G, C" detail="U bazı." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Ribozom."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 93 — DNA ve RNA */
export function Scene093NucleicDnaRnaCompare(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'DNA çift iplikli', 0.08);
  const c1 = hasReachedCue(props, 'deoksiriboz', 0.2);
  const c2 = hasReachedCue(props, 'tek ipliklidir', 0.32);
  const c3 = hasReachedCue(props, 'riboz', 0.44);
  const c4 = hasReachedCue(props, 'timin', 0.56);
  const c5 = hasReachedCue(props, 'urasil', 0.68);
  const mainProg = cueProgress(props, 'DNA çift iplikli', 0.05, 0.78, 3.0);
  return (
    <BioStage title="DNA ve RNA" eyebrow="9. Sınıf · Biyoloji · NÜKLEİK ASİTLER" rightTag="Sahne 93/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <NucleicAcidVisual variant="nucleotide" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="DNA: Deoksiriboz / T" detail="DNA." visible={true} active={c0} />
          <InfoStepCard badge="02" title="RNA: Riboz / U" detail="Şeker." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="RNA."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Şeker."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
