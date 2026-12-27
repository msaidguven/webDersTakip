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

/** SAHNE 52 — Proteinler */
export function Scene052ProteinIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yapısal ve işlevsel görev', 0.08);
  const c1 = hasReachedCue(props, 'hücrelerin ve dokuların', 0.32);
  const c2 = hasReachedCue(props, 'amino asitlerdir', 0.56);
  const mainProg = cueProgress(props, 'yapısal ve işlevsel görev', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Proteinler" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 52/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="folding" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Protein" detail="Protein modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yapı ve işlev" detail="Hücre dokusu." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Amino asitler."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 53 — Amino Asit */
export function Scene053ProteinAminoAcid(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'merkezinde karbon atomu', 0.08);
  const c1 = hasReachedCue(props, 'bir hidrojen', 0.22);
  const c2 = hasReachedCue(props, 'amino grubu', 0.37);
  const c3 = hasReachedCue(props, 'karboksil grubu', 0.51);
  const c4 = hasReachedCue(props, 'değişken bir R grubu', 0.66);
  const mainProg = cueProgress(props, 'merkezinde karbon atomu', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Amino Asit" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 53/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SpecimenPhotoCard imageFile="amino-acid-model.png" alt="Alanin amino asidi 3 boyutlu top-çubuk modeli" captionLabel="Amino Asit 3B Molekül Modeli" badge="3B Atom Modeli" zoomProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="C" detail="C." visible={true} active={c0} />
          <InfoStepCard badge="02" title="H" detail="H." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="NH₂" detail="NH₂." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="COOH" detail="COOH." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 54 — Amino Asit Çeşitliliği */
export function Scene054ProteinRGroup(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'temel yapısı benzerdir', 0.08);
  const c1 = hasReachedCue(props, 'radikal grupları farklı olabilir', 0.26);
  const c2 = hasReachedCue(props, 'kimyasal özelliklerini', 0.44);
  const c3 = hasReachedCue(props, 'proteinlerin çeşitliliğini', 0.62);
  const mainProg = cueProgress(props, 'temel yapısı benzerdir', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Amino Asit Çeşitliliği" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 54/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="amino-acid" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Ortak yapı" detail="Ortak iskelet." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Değişken R grubu" detail="R değişimleri." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Farklı modeller."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Farklı protein zincirleri."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 55 — Peptit Bağı */
export function Scene055ProteinPeptideBond(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'İki amino asit birleşirken', 0.08);
  const c1 = hasReachedCue(props, 'karboksil grubu', 0.22);
  const c2 = hasReachedCue(props, 'amino grubu', 0.37);
  const c3 = hasReachedCue(props, 'peptit bağı kurulur', 0.51);
  const c4 = hasReachedCue(props, 'su açığa çıkar', 0.66);
  const mainProg = cueProgress(props, 'İki amino asit birleşirken', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Peptit Bağı" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 55/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="peptide-bond" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Amino asit + Amino asit" detail="İki amino asit." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Peptit bağı" detail="COOH." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="NH₂."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Bağ oluşumu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 56 — Polipeptit */
export function Scene056ProteinPolypeptide(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'çok sayıda amino asit', 0.08);
  const c1 = hasReachedCue(props, 'peptit bağlarıyla', 0.22);
  const c2 = hasReachedCue(props, 'uzun bir polipeptit zinciri', 0.37);
  const c3 = hasReachedCue(props, 'üç boyutlu biçimde katlanarak', 0.51);
  const c4 = hasReachedCue(props, 'işlevsel protein', 0.66);
  const mainProg = cueProgress(props, 'çok sayıda amino asit', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Polipeptit" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 56/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="peptide-bond" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Amino asit" detail="Amino asitler." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Polipeptit" detail="Bağlar." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Protein" detail="Zincir." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Katlanma."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 57 — Ribozomda Protein Sentezi */
export function Scene057ProteinRibosome(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Protein sentezi ribozomlarda', 0.08);
  const c1 = hasReachedCue(props, 'DNA\'daki genetik bilgi', 0.22);
  const c2 = hasReachedCue(props, 'RNA aracılığıyla', 0.37);
  const c3 = hasReachedCue(props, 'amino asitleri birleştirerek', 0.51);
  const c4 = hasReachedCue(props, 'polipeptit zincirini oluşturur', 0.66);
  const mainProg = cueProgress(props, 'Protein sentezi ribozomlarda', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Ribozomda Protein Sentezi" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 57/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="peptide-bond" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="DNA → RNA → Protein" detail="Ribozom." visible={true} active={c0} />
          <InfoStepCard badge="02" title="DNA."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="RNA."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Amino asitlerin bağlanması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 58 — Protein Katlanması */
export function Scene058ProteinFolding(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'polipeptit zinciri', 0.08);
  const c1 = hasReachedCue(props, 'kendi üzerine katlanır', 0.26);
  const c2 = hasReachedCue(props, 'üç boyutlu şekli', 0.44);
  const c3 = hasReachedCue(props, 'biyolojik görevi', 0.62);
  const mainProg = cueProgress(props, 'polipeptit zinciri', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Protein Katlanması" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 58/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="folding" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Yapı → İşlev" detail="Zincir." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Katlanma."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Protein modeli."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="İşlevsel protein."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 59 — Denatürasyon */
export function Scene059ProteinDenaturation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Yüksek sıcaklık', 0.08);
  const c1 = hasReachedCue(props, 'pH değişimleri', 0.22);
  const c2 = hasReachedCue(props, 'üç boyutlu yapısını bozabilir', 0.37);
  const c3 = hasReachedCue(props, 'denatürasyon denir', 0.51);
  const c4 = hasReachedCue(props, 'yerine getiremeyebilir', 0.66);
  const mainProg = cueProgress(props, 'Yüksek sıcaklık', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Denatürasyon" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 59/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="denaturation" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Denatürasyon" detail="Sıcaklık göstergesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yapı bozulur" detail="pH göstergesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Protein açılması."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Denatürasyon etiketi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 60 — Amino Asit Dizisi */
export function Scene060ProteinPrimaryStructure(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'amino asit dizisi', 0.08);
  const c1 = hasReachedCue(props, 'korunur', 0.26);
  const c2 = hasReachedCue(props, 'peptit bağları', 0.44);
  const c3 = hasReachedCue(props, 'üç boyutlu katlanmış şekli', 0.62);
  const mainProg = cueProgress(props, 'amino asit dizisi', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Amino Asit Dizisi" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 60/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="denaturation" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Birincil yapı korunur" detail="Zincir sırası." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Dizinin sabit kalması."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Bağların görünmesi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Katlanmanın bozulması."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 61 — Renatürasyon */
export function Scene061ProteinRenaturation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Uygun koşullar', 0.08);
  const c1 = hasReachedCue(props, 'eski üç boyutlu yapılarına dönebilir', 0.26);
  const c2 = hasReachedCue(props, 'renatürasyon denir', 0.44);
  const c3 = hasReachedCue(props, 'geri dönüşümlü değildir', 0.62);
  const mainProg = cueProgress(props, 'Uygun koşullar', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Renatürasyon" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 61/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="denaturation" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Renatürasyon" detail="Ortam göstergesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yeniden katlanma" detail="Yeniden katlanma." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kavram etiketi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Sınır vurgusu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 62 — Sütte Yapısal Değişim */
export function Scene062ProteinMilkRenaturation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Isıtılan sütün', 0.08);
  const c1 = hasReachedCue(props, 'soğutulduğunda', 0.26);
  const c2 = hasReachedCue(props, 'protein yapılarında yeniden düzenlenme', 0.44);
  const c3 = hasReachedCue(props, 'geri dönebilmesine', 0.62);
  const mainProg = cueProgress(props, 'Isıtılan sütün', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sütte Yapısal Değişim" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 62/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="denaturation" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Sıcaklık değişimi" detail="Süt fotoğrafı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Protein düzenlenmesi" detail="Sıcaklığın düşmesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Moleküler değişim."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Yeniden düzenlenme."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 63 — Pişen Yumurta */
export function Scene063ProteinEggDenaturation(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'saydam ve akışkandır', 0.08);
  const c1 = hasReachedCue(props, 'Isıtıldığında', 0.22);
  const c2 = hasReachedCue(props, 'denatüre olur', 0.37);
  const c3 = hasReachedCue(props, 'beyaz, katı', 0.51);
  const c4 = hasReachedCue(props, 'geri dönmez', 0.66);
  const mainProg = cueProgress(props, 'saydam ve akışkandır', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Pişen Yumurta" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 63/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <SpecimenPhotoCard imageFile="egg-white-protein.jpg" alt="Yumurta akı protein denatürasyonu" captionLabel="Yumurta Akı (Albümin Proteini)" badge="Isı ile Denatürasyon" zoomProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Çiğ" detail="Çiğ yumurta fotoğrafı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Denatürasyon" detail="Isıtma." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Pişmiş" detail="Protein açılması." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Pişmiş yumurta fotoğrafı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 64 — Proteinleri Hatırlayalım */
export function Scene064ProteinSummary(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'amino asitlerden oluşur', 0.08);
  const c1 = hasReachedCue(props, 'peptit bağlarıyla birleşerek', 0.22);
  const c2 = hasReachedCue(props, 'üç boyutlu yapısı', 0.37);
  const c3 = hasReachedCue(props, 'işlevini belirler', 0.51);
  const c4 = hasReachedCue(props, 'sıcaklık ve pH', 0.66);
  const mainProg = cueProgress(props, 'amino asitlerden oluşur', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Proteinleri Hatırlayalım" eyebrow="9. Sınıf · Biyoloji · PROTEİNLER" rightTag="Sahne 64/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ProteinVisual variant="folding" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Amino asit → Protein" detail="Amino asit." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yapı = İşlev" detail="Bağ." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Katlanma."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Protein görevi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
