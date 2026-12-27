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

/** SAHNE 65 — Enzimler */
export function Scene065EnzymeIntro(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'kimyasal tepkimelerin', 0.08);
  const c1 = hasReachedCue(props, 'enzimler sayesinde', 0.26);
  const c2 = hasReachedCue(props, 'biyolojik katalizörlerdir', 0.44);
  const c3 = hasReachedCue(props, 'tüketilmez', 0.62);
  const mainProg = cueProgress(props, 'kimyasal tepkimelerin', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Enzimler" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 65/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Enzim" detail="Reaksiyon." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Biyolojik katalizör" detail="Enzim." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Enzim vurgusu."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Enzimin yeniden görünmesi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 66 — Aktivasyon Enerjisi */
export function Scene066EnzymeActivationEnergy(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'enerji engeline', 0.08);
  const c1 = hasReachedCue(props, 'aktivasyon enerjisi', 0.26);
  const c2 = hasReachedCue(props, 'Enzimler bu enerji engelini düşürür', 0.44);
  const c3 = hasReachedCue(props, 'daha kolay ve hızlı', 0.62);
  const mainProg = cueProgress(props, 'enerji engeline', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Aktivasyon Enerjisi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 66/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="activation" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Aktivasyon enerjisi" detail="Yüksek enerji tepesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Enzimli / Enzimsiz" detail="Grafik etiketi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Daha düşük eğri."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Ürün oluşumu."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 67 — Enzimlerin Etkisi */
export function Scene067EnzymeDoesNotStart(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'sıfırdan başlatmaz', 0.08);
  const c1 = hasReachedCue(props, 'enerji engelini azaltarak', 0.26);
  const c2 = hasReachedCue(props, 'hızlandırır', 0.44);
  const c3 = hasReachedCue(props, 'serbest enerjisini değiştirmez', 0.62);
  const mainProg = cueProgress(props, 'sıfırdan başlatmaz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Enzimlerin Etkisi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 67/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Aktivasyon enerjisi azalır" detail="Reaksiyon başlangıcı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Net enerji değişmez" detail="Düşük tepe." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Reaksiyon animasyonu."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Aynı başlangıç ve bitiş seviyeleri."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 68 — Substrat ve Aktif Bölge */
export function Scene068EnzymeSubstrate(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'etki ettiği maddeye substrat', 0.08);
  const c1 = hasReachedCue(props, 'özel bölge', 0.26);
  const c2 = hasReachedCue(props, 'aktif bölgedir', 0.44);
  const c3 = hasReachedCue(props, 'bir araya gelmesi', 0.62);
  const mainProg = cueProgress(props, 'etki ettiği maddeye substrat', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Substrat ve Aktif Bölge" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 68/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Enzim" detail="Substrat." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Substrat" detail="Aktif bölge." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Aktif bölge" detail="Bağlanma noktası." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Kompleks."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 69 — Anahtar-Kilit Modeli */
export function Scene069EnzymeLockKey(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'substratın şekli', 0.08);
  const c1 = hasReachedCue(props, 'aktif bölgesine uyum sağlar', 0.26);
  const c2 = hasReachedCue(props, 'Uygun substrat', 0.44);
  const c3 = hasReachedCue(props, 'Uygun olmayan', 0.62);
  const mainProg = cueProgress(props, 'substratın şekli', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Anahtar-Kilit Modeli" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 69/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Anahtar – Kilit" detail="Substrat." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Uyum."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Bağlanma."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Bağlanamama."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 70 — İndüklenmiş Uyum */
export function Scene070EnzymeInducedFit(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'substrat enzime yaklaştığında', 0.08);
  const c1 = hasReachedCue(props, 'aktif bölgesi hafifçe biçim değiştirir', 0.26);
  const c2 = hasReachedCue(props, 'daha uygun bir etkileşim', 0.44);
  const c3 = hasReachedCue(props, 'uyum sağlaması', 0.62);
  const mainProg = cueProgress(props, 'substrat enzime yaklaştığında', 0.05, 0.78, 3.0);
  return (
    <BioStage title="İndüklenmiş Uyum" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 70/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="induced-fit" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="İndüklenmiş uyum" detail="Yaklaşma." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Şekil değişimi."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kompleks."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Son yapı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 71 — Basit Enzim */
export function Scene071EnzymeSimple(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yalnızca protein yapısından', 0.08);
  const c1 = hasReachedCue(props, 'basit enzim denir', 0.44);
  const mainProg = cueProgress(props, 'yalnızca protein yapısından', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Basit Enzim" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 71/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Basit enzim" detail="Protein." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Protein" detail="Basit enzim." visible={c1} active={c1} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 72 — Bileşik Enzim */
export function Scene072EnzymeComplex(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'protein kısmının', 0.08);
  const c1 = hasReachedCue(props, 'yardımcı bir grup', 0.26);
  const c2 = hasReachedCue(props, 'apoenzim', 0.44);
  const c3 = hasReachedCue(props, 'holoenzim', 0.62);
  const mainProg = cueProgress(props, 'protein kısmının', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Bileşik Enzim" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 72/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Apoenzim + Yardımcı grup" detail="Apoenzim." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Holoenzim" detail="Yardımcı grup." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Protein kısmı."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Tam kompleks."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 73 — Yardımcı Gruplar */
export function Scene073EnzymeCofactorCoenzyme(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'inorganik bir metal iyonuysa', 0.08);
  const c1 = hasReachedCue(props, 'kofaktör', 0.22);
  const c2 = hasReachedCue(props, 'organik bir molekülse', 0.37);
  const c3 = hasReachedCue(props, 'koenzim', 0.51);
  const c4 = hasReachedCue(props, 'enzimlerin çalışmasına', 0.66);
  const mainProg = cueProgress(props, 'inorganik bir metal iyonuysa', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Yardımcı Gruplar" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 73/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="holoenzyme" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Metal iyonu: Kofaktör" detail="Metal iyonu." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Organik: Koenzim" detail="Kofaktör etiketi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Organik molekül."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Koenzim etiketi."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 74 — Negatif Geri Bildirim */
export function Scene074EnzymeFeedback(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'son ürün biriktiğinde', 0.08);
  const c1 = hasReachedCue(props, 'ilk enziminin çalışmasını engelleyebilir', 0.26);
  const c2 = hasReachedCue(props, 'negatif geri bildirim', 0.44);
  const c3 = hasReachedCue(props, 'fazla ürün üretmekten kaçınır', 0.62);
  const mainProg = cueProgress(props, 'son ürün biriktiğinde', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Negatif Geri Bildirim" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 74/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="feedback" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Son ürün" detail="Ürün birikimi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="İlk enzimi baskılar" detail="İlk enzimin durması." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Kavram etiketi."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Üretim kontrolü."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 75 — Su ve Enzim Aktivitesi */
export function Scene075EnzymeWater(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yeterli miktarda su', 0.08);
  const c1 = hasReachedCue(props, 'yüzde on beşin altına', 0.32);
  const c2 = hasReachedCue(props, 'inaktif hâle gelir', 0.56);
  const mainProg = cueProgress(props, 'yeterli miktarda su', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Su ve Enzim Aktivitesi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 75/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Su oranı" detail="Su molekülleri." visible={true} active={c0} />
          <InfoStepCard badge="02" title="%15" detail="%15 göstergesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Reaksiyonun durması."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 76 — Aktiviteyi Etkileyen Maddeler */
export function Scene076EnzymeActivatorInhibitor(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'aktivatör', 0.08);
  const c1 = hasReachedCue(props, 'inhibitör', 0.32);
  const c2 = hasReachedCue(props, 'yavaşlatan veya durduran', 0.56);
  const mainProg = cueProgress(props, 'aktivatör', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Aktiviteyi Etkileyen Maddeler" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 76/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="feedback" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Aktivatör: Artırır" detail="Aktivite artışı." visible={true} active={c0} />
          <InfoStepCard badge="02" title="İnhibitör: Azaltır" detail="Aktivite düşüşü." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Reaksiyonun azalması."  visible={c2} active={c2} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 77 — Sıcaklığın Etkisi */
export function Scene077EnzymeTemperature(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Sıcaklık arttıkça', 0.08);
  const c1 = hasReachedCue(props, 'optimum değere kadar', 0.26);
  const c2 = hasReachedCue(props, 'otuz beş ile kırk derece', 0.44);
  const c3 = hasReachedCue(props, 'enzim yapısı bozulabilir', 0.62);
  const mainProg = cueProgress(props, 'Sıcaklık arttıkça', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sıcaklığın Etkisi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 77/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="temperature" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Optimum: 35–40 °C" detail="Sıcaklık göstergesi." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Yüksek sıcaklık: Denatürasyon" detail="Eğrinin yükselmesi." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Optimum bölge."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Denatürasyon."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 78 — Düşük Sıcaklıkta Enzimler */
export function Scene078EnzymeLowTemperature(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Düşük sıcaklık', 0.08);
  const c1 = hasReachedCue(props, 'çalışma hızını azaltır', 0.26);
  const c2 = hasReachedCue(props, 'yapısını genellikle bozmaz', 0.44);
  const c3 = hasReachedCue(props, 'tekrar artabilir', 0.62);
  const mainProg = cueProgress(props, 'Düşük sıcaklık', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Düşük Sıcaklıkta Enzimler" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 78/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="temperature" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Düşük sıcaklık" detail="Soğutma." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Aktivite yavaşlar" detail="Yavaş reaksiyon." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Yapı korunur" detail="Protein şeklinin korunması." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Yeniden hızlanma."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 79 — pH'ın Etkisi */
export function Scene079EnzymePh(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'belirli bir pH aralığı', 0.08);
  const c1 = hasReachedCue(props, 'pepsin', 0.22);
  const c2 = hasReachedCue(props, 'pH iki', 0.37);
  const c3 = hasReachedCue(props, 'tripsin', 0.51);
  const c4 = hasReachedCue(props, 'pH sekiz', 0.66);
  const mainProg = cueProgress(props, 'belirli bir pH aralığı', 0.05, 0.78, 3.0);
  return (
    <BioStage title="pH\'ın Etkisi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 79/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="ph" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Pepsin: pH 2" detail="pH ölçeği." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Tripsin: pH 8" detail="pH 2." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Asidik bölge."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="pH 8."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 80 — Yüzey Alanının Etkisi */
export function Scene080EnzymeSurfaceArea(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'yüzey alanı arttığında', 0.08);
  const c1 = hasReachedCue(props, 'temas edebilen bölge', 0.26);
  const c2 = hasReachedCue(props, 'parçalanma hızı', 0.44);
  const c3 = hasReachedCue(props, 'artabilir', 0.62);
  const mainProg = cueProgress(props, 'yüzey alanı arttığında', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Yüzey Alanının Etkisi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 80/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="surface" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Yüzey alanı ↑" detail="Parçalanma." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Reaksiyon hızı ↑" detail="Temas yüzeyleri." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Reaksiyon hızı."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Daha hızlı reaksiyon."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 81 — Katalaz */
export function Scene081EnzymeCatalase(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'Katalaz', 0.08);
  const c1 = hasReachedCue(props, 'hidrojen peroksiti', 0.26);
  const c2 = hasReachedCue(props, 'zararlı olabilir', 0.44);
  const c3 = hasReachedCue(props, 'su ve oksijene dönüştürür', 0.62);
  const mainProg = cueProgress(props, 'Katalaz', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Katalaz" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 81/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="2 H₂O₂" detail="Enzim modeli." visible={true} active={c0} />
          <InfoStepCard badge="02" title="2 H₂O + O₂" detail="H₂O₂." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Molekül vurgusu."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Ürünler."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 82 — Katalazın Kimyasal Tepkimesi */
export function Scene082EnzymeCatalaseReaction(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'iki hidrojen peroksit', 0.08);
  const c1 = hasReachedCue(props, 'iki su molekülü', 0.26);
  const c2 = hasReachedCue(props, 'bir oksijen molekülü', 0.44);
  const c3 = hasReachedCue(props, 'şu denklemle', 0.62);
  const mainProg = cueProgress(props, 'iki hidrojen peroksit', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Katalazın Kimyasal Tepkimesi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 82/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <ReagentLabVisual reagentName="Katalaz" targetName="H₂O₂" startColor="#E0F2FE" endColor="#BAE6FD" endLabel="H₂O + O₂↑" reactionProgress={mainProg}  hasBubbles />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="2 H₂O₂ → 2 H₂O + O₂" detail="2 H₂O₂." visible={true} active={c0} />
          <InfoStepCard badge="02" title="2 H₂O."  visible={c1} active={c1} />
          <InfoStepCard badge="03" title="O₂."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Denklem."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 83 — Sıcaklık Deneyi */
export function Scene083EnzymeCatalaseTemperatureExperiment(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'katalazın sıcaklıktan', 0.08);
  const c1 = hasReachedCue(props, 'farklı sıcaklıklarda', 0.22);
  const c2 = hasReachedCue(props, 'oksijen çıkışı', 0.37);
  const c3 = hasReachedCue(props, 'çok yüksek sıcaklıkta', 0.51);
  const c4 = hasReachedCue(props, 'gaz çıkışı azalır', 0.66);
  const mainProg = cueProgress(props, 'katalazın sıcaklıktan', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Sıcaklık Deneyi" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 83/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="temperature" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Sıcaklık" detail="Enzim." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Katalaz aktivitesi" detail="Tüpler." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Oksijen çıkışı" detail="Kabarcıklar." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Denatürasyon."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 84 — Maya ve Sıcaklık */
export function Scene084EnzymeYeastTemperature(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'mayalanma sırasında', 0.08);
  const c1 = hasReachedCue(props, 'otuz ile otuz beş derece', 0.22);
  const c2 = hasReachedCue(props, 'uygun çalışmasına', 0.37);
  const c3 = hasReachedCue(props, 'çok yüksek sıcaklıklar', 0.51);
  const c4 = hasReachedCue(props, 'faaliyeti durdurabilir', 0.66);
  const mainProg = cueProgress(props, 'mayalanma sırasında', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Maya ve Sıcaklık" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 84/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeCurveDiagram kind="temperature" curveProgress={mainProg} highlightPeak={c1} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="30–35 °C" detail="Maya hücreleri." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Optimum çalışma" detail="Sıcaklık." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="Aktif maya."  visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Aşırı ısı."  visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 85 — Enzimleri Hatırlayalım */
export function Scene085EnzymeSummary(props: PreviewSceneProps) {
  const c0 = hasReachedCue(props, 'aktivasyon enerjisini düşürür', 0.08);
  const c1 = hasReachedCue(props, 'aktif bölgeye bağlanır', 0.2);
  const c2 = hasReachedCue(props, 'sıcaklık', 0.32);
  const c3 = hasReachedCue(props, 'pH', 0.44);
  const c4 = hasReachedCue(props, 'su miktarı', 0.56);
  const c5 = hasReachedCue(props, 'yüzey alanı', 0.68);
  const mainProg = cueProgress(props, 'aktivasyon enerjisini düşürür', 0.05, 0.78, 3.0);
  return (
    <BioStage title="Enzimleri Hatırlayalım" eyebrow="9. Sınıf · Biyoloji · ENZİMLER" rightTag="Sahne 85/120" thumbnail={props.thumbnail}>
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 min-h-0">
          <EnzymeMechanismVisual variant="lock-key" animProgress={mainProg} />
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <InfoStepCard badge="01" title="Enzim aktivitesi" detail="Enerji grafiği." visible={true} active={c0} />
          <InfoStepCard badge="02" title="Sıcaklık" detail="Enzim-substrat." visible={c1} active={c1} />
          <InfoStepCard badge="03" title="pH" detail="Sıcaklık göstergesi." visible={c2} active={c2} />
          <InfoStepCard badge="04" title="Su" detail="pH ölçeği." visible={c3} active={c3} />
        </div>
      </div>
    </BioStage>
  );
}
