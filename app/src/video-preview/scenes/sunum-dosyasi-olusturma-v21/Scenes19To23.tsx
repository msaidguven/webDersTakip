'use client';

import React from 'react';
import { ArrowRight, Check, CheckCircle2, Sparkles, ThumbsUp, XCircle } from 'lucide-react';
import { cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, SampleGeoGraphic, ThinkTimerBar, useV21Sfx, V21_COLORS } from './shared';

/**
 * s19 — before-after
 * Yapıcı geri bildirim: "Kötü olmuş" -> Güçlü yön + Açık öneri -> Slayt gelişir.
 */
export function S19GeriBildirimScene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'kötü olmuş', fallbackProgress: 0.14 },
    { phrase: 'güçlü yönünü', fallbackProgress: 0.36 },
    { phrase: 'açık bir öneri', fallbackProgress: 0.62 },
    { phrase: 'yapıcı geri bildirim', fallbackProgress: 0.84 },
  ]);

  useV21Sfx(stage === 3, props.isPlaying, 'victory', 0.2);

  const showStrength = stage >= 2;
  const showSuggestion = stage >= 3;
  const showConcept = stage >= 4;

  return (
    <BilisimStage
      ariaLabel="Yapıcı geri bildirim örneği"
      title="Kırmadan geliştir"
      caption="Güçlü yönü söyle, ardından geliştirici açık bir öneri ver"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[96px] right-[96px] top-[156px] h-[315px] flex items-center gap-10">
        {/* Slide being reviewed */}
        <div
          className="w-[460px] h-full rounded-2xl bg-white border-2 p-7 flex flex-col justify-between shadow-md shrink-0"
          style={{ borderColor: showSuggestion ? V21_COLORS.success : V21_COLORS.borderStrong }}
        >
          <div className="text-[24px] font-black text-slate-900">Enerji Tasarrufu</div>
          <div className="flex items-center gap-5 my-auto">
            <div
              className="flex-1 font-bold text-slate-700 leading-snug"
              style={{ fontSize: showSuggestion ? 24 : 18 }}
            >
              Gereksiz lambaları kapatmak enerji tasarrufu sağlar.
            </div>
            <div
              className="rounded-xl p-1"
              style={{
                border: showStrength ? `3px solid ${V21_COLORS.success}` : '3px solid transparent',
              }}
            >
              <SampleGeoGraphic width={150} height={115} tint={V21_COLORS.info} />
            </div>
          </div>
          <div className="text-[18px] font-semibold text-slate-500">
            {showSuggestion ? 'Yazı büyütüldü, okunaklı!' : 'İncelenen slayt'}
          </div>
        </div>

        {/* Feedback transformation */}
        <div className="flex-1 flex flex-col gap-4">
          {!showStrength && (
            <div className="p-5 rounded-2xl border-2 border-rose-300 bg-rose-50 flex items-center gap-3 text-[22px] font-bold text-rose-700">
              <XCircle size={26} />
              <span>&ldquo;Slaydın kötü olmuş.&rdquo; (Belirsiz ve kırıcı)</span>
            </div>
          )}

          {showStrength && (
            <div className="p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50 flex items-center gap-3 text-[20px] font-bold text-emerald-900">
              <ThumbsUp size={24} color={V21_COLORS.success} />
              <span>1. Güçlü yön: Görselin konuya çok uygun.</span>
            </div>
          )}

          {showSuggestion && (
            <div className="p-5 rounded-2xl border-2 border-indigo-300 bg-indigo-50 flex items-center gap-3 text-[20px] font-bold text-indigo-900">
              <ArrowRight size={24} color={V21_COLORS.accent} />
              <span>2. Açık öneri: Yazıyı büyütürsen daha rahat okunur.</span>
            </div>
          )}

          {showConcept && (
            <div className="px-5 py-3 rounded-xl bg-slate-900 text-white text-[20px] font-black text-center">
              Yapıcı geri bildirim = Güven + Yol gösterme
            </div>
          )}
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s20 — timeline-map
 * Konu özeti: Planla | Tasarla | Destekle | Kaynak göster | Kaydet | Değerlendir
 */
export function S20OzetScene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'taslak çıkar', fallbackProgress: 0.16 },
    { phrase: 'sade metin', fallbackProgress: 0.36 },
    { phrase: 'efektleri ölçülü', fallbackProgress: 0.56 },
    { phrase: 'kaynakçanı ekle', fallbackProgress: 0.72 },
    { phrase: 'yedekle ve değerlendir', fallbackProgress: 0.86 },
  ]);

  useV21Sfx(stage >= 1, props.isPlaying, 'tick', 0.18, 1 + stage * 0.05);

  const stops = ['Planla', 'Tasarla', 'Destekle', 'Kaynak göster', 'Kaydet', 'Değerlendir'];
  const activeIdx = Math.min(stops.length - 1, stage);

  return (
    <BilisimStage
      ariaLabel="Sunum oluşturma süreci özeti"
      title="Sunum yolculuğu"
      caption="Planla · Tasarla · Destekle · Kaynak göster · Kaydet · Değerlendir"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[72px] right-[72px] top-[175px] flex flex-col gap-10">
        {/* Route track */}
        <div className="relative flex items-center justify-between px-4">
          <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-2 bg-slate-200 rounded-full" />
          <div
            className="absolute left-10 top-1/2 -translate-y-1/2 h-2 rounded-full bg-indigo-600"
            style={{ width: `${Math.round((activeIdx / (stops.length - 1)) * 88)}%` }}
          />
          {stops.map((label, idx) => {
            const done = idx < activeIdx;
            const active = idx === activeIdx;
            return (
              <div key={label} className="relative z-10 flex flex-col items-center gap-2.5">
                <div
                  className="rounded-full border-2 flex items-center justify-center font-black"
                  style={{
                    width: active ? 56 : 42,
                    height: active ? 56 : 42,
                    backgroundColor: active ? V21_COLORS.accent : done ? V21_COLORS.success : '#FFFFFF',
                    borderColor: active ? V21_COLORS.accent : done ? V21_COLORS.success : V21_COLORS.borderStrong,
                    color: active || done ? '#FFFFFF' : V21_COLORS.muted,
                    fontSize: 19,
                  }}
                >
                  {done ? <Check size={20} /> : idx + 1}
                </div>
                <span
                  className="font-bold whitespace-nowrap"
                  style={{
                    fontSize: active ? 20 : 18,
                    color: active ? V21_COLORS.accent : V21_COLORS.text,
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Traveling slide card */}
        <div className="mx-auto w-[540px] h-[140px] rounded-2xl bg-white border-2 border-indigo-200 shadow-md px-8 flex items-center justify-between">
          <div>
            <div className="text-[18px] font-bold text-indigo-600 uppercase">Adım {activeIdx + 1}</div>
            <div className="text-[28px] font-black text-slate-900 mt-0.5">{stops[activeIdx]}</div>
          </div>
          <CheckCircle2 size={42} color={activeIdx === stops.length - 1 ? V21_COLORS.success : V21_COLORS.accent} />
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s21 — knowledge-challenge
 * Kontrol 1 (oran): 3 sn düşün -> Cevap: en-boy oranını koruyarak köşe tutamacından.
 */
export function S21Kontrol1Scene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'neresinden büyütürsün', fallbackProgress: 0.40 },
    { phrase: 'Düşün', fallbackProgress: 0.46 },
    { phrase: 'Cevap:', fallbackProgress: 0.68 },
    { phrase: 'köşe tutamacından', fallbackProgress: 0.84 },
  ]);

  const showAnswer = hasReachedCue(props, 'Cevap:', 0.68);
  const timerActive = stage === 2 && !showAnswer;
  const growT = showAnswer ? easeOutCubic(stage >= 4 ? 1 : stageProgress) : 0;

  useV21Sfx(showAnswer, props.isPlaying, 'victory', 0.22);

  return (
    <BilisimStage
      ariaLabel="Kontrol sorusu: görsel büyütme"
      title="Kontrol: oran"
      caption="Görselin şekli bozulmasın diye neresinden büyütürsün?"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[140px] right-[140px] top-[156px] h-[305px] flex items-center justify-center gap-14">
        <div
          className="relative rounded-2xl bg-white border-2 p-4 shadow-md"
          style={{
            borderColor: showAnswer ? V21_COLORS.success : V21_COLORS.accent,
            transform: `scale(${lerp(1, 1.18, growT).toFixed(2)})`,
          }}
        >
          <SampleGeoGraphic width={250} height={175} tint={V21_COLORS.accent} />
          {/* 4 corner handles */}
          <span className="absolute -top-2 -left-2 w-4 h-4 rounded-sm border-2 border-indigo-600 bg-white" />
          <span className="absolute -top-2 -right-2 w-4 h-4 rounded-sm border-2 border-indigo-600 bg-white" />
          <span className="absolute -bottom-2 -left-2 w-4 h-4 rounded-sm border-2 border-indigo-600 bg-white" />
          <span
            className="absolute -bottom-2.5 -right-2.5 w-5 h-5 rounded-sm border-2"
            style={{
              borderColor: showAnswer ? V21_COLORS.success : V21_COLORS.accent,
              backgroundColor: showAnswer ? V21_COLORS.success : '#FFFFFF',
            }}
          />
        </div>

        {showAnswer && (
          <div className="max-w-[360px] p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-sm space-y-2">
            <div className="text-[20px] font-black text-emerald-800 flex items-center gap-2">
              <CheckCircle2 size={22} /> Doğru Cevap
            </div>
            <div className="text-[22px] font-extrabold text-slate-900 leading-snug">
              En-boy oranını koruyarak köşe tutamacından
            </div>
          </div>
        )}
      </div>

      {!props.thumbnail && timerActive && <ThinkTimerBar y={592} label="Düşün" progress={stageProgress} />}
    </BilisimStage>
  );
}

/**
 * s22 — spatial-transformation
 * Kontrol 2 (hareket): Etiketsiz geçiş -> 3 sn düşün -> Cevap: geçiş vs Animasyon.
 */
export function S22Kontrol2Scene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'harekete ne denir', fallbackProgress: 0.42 },
    { phrase: 'Düşün', fallbackProgress: 0.48 },
    { phrase: 'Cevap: geçiş', fallbackProgress: 0.68 },
    { phrase: 'nesnenin hareketi', fallbackProgress: 0.84 },
  ]);

  const showAnswer = hasReachedCue(props, 'Cevap: geçiş', 0.68);
  const showAnimCompare = hasReachedCue(props, 'nesnenin hareketi', 0.84);
  const timerActive = stage === 2 && !showAnswer;

  useV21Sfx(showAnswer, props.isPlaying, 'victory', 0.22);

  const slideShift = stage <= 1 ? lerp(0, -140, easeInOutCubic(stageProgress)) : -140;

  return (
    <BilisimStage
      ariaLabel="Kontrol sorusu: geçiş ve animasyon"
      title="Kontrol: hareket"
      caption="Bir slayttan diğerine geçerken görülen harekete ne denir?"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[156px] h-[305px] grid grid-cols-2 gap-10">
        {/* Left: Unlabeled slide transition -> reveals 'Geçiş' */}
        <div
          className="rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between overflow-hidden"
          style={{ borderColor: showAnswer ? V21_COLORS.success : V21_COLORS.accent }}
        >
          <div className="text-[22px] font-black" style={{ color: showAnswer ? V21_COLORS.success : V21_COLORS.muted }}>
            {showAnswer ? 'Cevap: Geçiş' : 'Bu hareket ne?'}
          </div>
          <div className="relative h-[165px] rounded-xl bg-slate-100 border overflow-hidden flex items-center" style={{ borderColor: V21_COLORS.border }}>
            <div className="flex gap-4 px-4" style={{ transform: `translateX(${slideShift.toFixed(1)}px)` }}>
              <div className="w-[190px] h-[120px] rounded-xl bg-white border p-4 shrink-0 font-bold text-[19px] text-slate-700 flex items-center">
                Slayt A
              </div>
              <div className="w-[190px] h-[120px] rounded-xl bg-indigo-50 border-2 border-indigo-400 p-4 shrink-0 font-bold text-[19px] text-indigo-900 flex items-center">
                Slayt B
              </div>
            </div>
          </div>
          <div className="text-[18px] font-semibold text-slate-600">Slaytlar arası hareket</div>
        </div>

        {/* Right: Object animation comparison revealed after answer */}
        <div
          className="rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between"
          style={{
            borderColor: showAnimCompare ? V21_COLORS.info : V21_COLORS.border,
            opacity: showAnimCompare ? 1 : 0.3,
          }}
        >
          <div className="text-[22px] font-black text-sky-700">
            {showAnimCompare ? 'Animasyon' : 'Karşılaştırma'}
          </div>
          <div className="h-[165px] rounded-xl bg-slate-50 border flex items-center justify-center" style={{ borderColor: V21_COLORS.border }}>
            <div
              className="w-20 h-20 rounded-2xl bg-sky-500 shadow-md"
              style={{
                transform: `translateX(${showAnimCompare ? '40px' : '-40px'})`,
              }}
            />
          </div>
          <div className="text-[18px] font-semibold text-slate-600">Slayt içindeki nesnenin hareketi</div>
        </div>
      </div>

      {!props.thumbnail && timerActive && <ThinkTimerBar y={592} label="Düşün" progress={stageProgress} />}
    </BilisimStage>
  );
}

