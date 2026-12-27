'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Eye, Sparkles, Ticket } from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  DieFace,
  MathStage,
  PhotoCard,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 01 — ÇEKİLİŞTE KAZANMA ŞANSI (knowledge-challenge) */
export function Scene01ProbabilityHook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Elinde bir bilet var', fallbackProgress: 0.16 },
    { phrase: 'Peki kazanma şansını artırmak için', fallbackProgress: 0.42 },
    { phrase: 'Basit olayların olma olasılığı.', fallbackProgress: 0.88 },
  ]);

  const ticketSlideT = easeOutCubic(cueProgress(props, 'Elinde bir bilet var', 0.1, 0.38, 1.2));
  const zoomT = easeInOutCubic(cueProgress(props, 'Peki kazanma şansını artırmak için', 0.38, 0.65, 1.2));
  const showThink = hasReachedCue(props, 'Peki kazanma şansını artırmak için', 0.42) && stage < 3;
  const thinkRem = cueRemainingSec(props, 'Basit olayların olma olasılığı.', 0.88);
  const thinkProg = clamp01(1 - thinkRem / 3.0);
  const showTitle = hasReachedCue(props, 'Basit olayların olma olasılığı.', 0.88);

  useSceneSfx(stage >= 1, props.isPlaying, 'pop', 0.18);
  useSceneSfx(showTitle, props.isPlaying, 'whoosh', 0.22);

  if (thumbnail) {
    return (
      <MathStage ariaLabel="Bir Çekilişte Kazanma Şansın" thumbnail>
        <div className="absolute inset-[30px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-6 gap-6">
          <img
            src={`${ASSET_BASE}/raffle-tickets.jpg`}
            alt="Çekiliş biletleri"
            className="w-44 h-44 object-contain rounded-xl border border-slate-200"
          />
          <div className="text-[28px] font-black text-slate-900">BASİT OLAYLARIN OLMA OLASILIĞI</div>
        </div>
      </MathStage>
    );
  }

  const camScale = lerp(1.0, 1.07, zoomT) - (showTitle ? 0.05 : 0);

  return (
    <MathStage
      ariaLabel="Bir Çekilişte Kazanma Şansın"
      title="Bir Çekilişte Kazanma Şansın"
      tag="Bölüm A · Giriş"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-between gap-4">
        {!showTitle ? (
          <div
            className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch"
            style={{ transform: `scale(${r2(camScale)})`, transformOrigin: '38% 50%' }}
          >
            <PhotoCard
              src={`${ASSET_BASE}/raffle-tickets.jpg`}
              alt="Numaralandırılmış çekiliş biletleri"
              label="Yüzlerce Çekiliş Bileti"
              sublabel="Her biletin numarası farklıdır"
              className="col-span-6"
              imgClassName="object-cover"
            />

            <div className="col-span-6 flex flex-col justify-center gap-4">
              <div className="rounded-2xl bg-white border-2 border-blue-200 p-5 shadow-sm">
                <div className="text-[15px] font-extrabold uppercase tracking-wider text-blue-700">
                  Çekiliş Mekanizması
                </div>
                <div className="mt-3 flex items-center gap-4">
                  <div
                    className="px-4 py-3 rounded-xl bg-amber-50 border-2 border-amber-400 flex items-center gap-2.5 shadow-sm shrink-0"
                    style={{
                      transform: `translateX(${r2(lerp(-18, 0, ticketSlideT))}px)`,
                    }}
                  >
                    <Ticket className="w-6 h-6 text-amber-700" />
                    <span className="text-[20px] font-black text-amber-950">Bilet #042</span>
                  </div>
                  <ArrowRight className="w-6 h-6 text-slate-400 shrink-0" />
                  <div className="flex-1 px-4 py-3 rounded-xl bg-slate-100 border border-slate-300 text-[18px] font-bold text-slate-800">
                    100+ Bilet Havuzu
                  </div>
                </div>
              </div>

              <CueReveal visible={stage >= 2}>
                <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 p-5 shadow-sm">
                  <div className="text-[21px] font-black text-slate-900">
                    Kazanma şansını artırmak için ne yaparsın?
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-[17px] font-bold text-blue-900">
                      Daha fazla bilet almak?
                    </div>
                    <div className="px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-[17px] font-bold text-blue-900">
                      Katılımcı sayısının azalması?
                    </div>
                  </div>
                </div>
              </CueReveal>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="px-12 py-10 rounded-3xl bg-white border-2 border-blue-600 shadow-xl text-center max-w-[880px]">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[16px] font-extrabold uppercase tracking-wider mb-4">
                <Sparkles className="w-4 h-4" />
                8. Sınıf Matematik · Olasılık
              </div>
              <div className="text-[50px] font-black text-slate-900 tracking-tight leading-tight">
                BASİT OLAYLARIN OLMA OLASILIĞI
              </div>
            </div>
          </div>
        )}

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill
              label="Düşün"
              secondsLeft={Math.ceil(thinkRem)}
              progress={thinkProg}
            />
          )}
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 02 — DENEY KAVRAMI (interface-simulation) */
export function Scene02ExperimentDefinition(props: PreviewSceneProps) {
  const showCoinToss = hasReachedCue(props, 'Örneğin bir madeni parayı havaya atmak', 0.45);
  const tossT = easeInOutCubic(cueProgress(props, 'Örneğin bir madeni parayı havaya atmak', 0.42, 0.9, 1.8));
  const showDef = hasReachedCue(props, 'amacıyla yaptığımız eyleme deney denir.', 0.25);

  useSceneSfx(showCoinToss, props.isPlaying, 'whoosh', 0.18);

  const arcY = Number((-Math.sin(tossT * Math.PI) * 110).toFixed(2));
  const spinDeg = Math.round(tossT * 720);

  return (
    <MathStage ariaLabel="Deney Nedir?" title="Deney Nedir?" tag="Temel Kavram 1">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Left: Coin toss simulation */}
        <div className="col-span-6 h-full rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="text-[16px] font-extrabold uppercase tracking-wider text-blue-700">
            Olasılık Deneyi Simülasyonu
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div
              className="w-[156px] h-[156px] rounded-full flex items-center justify-center"
              style={{
                transform: `translateY(${r2(arcY)}px) rotateX(${spinDeg}deg)`,
              }}
            >
              <img
                src={`${ASSET_BASE}/${tossT > 0.35 && tossT < 0.72 ? 'coin-tura.png' : 'coin-yazi.png'}`}
                alt="1 TL madeni para"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>
            <div className="w-56 border-b-4 border-slate-300 mt-8" />
            <div className="text-[16px] font-bold text-slate-600 mt-2">Yatay Zemin</div>
          </div>
        </div>

        {/* Right: Definition */}
        <div className="col-span-6 flex flex-col justify-center gap-5">
          <div className="rounded-2xl bg-white border-2 border-blue-600 p-6 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-[15px] font-extrabold mb-3">
              <Eye className="w-4 h-4" />
              Tanım
            </div>
            <div className="text-[32px] font-black text-slate-900">Deney</div>
            <div className="text-[21px] font-semibold text-slate-700 mt-2 leading-snug">
              Bir durumun sonucunu görmek veya gözlemlemek amacıyla yapılan eylemdir.
            </div>
          </div>

          <CueReveal visible={showDef && showCoinToss}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-5">
              <div className="text-[19px] font-extrabold text-emerald-950">
                Örnek: Madeni parayı havaya atmak
              </div>
              <div className="text-[17px] font-medium text-emerald-900 mt-1">
                Sonucunu gözlemleyebildiğimiz bir olasılık deneyidir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 03 — OLAY KAVRAMI (macro-focus) */
export function Scene03EventDefinition(props: PreviewSceneProps) {
  const showExample = hasReachedCue(props, 'Örneğin paranın üst yüzüne yazı gelmesi', 0.48);
  const zoomT = easeOutCubic(cueProgress(props, 'Örneğin paranın üst yüzüne yazı gelmesi', 0.45, 0.9, 1.2));

  useSceneSfx(showExample, props.isPlaying, 'pop', 0.2);

  return (
    <MathStage ariaLabel="Olay Nedir?" title="Olay Nedir?" tag="Temel Kavram 2">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        <div className="col-span-6 h-full rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div
            className="w-[210px] h-[210px] rounded-full p-3 border-4 transition-all duration-500 flex items-center justify-center"
            style={{
              borderColor: showExample ? '#059669' : '#CBD5E1',
              backgroundColor: showExample ? '#ECFDF5' : '#F8FAFC',
              transform: `scale(${r2(lerp(1, 1.12, zoomT))})`,
            }}
          >
            <img
              src={`${ASSET_BASE}/coin-yazi.png`}
              alt="Madeni para yazı yüzü"
              className="w-full h-full object-contain"
            />
          </div>
          <CueReveal visible={showExample} className="mt-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-black shadow-sm">
              <CheckCircle2 className="w-5 h-5" />
              Üst Yüz: YAZI
            </div>
          </CueReveal>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-5">
          <div className="rounded-2xl bg-white border-2 border-blue-600 p-6 shadow-sm">
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-blue-700">Tanım</div>
            <div className="text-[32px] font-black text-slate-900 mt-1">Olay</div>
            <div className="text-[21px] font-semibold text-slate-700 mt-2 leading-snug">
              Deneyde gerçekleşmesini veya gözlemlemek istediğimiz özel durumdur.
            </div>
          </div>

          <CueReveal visible={showExample}>
            <div className="rounded-2xl bg-blue-50 border border-blue-300 p-5">
              <div className="text-[19px] font-extrabold text-blue-950">
                Deney ≠ Olay
              </div>
              <div className="text-[17px] font-semibold text-blue-900 mt-1">
                Parayı atmak <strong>deney</strong>, üst yüzüne yazı gelmesi <strong>olaydır</strong>.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 04 — ÇIKTI KAVRAMI (before-after) */
export function Scene04OutcomeDefinition(props: PreviewSceneProps) {
  const showYazi = hasReachedCue(props, 'yazı bir çıktıdır.', 0.35);
  const showTura = hasReachedCue(props, 'Tura da diğer çıktıdır.', 0.68);

  useSceneSfx(showYazi, props.isPlaying, 'pop', 0.18);
  useSceneSfx(showTura, props.isPlaying, 'pop', 0.18, 1.1);

  return (
    <MathStage ariaLabel="Çıktı Nedir?" title="Çıktı Nedir?" tag="Temel Kavram 3">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white border border-slate-200 px-6 py-4 shadow-sm flex items-center justify-between">
          <div className="text-[22px] font-black text-slate-900">
            Çıktı: Bir deneyin sonucunda elde edilebilecek sonuçların her biridir.
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-8 items-stretch">
          <div
            className="rounded-3xl bg-white border-2 p-6 flex flex-col items-center justify-center gap-4 shadow-sm transition-all duration-500"
            style={{
              borderColor: showYazi ? '#2563EB' : '#CBD5E1',
              transform: `scale(${showYazi && !showTura ? '1.03' : '1'})`,
            }}
          >
            <img
              src={`${ASSET_BASE}/coin-yazi.png`}
              alt="Madeni para yazı yüzü"
              className="w-[180px] h-[180px] object-contain"
            />
            <div className="px-5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[22px] font-black text-blue-900">
              1. Çıktı: YAZI
            </div>
          </div>

          <div
            className="rounded-3xl bg-white border-2 p-6 flex flex-col items-center justify-center gap-4 shadow-sm transition-all duration-500"
            style={{
              borderColor: showTura ? '#059669' : '#CBD5E1',
              opacity: showTura ? 1 : 0.35,
              transform: `scale(${showTura ? '1.03' : '1'})`,
            }}
          >
            <img
              src={`${ASSET_BASE}/coin-tura.png`}
              alt="Madeni para tura yüzü"
              className="w-[180px] h-[180px] object-contain"
            />
            <div className="px-5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[22px] font-black text-emerald-900">
              2. Çıktı: TURA
            </div>
          </div>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 05 — OLASI DURUMLAR (process-flow) */
export function Scene05PossibleOutcomes(props: PreviewSceneProps) {
  const showMerge = hasReachedCue(props, 'iki olası durum vardır.', 0.5);
  useSceneSfx(showMerge, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Bütün Olası Sonuçlar" title="Bütün Olası Sonuçlar" tag="Temel Kavram 4">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl bg-white border-2 border-blue-200 p-4 flex items-center gap-4 shadow-sm">
              <img src={`${ASSET_BASE}/coin-yazi.png`} alt="Yazı" className="w-20 h-20 object-contain shrink-0" />
              <div>
                <div className="text-[14px] font-bold text-blue-700 uppercase">Çıktı 1</div>
                <div className="text-[24px] font-black text-slate-900">Yazı</div>
              </div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-blue-200 p-4 flex items-center gap-4 shadow-sm">
              <img src={`${ASSET_BASE}/coin-tura.png`} alt="Tura" className="w-20 h-20 object-contain shrink-0" />
              <div>
                <div className="text-[14px] font-bold text-blue-700 uppercase">Çıktı 2</div>
                <div className="text-[24px] font-black text-slate-900">Tura</div>
              </div>
            </div>
          </div>

          <div className="col-span-2 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md">
              <ArrowRight className="w-8 h-8" />
            </div>
          </div>

          <div className="col-span-5">
            <div
              className="rounded-3xl bg-white border-2 p-7 shadow-md transition-all duration-500"
              style={{ borderColor: showMerge ? '#2563EB' : '#CBD5E1' }}
            >
              <div className="text-[15px] font-extrabold uppercase tracking-wider text-blue-700">
                Olası Durumlar Kümesi
              </div>
              <div className="text-[26px] font-black text-slate-900 mt-1">
                Yazı ve Tura
              </div>
              <div className="text-[18px] font-semibold text-slate-600 mt-2">
                Deneyde ortaya çıkabilecek bütün çıktıların tamamıdır.
              </div>
              <CueReveal visible={showMerge} className="mt-5">
                <div className="px-5 py-3 rounded-2xl bg-blue-600 text-white text-[24px] font-black text-center">
                  Toplam: 2 Olası Durum
                </div>
              </CueReveal>
            </div>
          </div>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 06 — PARA VE ZAR DENEYİ (data-visualization) */
export function Scene06CoinDiceComparison(props: PreviewSceneProps) {
  const showDice = hasReachedCue(props, 'Şimdi bir zar düşünelim.', 0.36);
  const showSummary = hasReachedCue(props, 'paranın iki, zarın ise altı olası durumu bulunur.', 0.72);
  const diceFacesT = cueProgress(props, 'Şimdi bir zar düşünelim.', 0.38, 0.7, 2.2);
  const visibleFaces = showDice ? Math.max(1, Math.min(6, Math.ceil(diceFacesT * 6))) : 0;

  useSceneSfx(showDice, props.isPlaying, 'pop', 0.18);
  useSceneSfx(showSummary, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="İki Deney, Farklı Çıktı Sayıları" title="İki Deney, Farklı Çıktı Sayıları" tag="Karşılaştırma">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Left: Coin */}
        <div className="col-span-5 rounded-3xl bg-white border-2 border-blue-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-blue-700">Deney 1</div>
            <div className="text-[26px] font-black text-slate-900">Madeni Para</div>
          </div>
          <div className="flex items-center justify-center gap-6 my-4">
            <div className="flex flex-col items-center gap-2">
              <img src={`${ASSET_BASE}/coin-yazi.png`} alt="Yazı" className="w-28 h-28 object-contain" />
              <span className="text-[18px] font-bold text-slate-800">Yazı</span>
            </div>
            <ArrowRight className="w-6 h-6 text-slate-400" />
            <div className="flex flex-col items-center gap-2">
              <img src={`${ASSET_BASE}/coin-tura.png`} alt="Tura" className="w-28 h-28 object-contain" />
              <span className="text-[18px] font-bold text-slate-800">Tura</span>
            </div>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-blue-50 border border-blue-200 text-center text-[22px] font-black text-blue-900">
            2 Olası Durum
          </div>
        </div>

        {/* Right: Dice */}
        <div className="col-span-7 rounded-3xl bg-white border-2 border-emerald-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-[15px] font-extrabold uppercase tracking-wider text-emerald-700">Deney 2</div>
              <div className="text-[26px] font-black text-slate-900">Altı Yüzlü Zar</div>
            </div>
            <img
              src={`${ASSET_BASE}/dice-six-sided.jpg`}
              alt="Standart altı yüzlü zar"
              className="w-20 h-20 object-contain rounded-xl border border-slate-200 shrink-0"
            />
          </div>

          <CueReveal visible={showDice}>
            <div className="grid grid-cols-6 gap-3 my-3 justify-items-center">
              {([1, 2, 3, 4, 5, 6] as const).map((val) => (
                <div
                  key={val}
                  className="flex flex-col items-center gap-1.5 transition-opacity duration-300"
                  style={{ opacity: val <= visibleFaces ? 1 : 0.15 }}
                >
                  <DieFace value={val} size={62} highlighted={val <= visibleFaces} accent="green" />
                  <span className="text-[17px] font-black text-slate-800">{val}</span>
                </div>
              ))}
            </div>
          </CueReveal>

          <CueReveal visible={showSummary}>
            <div className="px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-[22px] font-black text-emerald-900">
              6 Olası Durum
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 07 — OLAY VE OLASI DURUM AYRIMI (spatial-transformation) */
export function Scene07EventOutcomeDistinction(props: PreviewSceneProps) {
  const showAll = hasReachedCue(props, 'bütün kartlar olası durumları oluşturur.', 0.25);
  const showOdd = hasReachedCue(props, 'Tek sayı gelmesi olayını incelersek', 0.52);
  const showCount = hasReachedCue(props, 'yalnızca beş karttan oluşur.', 0.78);

  useSceneSfx(showOdd, props.isPlaying, 'pop', 0.2);

  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <MathStage ariaLabel="Olay ile Bütün Durumların Farkı" title="Olay ile Bütün Durumların Farkı" tag="0–9 Rakam Kartları">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-between gap-5">
        <div className="flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm p-7 flex flex-col justify-center gap-6">
          <div className="flex items-center justify-between">
            <div className="text-[20px] font-black text-slate-900">
              0’dan 9’a Numaralandırılmış 10 Eş Kart
            </div>
            <div
              className="px-4 py-1.5 rounded-full text-[16px] font-extrabold border transition-colors"
              style={{
                backgroundColor: showAll ? '#DBEAFE' : '#F1F5F9',
                borderColor: showAll ? '#2563EB' : '#CBD5E1',
                color: '#1E3A8A',
              }}
            >
              Olası Durumlar: 10 Kart
            </div>
          </div>

          <div className="grid grid-cols-10 gap-3">
            {digits.map((d) => {
              const isOdd = d % 2 === 1;
              const highlight = showOdd && isOdd;
              const dim = showOdd && !isOdd;
              return (
                <div
                  key={d}
                  className="h-[136px] rounded-2xl border-2 flex flex-col items-center justify-center shadow-sm transition-all duration-500"
                  style={{
                    borderColor: highlight ? '#2563EB' : '#CBD5E1',
                    backgroundColor: highlight ? '#DBEAFE' : '#FFFFFF',
                    transform: highlight ? 'translateY(-14px)' : 'translateY(0px)',
                    opacity: dim ? 0.35 : 1,
                  }}
                >
                  <span className={`text-[38px] font-black ${highlight ? 'text-blue-800' : 'text-slate-900'}`}>
                    {d}
                  </span>
                  {highlight && (
                    <span className="mt-1 text-[13px] font-extrabold text-blue-700 uppercase">Tek</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <CueReveal visible={showCount}>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border-2 border-slate-300 px-6 py-4 flex items-center justify-between">
              <span className="text-[20px] font-bold text-slate-700">Bütün Olası Durumlar</span>
              <span className="text-[28px] font-black text-slate-900">10 Kart</span>
            </div>
            <div className="rounded-2xl bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-sm">
              <span className="text-[20px] font-bold">Tek Sayı Gelmesi Olayı</span>
              <span className="text-[28px] font-black">5 Kart</span>
            </div>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}
