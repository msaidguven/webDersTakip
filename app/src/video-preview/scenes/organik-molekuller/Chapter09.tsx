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

/** SAHNE 115 — Deney Tasarlayalım */
export function Scene115FoodExperimentDesign(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'hangi molekülü aradığımıza', 0.08);
  const c1 = hasReachedCue(props, 'uygun ayıracı seçer', 0.26);
  const c2 = hasReachedCue(props, 'besin örneğini hazırlar', 0.44);
  const c3 = hasReachedCue(props, 'renk değişimini kaydederiz', 0.62);
  const mainProg = cueProgress(props, 'hangi molekülü aradığımıza', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Deney Tasarlayalım" eyebrow="9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR" rightTag="Sahne 115/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Ayıraç" targetName="Besin Örneği" startColor="#E0F2FE" endColor="#0D9488" endLabel="Renk Değişimi" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Hedef" detail="Hedef molekül." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Ayıraç" detail="Ayıraç seçimi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Deney" detail="Tüp." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Gözlem" detail="Sonuç kaydı." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 116 — Sonuçları Doğrulama */
export function Scene116FoodResultValidation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'renk değişimine', 0.08);
  const c1 = hasReachedCue(props, 'doğru seçildiğinden', 0.26);
  const c2 = hasReachedCue(props, 'deney koşullarının', 0.44);
  const c3 = hasReachedCue(props, 'güvenilir biçimde kaydedildiğinden', 0.62);
  const mainProg = cueProgress(props, 'renk değişimine', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sonuçları Doğrulama" eyebrow="9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR" rightTag="Sahne 116/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Ayıraç" targetName="Besin Örneği" startColor="#E0F2FE" endColor="#0D9488" endLabel="Renk Değişimi" reactionProgress={mainProg}   />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Gözlem" detail="Renk." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kontrol" detail="Ayıraç." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Doğrulama" detail="Deney düzeneği." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Kayıt."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 117 — Enzim Deneyi */
export function Scene117EnzymeExperimentDesign(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'araştırma sorumuzu', 0.08);
  const c1 = hasReachedCue(props, 'katalaz aktivitesine etkisini', 0.26);
  const c2 = hasReachedCue(props, 'aynı tutup', 0.44);
  const c3 = hasReachedCue(props, 'sıcaklığı değiştirebiliriz', 0.62);
  const mainProg = cueProgress(props, 'araştırma sorumuzu', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Enzim Deneyi" eyebrow="9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR" rightTag="Sahne 117/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="temperature" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Kontrollü deney" detail="Soru." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Değişken: Sıcaklık" detail="Katalaz." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Eşit miktarlar."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sıcaklık ayarı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 118 — Aktiviteyi Ölçelim */
export function Scene118EnzymeExperimentMeasurement(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'oksijen miktarı', 0.08);
  const c1 = hasReachedCue(props, 'kabarcık çıkış hızı', 0.26);
  const c2 = hasReachedCue(props, 'Deney sonuçlarını karşılaştırdığımızda', 0.44);
  const c3 = hasReachedCue(props, 'daha aktif çalıştığını', 0.62);
  const mainProg = cueProgress(props, 'oksijen miktarı', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Aktiviteyi Ölçelim" eyebrow="9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR" rightTag="Sahne 118/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="temperature" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Oksijen" detail="Gaz hacmi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Kabarcık hızı" detail="Kabarcıklar." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Aktivite" detail="Grafik." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="En yüksek aktivite."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
