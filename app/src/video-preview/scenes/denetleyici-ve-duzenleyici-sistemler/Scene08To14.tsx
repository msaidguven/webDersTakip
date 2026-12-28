'use client';

import React from 'react';
import { AlertTriangle, Bike, Brain, HeartPulse, ShieldCheck, Zap } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, DDS_COLORS, DdsPhotoCard, DdsStage, r2 } from './shared';

/** SAHNE 08 — ÇEVRESEL SİNİR SİSTEMİ */
export function DdsScene08Peripheral(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const centerCue = hasReachedCue(props, 'beyin ve omurilik', 0.25);
  const footCue = hasReachedCue(props, 'ayağımıza dokunan', 0.48);
  const transmitCue = hasReachedCue(props, 'merkezî sinir sistemine iletilir', 0.68);
  const sigP = easeOutCubic(cueProgress(props, 'ayağımıza dokunan', 0.48, 0.90, 2.0));

  return (
    <DdsStage
      ariaLabel="Çevresel sinir sistemi"
      title="Organlar ile Merkez Arasında İletişim"
      rightTag="Çevresel Sinir Sistemi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="human-nervous-system.jpg"
            alt="Çevresel sinir sistemi ağı"
            label="Çevresel Sinir Ağı"
            sublabel="OpenStax Anatomy"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 p-4 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[13px] font-extrabold text-sky-900">
                Uyarı İletim Yolu
              </span>
              <span className="text-[14px] font-bold text-slate-600">
                {transmitCue ? 'Merkeze Ulaştı' : footCue ? 'Ayaktan Uyarı Başladı' : 'Sinir Ağı'}
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
              <svg viewBox="0 0 560 220" className="w-full h-full">
                {/* Ayak -> Çevresel Sinir -> Merkezî Sinir Sistemi */}
                <line x1="90" y1="115" x2="465" y2="115" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
                <line
                  x1="90"
                  y1="115"
                  x2={r2(lerp(90, 465, sigP))}
                  y2="115"
                  stroke={DDS_COLORS.sky}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="90" cy="115" r="32" fill={footCue ? '#FEF3C7' : '#F1F5F9'} stroke={DDS_COLORS.amber} strokeWidth="3" />
                <text x="90" y="120" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">Ayak</text>

                <rect x="205" y="95" width="140" height="40" rx="12" fill="#E0F2FE" stroke={DDS_COLORS.sky} strokeWidth="2.5" />
                <text x="275" y="120" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="800">Çevresel Sinirler</text>

                <circle cx="465" cy="115" r="42" fill={centerCue ? '#CCFBF1' : '#F1F5F9'} stroke={DDS_COLORS.teal} strokeWidth="3.5" />
                <text x="465" y="112" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">Merkezî</text>
                <text x="465" y="129" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">Sinir Sistemi</text>

                {footCue && (
                  <circle cx={r2(lerp(90, 465, sigP))} cy="115" r="9" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
                )}
              </svg>
            </div>
          </div>

          <CueReveal visible={transmitCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-[15px] font-bold text-teal-950">
              Vücudumuz, çevresel sinirler sayesinde çevresindeki değişikliklerden anında haberdar olur.
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 09 — REFLEKS NEDİR? */
export function DdsScene09ReflexDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const noThinkCue = hasReachedCue(props, 'uzun uzun düşünmemiz gerekmez', 0.25);
  const kneeCue = hasReachedCue(props, 'diz kapağımıza hafifçe vurulduğunda', 0.50);
  const fastCue = hasReachedCue(props, 'hızlı tepki vermesini sağlar', 0.78);
  const kickP = easeOutCubic(cueProgress(props, 'diz kapağımıza hafifçe vurulduğunda', 0.50, 0.85, 1.0));
  const legAngle = lerp(0, -36, kickP);

  return (
    <DdsStage
      ariaLabel="Refleks nedir diz kapağı örneği"
      title="Refleks = Ani ve İstemsiz Tepki"
      rightTag="Kavram Öğretimi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white/95 border border-slate-200 p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[13px] font-extrabold text-amber-900">
              Diz Kapağı Refleksi Modeli
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {kneeCue ? 'İstemsiz Hareket' : 'Uyarı Bekleniyor'}
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
            <svg viewBox="0 0 480 280" className="w-full h-full">
              {/* Üst bacak */}
              <line x1="120" y1="125" x2="250" y2="125" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
              {/* Diz eklemi */}
              <circle cx="250" cy="125" r="14" fill={DDS_COLORS.amber} stroke="#FFFFFF" strokeWidth="3" />
              {/* Alt bacak (hareketli) */}
              <g transform={`translate(250, 125) rotate(${r2(legAngle)})`}>
                <line x1="0" y1="0" x2="0" y2="110" stroke={kneeCue ? DDS_COLORS.teal : '#334155'} strokeWidth="16" strokeLinecap="round" />
                <line x1="0" y1="110" x2="28" y2="110" stroke={kneeCue ? DDS_COLORS.teal : '#334155'} strokeWidth="14" strokeLinecap="round" />
              </g>
              {/* Uyarı oku */}
              {kneeCue && (
                <g>
                  <line x1="305" y1="125" x2="270" y2="125" stroke="#E11D48" strokeWidth="4" />
                  <polygon points="270,120 260,125 270,130" fill="#E11D48" />
                  <text x="348" y="129" fill="#BE123C" fontSize="13" fontWeight="800">Hafif Uyarı</text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-teal-500/50 p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">Tanım</div>
            <div className="text-[22px] font-black text-slate-900 mt-1">
              Dışarıdan gelen uyarıya karşı ani ve istemsiz tepkidir.
            </div>
          </div>

          <CueReveal visible={noThinkCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-[16px] font-bold text-sky-950">
              Uzun uzun düşünmeden, saniyeler içinde gerçekleşir.
            </div>
          </CueReveal>

          <CueReveal visible={fastCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[16px] font-bold text-emerald-950">
              Çevredeki uyarılara hızlı tepki vermemizi sağlar.
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 10 — DOĞUŞTAN GELEN REFLEKSLER */
export function DdsScene10InbornReflexes(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kneeCue = hasReachedCue(props, 'Diz kapağı refleksi', 0.32);
  const suckCue = hasReachedCue(props, 'emme refleksidir', 0.58);
  const unlearnedCue = hasReachedCue(props, 'önceden öğrenilmeden', 0.80);

  return (
    <DdsStage
      ariaLabel="Doğuştan gelen refleksler"
      title="Doğuştan Gelen Refleksler"
      rightTag="Öğrenilmeden Gerçekleşir"
      caption={unlearnedCue ? 'Dünyaya geldiğimiz andan itibaren bizimle olan tepkiler' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="rounded-2xl bg-white/95 border-2 border-teal-400 p-6 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
          <div>
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[13px] font-black">
              Örnek 1
            </span>
            <div className="text-[26px] font-black text-slate-900 mt-3">Diz Kapağı Refleksi</div>
            <p className="text-[16px] font-medium text-slate-700 mt-2">
              Diz kapağına hafifçe dokunulduğunda bacağın istemsiz ileri hareket etmesi.
            </p>
          </div>
          <CueReveal visible={kneeCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-4 flex items-center gap-3">
              <Zap className="w-6 h-6 text-teal-700 shrink-0" />
              <span className="text-[15px] font-extrabold text-teal-950">Doğuştan gelen, öğrenilmeyen tepki</span>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={suckCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-sky-400 p-6 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 text-[13px] font-black">
                Örnek 2
              </span>
              <div className="text-[26px] font-black text-slate-900 mt-3">Bebeklerde Emme Refleksi</div>
              <p className="text-[16px] font-medium text-slate-700 mt-2">
                Yeni doğan bebeklerin beslenmesini sağlayan doğuştan gelen refleks.
              </p>
            </div>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3">
              <HeartPulse className="w-6 h-6 text-sky-700 shrink-0" />
              <span className="text-[15px] font-extrabold text-sky-950">Önceden öğrenilmeden gerçekleşir</span>
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 11 — SONRADAN KAZANILAN REFLEKSLER */
export function DdsScene11AcquiredReflexes(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lemonCue = hasReachedCue(props, 'Limonu gördüğümüzde', 0.25);
  const salivaCue = hasReachedCue(props, 'ağzımızın sulanması', 0.42);
  const bikeCue = hasReachedCue(props, 'Bisiklet sürmek', 0.62);
  const diffCue = hasReachedCue(props, 'birbirinden ayırt edebiliriz', 0.84);

  return (
    <DdsStage
      ariaLabel="Sonradan kazanılan refleksler"
      title="Sonradan Kazanılan Refleksler"
      rightTag="Öğrenme ve Tekrar"
      caption={diffCue ? 'Yaşam boyunca öğrenme ve tekrarlarla kazanılır' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="rounded-2xl bg-white/95 border-2 border-amber-400 p-6 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
          <div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-[13px] font-black">
              Örnek 1 · Koşullu Tepki
            </span>
            <div className="text-[26px] font-black text-slate-900 mt-3">Limon Görünce Ağzın Sulanması</div>
            <p className="text-[16px] font-medium text-slate-700 mt-2">
              Daha önce limonun ekşi tadını deneyimlediğimiz için yalnızca gördüğümüzde tükürük salgısı artar.
            </p>
          </div>
          <CueReveal visible={lemonCue || salivaCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-[15px] font-extrabold text-amber-950">
              {salivaCue ? 'Tükürük salgısı artışı gerçekleşir' : 'Görsel uyarı algılanır'}
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={bikeCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-emerald-400 p-6 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-[13px] font-black">
                Örnek 2 · Tekrarla Alışkanlık
              </span>
              <div className="text-[26px] font-black text-slate-900 mt-3 flex items-center gap-3">
                <Bike className="w-7 h-7 text-emerald-700 shrink-0" />
                <span>Bisiklet Sürmek</span>
              </div>
              <p className="text-[16px] font-medium text-slate-700 mt-2">
                Zamanla öğrenilir, tekrarlarla düşünmeden yapılan kontrollü bir alışkanlığa dönüşür.
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[15px] font-extrabold text-emerald-950">
              Öğrenme sonucunda kazanılan refleks
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 12 — SİNİR SİSTEMİ HASARI VE FELÇ */
export function DdsScene12NervousDamage(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const damageCue = hasReachedCue(props, 'ağır zedelenmeler', 0.28);
  const lossCue = hasReachedCue(props, 'hareket kaybına', 0.48);
  const protectCue = hasReachedCue(props, 'darbelerden korumalıyız', 0.78);

  return (
    <DdsStage
      ariaLabel="Sinir sistemi hasarı ve korunma"
      title="Sinir Sistemini Korumalıyız"
      rightTag="Sağlık ve Güvenlik"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col gap-3 min-h-0">
          <DdsPhotoCard
            fileName={damageCue ? 'spinal-cord.jpg' : 'human-brain.jpg'}
            alt="Beyin ve omurilik anatomisi"
            label={damageCue ? 'Omurilik Yapısı' : 'Beyin Yapısı'}
            sublabel="Merkezî Sinir Sistemi"
            imgHeightClass="h-[260px]"
            className="flex-1"
          />
          <div className="rounded-xl bg-white/95 border border-slate-200 px-4 py-2.5 text-[14px] font-bold text-slate-700 shrink-0">
            Beyin ve omurilik iletişim ve yönetim sisteminin temelidir.
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={damageCue}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5">
              <div className="flex items-center gap-2 text-rose-900 font-black text-[15px]">
                <AlertTriangle className="w-5 h-5" />
                <span>Ağır Zedelenme Riski</span>
              </div>
              <div className="text-[20px] font-black text-slate-900 mt-1">
                Sinyal iletimi kesintiye uğrayabilir
              </div>
              <CueReveal visible={lossCue}>
                <p className="text-[16px] font-bold text-rose-950 mt-2">
                  Vücudun bazı bölgelerinde hareket kaybına (felç) neden olabilir.
                </p>
              </CueReveal>
            </div>
          </CueReveal>

          <CueReveal visible={protectCue}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-emerald-950">
                  Başımızı ve Omurgamızı Korumalıyız
                </div>
                <div className="text-[15px] font-medium text-emerald-900 mt-0.5">
                  Fiziksel darbelerden kaçınmak sinir sistemi sağlığı için hayati önem taşır.
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 13 — ÖNEMLİ AYRIM: OMURİLİK VE OMURİLİK SOĞANI */
export function DdsScene13SpinalVsBrainstem(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const spinalCue = hasReachedCue(props, 'Omurilik, refleks', 0.25);
  const brainstemCue = hasReachedCue(props, 'Omurilik soğanı ise', 0.55);

  return (
    <DdsStage
      ariaLabel="Omurilik ve omurilik soğanı farkı"
      title="Omurilik ≠ Omurilik Soğanı"
      rightTag="Kavram Ayrımı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="rounded-2xl bg-white/95 border-2 border-teal-500 p-5 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
          <div>
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[13px] font-black">
              1. Yapı
            </span>
            <div className="text-[28px] font-black text-slate-900 mt-2">Omurilik</div>
          </div>
          <DdsPhotoCard
            fileName="spinal-cord.jpg"
            alt="Omurilik kesiti"
            label="Anatomik Kesit"
            imgHeightClass="h-[190px]"
            className="my-2"
          />
          <CueReveal visible={spinalCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-3.5 text-[16px] font-extrabold text-teal-950">
              Refleks davranışlarını yönetir ve beyin ile vücut arasında iletişim sağlar.
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={brainstemCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-sky-500 p-5 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 text-[13px] font-black">
                2. Yapı (Beynin Bölümü)
              </span>
              <div className="text-[28px] font-black text-slate-900 mt-2">Omurilik Soğanı</div>
            </div>
            <DdsPhotoCard
              fileName="brainstem.jpg"
              alt="Omurilik soğanı"
              label="Beyin Sapı Bölgesi"
              accentColor={DDS_COLORS.sky}
              imgHeightClass="h-[190px]"
              className="my-2"
            />
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-[16px] font-extrabold text-sky-950">
              Solunum, dolaşım, sindirim ve yutma gibi hayati faaliyetleri düzenler.
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 14 — HORMON NEDİR? */
export function DdsScene14Hormones(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const glandCue = hasReachedCue(props, 'hormon adı verilen', 0.28);
  const bloodCue = hasReachedCue(props, 'doğrudan kana verilir', 0.48);
  const targetCue = hasReachedCue(props, 'hedef organlara taşınır', 0.66);
  const flowP = easeOutCubic(cueProgress(props, 'doğrudan kana verilir', 0.45, 0.92, 2.2));

  return (
    <DdsStage
      ariaLabel="Hormonlar ve kan yoluyla taşınması"
      title="Hormonlar Kan Yoluyla Taşınır"
      rightTag="İç Salgı Bezleri"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="human-endocrine-system.jpg"
            alt="İnsan endokrin sistemi"
            label="İç Salgı Bezleri"
            sublabel="SEER Training"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 p-4 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[13px] font-extrabold text-rose-900">
                Kan Dolaşımı ile Taşınma
              </span>
              <span className="text-[14px] font-bold text-slate-600">
                {targetCue ? 'Hedef Organa Ulaştı' : bloodCue ? 'Kana Verildi' : glandCue ? 'Hormon Üretimi' : 'Endokrin Sistem'}
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
              <svg viewBox="0 0 560 220" className="w-full h-full">
                {/* Kan damarı */}
                <rect x="75" y="88" width="410" height="44" rx="22" fill="#FFE4E6" stroke="#E11D48" strokeWidth="3" />
                {/* İç salgı bezi */}
                <circle cx="95" cy="110" r="36" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
                <text x="95" y="107" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">İç Salgı</text>
                <text x="95" y="124" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">Bezi</text>

                {/* Hedef Organ */}
                <circle cx="465" cy="110" r="36" fill={targetCue ? '#D1FAE5' : '#F1F5F9'} stroke="#059669" strokeWidth="3" />
                <text x="465" y="107" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">Hedef</text>
                <text x="465" y="124" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">Organ</text>

                {/* Hareket eden hormon parçacıkları */}
                {bloodCue &&
                  [0, 0.16, 0.32].map((offset, idx) => {
                    const localP = Math.max(0, Math.min(1, flowP - offset));
                    return (
                      <circle
                        key={idx}
                        cx={r2(lerp(145, 415, localP))}
                        cy={idx === 1 ? 102 : idx === 2 ? 118 : 110}
                        r="7"
                        fill="#0284C7"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    );
                  })}

                <text x="280" y="165" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="800">
                  Kan Damarı (Yavaş ve Uzun Süreli Düzenleme)
                </text>
              </svg>
            </div>
          </div>

          <CueReveal visible={targetCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-3 text-[15px] font-bold text-emerald-950">
              <Brain className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>Sinir sistemi hızlıdır; hormonlar ise daha yavaş ve uzun süreli düzenleme yapar.</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}
