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

/** SAHNE 35 — Lipitler */
export function Scene035LipidIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'suda çözünmeyen', 0.08);
  const c1 = hasReachedCue(props, 'hidrofobik', 0.26);
  const c2 = hasReachedCue(props, 'enerji depolayabilir', 0.44);
  const c3 = hasReachedCue(props, 'hücre zarının yapısına', 0.62);
  const mainProg = cueProgress(props, 'suda çözünmeyen', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Lipitler" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 35/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="triglyceride" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Lipit" detail="Yağ damlası." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Hidrofobik" detail="Su ve yağ ayrımı." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Enerji deposu" detail="Yağ damlası deposu." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Zar modeli."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 36 — Lipitler ve Polimer Yapı */
export function Scene036LipidNotPolymer(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'büyük moleküller olabilir', 0.08);
  const c1 = hasReachedCue(props, 'polimer olarak sınıflandırılmaz', 0.26);
  const c2 = hasReachedCue(props, 'tekrarlanan monomer birimlerinden', 0.44);
  const c3 = hasReachedCue(props, 'oluşmazlar', 0.62);
  const mainProg = cueProgress(props, 'büyük moleküller olabilir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Lipitler ve Polimer Yapı" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 36/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="triglyceride" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Büyük molekül ≠ Polimer" detail="Trigliserit." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Polimer zincirinden ayrılma."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Zincir yapısı."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Trigliseritin farklı yapısı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 37 — Yağ Asitleri */
export function Scene037LipidFattyAcid(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'trigliseritlerin', 0.08);
  const c1 = hasReachedCue(props, 'fosfolipitlerin', 0.26);
  const c2 = hasReachedCue(props, 'karbon zincirlerinden', 0.44);
  const c3 = hasReachedCue(props, 'çift bağ', 0.62);
  const mainProg = cueProgress(props, 'trigliseritlerin', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Yağ Asitleri" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 37/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="saturated-compare" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Yağ asidi" detail="Trigliserit modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Karbon zinciri" detail="Fosfolipit modeli." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Zincir yakınlaşması."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Çift bağın vurgulanması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 38 — Doymuş Yağlar */
export function Scene038LipidSaturated(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çift bağ bulunmaz', 0.08);
  const c1 = hasReachedCue(props, 'hidrojenle doymuş', 0.26);
  const c2 = hasReachedCue(props, 'hayvansal kaynaklı', 0.44);
  const c3 = hasReachedCue(props, 'katı hâlde', 0.62);
  const mainProg = cueProgress(props, 'çift bağ bulunmaz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Doymuş Yağlar" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 38/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="saturated-compare" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Doymuş" detail="Tek bağların vurgulanması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Çift bağ yok" detail="Hidrojen atomları." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Genellikle katı" detail="Hayvansal besin fotoğrafı." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Katı yağ."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 39 — Doymamış Yağlar */
export function Scene039LipidUnsaturated(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çift bağ bulunur', 0.08);
  const c1 = hasReachedCue(props, 'zincirinde kıvrılmalara', 0.26);
  const c2 = hasReachedCue(props, 'bitkisel kaynaklıdır', 0.44);
  const c3 = hasReachedCue(props, 'sıvı hâlde', 0.62);
  const mainProg = cueProgress(props, 'çift bağ bulunur', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Doymamış Yağlar" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 39/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="saturated-compare" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Doymamış" detail="Çift bağ." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Çift bağ var" detail="Zincirin bükülmesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Genellikle sıvı" detail="Bitkisel yağ fotoğrafı." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Yağ damlası."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 40 — Yağ Asitlerini Karşılaştıralım */
export function Scene040LipidFattyAcidCompare(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çift bağ içermez', 0.08);
  const c1 = hasReachedCue(props, 'genellikle katıdır', 0.26);
  const c2 = hasReachedCue(props, 'çift bağ içerir', 0.44);
  const c3 = hasReachedCue(props, 'genellikle sıvıdır', 0.62);
  const mainProg = cueProgress(props, 'çift bağ içermez', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Yağ Asitlerini Karşılaştıralım" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 40/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="saturated-compare" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Doymuş: Katı" detail="Doymuş zincir." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Doymamış: Sıvı" detail="Katı yağ." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Doymamış zincir."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sıvı yağ."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 41 — Hidrojenle Doyurma */
export function Scene041LipidHydrogenation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'doymamış yağlar', 0.08);
  const c1 = hasReachedCue(props, 'hidrojenle doyurulabilir', 0.26);
  const c2 = hasReachedCue(props, 'çift bağlara hidrojen eklenir', 0.44);
  const c3 = hasReachedCue(props, 'margarin', 0.62);
  const mainProg = cueProgress(props, 'doymamış yağlar', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Hidrojenle Doyurma" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 41/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Hidrojenasyon" detail="Doymamış zincir." visible={true} active={c0} />
          <InfoStepCard badge="02" title="H₂ eklenmesi" detail="H atomları." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Bağ değişimi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Gerçek margarin fotoğrafı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 42 — Esansiyel Yağ Asitleri */
export function Scene042LipidEssentialFattyAcids(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yeterli miktarda üretilemez', 0.08);
  const c1 = hasReachedCue(props, 'besinlerle dışarıdan', 0.32);
  const c2 = hasReachedCue(props, 'esansiyel yağ asitleri', 0.56);
  const mainProg = cueProgress(props, 'yeterli miktarda üretilemez', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Esansiyel Yağ Asitleri" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 42/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="saturated-compare" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Esansiyel" detail="Üretim mekanizmasının durması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Dışarıdan alınır" detail="Besin fotoğrafı." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Molekülün vurgulanması."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 43 — Trigliserit */
export function Scene043LipidTriglyceride(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'bir gliserol', 0.08);
  const c1 = hasReachedCue(props, 'üç yağ asidinin', 0.22);
  const c2 = hasReachedCue(props, 'ester bağları kurulur', 0.37);
  const c3 = hasReachedCue(props, 'üç su molekülü', 0.51);
  const c4 = hasReachedCue(props, 'en çok depolanan', 0.66);
  const mainProg = cueProgress(props, 'bir gliserol', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Trigliserit" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 43/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="triglyceride" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="1 Gliserol" detail="Gliserol." visible={true} active={c0} />
          <InfoStepCard badge="02" title="3 Yağ asidi" detail="Üç yağ asidi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="1 Trigliserit + 3 H₂O" detail="Bağların oluşması." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Üç H₂O."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 44 — Enerji Deposu */
export function Scene044LipidEnergyStorage(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yüksek miktarda enerji', 0.08);
  const c1 = hasReachedCue(props, 'yağ dokusunda', 0.26);
  const c2 = hasReachedCue(props, 'uzun süreli enerji ihtiyacında', 0.44);
  const c3 = hasReachedCue(props, 'parçalanarak', 0.62);
  const mainProg = cueProgress(props, 'yüksek miktarda enerji', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Enerji Deposu" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 44/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Trigliserit" detail="Trigliserit damlacığı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Uzun süreli enerji deposu" detail="Yağ hücresi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Depodan çıkış."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Molekül ayrışması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 45 — Fosfolipit */
export function Scene045LipidPhospholipid(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'hücre zarının temel yapı taşlarıdır', 0.08);
  const c1 = hasReachedCue(props, 'iki yağ asidi', 0.22);
  const c2 = hasReachedCue(props, 'bir fosfat grubu', 0.37);
  const c3 = hasReachedCue(props, 'suyu severken', 0.51);
  const c4 = hasReachedCue(props, 'sudan uzak durur', 0.66);
  const mainProg = cueProgress(props, 'hücre zarının temel yapı taşlarıdır', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Fosfolipit" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 45/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="bilayer" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Hidrofilik baş" detail="Zar." visible={true} active={c0} />
          <InfoStepCard badge="02" title="2 hidrofobik kuyruk" detail="İki kuyruk." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Baş grup."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Hidrofilik baş."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 46 — Su ile Etkileşim */
export function Scene046LipidHydrophilicHydrophobic(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'fosfatlı başı', 0.08);
  const c1 = hasReachedCue(props, 'suyla etkileşebilir', 0.22);
  const c2 = hasReachedCue(props, 'hidrofilik', 0.37);
  const c3 = hasReachedCue(props, 'yağ asidi kuyrukları', 0.51);
  const c4 = hasReachedCue(props, 'hidrofobik özellik', 0.66);
  const mainProg = cueProgress(props, 'fosfatlı başı', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Su ile Etkileşim" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 46/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="bilayer" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Hidrofilik" detail="Baş." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Hidrofobik" detail="Su molekülleri." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Başın vurgulanması."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Kuyruklar."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 47 — Hücre Zarının Yapısı */
export function Scene047LipidMembraneBilayer(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çift tabaka oluşturabilir', 0.08);
  const c1 = hasReachedCue(props, 'hidrofilik başlar suya yönelir', 0.26);
  const c2 = hasReachedCue(props, 'hidrofobik kuyruklar', 0.44);
  const c3 = hasReachedCue(props, 'hücre zarının temel yapısını', 0.62);
  const mainProg = cueProgress(props, 'çift tabaka oluşturabilir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Hücre Zarının Yapısı" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 47/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Fosfolipit çift tabakası" detail="İki tabakanın oluşması." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Başların dönmesi."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kuyrukların içe yönelmesi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Zarın tamamlanması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 48 — Zarın Düzeni Bozulursa */
export function Scene048LipidMembraneThought(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'hidrofobik kuyruklarının dışarı', 0.08);
  const c1 = hasReachedCue(props, 'hidrofilik başlarının içeri', 0.26);
  const c2 = hasReachedCue(props, 'nasıl etkilenirdi', 0.44);
  const c3 = hasReachedCue(props, 'zarın kararlı yapısı bozulurdu', 0.62);
  const mainProg = cueProgress(props, 'hidrofobik kuyruklarının dışarı', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Zarın Düzeni Bozulursa" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 48/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <PolymerReactionDiagram mode="polymer" bondProgress={mainProg} waterVisible={c2} unitLabel="Molekül" bondLabel="Biyokimyasal Yapı" />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Düşün: Zar neden bozulur?" detail="Kuyrukların dönmesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Başların yön değiştirmesi."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Görsel duraklama."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Zar bütünlüğünün bozulması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 49 — Steroitler */
export function Scene049LipidSteroids(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'dört karbon halkasından', 0.08);
  const c1 = hasReachedCue(props, 'kaynaşmış', 0.26);
  const c2 = hasReachedCue(props, 'Kolesterol', 0.44);
  const c3 = hasReachedCue(props, 'D vitamini', 0.62);
  const mainProg = cueProgress(props, 'dört karbon halkasından', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Steroitler" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 49/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="steroid" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Steroit" detail="Dört halka." visible={true} active={c0} />
          <InfoStepCard badge="02" title="4 kaynaşmış halka" detail="Halkaların birleşmesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kolesterol modeli."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Vitamin modeli."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 50 — Kolesterol */
export function Scene050LipidCholesterol(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'hayvan hücre zarında', 0.08);
  const c1 = hasReachedCue(props, 'bir steroittir', 0.26);
  const c2 = hasReachedCue(props, 'akışkanlığının', 0.44);
  const c3 = hasReachedCue(props, 'mekanik dayanıklılığının', 0.62);
  const mainProg = cueProgress(props, 'hayvan hücre zarında', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Kolesterol" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 50/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="steroid" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Kolesterol" detail="Hayvan hücresi zarı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Zarın dengesi" detail="Molekül." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Zar hareketi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Zar yapısının korunması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 51 — Lipitleri Hatırlayalım */
export function Scene051LipidSummary(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'enerji depolayan', 0.08);
  const c1 = hasReachedCue(props, 'hücre zarını oluşturan', 0.32);
  const c2 = hasReachedCue(props, 'düzenleyici', 0.56);
  const mainProg = cueProgress(props, 'enerji depolayan', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Lipitleri Hatırlayalım" eyebrow="9. Sınıf · Biyoloji · LİPİTLER" rightTag="Sahne 51/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <LipidStructureVisual variant="triglyceride" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Trigliserit: Depo" detail="Trigliserit." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Fosfolipit: Zar" detail="Fosfolipit." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Steroit: Düzenleme" detail="Steroit." visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}
