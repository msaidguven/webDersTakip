'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ArticulatedArmSvg,
  CueReveal,
  DHS_COLORS,
  DhsPhotoCard,
  DhsStage,
  FlowArrow,
  r2,
} from './shared';

/** SAHNE 01 — BİR HAREKETİN ARKASINDAKİ GİZLİ MEKANİZMA */
export function DhsScene01GizliMekanizma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const reachP = easeOutCubic(cueProgress(props, 'kalemi almak', 0.0, 0.25, 1.4));
  const muscleCue = hasReachedCue(props, 'yalnızca kol kasların mı', 0.28);
  const boneJointCue = hasReachedCue(props, 'kemiklerin ve eklemlerin', 0.52);
  const threeStructCue = hasReachedCue(props, 'üç temel yapı', 0.78);

  const zoomScale = lerp(1, 1.14, easeInOutCubic(cueProgress(props, 'yalnızca kol kasların mı', 0.28, 0.6, 1.8)));
  const flexion = lerp(0.1, 0.58, reachP);

  return (
    <DhsStage
      ariaLabel="Bir hareketin arkasındaki gizli mekanizma"
      title="Elini Kaldırmanı Gerçekte Ne Sağlıyor?"
      rightTag="Merak Kancası"
      caption={threeStructCue ? 'Destek ve Hareket Sistemi: Kemik · Eklem · Kas' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Kaleme uzanan kol ve anatomik katmanların açılışı */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[13px] font-extrabold text-teal-900">
              Anatomik Yakınlaşma
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {threeStructCue ? 'Eş Güdümlü 3 Yapı' : boneJointCue ? 'Kemik & Eklem' : muscleCue ? 'Kas Katmanı' : 'Kaleme Uzanma'}
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 360" className="w-full h-full">
              {/* Masa ve kalem */}
              <rect x="380" y="255" width="210" height="14" rx="7" fill="#CBD5E1" />
              <g transform={`translate(${r2(lerp(470, 440, reachP))}, 244) rotate(-8)`}>
                <rect x="-45" y="-5" width="90" height="10" rx="4" fill="#0284C7" />
                <polygon points="45,-5 58,0 45,5" fill="#FDE68A" />
              </g>

              {/* Eklemli kol modeli */}
              <ArticulatedArmSvg
                cx={230}
                cy={230}
                flexion={flexion}
                scale={zoomScale}
                highlightBone={boneJointCue || threeStructCue}
                highlightJoint={boneJointCue || threeStructCue}
                highlightBiceps={muscleCue || threeStructCue}
                highlightTriceps={muscleCue || threeStructCue}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: Sırayla açılan keşif soruları ve başlık bandı */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-teal-500/40 shadow-sm p-4">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
              Soru
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
              Elini kaldırmanı gerçekte ne sağlıyor?
            </div>
          </div>

          <CueReveal visible={muscleCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-rose-950">Yalnızca kaslar mı?</span>
              <span className="text-[14px] font-bold text-rose-700">Kuvvet üretir</span>
            </div>
          </CueReveal>

          <CueReveal visible={boneJointCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-amber-950">Kemik ve Eklemler?</span>
              <span className="text-[14px] font-bold text-amber-800">Destek & Bağlantı</span>
            </div>
          </CueReveal>

          <CueReveal visible={threeStructCue}>
            <div className="rounded-xl bg-teal-600 text-white px-4 py-3 shadow-sm">
              <div className="text-[12px] font-bold uppercase tracking-wider text-teal-100">
                11. Sınıf Biyoloji
              </div>
              <div className="text-[20px] font-black">Destek ve Hareket Sistemi</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 02 — HAREKETİN ÜÇ TEMEL YAPISI */
export function DhsScene02UcTemelYapi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const boneActive = hasReachedCue(props, 'Kemikler', 0.22);
  const jointActive = hasReachedCue(props, 'Eklemler', 0.44);
  const muscleActive = hasReachedCue(props, 'Kaslar ise', 0.65);
  const allActive = hasReachedCue(props, 'üç yapıdan herhangi birinin', 0.84);

  const flexion = allActive ? 0.65 : muscleActive ? 0.45 : jointActive ? 0.25 : 0.08;

  return (
    <DhsStage
      ariaLabel="Hareketin üç temel yapısı"
      title="Hareketin Üç Temel Yapısı"
      rightTag="Eş Güdümlü Çalışma"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Wikimedia İnsan İskeleti + Kol Anatomisi */}
        <div className="col-span-3 flex flex-col min-h-0">
          <DhsPhotoCard
            src="insan-iskeleti-on-gorunum.svg"
            alt="İnsan iskeleti önden görünüm"
            label="İskelet Sistemi"
            sublabel="Vücuda mekanik destek sağlayan kemik çatısı"
            accentColor={DHS_COLORS.amber}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        {/* Orta: Katmanlı Kol Modeli */}
        <div className="col-span-5 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[14px] font-extrabold text-slate-700 mb-1 shrink-0">
            Üç Katmanlı Hareket Modeli
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
            <svg viewBox="0 0 460 360" className="w-full h-full">
              <ArticulatedArmSvg
                cx={165}
                cy={235}
                flexion={flexion}
                scale={0.96}
                highlightBone={boneActive || allActive}
                highlightJoint={jointActive || allActive}
                highlightBiceps={muscleActive || allActive}
                highlightTriceps={allActive}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: Sıralı Görev Kartları */}
        <div className="col-span-4 flex flex-col justify-center gap-3.5 min-h-0">
          <CueReveal visible={boneActive}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">1. Yapı</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Kemik: Mekanik destek</div>
              <div className="text-[15px] font-medium text-slate-700 mt-1">
                Vücuda şekil verir ve kaslar için tutunma yüzeyi oluşturur.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={jointActive}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">2. Yapı</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Eklem: Bağlantı ve hareket</div>
              <div className="text-[15px] font-medium text-slate-700 mt-1">
                Kemikleri birbirine bağlar ve dönme eksenini belirler.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={muscleActive}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-rose-800">3. Yapı</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Kas: Kuvvet üretimi</div>
              <div className="text-[15px] font-medium text-slate-700 mt-1">
                Kasılıp gevşeyerek kemiklere çekme kuvveti uygular.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 03 — EKLEMLER HAREKETİN DÖNME NOKTASIDIR */
export function DhsScene03EklemlerDonmeNoktasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bendP = easeInOutCubic(cueProgress(props, 'dirseğini büktüğünde', 0.28, 0.72, 2.2));
  const axisActive = hasReachedCue(props, 'eklem çevresinde hareket eder', 0.48);
  const angleActive = hasReachedCue(props, 'kolun açısı değişir', 0.68);

  return (
    <DhsStage
      ariaLabel="Eklemler hareketin dönme noktasıdır"
      title="Eklemler Hareketin Dönme Noktasıdır"
      rightTag="Makro Odak"
      caption="Eklem = Bağlantı ve hareket ekseni"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="dirsek-eklemi-yandan.png"
            alt="Dirsek eklemi yandan anatomik görünümü"
            label="Dirsek Eklemi (Wikimedia)"
            sublabel="Humerus, radius ve ulna kemiklerinin eklem bağlantısı"
            accentColor={DHS_COLORS.teal}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-3 flex flex-col min-h-0">
          <DhsPhotoCard
            src="humerus-radius-ulna.png"
            alt="Humerus, radius ve ulna kemikleri"
            label="Kol Kemikleri"
            sublabel="Humerus (üst kol) · Radius & Ulna (ön kol)"
            accentColor={DHS_COLORS.amber}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-5 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="text-[14px] font-extrabold text-teal-800">Dönme Ekseni ve Açı Değişimi</span>
            {angleActive && (
              <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 text-[13px] font-black">
                Açı Küçülüyor
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
            <svg viewBox="0 0 460 340" className="w-full h-full">
              <ArticulatedArmSvg
                cx={160}
                cy={225}
                flexion={lerp(0.05, 0.85, bendP)}
                scale={0.92}
                highlightBone={true}
                highlightJoint={axisActive}
                showAngleArc={angleActive || bendP > 0.15}
              />
            </svg>
          </div>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 04 — KASLAR HAREKET İÇİN KUVVET ÜRETİR */
export function DhsScene04KaslarKuvvetUretir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bicepsActive = hasReachedCue(props, 'biseps kası kasılır', 0.34);
  const tricepsActive = hasReachedCue(props, 'Triseps kasının', 0.56);
  const pullActive = hasReachedCue(props, 'Kolun hareketi', 0.78);
  const flexP = easeInOutCubic(cueProgress(props, 'biseps kası kasılır', 0.34, 0.82, 2.0));

  return (
    <DhsStage
      ariaLabel="Kaslar hareket için kuvvet üretir"
      title="Kaslar Hareket İçin Kuvvet Üretir"
      rightTag="Kasılma ve Gevşeme"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {/* Sol: Wikimedia Biseps-Triseps Anatomisi */}
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="kol-kaslari-biseps-triseps.png"
            alt="Biseps ve triseps kaslarının anatomik görünümü"
            label="Anatomik Kaynak"
            sublabel="Biseps (ön) ve Triseps (arka) antagonist kas çifti"
            accentColor={DHS_COLORS.rose}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        {/* Orta: Öncesi (Düz Kol - t=0'da net) */}
        <div className="col-span-4 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[13px] font-extrabold">
              Başlangıç: Düz Kol
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
            <svg viewBox="0 0 360 320" className="w-full h-full">
              <ArticulatedArmSvg cx={110} cy={205} flexion={0.05} scale={0.8} highlightTriceps={true} />
            </svg>
          </div>
          <div className="mt-2 text-[14px] font-bold text-slate-700 shrink-0">
            Biseps gevşek · Triseps gergin
          </div>
        </div>

        {/* Sağ: Sonrası (Bükülmüş Kol - önce soluk önizleme, cue gelince net) */}
        <div
          className={`col-span-4 rounded-2xl bg-white/95 border-2 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden transition-all duration-500 ${
            bicepsActive ? 'opacity-100 border-rose-400' : 'opacity-30 border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[13px] font-extrabold">
              Kasılma: Bükülmüş Kol
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-rose-50/40 border border-rose-200/70 flex items-center justify-center">
            <svg viewBox="0 0 360 320" className="w-full h-full">
              <ArticulatedArmSvg
                cx={110}
                cy={205}
                flexion={lerp(0.15, 0.88, flexP)}
                scale={0.8}
                highlightBiceps={bicepsActive}
                highlightTriceps={tricepsActive}
                showLeverOverlay={pullActive}
              />
            </svg>
          </div>
          <div className="mt-2 text-[14px] font-bold text-rose-900 shrink-0">
            Kasılma: Kuvvet üretimi · Gevşeme: Eş güdüm
          </div>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 05 — VÜCUDUMUZDAKİ BİYOLOJİK KALDIRAÇ */
export function DhsScene05BiyolojikKaldirac(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const leverActive = hasReachedCue(props, 'kaldıraç sistemlerine benzer', 0.2);
  const fulcrumActive = hasReachedCue(props, 'eklem destek noktasını', 0.42);
  const armActive = hasReachedCue(props, 'Kemik kaldıraç kolu', 0.62);
  const forceActive = hasReachedCue(props, 'Kas ise', 0.78);

  const flexP = easeInOutCubic(cueProgress(props, 'Kas ise', 0.72, 1.0, 1.6));

  return (
    <DhsStage
      ariaLabel="Vücudumuzdaki biyolojik kaldıraç"
      title="Vücudumuzdaki Biyolojik Kaldıraç"
      rightTag="Biyomekanik Model"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-slate-800 mb-2 shrink-0">
            Biyolojik Kol → Mekanik Kaldıraç Dönüşümü
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
            <svg viewBox="0 0 640 350" className="w-full h-full">
              {/* Sol: Biyolojik kol */}
              <ArticulatedArmSvg
                cx={175}
                cy={235}
                flexion={lerp(0.25, 0.72, flexP)}
                scale={0.92}
                highlightJoint={fulcrumActive}
                highlightBone={armActive}
                highlightBiceps={forceActive}
                showLeverOverlay={leverActive}
              />

              {/* Dönüşüm oku */}
              <FlowArrow x1={330} y1={175} x2={385} y2={175} t={leverActive ? 1 : 0.2} color={DHS_COLORS.sky} />

              {/* Sağ: Fiziksel kaldıraç şeması */}
              <g transform="translate(495, 215)" opacity={leverActive ? 1 : 0.25}>
                {/* Destek üçgeni */}
                <polygon
                  points="0,0 -20,38 20,38"
                  fill={fulcrumActive ? DHS_COLORS.teal : '#94A3B8'}
                />
                <text x="0" y="60" textAnchor="middle" fill={DHS_COLORS.ink} fontSize="14" fontWeight="800">
                  Destek (Eklem)
                </text>
                {/* Kaldıraç kolu çubuğu */}
                <g transform={`rotate(${r2(lerp(8, -20, flexP))})`}>
                  <rect
                    x="-20"
                    y="-8"
                    width="155"
                    height="14"
                    rx="7"
                    fill={armActive ? '#F59E0B' : '#CBD5E1'}
                  />
                  {/* Yük */}
                  <rect x="115" y="-34" width="26" height="26" rx="6" fill="#0284C7" />
                  {/* Kuvvet oku */}
                  {forceActive && (
                    <g>
                      <line x1="35" y1="-8" x2="35" y2="-65" stroke={DHS_COLORS.rose} strokeWidth="5" strokeLinecap="round" />
                      <polygon points="35,-76 26,-60 44,-60" fill={DHS_COLORS.rose} />
                    </g>
                  )}
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* Sağ: Eşleştirme Kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={fulcrumActive}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">Destek Noktası</div>
              <div className="text-[22px] font-black text-slate-900 mt-0.5">Eklem = Destek</div>
            </div>
          </CueReveal>

          <CueReveal visible={armActive}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">Sert Gövde</div>
              <div className="text-[22px] font-black text-slate-900 mt-0.5">Kemik = Kaldıraç kolu</div>
            </div>
          </CueReveal>

          <CueReveal visible={forceActive}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-400 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-rose-800">Kuvvet Uygulayıcı</div>
              <div className="text-[22px] font-black text-slate-900 mt-0.5">Kas = Kuvvet</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 06 — KALDIRAÇ SİSTEMİNİN GÜNLÜK HAREKETLERDEKİ ROLÜ */
export function DhsScene06GunlukHareketler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const liftActive = hasReachedCue(props, 'Bir nesneyi kaldırırken', 0.16);
  const walkActive = hasReachedCue(props, 'Yürürken', 0.42);
  const neckActive = hasReachedCue(props, 'Başımızı çevirdiğimizde', 0.66);
  const allActive = hasReachedCue(props, 'eş güdümlü çalışmasıdır', 0.85);

  return (
    <DhsStage
      ariaLabel="Kaldıraç sisteminin günlük hareketlerdeki rolü"
      title="Kaldıraç Sisteminin Günlük Hareketlerdeki Rolü"
      rightTag="Üç Farklı Hareket"
      caption={allActive ? 'Temel Prensip: Kemik, kas ve eklemlerin eş güdümlü çalışması' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <CueReveal visible={true} className="flex flex-col min-h-0">
          <DhsPhotoCard
            src="biseps-triseps-anatomi.png"
            alt="Kol kaldırma hareketinde biseps ve triseps"
            label="1. Kaldırma"
            sublabel="Kol kemikleri, dirsek eklemi ve biseps kası birlikte çalışır."
            accentColor={DHS_COLORS.rose}
            imgHeightClass="h-[245px]"
            className={`flex-1 ${liftActive ? 'ring-2 ring-rose-400/60' : ''}`}
          />
        </CueReveal>

        <CueReveal visible={walkActive} className="flex flex-col min-h-0">
          <DhsPhotoCard
            src="diz-eklemi-anatomi.svg"
            alt="Yürüme hareketinde diz eklemi"
            label="2. Yürüme"
            sublabel="Bacak kasları ve diz eklemi vücudu ileri taşır."
            accentColor={DHS_COLORS.teal}
            imgHeightClass="h-[245px]"
            className={`flex-1 ${liftActive ? 'ring-2 ring-rose-400/60' : ''}`}
          />
        </CueReveal>

        <CueReveal visible={neckActive} className="flex flex-col min-h-0">
          <DhsPhotoCard
            src="insan-iskeleti-on-gorunum.svg"
            alt="Baş hareketinde boyun omurları ve kafatası"
            label="3. Baş Hareketi"
            sublabel="Boyun omurları, eklemler ve boyun kasları başı çevirir."
            accentColor={DHS_COLORS.sky}
            imgHeightClass="h-[245px]"
            className={`flex-1 ${liftActive ? 'ring-2 ring-rose-400/60' : ''}`}
          />
        </CueReveal>
      </div>
    </DhsStage>
  );
}

/** SAHNE 07 — SİNİR SİSTEMİ KASLAra NASIL KOMUT VERİR? */
export function DhsScene07SinirSistemiKomutu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'duyu nöronları', 0.2);
  const s2 = hasReachedCue(props, 'ara nöronlar', 0.44);
  const s3 = hasReachedCue(props, 'motor nöronlar', 0.65);
  const s4 = hasReachedCue(props, 'kaslara uyarı iletilir', 0.82);

  const pulseX = s4 ? 540 : s3 ? 405 : s2 ? 255 : s1 ? 105 : 70;

  return (
    <DhsStage
      ariaLabel="Sinir sistemi kaslara nasıl komut verir"
      title="Sinir Sistemi Kaslara Nasıl Komut Verir?"
      rightTag="Sinirsel İletim Akışı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Gerçek Motor Nöron Mikroskopik Görüntüsü */}
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="motor-noron-mikroskopik.jpg"
            alt="Motor nöron mikroskobik görüntüsü"
            label="Motor Nöron (CC0)"
            sublabel="Sinir sisteminden kaslara elektriksel uyarı taşıyan nöron"
            accentColor={DHS_COLORS.amber}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        {/* Sağ: Sıralı Sinirsel Akış Diyagramı */}
        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="text-[16px] font-extrabold text-slate-800 shrink-0">
            İletim Yolu: Uyarıdan Harekete
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 680 220" className="w-full h-full">
              {/* Bağlantı okları */}
              <FlowArrow x1={155} y1={105} x2={205} y2={105} t={s2 ? 1 : 0} color={DHS_COLORS.amber} />
              <FlowArrow x1={325} y1={105} x2={375} y2={105} t={s3 ? 1 : 0} color={DHS_COLORS.amber} />
              <FlowArrow x1={495} y1={105} x2={545} y2={105} t={s4 ? 1 : 0} color={DHS_COLORS.rose} />

              {/* Düğümler */}
              <g opacity={s1 ? 1 : 0.25}>
                <rect x="20" y="65" width="135" height="80" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
                <text x="87" y="100" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Duyu nöronu</text>
                <text x="87" y="124" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="700">Uyarıyı alır</text>
              </g>

              <g opacity={s2 ? 1 : 0.2}>
                <rect x="205" y="65" width="120" height="80" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
                <text x="265" y="100" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Ara nöron</text>
                <text x="265" y="124" textAnchor="middle" fill="#075985" fontSize="13" fontWeight="700">Bilgiyi işler</text>
              </g>

              <g opacity={s3 ? 1 : 0.2}>
                <rect x="375" y="65" width="120" height="80" rx="16" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3" />
                <text x="435" y="100" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Motor nöron</text>
                <text x="435" y="124" textAnchor="middle" fill="#115E59" fontSize="13" fontWeight="700">Komutu iletir</text>
              </g>

              <g opacity={s4 ? 1 : 0.2}>
                <rect x="545" y="65" width="120" height="80" rx="16" fill="#FFE4E6" stroke="#E11D48" strokeWidth="3" />
                <text x="605" y="100" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">İskelet kası</text>
                <text x="605" y="124" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="700">Yanıt verir</text>
              </g>

              {/* İlerleyen elektriksel impuls */}
              {s1 && (
                <circle cx={pulseX} cy="42" r="9" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
              )}
            </svg>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-[15px] font-bold text-slate-700 shrink-0">
            Sinirsel komut motor nöronlarla kaslara ulaştığında kasılma süreci başlar.
          </div>
        </div>
      </div>
    </DhsStage>
  );
}
