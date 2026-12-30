'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { cueRemainingSec, hasReachedCue } from '../../timeline';
import { COLORS, CueReveal, FormulaBadge, RectStage, ThinkTimerPill, r2, useSceneSfx } from './shared';

/** SAHNE 22 – Kontrol Sorusu: Çevre (6 cm × 4 cm → 20 cm) */
export function Scene22QuizPerimeter(props: PreviewSceneProps) {
  const showAdd = hasReachedCue(props, 'Altı artı dört', 0.72);
  const showMult = hasReachedCue(props, 'İkiyle çarpalım', 0.82);
  const showAns = hasReachedCue(props, '20 santimetredir', 0.90);

  const remainSec = cueRemainingSec(props, 'Altı artı dört', 0.72);
  const showTimer = !showAdd && remainSec > 0.05 && remainSec <= 4.3;

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.16);

  const u = 56;
  const w = 6 * u; // 336
  const h = 4 * u; // 224

  return (
    <RectStage
      ariaLabel="Kontrol sorusu: 6 ve 4 santimetre kenarlı dikdörtgenin çevresi"
      title="Çevreyi Sen Bul!"
      tag="Kontrol Sorusu 1"
      caption="2 × (6 + 4) = 20 cm"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 600 320" className="w-full h-[300px]" aria-hidden="true">
            <rect
              x={300 - w / 2}
              y={160 - h / 2}
              width={w}
              height={h}
              rx="6"
              fill={showAns ? '#ECFDF5' : '#EFF6FF'}
              stroke={showAns ? COLORS.green : COLORS.blue}
              strokeWidth="6"
            />
            <text x="300" y={160 - h / 2 - 18} textAnchor="middle" fill={COLORS.blueText} fontSize="26" fontWeight="900">
              6 cm
            </text>
            <text x={300 - w / 2 - 20} y="168" textAnchor="end" fill={COLORS.tealText} fontSize="26" fontWeight="900">
              4 cm
            </text>
            <text x="300" y="170" textAnchor="middle" fill={showAns ? COLORS.greenText : COLORS.text} fontSize="34" fontWeight="900">
              {showAns ? 'Ç = 20 cm ✓' : 'Ç = ? cm'}
            </text>
          </svg>
          <div className="h-[52px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="Önce kendin düşün!"
                secondsLeft={Math.ceil(remainSec)}
                progress={1 - remainSec / 4.0}
              />
            )}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[20px] font-bold text-slate-800">
            Kenar uzunlukları 6 cm ve 4 cm olan dikdörtgenin çevresi kaç cm?
          </div>
          <CueReveal visible={showAdd}>
            <FormulaBadge tone="blue" className="w-full text-[24px] py-3">
              <span>6 + 4 = 10 cm</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showMult}>
            <FormulaBadge tone="teal" className="w-full text-[24px] py-3">
              <span>2 × 10</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showAns}>
            <FormulaBadge tone="green" className="w-full text-[28px] py-3.5">
              <span>= 20 cm ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 23 – Kontrol Sorusu: Alan (8 cm × 5 cm → 40 cm²) */
export function Scene23QuizArea(props: PreviewSceneProps) {
  const showMult = hasReachedCue(props, 'çarpmalıyız', 0.72);
  const showAns = hasReachedCue(props, '40 eder', 0.94);

  const remainSec = cueRemainingSec(props, 'çarpmalıyız', 0.72);
  const showTimer = !showMult && remainSec > 0.05 && remainSec <= 4.3;

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.16);

  const cols = 8;
  const rows = 5;
  const cell = 44;
  const sx = 300 - (cols * cell) / 2;
  const sy = 155 - (rows * cell) / 2;

  return (
    <RectStage
      ariaLabel="Kontrol sorusu: 8 ve 5 santimetre kenarlı dikdörtgenin alanı"
      title="Alanı Sen Hesapla!"
      tag="Kontrol Sorusu 2"
      caption="8 × 5 = 40 cm²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 600 320" className="w-full h-[300px]" aria-hidden="true">
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((_, c) => (
                <rect
                  key={`qa-${r}-${c}`}
                  x={sx + c * cell}
                  y={sy + r * cell}
                  width={cell}
                  height={cell}
                  fill={showAns ? '#D1FAE5' : '#EFF6FF'}
                  stroke={showAns ? COLORS.green : '#93C5FD'}
                  strokeWidth="1.6"
                />
              ))
            )}
            <rect
              x={sx}
              y={sy}
              width={cols * cell}
              height={rows * cell}
              fill="none"
              stroke={showAns ? COLORS.green : COLORS.blue}
              strokeWidth="4"
            />
            <text x="300" y={sy - 16} textAnchor="middle" fill={COLORS.blueText} fontSize="25" fontWeight="900">
              8 cm
            </text>
            <text x={sx - 18} y="162" textAnchor="end" fill={COLORS.tealText} fontSize="25" fontWeight="900">
              5 cm
            </text>
          </svg>
          <div className="h-[52px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="Önce düşün!"
                secondsLeft={Math.ceil(remainSec)}
                progress={1 - remainSec / 4.0}
              />
            )}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[20px] font-bold text-slate-800">
            Kenar uzunlukları 8 cm ve 5 cm olan dikdörtgenin alanı kaç cm²?
          </div>
          <CueReveal visible={showMult}>
            <FormulaBadge tone="blue" className="w-full text-[25px] py-3">
              <span>Alan = 8 × 5</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showAns}>
            <FormulaBadge tone="green" className="w-full text-[30px] py-3.5">
              <span>= 40 cm² ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 24 – Kontrol Sorusu: Eksik Kenar (72 cm², 9 cm → 8 cm) */
