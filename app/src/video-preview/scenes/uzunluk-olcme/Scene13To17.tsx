'use client';

import React from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Equal, Footprints, HelpCircle } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  MathStage,
  PhotoCard,
  ThinkTimerPill,
  UZ_COLORS,
  UnitAxisBar,
  r2,
} from './shared';

/** SAHNE 13 — Yürüyüş Yolu Problemi (knowledge-challenge) */
export function UzunlukScene13(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const totalCue = hasReachedCue(props, 'sıfır tam yüzde dokuz kilometre', 0.12);
  const doneCue = hasReachedCue(props, 'beş yüz desimetrelik kısmı', 0.30);
  const questionCue = hasReachedCue(props, 'kaç metre yol kalmış olabilir', 0.48);
  const hintCue = hasReachedCue(props, 'metreye çevirmemiz', 0.72);

  const walkP = easeOutCubic(
    cueProgress(props, 'beş yüz desimetrelik kısmı', 0.3, 0.65, 1.8)
  );
  const walkerX = lerp(60, 505, walkP);

  return (
    <MathStage
      ariaLabel="Yürüyüş yolu problemi sahnesi"
      title="Yürüyüş Yolunun Ne Kadarı Kaldı?"
      rightTag="Yürüyüş Yolu Problemi"
      caption={questionCue ? 'Toplam: 0,09 km · Tamamlanan: 500 dm · Kalan: ? m' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-5">
        {/* Yatay yürüyüş yolu ölçeği */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[13px] font-extrabold text-amber-900">
              <Footprints className="w-4 h-4" />
              Toplam Yürüyüş Yolu: {totalCue ? '0,09 km' : '...'}
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              Ortak Birim: Metre (m)
            </span>
          </div>

          <svg viewBox="0 0 980 120" className="w-full h-[108px]">
            {/* Toplam yol */}
            <rect x="60" y="42" width="860" height="28" rx="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            {/* Tamamlanan bölüm (500 dm = 50 m -> 50/90 = %55.5) */}
            {doneCue && (
              <rect
                x="60"
                y="42"
                width={r2(lerp(0, 478, walkP))}
                height="28"
                rx="14"
                fill="#059669"
              />
            )}
            {/* Hareketli işaretçi */}
            <circle cx={r2(walkerX)} cy="56" r="14" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
            <text x="300" y="102" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="800">
              {doneCue ? 'Tamamlanan: 500 dm' : ''}
            </text>
            <text x="730" y="102" textAnchor="middle" fill="#B45309" fontSize="16" fontWeight="800">
              {questionCue ? 'Kalan: ? m' : ''}
            </text>
          </svg>
        </div>

        {/* Alt kartlar ve düşünme sayacı */}
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-4 rounded-xl bg-white/95 border border-slate-200 p-4 text-center">
            <div className="text-[13px] font-extrabold text-slate-600">Toplam Yol</div>
            <div className="text-[28px] font-black text-blue-900 mt-1">0,09 km</div>
          </div>
          <div className="col-span-4 rounded-xl bg-white/95 border border-emerald-300 p-4 text-center">
            <div className="text-[13px] font-extrabold text-emerald-800">Tamamlanan</div>
            <div className="text-[28px] font-black text-emerald-900 mt-1">500 dm</div>
          </div>
          <div className="col-span-4 flex flex-col gap-2 items-center justify-center">
            {questionCue && !hintCue && (
              <ThinkTimerPill
                sceneTime={props.sceneTime}
                durationSec={props.durationSec}
                wordTimings={props.wordTimings}
                targetPhrase="metreye çevirmemiz"
                fallbackProgress={0.72}
              />
            )}
            <CueReveal visible={hintCue} className="w-full">
              <div className="rounded-xl bg-blue-50 border-2 border-blue-400 p-3.5 text-center text-[15px] font-black text-blue-950">
                Önce km ve dm’yi metreye çevir!
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 14 — Yürüyüş Yolu Probleminin Çözümü (process-flow) */
export function UzunlukScene14(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kmCue = hasReachedCue(props, 'sıfır tam yüzde dokuz kilometre doksan metredir', 0.24);
  const dmCue = hasReachedCue(props, 'beş yüz desimetre elli metredir', 0.48);
  const subCue = hasReachedCue(props, 'Doksan eksi elli', 0.72);
  const ansCue = hasReachedCue(props, 'kırk metre yol', 0.86);

  return (
    <MathStage
      ariaLabel="Yürüyüş yolu probleminin çözümü sahnesi"
      title="Kalan Mesafeyi Hesaplayalım"
      rightTag="Adım Adım Çözüm"
      caption={ansCue ? '0,09 km = 90 m · 500 dm = 50 m · 90 − 50 = 40 m' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-4">
        {/* Oranlı yol çubuğu */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-5">
          <div className="flex items-center justify-between text-[14px] font-extrabold text-slate-700 mb-3">
            <span>Toplam Yol: {kmCue ? '90 m' : '0,09 km'}</span>
            <span className="text-blue-800">
              {ansCue ? 'Kalan Yol: 40 m' : 'Oranlı Yol Şeması'}
            </span>
          </div>
          <div className="w-full h-14 rounded-xl overflow-hidden flex border-2 border-slate-300">
            <div
              className="h-full bg-emerald-600 text-white font-black text-[18px] flex items-center justify-center transition-all duration-500"
              style={{ width: '55.5%' }}
            >
              {dmCue ? '50 m (Tamamlanan)' : '500 dm'}
            </div>
            <div className="flex-1 h-full bg-blue-100 text-blue-950 font-black text-[20px] flex items-center justify-center">
              {ansCue ? '40 m (Kalan)' : '? m'}
            </div>
          </div>
        </div>

        {/* 3 dönüşüm ve işlem adımı */}
        <div className="grid grid-cols-3 gap-4">
          <CueReveal visible={kmCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 text-center">
              <div className="text-[13px] font-extrabold uppercase text-amber-800">
                1. Adım (km → m)
              </div>
              <div className="text-[26px] font-black text-amber-950 mt-1">0,09 km = 90 m</div>
              <div className="text-[13px] font-bold text-amber-800 mt-1">0,09 × 1000 = 90</div>
            </div>
          </CueReveal>

          <CueReveal visible={dmCue}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-5 text-center">
              <div className="text-[13px] font-extrabold uppercase text-emerald-800">
                2. Adım (dm → m)
              </div>
              <div className="text-[26px] font-black text-emerald-950 mt-1">500 dm = 50 m</div>
              <div className="text-[13px] font-bold text-emerald-800 mt-1">500 ÷ 10 = 50</div>
            </div>
          </CueReveal>

          <CueReveal visible={subCue}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-500 p-5 text-center">
              <div className="text-[13px] font-extrabold uppercase text-blue-800">
                3. Adım (Çıkarma)
              </div>
              <div className="text-[26px] font-black text-blue-950 mt-1">90 − 50 = 40 m</div>
              <div className="text-[13px] font-bold text-blue-800 mt-1">Kalan mesafe</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 15 — Dikkat: Çarpma mı, Bölme mi? (before-after) */
export function UzunlukScene15(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const growCue = hasReachedCue(props, 'sayısal değeri büyür', 0.22);
  const multCue = hasReachedCue(props, '10 ile çarparız', 0.36);
  const shrinkCue = hasReachedCue(props, 'sayısal değer küçülür', 0.54);
  const divCue = hasReachedCue(props, "10'a böleriz", 0.68);
  const ruleCue = hasReachedCue(props, 'Aşağı inerken çarp', 0.82);

  return (
    <MathStage
      ariaLabel="Dönüşüm yönünü karıştırma sahnesi"
      title="Dönüşüm Yönünü Karıştırma!"
      rightTag="Altın Kural"
      caption={ruleCue ? 'Aşağı: ×10 · Yukarı: ÷10' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-5">
        <UnitAxisBar activeUnit="m" leftArrow={divCue} rightArrow={multCue} />

        <div className="grid grid-cols-2 gap-5">
          {/* Sol: Üst Basamak = ÷10 */}
          <div
            className={`rounded-2xl border-2 p-6 transition-all duration-500 ${
              shrinkCue
                ? 'bg-amber-50 border-amber-400 shadow-md'
                : 'bg-white/95 border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-amber-200/80 text-amber-950 font-black text-[14px]">
                Büyük Birime Geçiş (Yukarı)
              </span>
              <ArrowUp className="w-7 h-7 text-amber-800" />
            </div>
            <div className="text-[38px] font-black text-amber-950">÷ 10</div>
            <div className="text-[16px] font-bold text-slate-800 mt-2">
              {divCue
                ? 'Her basamakta sayısal değer küçülür, 10’a bölünür.'
                : 'Üst basamağa çıkılır.'}
            </div>
          </div>

          {/* Sağ: Alt Basamak = ×10 */}
          <div
            className={`rounded-2xl border-2 p-6 transition-all duration-500 ${
              growCue
                ? 'bg-emerald-50 border-emerald-500 shadow-md'
                : 'bg-white/95 border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-emerald-200/80 text-emerald-950 font-black text-[14px]">
                Küçük Birime Geçiş (Aşağı)
              </span>
              <ArrowDown className="w-7 h-7 text-emerald-800" />
            </div>
            <div className="text-[38px] font-black text-emerald-950">× 10</div>
            <div className="text-[16px] font-bold text-slate-800 mt-2">
              {multCue
                ? 'Her basamakta sayısal değer büyür, 10 ile çarpılır.'
                : 'Alt basamağa inilir.'}
            </div>
          </div>
        </div>

        <CueReveal visible={ruleCue}>
          <div className="rounded-xl bg-blue-600 text-white px-6 py-3 text-center text-[20px] font-black shadow-sm">
            Aşağı inerken çarp (×10), yukarı çıkarken böl (÷10)!
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 16 — Karşılaştırma Etkinliği (interface-simulation) */
export function UzunlukScene16(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const val1Cue = hasReachedCue(props, 'İki yüz elli desimetre', 0.14);
  const val2Cue = hasReachedCue(props, 'yirmi beş metre', 0.22);
  const qCue = hasReachedCue(props, 'Hangisi daha büyüktür', 0.30);
  const stepCue = hasReachedCue(props, 'İki yüz elli bölü on', 0.72);
  const equalCue = hasReachedCue(props, 'birbirine eşit', 0.85);

  const alignP = easeOutCubic(
    cueProgress(props, 'İki yüz elli bölü on', 0.72, 0.92, 1.8)
  );
  const bar1WidthPct = lerp(68, 75, alignP);

  return (
    <MathStage
      ariaLabel="250 dm ve 25 m karşılaştırma etkinliği"
      title="250 dm mi, 25 m mi?"
      rightTag="Sıra Sizde"
      caption={equalCue ? '250 ÷ 10 = 25 · 250 dm = 25 m' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Hizalanan 2 yatay ölçüm çubuğu */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-5 flex flex-col justify-center gap-5">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[15px] font-extrabold text-slate-700">1. Uzunluk</span>
              <span className="text-[22px] font-black text-violet-900">
                {stepCue ? '250 dm = 25 m' : val1Cue ? '250 dm' : '...'}
              </span>
            </div>
            <div className="w-full h-10 rounded-lg bg-slate-200/70 overflow-hidden">
              <div
                className="h-full bg-violet-600 rounded-lg flex items-center justify-end pr-3 text-white font-black text-[15px] transition-all duration-500"
                style={{ width: `${r2(bar1WidthPct)}%` }}
              >
                {stepCue ? '25 m' : '250 dm'}
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 font-black text-[22px] ${
                equalCue
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                  : 'bg-amber-50 border-amber-400 text-amber-900'
              }`}
            >
              {equalCue ? (
                <>
                  <Equal className="w-6 h-6" />
                  <span>250 dm = 25 m</span>
                </>
              ) : (
                <>
                  <HelpCircle className="w-6 h-6" />
                  <span>Hangisi daha büyük?</span>
                </>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[15px] font-extrabold text-slate-700">2. Uzunluk</span>
              <span className="text-[22px] font-black text-blue-900">
                {val2Cue ? '25 m' : '...'}
              </span>
            </div>
            <div className="w-full h-10 rounded-lg bg-slate-200/70 overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-lg flex items-center justify-end pr-3 text-white font-black text-[15px]"
                style={{ width: '75%' }}
              >
                25 m
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Düşünme sayacı ve dönüşüm adımı */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          {qCue && !stepCue && (
            <ThinkTimerPill
              sceneTime={props.sceneTime}
              durationSec={props.durationSec}
              wordTimings={props.wordTimings}
              targetPhrase="İki yüz elli bölü on"
              fallbackProgress={0.72}
            />
          )}

          <CueReveal visible={stepCue}>
            <div className="rounded-2xl bg-violet-50 border border-violet-300 p-5">
              <div className="text-[13px] font-extrabold uppercase text-violet-800">
                Dönüşüm (dm → m)
              </div>
              <div className="text-[28px] font-black text-violet-950 mt-1">
                250 ÷ 10 = 25 m
              </div>
              <div className="text-[14px] font-bold text-slate-700 mt-1">
                Desimetreden metreye 1 basamak yukarı çıkılır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={equalCue}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div className="text-[18px] font-black text-emerald-950">
                İki uzunluk birbirine eşittir!
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 17 — Genel Özet ve Kapanış (macro-focus) */
export function UzunlukScene17(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const subCue = hasReachedCue(props, 'desimetre, santimetre ve milimetreyi', 0.22);
  const upCue = hasReachedCue(props, 'dekametre, hektometre ve kilometre', 0.36);
  const ruleCue = hasReachedCue(props, '10 ile çarpar', 0.50);
  const toolsCue = hasReachedCue(props, 'uygun birim seçmek', 0.85);
  const qCue = hasReachedCue(props, 'tek bir birimle ölçmüyoruz', 0.68);

  return (
    <MathStage
      ariaLabel="Uzunluk ölçme genel özet ve kapanış sahnesi"
      title="Uzunluk Ölçmeyi Öğrendik!"
      rightTag="Genel Özet"
      caption={ruleCue ? 'Temel birim: m · Alt: ×10 · Üst: ÷10' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-4">
        <UnitAxisBar
          activeUnit="m"
          highlightUnits={upCue && subCue ? ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] : ['m']}
          leftArrow={ruleCue}
          rightArrow={ruleCue}
        />

        {/* 3 gerçek ölçüm aracı fotoğrafı */}
        <div className="grid grid-cols-3 gap-4 min-h-0">
          <PhotoCard
            fileName="metric-ruler.jpg"
            alt="Metrik cetvel"
            label="Cetvel (cm / mm)"
            accentColor={UZ_COLORS.emerald}
            imgHeightClass="h-[155px]"
          />
          <CueReveal visible={subCue}>
            <PhotoCard
              fileName="measuring-tape.jpg"
              alt="Mezura"
              label="Mezura (cm / m)"
              accentColor={UZ_COLORS.blue}
              imgHeightClass="h-[155px]"
            />
          </CueReveal>
          <CueReveal visible={upCue}>
            <PhotoCard
              fileName="road-distance-sign.jpg"
              alt="Kilometre tabelası"
              label="Kilometre (km)"
              accentColor={UZ_COLORS.amber}
              imgHeightClass="h-[155px]"
            />
          </CueReveal>
        </div>

        {/* Kapanış sorusu ve yanıt */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 rounded-xl bg-white/95 border border-slate-200 px-5 py-3 text-[16px] font-bold text-slate-900">
            {toolsCue
              ? 'Her uzunluk için uygun birim seçmek ölçmeyi ve anlamayı kolaylaştırır!'
              : qCue
                ? 'Peki günlük hayatta neden her şeyi tek bir birimle ölçmüyoruz?'
                : 'Karşılaştırmadan önce uzunlukları aynı birime dönüştürürüz.'}
          </div>
          {qCue && !toolsCue && (
            <ThinkTimerPill
              sceneTime={props.sceneTime}
              durationSec={props.durationSec}
              wordTimings={props.wordTimings}
              targetPhrase="uygun birim seçmek"
              fallbackProgress={0.85}
            />
          )}
        </div>
      </div>
    </MathStage>
  );
}
