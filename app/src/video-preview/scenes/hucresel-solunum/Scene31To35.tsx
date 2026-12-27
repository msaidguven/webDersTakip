'use client';

import React from 'react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import {
  BIO_COLORS,
  BioStage,
  CarbonChain,
  CueReveal,
  FlowArrow,
  MitochondrionVector,
  MoleculePill,
  ThinkTimer,
  r2,
} from './shared';

/** SAHNE 31 — KONTROL SORUSU 1: GLİKOLİZ */
export function HsScene31KontrolGlikoliz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Net kazanç iki ATP', 0.72);
  const remSec = cueRemainingSec(props, 'Net kazanç iki ATP', 0.72);
  const thinkingActive = !showAnswer && remSec <= 4.3;
  const timerProgress = Math.max(0, Math.min(1, 1 - remSec / 4));

  return (
    <BioStage
      ariaLabel="Kontrol sorusu glikoliz"
      title="Kontrol Sorusu 1: Glikoliz"
      rightTag="Kendini Test Et"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border-2 border-sky-300 shadow-sm p-6 text-center">
          <div className="text-[24px] font-black text-slate-900">
            Glikoliz sırasında bir glikoz molekülünden net kaç ATP kazanılır?
          </div>
          <div className="mt-5 flex items-center justify-center gap-6">
            <span className="px-5 py-2.5 rounded-xl bg-amber-100 border border-amber-400 text-[20px] font-black text-amber-950">
              2 ATP Harcanır
            </span>
            <span className="text-[24px] font-black text-slate-400">+</span>
            <span className="px-5 py-2.5 rounded-xl bg-emerald-100 border border-emerald-400 text-[20px] font-black text-emerald-950">
              4 ATP Üretilir
            </span>
          </div>
        </div>

        {/* Düşünme Sayacı veya Çözüm */}
        {!showAnswer ? (
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {thinkingActive ? (
              <svg viewBox="0 0 1120 120" className="w-full h-[110px]">
                <ThinkTimer y={60} label="Düşün" value={Math.max(1, Math.ceil(remSec))} progress={timerProgress} />
              </svg>
            ) : (
              <div className="text-[19px] font-bold text-slate-500">Soruyu dikkatle incele...</div>
            )}
          </div>
        ) : (
          <CueReveal visible={showAnswer}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-md p-6 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-extrabold uppercase tracking-wider text-emerald-700">Çözüm</div>
                <div className="text-[26px] font-black text-emerald-950 mt-1">4 − 2 = 2 ATP</div>
              </div>
              <div className="px-6 py-3 rounded-xl bg-emerald-600 text-white text-[22px] font-black">
                Net Kazanç: 2 ATP
              </div>
            </div>
          </CueReveal>
        )}
      </div>
    </BioStage>
  );
}

/** SAHNE 32 — KONTROL SORUSU 2: OKSİJENSİZ SOLUNUM */
export function HsScene32KontrolOksijensizSolunum(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap oksijensiz', 0.74);
  const remSec = cueRemainingSec(props, 'Doğru cevap oksijensiz', 0.74);
  const thinkingActive = !showAnswer && remSec <= 4.3;
  const timerProgress = Math.max(0, Math.min(1, 1 - remSec / 4));

  return (
    <BioStage
      ariaLabel="Kontrol sorusu oksijensiz solunum"
      title="Kontrol Sorusu 2: Oksijensiz Solunum"
      rightTag="Kendini Test Et"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border-2 border-violet-300 shadow-sm p-6 text-center">
          <div className="text-[22px] font-black text-slate-900 leading-snug">
            ETS kullanan ancak son elektron alıcısı olarak oksijen yerine sülfat kullanan bir bakteri hangi solunum türünü gerçekleştirir?
          </div>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span className="px-4 py-2 rounded-xl bg-violet-100 border border-violet-300 text-[17px] font-black text-violet-950">
              ETS: Var
            </span>
            <span className="px-4 py-2 rounded-xl bg-amber-100 border border-amber-300 text-[17px] font-black text-amber-950">
              Son Alıcı: Sülfat (O₂ değil)
            </span>
          </div>
        </div>

        {!showAnswer ? (
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {thinkingActive ? (
              <svg viewBox="0 0 1120 120" className="w-full h-[110px]">
                <ThinkTimer y={60} label="Düşün" value={Math.max(1, Math.ceil(remSec))} progress={timerProgress} />
              </svg>
            ) : (
              <div className="text-[19px] font-bold text-slate-500">İpuçlarını değerlendir...</div>
            )}
          </div>
        ) : (
          <CueReveal visible={showAnswer}>
            <div className="rounded-2xl bg-violet-50 border-2 border-violet-500 shadow-md p-6 flex items-center justify-between gap-6">
              <div>
                <div className="text-[15px] font-extrabold uppercase tracking-wider text-violet-700">Cevap</div>
                <div className="text-[26px] font-black text-violet-950 mt-1">Oksijensiz Solunum</div>
              </div>
              <div className="text-[18px] font-bold text-violet-900">
                Çünkü ETS kullanılır ancak son elektron alıcısı oksijen değildir.
              </div>
            </div>
          </CueReveal>
        )}
      </div>
    </BioStage>
  );
}