export function Scene24QuizUnknownSide(props: PreviewSceneProps) {
  const showDiv = hasReachedCue(props, 'böleriz', 0.68);
  const showAns = hasReachedCue(props, '8 eder', 0.84);

  const remainSec = cueRemainingSec(props, 'böleriz', 0.68);
  const showTimer = !showDiv && remainSec > 0.05 && remainSec <= 4.3;

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.16);

  const u = 34;
  const w = 9 * u; // 306
  const h = 8 * u; // 272 — slightly smaller vertically to fit comfortably

  return (
    <RectStage
      ariaLabel="Kontrol sorusu: alanı 72 santimetrekare ve bir kenarı 9 santimetre olan dikdörtgenin eksik kenarı"
      title="Eksik Kenarı Bul!"
      tag="Kontrol Sorusu 3"
      caption="72 ÷ 9 = 8 cm"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 600 330" className="w-full h-[300px]" aria-hidden="true">
            <rect
              x={300 - w / 2}
              y={170 - h / 2}
              width={w}
              height={h}
              rx="8"
              fill={showAns ? '#ECFDF5' : '#EFF6FF'}
              stroke={showAns ? COLORS.green : COLORS.blue}
              strokeWidth="5"
            />
            <text x="300" y="178" textAnchor="middle" fill={COLORS.text} fontSize="34" fontWeight="900">
              Alan = 72 cm²
            </text>
            <text x="300" y={170 - h / 2 - 14} textAnchor="middle" fill={COLORS.blueText} fontSize="25" fontWeight="900">
              9 cm
            </text>
            <text
              x={300 - w / 2 - 20}
              y="178"
              textAnchor="end"
              fill={showAns ? COLORS.greenText : COLORS.amberText}
              fontSize="28"
              fontWeight="900"
            >
              {showAns ? '8 cm' : '? cm'}
            </text>
          </svg>
          <div className="h-[52px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="Diğer kenar kaç cm?"
                secondsLeft={Math.ceil(remainSec)}
                progress={1 - remainSec / 4.0}
              />
            )}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[20px] font-bold text-slate-800">
            Alanı 72 cm², bir kenarı 9 cm olan dikdörtgenin diğer kenarı kaç cm?
          </div>
          <CueReveal visible={showDiv}>
            <FormulaBadge tone="blue" className="w-full text-[24px] py-3">
              <span>Alan ÷ Bilinen Kenar</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showAns}>
            <FormulaBadge tone="green" className="w-full text-[28px] py-3.5">
              <span>72 ÷ 9 = 8 cm ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 25 – Kontrol Sorusu: Maksimum Alan (Ç=24 cm → 6×6 = 36 cm²) */
export function Scene25QuizMaximumArea(props: PreviewSceneProps) {
  const halfCue = hasReachedCue(props, 'ikiye bölelim', 0.56);
  const sumCue = hasReachedCue(props, '12 santimetredir', 0.68);
  const eqCue = hasReachedCue(props, 'eşit seçmeliyiz', 0.78);
  const ansCue = hasReachedCue(props, '36 santimetrekaredir', 0.90);

  const remainSec = cueRemainingSec(props, 'ikiye bölelim', 0.56);
  const showTimer = !halfCue && remainSec > 0.05 && remainSec <= 4.3;

  useSceneSfx(ansCue, props.isPlaying, 'correct', 0.16);

  const u = 36;
  const curW = eqCue ? 6 * u : 9 * u;
  const curH = eqCue ? 6 * u : 3 * u;

  return (
    <RectStage
      ariaLabel="Kontrol sorusu: çevresi 24 cm olan dikdörtgenin en büyük alanı"
      title="En Büyük Alan Hangisi?"
      tag="Kontrol Sorusu 4"
      caption="24 ÷ 2 = 12 → 6 × 6 = 36 cm²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 600 320" className="w-full h-[300px]" aria-hidden="true">
            <rect
              x={r2(300 - curW / 2)}
              y={r2(160 - curH / 2)}
              width={r2(curW)}
              height={r2(curH)}
              rx="6"
              fill={eqCue ? '#D1FAE5' : '#DBEAFE'}
              stroke={eqCue ? COLORS.green : COLORS.blue}
              strokeWidth="5"
              style={{ transition: 'all 500ms ease' }}
            />
            {eqCue && (
              <>
                <text x="300" y={r2(160 - curH / 2 - 14)} textAnchor="middle" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                  6 cm
                </text>
                <text x={r2(300 - curW / 2 - 18)} y="168" textAnchor="end" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                  6 cm
                </text>
              </>
            )}
            <text x="300" y="168" textAnchor="middle" fill={COLORS.text} fontSize="30" fontWeight="900">
              {ansCue ? '36 cm² ✓' : 'Ç = 24 cm'}
            </text>
          </svg>
          <div className="h-[52px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="En fazla kaç cm²?"
                secondsLeft={Math.ceil(remainSec)}
                progress={1 - remainSec / 4.0}
              />
            )}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[20px] font-bold text-slate-800">
            Çevresi 24 cm olan bir dikdörtgenin alanı en fazla kaç cm² olabilir?
          </div>
          <CueReveal visible={sumCue}>
            <FormulaBadge tone="blue" className="w-full text-[23px] py-3">
              <span>24 ÷ 2 = 12 cm</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={eqCue}>
            <FormulaBadge tone="teal" className="w-full text-[23px] py-3">
              <span>Kenarlar eşit: 6 cm ve 6 cm</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={ansCue}>
            <FormulaBadge tone="green" className="w-full text-[28px] py-3.5">
              <span>6 × 6 = 36 cm² ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 26 – Kapanış Etkinliği: Kareye yakın oda mı, uzun dikdörtgen oda mı? */
