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

/** SAHNE 94 — Vitaminler */
export function Scene094VitaminIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'düzenleyici görev', 0.08);
  const c1 = hasReachedCue(props, 'Enerji vermezler', 0.32);
  const c2 = hasReachedCue(props, 'koenzim olarak yardımcı olur', 0.56);
  const mainProg = cueProgress(props, 'düzenleyici görev', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Vitaminler" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 94/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Vitamin" detail="Hücresel reaksiyon." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Düzenleyici" detail="Enerji üretiminden ayrı gösterim." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Enerji vermez" detail="Enzim-vitamin etkileşimi." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 95 — Vitaminlerin Çözünürlüğü */
export function Scene095VitaminSolubility(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'A, D, E ve K', 0.08);
  const c1 = hasReachedCue(props, 'yağda çözünür', 0.22);
  const c2 = hasReachedCue(props, 'vücutta depolanabilir', 0.37);
  const c3 = hasReachedCue(props, 'B grubu ve C', 0.51);
  const c4 = hasReachedCue(props, 'idrarla dışarı atılır', 0.66);
  const mainProg = cueProgress(props, 'A, D, E ve K', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Vitaminlerin Çözünürlüğü" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 95/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Yağda: A, D, E, K" detail="Yağda çözünen grup." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Suda: B, C" detail="Yağ damlası." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Depolama."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Suda çözünen grup."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 96 — A Vitamini */
export function Scene096VitaminA(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'görme fonksiyonlarında', 0.08);
  const c1 = hasReachedCue(props, 'düşük ışık koşullarında', 0.32);
  const c2 = hasReachedCue(props, 'gece körlüğü', 0.56);
  const mainProg = cueProgress(props, 'görme fonksiyonlarında', 0.05, 0.78, 3.0);
  return (
    <BioStage title="A Vitamini" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 96/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="A vitamini" detail="Göz." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Görme" detail="Loş ortam." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Görme azalması."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 97 — D Vitamini */
export function Scene097VitaminD(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'kemik gelişimi', 0.08);
  const c1 = hasReachedCue(props, 'kalsiyum emilimine', 0.22);
  const c2 = hasReachedCue(props, 'güneş ışığının etkisiyle', 0.37);
  const c3 = hasReachedCue(props, 'sentezlenebilir', 0.51);
  const c4 = hasReachedCue(props, 'steroit yapılı', 0.66);
  const mainProg = cueProgress(props, 'kemik gelişimi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="D Vitamini" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 97/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="D vitamini" detail="Kemik modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kalsiyum emilimi" detail="Kalsiyum." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Güneş ışınları."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="D vitamini oluşumu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 98 — E ve K Vitaminleri */
export function Scene098VitaminEK(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'E vitamini', 0.08);
  const c1 = hasReachedCue(props, 'hücresel zarları koruyan', 0.26);
  const c2 = hasReachedCue(props, 'K vitamini', 0.44);
  const c3 = hasReachedCue(props, 'kanın pıhtılaşmasında', 0.62);
  const mainProg = cueProgress(props, 'E vitamini', 0.05, 0.78, 3.0);
  return (
    <BioStage title="E ve K Vitaminleri" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 98/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="E: Antioksidan" detail="E vitamini." visible={true} active={c0} />
          <InfoStepCard badge="02" title="K: Pıhtılaşma" detail="Zar." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="K vitamini."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Pıhtılaşma."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 99 — B ve C Vitaminleri */
export function Scene099VitaminBC(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'B grubu vitaminler', 0.08);
  const c1 = hasReachedCue(props, 'enerji metabolizmasında', 0.2);
  const c2 = hasReachedCue(props, 'C vitamini', 0.32);
  const c3 = hasReachedCue(props, 'bağışıklık sistemini', 0.44);
  const c4 = hasReachedCue(props, 'kolajen sentezinde', 0.56);
  const c5 = hasReachedCue(props, 'antioksidan', 0.68);
  const mainProg = cueProgress(props, 'B grubu vitaminler', 0.05, 0.78, 3.0);
  return (
    <BioStage title="B ve C Vitaminleri" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 99/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="B: Koenzim" detail="B vitamini." visible={true} active={c0} />
          <InfoStepCard badge="02" title="C: Bağışıklık / Kolajen" detail="Metabolik reaksiyon." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="C vitamini."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Bağışıklık hücresi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 100 — Vitaminlerde Depolanma */
export function Scene100VitaminStorage(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yağda çözünen vitaminlerin', 0.08);
  const c1 = hasReachedCue(props, 'vücutta depolanabilir', 0.22);
  const c2 = hasReachedCue(props, 'toksik etkilere', 0.37);
  const c3 = hasReachedCue(props, 'B ve C vitaminlerinin fazlası', 0.51);
  const c4 = hasReachedCue(props, 'idrarla atılır', 0.66);
  const mainProg = cueProgress(props, 'yağda çözünen vitaminlerin', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Vitaminlerde Depolanma" eyebrow="9. Sınıf · Biyoloji · VİTAMİNLER" rightTag="Sahne 100/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="ADEK: Depolanır" detail="A, D, E, K." visible={true} active={c0} />
          <InfoStepCard badge="02" title="B, C: Fazlası atılır" detail="Depo." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Birikim."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="B ve C."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
