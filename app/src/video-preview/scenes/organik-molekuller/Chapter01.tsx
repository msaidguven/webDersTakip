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

/** SAHNE 1 — Hücrenin İçindeki Yaşam */
export function Scene001OrganicIntroCell(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Bir hücreyi canlı tutan şey', 0.08);
  const c1 = hasReachedCue(props, 'milyonlarca molekül', 0.26);
  const c2 = hasReachedCue(props, 'yapı kazandırır', 0.44);
  const c3 = hasReachedCue(props, 'yaşam faaliyetlerini yönetir', 0.62);
  const remSec = cueRemainingSec(props, 'yönetir', 0.82);
  const mainProg = cueProgress(props, 'Bir hücreyi canlı tutan şey', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Hücrenin İçindeki Yaşam" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 1/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <CellInteriorVisual progress={props.progress} showMolecules={c1} showStructures={c2} speedBoost={c3} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Hücre" detail="Hücreye yakınlaşma." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yaşamın moleküler temeli" detail="Moleküllerin görünmesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Hücresel yapıların belirginleşmesi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Hücre içi hareketin hızlanması."  visible={c3} active={c3} />
          <BioThinkTimer remainingSec={remSec} visible={!props.thumbnail && remSec > 0 && remSec <= 3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 2 — Altı Temel Molekül */
export function Scene002OrganicSixGroups(props: PreviewSceneProps) {
  const stage = cueStage(props, [{ phrase: 'karbohidratlar', fallbackProgress: 0.04 }, { phrase: 'lipitler', fallbackProgress: 0.18 }, { phrase: 'proteinler', fallbackProgress: 0.32 }, { phrase: 'enzimler', fallbackProgress: 0.46 }, { phrase: 'nükleik asitler', fallbackProgress: 0.60 }, { phrase: 'vitaminlerdir', fallbackProgress: 0.74 }]);
  return (
    <BioStage title="Altı Temel Molekül" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 2/120" thumbnail={props.thumbnail}>
      <SixGroupsVisual stage={stage.stage} />
    </BioStage>
  );
}

/** SAHNE 3 — Karbon Temelli Yapı */
export function Scene003OrganicAtomStructure(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'karbon atomu', 0.08);
  const c1 = hasReachedCue(props, 'hidrojen', 0.2);
  const c2 = hasReachedCue(props, 'oksijen', 0.32);
  const c3 = hasReachedCue(props, 'azot', 0.44);
  const c4 = hasReachedCue(props, 'kükürt', 0.56);
  const c5 = hasReachedCue(props, 'molekülleri oluşturur', 0.68);
  const mainProg = cueProgress(props, 'karbon atomu', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Karbon Temelli Yapı" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 3/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <AtomBondingDiagram progress={props.progress} atoms={[
        { symbol: 'H', name: 'Hidrojen', color: '#0284C7', visible: c1 },
        { symbol: 'O', name: 'Oksijen', color: '#E11D48', visible: c2 },
        { symbol: 'N', name: 'Azot', color: '#2563EB', visible: c3 },
        { symbol: 'S', name: 'Kükürt', color: '#D97706', visible: c4 },
      ]} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="C" detail="Karbon modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="H" detail="Hidrojen atomu." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="O" detail="Oksijen atomu." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="N" detail="Azot atomu." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 4 — Monomer */
export function Scene004OrganicMonomer(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Monomer', 0.08);
  const c1 = hasReachedCue(props, 'küçük yapı birimidir', 0.26);
  const c2 = hasReachedCue(props, 'zincirin halkaları gibi', 0.44);
  const c3 = hasReachedCue(props, 'birbirine bağlanmasıyla', 0.62);
  const mainProg = cueProgress(props, 'Monomer', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Monomer" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 4/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="monomer" bondProgress={mainProg} waterVisible={c2} unitLabel="Monomer" bondLabel="Yapı Birimi" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Monomer" detail="Tek yapı biriminin vurgulanması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Küçük yapı birimi" detail="Molekülün yakınlaştırılması." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Halkaya benzer bağlantı modeli."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Birleşme ön izlemesi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 5 — Polimer */
export function Scene005OrganicPolymer(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çok sayıda monomerin', 0.08);
  const c1 = hasReachedCue(props, 'kovalent bağlarla birleşmesiyle', 0.2);
  const c2 = hasReachedCue(props, 'polimer denir', 0.32);
  const c3 = hasReachedCue(props, 'polisakkaritleri', 0.44);
  const c4 = hasReachedCue(props, 'proteinler', 0.56);
  const c5 = hasReachedCue(props, 'nükleik asitler', 0.68);
  const mainProg = cueProgress(props, 'çok sayıda monomerin', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Polimer" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 5/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Monomer" bondLabel="Kovalent Bağ" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Monomer → Polimer" detail="Monomerler." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Bağların oluşması."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Uzun zincirin vurgulanması."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Karbohidrat zinciri."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 6 — Lipitlerin Farkı */
export function Scene006OrganicLipidException(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Her büyük organik molekül polimer değildir', 0.08);
  const c1 = hasReachedCue(props, 'Lipitler de büyük moleküller olabilir', 0.26);
  const c2 = hasReachedCue(props, 'tekrarlanan monomer birimlerinden oluşmaz', 0.44);
  const c3 = hasReachedCue(props, 'polimer olarak sınıflandırılmazlar', 0.62);
  const mainProg = cueProgress(props, 'Her büyük organik molekül polimer değildir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Lipitlerin Farkı" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 6/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="triglyceride" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Lipitler polimer değildir." detail="İki yapı karşılaştırması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Trigliserit."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Polimer zinciri ile yapısal fark."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Lipit modelinin ayrılması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 7 — Dehidrasyon Sentezi */
export function Scene007OrganicDehydration(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'İki küçük molekülün birleşerek', 0.08);
  const c1 = hasReachedCue(props, 'kovalent bağ kurulur', 0.22);
  const c2 = hasReachedCue(props, 'su açığa çıkar', 0.37);
  const c3 = hasReachedCue(props, 'dehidrasyon denir', 0.51);
  const c4 = hasReachedCue(props, 'enerji gerektirir', 0.66);
  const mainProg = cueProgress(props, 'İki küçük molekülün birleşerek', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Dehidrasyon Sentezi" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 7/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="dehydration" bondProgress={mainProg} waterVisible={c2} unitLabel="Monomer" bondLabel="Dehidrasyon" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Monomer + Monomer" detail="Monomerlerin yaklaşması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Polimer + H₂O" detail="Bağ oluşumu." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="H₂O molekülünün ayrılması."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Tepkimenin adlandırılması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 8 — Hidroliz */
export function Scene008OrganicHydrolysis(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'büyük molekülün parçalandığını', 0.08);
  const c1 = hasReachedCue(props, 'Su molekülü tepkimeye katılır', 0.22);
  const c2 = hasReachedCue(props, 'küçük birimlerine ayrılır', 0.37);
  const c3 = hasReachedCue(props, 'hidroliz denir', 0.51);
  const c4 = hasReachedCue(props, 'kimyasal sindirim', 0.66);
  const mainProg = cueProgress(props, 'büyük molekülün parçalandığını', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Hidroliz" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 8/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="hydrolysis" bondProgress={mainProg} waterVisible={c2} unitLabel="Monomer" bondLabel="Hidroliz" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Polimer + H₂O" detail="Polimer zincirinin ayrılması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Monomerler" detail="H₂O yaklaşması." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Monomerlerin ayrılması."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Hidroliz etiketi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 9 — Yapım ve Yıkım */
export function Scene009OrganicReactionsCompare(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'küçük moleküller birleşir', 0.08);
  const c1 = hasReachedCue(props, 'su açığa çıkar', 0.18);
  const c2 = hasReachedCue(props, 'büyük moleküller parçalanır', 0.29);
  const c3 = hasReachedCue(props, 'su kullanılarak', 0.39);
  const c4 = hasReachedCue(props, 'ATP harcanmaz', 0.49);
  const c5 = hasReachedCue(props, 'yapı kurulur', 0.59);
  const c6 = hasReachedCue(props, 'yapı çözülür', 0.7);
  const mainProg = cueProgress(props, 'küçük moleküller birleşir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Yapım ve Yıkım" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 9/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Dehidrasyon: Yapım" detail="Dehidrasyon." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Hidroliz: Yıkım" detail="Su ayrılması." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Hidroliz."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Su molekülünün bağa katılması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 10 — Sindirim ve Hidroliz */
export function Scene010OrganicDigestionHydrolysis(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'büyük besin molekülleri', 0.08);
  const c1 = hasReachedCue(props, 'su kullanılarak', 0.22);
  const c2 = hasReachedCue(props, 'küçük yapı birimlerine ayrılır', 0.37);
  const c3 = hasReachedCue(props, 'kimyasal sindirim', 0.51);
  const c4 = hasReachedCue(props, 'hidroliz sürecidir', 0.66);
  const mainProg = cueProgress(props, 'büyük besin molekülleri', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sindirim ve Hidroliz" eyebrow="9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ" rightTag="Sahne 10/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="hydrolysis" bondProgress={mainProg} waterVisible={c2} unitLabel="Monomer" bondLabel="Hidroliz" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Sindirim = Hidroliz" detail="Büyük molekül." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Su molekülü."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Parçalanma."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sindirim simülasyonu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