export function Scene26ClosingDiscussion(props: PreviewSceneProps) {
  const showRoom1 = hasReachedCue(props, 'Kareye yakın odalar', 0.16);
  const showRoom2 = hasReachedCue(props, 'uzun dikdörtgen odalar', 0.28);
  const showBenefit1 = hasReachedCue(props, 'çevre daha az', 0.44);
  const showBenefit2 = hasReachedCue(props, 'eşyaları yerleştirmek', 0.62);
  const showFinalQ = hasReachedCue(props, 'hangi tasarım', 0.78);

  const u = 38;
  return (
    <RectStage
      ariaLabel="Kapanış etkinliği: kareye yakın oda ve uzun dikdörtgen oda karşılaştırması"
      title="Sen Olsan Hangisini Seçerdin?"
      tag="Kapanış"
      caption="Matematikle düşün, karşılaştır ve karar ver!"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <div className="grid grid-cols-2 gap-8 w-full flex-1 min-h-0 items-stretch">
          {/* Square-ish room: 4x4 = 16 m² */}
          <div className="rounded-2xl bg-white border-2 border-teal-300 p-5 shadow-sm flex flex-col items-center justify-between">
            <div className="text-[22px] font-black text-teal-900">Kareye Yakın Oda (4 × 4 m)</div>
            <svg viewBox="0 0 360 190" className="w-full h-[185px]" aria-hidden="true">
              <rect
                x={180 - (4 * u) / 2}
                y={95 - (4 * u) / 2}
                width={4 * u}
                height={4 * u}
                rx="6"
                fill="#CCFBF1"
                stroke={showBenefit1 ? COLORS.teal : '#94A3B8'}
                strokeWidth={showBenefit1 ? '6' : '3'}
              />
              <text x="180" y="102" textAnchor="middle" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                16 m²
              </text>
            </svg>
            <CueReveal visible={showRoom1}>
              <div className="text-[19px] font-bold text-teal-900 text-center">
                {showBenefit1 ? 'Çevre = 16 m (daha az duvar!)' : 'Alanı 16 m²'}
              </div>
            </CueReveal>
          </div>

          {/* Long room: 2x8 = 16 m² */}
          <div className="rounded-2xl bg-white border-2 border-blue-300 p-5 shadow-sm flex flex-col items-center justify-between">
            <div className="text-[22px] font-black text-blue-900">Uzun Dikdörtgen Oda (2 × 8 m)</div>
            <svg viewBox="0 0 360 190" className="w-full h-[185px]" aria-hidden="true">
              <rect
                x={180 - (8 * u) / 2}
                y={95 - (2 * u) / 2}
                width={8 * u}
                height={2 * u}
                rx="6"
                fill="#DBEAFE"
                stroke={showBenefit2 ? COLORS.blue : '#94A3B8'}
                strokeWidth={showBenefit2 ? '6' : '3'}
              />
              <text x="180" y="102" textAnchor="middle" fill={COLORS.blueText} fontSize="22" fontWeight="900">
                16 m²
              </text>
            </svg>
            <CueReveal visible={showRoom2}>
              <div className="text-[19px] font-bold text-blue-900 text-center">
                {showBenefit2 ? 'Çevre = 20 m (eşya yerleşimi kolay olabilir)' : 'Alanı 16 m²'}
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="mt-4">
          <CueReveal visible={showFinalQ}>
            <FormulaBadge tone="amber" className="text-[22px] px-7 py-2.5">
              <span>Sence hangi oda tasarımı daha kullanışlı?</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}
