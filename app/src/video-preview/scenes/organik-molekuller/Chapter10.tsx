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

/** SAHNE 119 — Yaşamın Molekülleri */
export function Scene119OrganicFinalSummary(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Karbohidratlar', 0.08);
  const c1 = hasReachedCue(props, 'Lipitler', 0.2);
  const c2 = hasReachedCue(props, 'Proteinler', 0.32);
  const c3 = hasReachedCue(props, 'Enzimler', 0.44);
  const c4 = hasReachedCue(props, 'Nükleik asitler', 0.56);
  const c5 = hasReachedCue(props, 'Vitaminler', 0.68);
  const mainProg = cueProgress(props, 'Karbohidratlar', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Yaşamın Molekülleri" eyebrow="9. Sınıf · Biyoloji · GENEL SENTEZ VE KAPANIŞ" rightTag="Sahne 119/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Enerji" detail="Glikoz." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Depo" detail="Trigliserit ve fosfolipit." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Yapı" detail="Protein modeli." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Kataliz" detail="Reaksiyon." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 120 — Enerji Kaynaklarının Kullanımı */
export function Scene120OrganicFinalStarvation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'neden önce karbohidratları', 0.08);
  const c1 = hasReachedCue(props, 'ardından lipitleri', 0.18);
  const c2 = hasReachedCue(props, 'en son proteinleri', 0.29);
  const c3 = hasReachedCue(props, 'hızlı kullanılabilen enerji kaynağıdır', 0.48);
  const c4 = hasReachedCue(props, 'uzun süreli enerji deposudur', 0.6);
  const c5 = hasReachedCue(props, 'yapı ve işlevlerde', 0.72);
  const c6 = hasReachedCue(props, 'bütünlüğünü tehlikeye atabilir', 0.84);
  const remSec = cueRemainingSec(props, 'eğilimindedir', 0.42);
  const mainProg = cueProgress(props, 'neden önce karbohidratları', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Enerji Kaynaklarının Kullanımı" eyebrow="9. Sınıf · Biyoloji · GENEL SENTEZ VE KAPANIŞ" rightTag="Sahne 120/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Karbohidrat" detail="Glikoz." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Lipit" detail="Trigliserit." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Protein" detail="Protein." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Enerji ve yapı dengesi" detail="Glikoz." visible={c3} active={c3} />
          <BioThinkTimer remainingSec={remSec} visible={!props.thumbnail && remSec > 0 && remSec <= 4} />
        </div>
      </div>
    </BioStage>
  );
}