/** SAHNE 33 — KONTROL SORUSU 3: BESİNLER */
export function HsScene33KontrolBesinler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Gliserol glikolizin', 0.58);
  const remSec = cueRemainingSec(props, 'Gliserol glikolizin', 0.58);
  const thinkingActive = !showAnswer && remSec <= 4.3;
  const timerProgress = Math.max(0, Math.min(1, 1 - remSec / 4));

  return (
    <BioStage
      ariaLabel="Kontrol sorusu besinler"
      title="Kontrol Sorusu 3: Besinlerin Katılımı"
      rightTag="Kendini Test Et"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border-2 border-amber-300 shadow-sm p-6 text-center">
          <div className="text-[23px] font-black text-slate-900">
            Yağların solunuma katılmasında gliserol ve yağ asitlerinin izlediği yollar arasındaki fark nedir?
          </div>
        </div>

        {!showAnswer ? (
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {thinkingActive ? (
              <svg viewBox="0 0 1120 120" className="w-full h-[110px]">
                <ThinkTimer y={60} label="Düşün" value={Math.max(1, Math.ceil(remSec))} progress={timerProgress} />
              </svg>
            ) : (
              <div className="text-[19px] font-bold text-slate-500">Yağların iki yapı taşını hatırla...</div>
            )}
          </div>
        ) : (
          <CueReveal visible={showAnswer}>
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-6">
                <div className="text-[15px] font-extrabold uppercase text-teal-700">1. Yol</div>
                <div className="text-[22px] font-black text-teal-950 mt-1">
                  Gliserol → Glikoliz ara basamakları
                </div>
              </div>
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-6">
                <div className="text-[15px] font-extrabold uppercase text-amber-700">2. Yol</div>
                <div className="text-[22px] font-black text-amber-950 mt-1">
                  Yağ Asitleri → Asetil-CoA → Krebs
                </div>
              </div>
            </div>
          </CueReveal>
        )}
      </div>
    </BioStage>
  );
}

/** SAHNE 34 — KONTROL SORUSU 4: FERMANTASYON */
export function HsScene34KontrolFermantasyon(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Etil alkol fermantasyonunda', 0.52);
  const remSec = cueRemainingSec(props, 'Etil alkol fermantasyonunda', 0.52);
  const thinkingActive = !showAnswer && remSec <= 4.3;
  const timerProgress = Math.max(0, Math.min(1, 1 - remSec / 4));

  return (
    <BioStage
      ariaLabel="Kontrol sorusu fermantasyon"
      title="Kontrol Sorusu 4: Fermantasyon"
      rightTag="Kendini Test Et"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border-2 border-teal-300 shadow-sm p-6 text-center">
          <div className="text-[23px] font-black text-slate-900">
            Etil alkol ve laktik asit fermantasyonu arasındaki en belirgin farklardan biri nedir?
          </div>
        </div>

        {!showAnswer ? (
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {thinkingActive ? (
              <svg viewBox="0 0 1120 120" className="w-full h-[110px]">
                <ThinkTimer y={60} label="Düşün" value={Math.max(1, Math.ceil(remSec))} progress={timerProgress} />
              </svg>
            ) : (
              <div className="text-[19px] font-bold text-slate-500">Karbon sayılarını ve gaz çıkışını düşün...</div>
            )}
          </div>
        ) : (
          <CueReveal visible={showAnswer}>
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-5 flex flex-col items-center gap-3">
                <div className="text-[21px] font-black text-amber-950">Etil Alkol Fermantasyonu</div>
                <svg viewBox="0 0 360 90" className="w-full h-[80px]">
                  <CarbonChain cx={90} cy={45} count={3} color={BIO_COLORS.sky} spacing={24} radius={10} />
                  <FlowArrow x1={135} y1={45} x2={220} y2={45} t={1} color={BIO_COLORS.amber} />
                  <CarbonChain cx={280} cy={45} count={2} color={BIO_COLORS.amber} spacing={26} radius={10} />
                </svg>
                <div className="px-4 py-1.5 rounded-full bg-rose-600 text-white text-[16px] font-black">
                  CO₂ Çıkışı VAR
                </div>
              </div>

              <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-5 flex flex-col items-center gap-3">
                <div className="text-[21px] font-black text-sky-950">Laktik Asit Fermantasyonu</div>
                <svg viewBox="0 0 360 90" className="w-full h-[80px]">
                  <CarbonChain cx={90} cy={45} count={3} color={BIO_COLORS.sky} spacing={24} radius={10} />
                  <FlowArrow x1={135} y1={45} x2={215} y2={45} t={1} color={BIO_COLORS.sky} />
                  <CarbonChain cx={280} cy={45} count={3} color={BIO_COLORS.teal} spacing={24} radius={10} />
                </svg>
                <div className="px-4 py-1.5 rounded-full bg-sky-700 text-white text-[16px] font-black">
                  CO₂ Çıkışı YOK (3C korunur)
                </div>
              </div>
            </div>
          </CueReveal>
        )}
      </div>
    </BioStage>
  );
}