/**
 * s23 — before-after
 * Kapanış: Düşün ve Yorumla (bolluk mu, sadelik mi?).
 */
export function S23KapanisScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'daha çok ne etkiler', fallbackProgress: 0.25 },
    { phrase: 'bir nedenle açıkla', fallbackProgress: 0.56 },
    { phrase: 'mesajı anlamaya', fallbackProgress: 0.72 },
  ]);

  const showClean = hasReachedCue(props, 'mesajı anlamaya', 0.72);
  const timerActive = stage === 2 && !showClean;

  useV21Sfx(showClean, props.isPlaying, 'victory', 0.22);

  return (
    <BilisimStage
      ariaLabel="Kapanış: bolluk mu sadelik mi?"
      title="Bolluk mu, sadelik mi?"
      tag="Düşün ve Yorumla"
      caption="Güçlü bir sunumda her öge mesajı anlamaya yardım eder"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[130px] right-[130px] top-[154px] h-[310px] rounded-2xl bg-white border-2 p-8 shadow-md flex items-center justify-between gap-10" style={{ borderColor: showClean ? V21_COLORS.success : V21_COLORS.borderStrong }}>
        <div className="flex-1 space-y-4">
          <div className="text-[30px] font-black text-slate-900">
            {showClean ? 'Sade ve Net Mesaj' : 'Bol Görsel mi, Sade Bilgi mi?'}
          </div>
          <p className="text-[21px] font-semibold text-slate-700 leading-snug">
            {showClean
              ? 'Gereksiz süsler çekildi; izleyici doğrudan ana fikre odaklanıyor.'
              : 'Kendi cevabını bir nedenle açıkla.'}
          </p>

          {!showClean && (
            <div className="flex items-center gap-3 pt-1">
              <span className="px-3.5 py-1.5 rounded-xl bg-amber-100 text-amber-800 text-[18px] font-bold flex items-center gap-1.5">
                <Sparkles size={17} /> Fazla efekt
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-rose-100 text-rose-800 text-[18px] font-bold">
                Kalabalık kutular
              </span>
            </div>
          )}
        </div>

        <div className="shrink-0">
          <SampleGeoGraphic
            width={240}
            height={175}
            tint={showClean ? V21_COLORS.success : V21_COLORS.warning}
          />
        </div>
      </div>

      {!props.thumbnail && timerActive && <ThinkTimerBar y={592} label="Yorumla" progress={stageProgress} />}
    </BilisimStage>
  );
}
