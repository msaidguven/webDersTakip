'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import {
  CinematicCameraLayer,
  DeterministicReveal,
  FEM_COLORS,
  FemStage,
  FlowArrow,
  MoleculePill,
  QuizOptionCard,
  r2,
  ThinkTimerPill,
} from './shared';

/** SAHNE 19 — HIZLI KONTROL SORU 2 (BİY.10.1.10) */
export function FemScene19SoruMetabolizma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerFallback = 0.79;
  const revealed = hasReachedCue(props, 'Doğru cevap C', answerFallback);
  const remSec = cueRemainingSec(props, 'Doğru cevap C', answerFallback);
  const timerActive = !revealed && hasReachedCue(props, 'tam dinlenmede enerji', 0.56);
  const timerVal = Math.max(1, Math.min(4, Math.ceil(remSec)));

  return (
    <FemStage
      ariaLabel="Hızlı kontrol enerji metabolizma sorusu"
      title="Hızlı Kontrol: Enerji-Metabolizma"
      rightTag="Soru 2 · BİY.10.1.10"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm px-6 py-4">
          <div className="text-[24px] font-black text-slate-900">
            Enerji ve metabolizma ilişkisi için hangisi doğrudur?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <QuizOptionCard letter="A" text="Besin bağları ATP olmadan doğrudan kullanılır" isCorrect={false} revealed={revealed} />
          <QuizOptionCard letter="B" text="Yağlar gram başına en az enerjiyi verir" isCorrect={false} revealed={revealed} />
          <QuizOptionCard letter="C" text="Katabolizmadan üretilen ATP anabolizmayı besler" isCorrect={true} revealed={revealed} />
          <QuizOptionCard letter="D" text="Tam dinlenmede enerji harcaması sıfırdır" isCorrect={false} revealed={revealed} />
        </div>

        <div className="flex items-center justify-center min-h-[60px]">
          {!revealed && timerActive && (
            <ThinkTimerPill value={timerVal} progress={1 - clamp01(remSec / 4)} />
          )}
          {revealed && (
            <div className="w-full rounded-2xl bg-emerald-50 border-2 border-emerald-500 px-6 py-3.5 text-center text-[20px] font-black text-emerald-950">
              Doğru Cevap C: Yapım (anabolizma) tepkimeleri yıkımdan gelen ATP enerjisine bağlıdır.
            </div>
          )}
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 20 — BÜTÜNCÜL BİLİMSEL MODEL */
export function FemScene20ButunculSentez(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const glycT = easeOutCubic(cueProgress(props, 'glikolizle piruvata', 0.14, 0.36, 0.8));
  const fermT = easeOutCubic(cueProgress(props, 'Oksijen yoksa fermantasyonla', 0.34, 0.62, 1.0));
  const aerT = easeOutCubic(cueProgress(props, 'Oksijen varsa mitokondride', 0.58, 0.84, 1.0));
  const metaT = easeOutCubic(cueProgress(props, 'yaşamsal metabolizma', 0.78, 0.96, 0.8));

  return (
    <FemStage
      ariaLabel="Bütüncül bilimsel model"
      title="Bütüncül Bilimsel Model"
      rightTag="BİY.10.1.9 & BİY.10.1.10"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 390" className="w-full h-full">
          {/* Besinler */}
          <MoleculePill cx={125} cy={195} text="Besinler" bg="#FEF3C7" border="#D97706" width={160} height={52} fontSize={20} />
          <FlowArrow x1={210} y1={195} x2={275} y2={195} t={Math.max(0.4, glycT)} color={FEM_COLORS.teal} />

          {/* Glikoliz */}
          <g transform="translate(365, 195)">
            <rect x="-86" y="-48" width="172" height="96" rx="22" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Glikoliz</text>
            <text x="0" y="24" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="800">→ 2 Piruvat</text>
          </g>

          {/* Upper branch: Aerobic */}
          <FlowArrow x1={456} y1={172} x2={545} y2={108} t={aerT} color={FEM_COLORS.emerald} />
          <g opacity={r2(Math.max(0.25, aerT))}>
            <MoleculePill cx={675} cy={104} text="O₂ Var: Solunum" bg="#D1FAE5" border="#059669" width={240} height={50} fontSize={19} />
            <FlowArrow x1={800} y1={104} x2={875} y2={165} t={aerT} color={FEM_COLORS.emerald} />
            <text x="675" y="152" textAnchor="middle" fill="#047857" fontSize="17" fontWeight="900">~30–32 ATP (Mitokondri)</text>
          </g>

          {/* Lower branch: Fermentation */}
          <FlowArrow x1={456} y1={218} x2={545} y2={282} t={fermT} color={FEM_COLORS.amber} />
          <g opacity={r2(Math.max(0.25, fermT))}>
            <MoleculePill cx={675} cy={286} text="O₂ Yok: Fermantasyon" bg="#FEF3C7" border="#D97706" width={250} height={50} fontSize={19} />
            <FlowArrow x1={805} y1={286} x2={875} y2={225} t={fermT} color={FEM_COLORS.amber} />
            <text x="675" y="336" textAnchor="middle" fill="#92400E" fontSize="17" fontWeight="900">Net 2 ATP + NAD⁺ Yenileme</text>
          </g>

          {/* Right: ATP -> Metabolism */}
          <g transform="translate(970, 195)" opacity={r2(Math.max(0.3, metaT))}>
            <rect x="-110" y="-66" width="220" height="132" rx="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
            <text x="0" y="-14" textAnchor="middle" fill="#0F172A" fontSize="28" fontWeight="900">ATP</text>
            <text x="0" y="16" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="800">Metabolizma</text>
            <text x="0" y="42" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">Hareket · Onarım · Isı</text>
          </g>
        </svg>
      </div>
    </FemStage>
  );
}

/** SAHNE 21 — HIZLI KONTROL SORU 3 (KARŞILAŞTIRMA) */
export function FemScene21SoruKarsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerFallback = 0.74;
  const revealed = hasReachedCue(props, 'Doğru cevap A', answerFallback);
  const remSec = cueRemainingSec(props, 'Doğru cevap A', answerFallback);
  const timerActive = !revealed && hasReachedCue(props, 'mitokondride gerçekleşmesi', 0.48);
  const timerVal = Math.max(1, Math.min(4, Math.ceil(remSec)));

  return (
    <FemStage
      ariaLabel="Hızlı kontrol ortak özellik sorusu"
      title="Hızlı Kontrol: Ortak Özellik"
      rightTag="Soru 3 · BİY.10.1.9"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm px-6 py-4">
          <div className="text-[24px] font-black text-slate-900">
            Etil alkol ve laktik asit fermantasyonunda hangisi ortaktır?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <QuizOptionCard letter="A" text="NAD⁺ koenziminin yenilenmesi" isCorrect={true} revealed={revealed} />
          <QuizOptionCard letter="B" text="CO₂ gazı çıkışı olması" isCorrect={false} revealed={revealed} />
          <QuizOptionCard letter="C" text="Asetaldehit ara maddesi oluşumu" isCorrect={false} revealed={revealed} />
          <QuizOptionCard letter="D" text="Mitokondride gerçekleşmesi" isCorrect={false} revealed={revealed} />
        </div>

        <div className="flex items-center justify-center min-h-[60px]">
          {!revealed && timerActive && (
            <ThinkTimerPill value={timerVal} progress={1 - clamp01(remSec / 4)} />
          )}
          {revealed && (
            <div className="w-full rounded-2xl bg-emerald-50 border-2 border-emerald-500 px-6 py-3.5 text-center text-[20px] font-black text-emerald-950">
              Doğru Cevap A: Her iki yol da NAD⁺ yenileyerek glikolizin sürmesini sağlar.
            </div>
          )}
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 22 — KAPANIŞ */
export function FemScene22Kapanis(props: PreviewSceneProps) {
  const { thumbnail, progress } = props;
  const c2 = cueProgress(props, 'bilimsel deneylerle', 0.25, 0.55, 0.7);
  const c3 = cueProgress(props, 'Dengeli beslenme', 0.58, 0.88, 0.7);

  return (
    <FemStage
      ariaLabel="Yaşamın enerji dengesi kapanış"
      title="Yaşamın Enerji Dengesi"
      rightTag="Konu Özeti"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden bg-slate-100 p-1 flex items-center justify-center">
            <CinematicCameraLayer progress={progress} preset="zoom-out" zoomFrom={1.06} zoomTo={1.0}>
              <img
                src={videoAssetUrl('fermantasyon-ve-enerji-metabolizma-iliskisi/eukaryotic-cell.jpg')}
                alt="Ökaryot hücre floresan mikroskop görüntüsü"
                className="w-full h-full object-contain rounded-lg"
              />
            </CinematicCameraLayer>
          </div>
          <div className="mt-2.5 text-[18px] font-bold text-slate-800 shrink-0">
            Her canlı hücrede kesintisiz enerji dönüşümü
          </div>
        </div>

        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border-2 border-teal-500 p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-teal-800 uppercase tracking-wider">1 · Fermantasyon</div>
            <div className="text-[22px] font-black text-slate-900 mt-1">
              Oksijensiz ortamda NAD⁺ yenilenir ve net 2 ATP üretilir.
            </div>
          </div>

          <DeterministicReveal t={c2}>
            <div className="rounded-2xl bg-white/95 border-2 border-amber-500 p-5 shadow-sm">
              <div className="text-[16px] font-extrabold text-amber-800 uppercase tracking-wider">2 · Bilimsel Deney</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                CO₂ çıkışı, kontrol grubu ve sıcaklık etkisiyle kanıtlanır.
              </div>
            </div>
          </DeterministicReveal>

          <DeterministicReveal t={c3}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="text-[16px] font-extrabold text-emerald-800 uppercase tracking-wider">3 · Enerji Dengesi</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                Dengeli beslenme ve hareket, metabolizma sağlığını korur.
              </div>
            </div>
          </DeterministicReveal>
        </div>
      </div>
    </FemStage>
  );
}