/** SAHNE 35 — KAPANIŞ: YAŞAMIN ENERJİ DÖNÜŞÜMÜ */
export function HsScene35KapanisYasaminEnerjisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const distT = easeInOutCubic(cueProgress(props, 'ATP’ye dönüştürülür', 0.15, 0.55, 1.8));
  const showOutro = hasReachedCue(props, 'biliyorsun', 0.72);
  const zoomOut = easeOutCubic(cueProgress(props, 'farklı yollar', 0.35, 0.75, 1.5));

  return (
    <BioStage
      ariaLabel="Kapanış yaşamın enerji dönüşümü"
      title="HÜCRESEL SOLUNUM"
      rightTag="Besinlerden ATP'ye uzanan enerji yolculuğu"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 items-center overflow-hidden">
        {/* Sol: Mitokondri -> Hücre içi ATP dağılımı */}
        <div className="col-span-7 h-full min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 640 360" className="w-full h-full">
            <rect x="20" y="16" width="600" height="328" rx="34" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
            <MitochondrionVector cx={320} cy={180} scale={r2(lerp(0.88, 0.72, zoomOut))} highlightMatrix />
            <FlowArrow x1={230} y1={135} x2={145} y2={88} t={Math.max(0.2, distT)} color={BIO_COLORS.emerald} />
            <FlowArrow x1={410} y1={135} x2={495} y2={88} t={Math.max(0.2, distT)} color={BIO_COLORS.emerald} />
            <FlowArrow x1={230} y1={225} x2={155} y2={274} t={Math.max(0.2, distT)} color={BIO_COLORS.emerald} />
            <FlowArrow x1={410} y1={225} x2={485} y2={274} t={Math.max(0.2, distT)} color={BIO_COLORS.emerald} />
            <MoleculePill cx={115} cy={64} text="ATP → Sentez" bg="#D1FAE5" border="#059669" width={145} height={36} opacity={r2(Math.max(0.35, distT))} />
            <MoleculePill cx={520} cy={64} text="ATP → Aktif Taşıma" bg="#D1FAE5" border="#059669" width={175} height={36} opacity={r2(Math.max(0.35, distT))} />
            <MoleculePill cx={125} cy={296} text="ATP → Hareket" bg="#D1FAE5" border="#059669" width={150} height={36} opacity={r2(Math.max(0.35, distT))} />
            <MoleculePill cx={515} cy={296} text="ATP → Bölünme" bg="#D1FAE5" border="#059669" width={155} height={36} opacity={r2(Math.max(0.35, distT))} />
          </svg>
        </div>

        {/* Sağ: Hücre görseli + Kapanış kartı */}
        <div className="col-span-5 h-full min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 h-[210px] shrink-0 overflow-hidden flex items-center justify-center">
            <img
              src={videoAssetUrl('hucresel-solunum/eukaryotic-cell.jpg')}
              alt="Canlı ökaryot hücre"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>

          <CueReveal visible={showOutro}>
            <div className="rounded-2xl bg-teal-900 text-white p-5 shadow-md">
              <div className="text-[22px] font-black tracking-tight">HÜCRESEL SOLUNUM</div>
              <div className="text-[16px] font-semibold text-teal-100 mt-1">
                Besinlerden ATP&apos;ye uzanan enerji yolculuğu.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}
