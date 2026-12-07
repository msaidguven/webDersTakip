'use client';

import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import type { SlideDeckSlide } from '@/app/src/lib/topicSlideDeck';
import type { SlideAccent } from '@/app/src/components/questionPlayer/QuestionPlayerParts';

export type SmartVisualKind = 'fraction' | 'numberLine' | 'angle';

export type SmartVisualSpec =
  | { kind: 'fraction'; num: number; den: number }
  | { kind: 'numberLine'; focus: number; min: number; max: number }
  | { kind: 'angle'; degrees: number };

export const SMART_VISUAL_LABELS: Record<SmartVisualKind, string> = {
  fraction: 'Kesir Modeli',
  numberLine: 'Sayı Doğrusu',
  angle: 'Açı Ölçer',
};

/**
 * Inspects a slide's heading, bullet text, and lesson context to infer whether an interactive
 * math SVG tool (fraction, number line, or angle) matches the topic naturally.
 */
export function detectSmartVisual(slide: SlideDeckSlide, eyebrowText?: string): SmartVisualSpec | null {
  const lessonCtx = (eyebrowText ?? '').toLocaleLowerCase('tr-TR');
  if (!lessonCtx.includes('matematik')) return null;

  const haystack = `${slide.heading} ${slide.bullets.join(' ')}`.toLocaleLowerCase('tr-TR');

  // 1. Kesir / Pay / Payda
  const fractionMatch = /(?:^|[^\d])([1-9])\s*\/\s*([2-9]|1[0-2])(?:[^\d]|$)/.exec(haystack);
  if (fractionMatch || /kesir|payda|birim kesir|yarım|çeyrek/.test(haystack)) {
    const num = fractionMatch ? Number(fractionMatch[1]) : /çeyrek/.test(haystack) ? 1 : 3;
    const den = fractionMatch ? Number(fractionMatch[2]) : /çeyrek/.test(haystack) ? 4 : /yarım/.test(haystack) ? 2 : 4;
    return { kind: 'fraction', num: Math.min(num, den), den };
  }

  // 2. Açı / Geometri (JS \b Türkçe karakterlerde bozulduğu için Unicode-uyumlu sınır kullanılır)
  const degMatch = /(?:^|[^\d])(\d{1,3})\s*°|(?:^|[^\d])(\d{1,3})\s*derece(?![a-zçğıöşü])/.exec(haystack);
  if (degMatch || /(?<![a-zçğıöşü])açı(?:lar|sı|yı|ya|nın)?(?![a-zçğıöşü])|dik açı|dar açı|geniş açı|doğru açı|tümler açı|bütünler açı|açıölçer/.test(haystack)) {
    const raw = degMatch ? Number(degMatch[1] || degMatch[2]) : /dik açı/.test(haystack) ? 90 : /geniş açı/.test(haystack) ? 120 : /doğru açı/.test(haystack) ? 180 : 45;
    const degrees = Math.max(10, Math.min(180, raw || 45));
    return { kind: 'angle', degrees };
  }

  // 3. Sayı doğrusu / Tam sayılar
  if (/sayı doğrusu|tam sayı|negatif|pozitif|mutlak değer|sıfırın sol/.test(haystack)) {
    const hasNeg = /negatif|tam sayı|mutlak değer|sıfırın sol|-\d/.test(haystack);
    return {
      kind: 'numberLine',
      focus: hasNeg ? -3 : 4,
      min: hasNeg ? -6 : 0,
      max: hasNeg ? 6 : 10,
    };
  }

  return null;
}

function FractionInteractiveSvg({ initialNum = 3, initialDen = 4, accent }: { initialNum?: number; initialDen?: number; accent: SlideAccent }) {
  const [den, setDen] = useState(Math.max(2, Math.min(12, initialDen)));
  const [num, setNum] = useState(Math.max(0, Math.min(den, initialNum)));
  const [mode, setMode] = useState<'bar' | 'pie'>('bar');

  const changeDen = (nextDen: number) => {
    const clamped = Math.max(2, Math.min(12, nextDen));
    setDen(clamped);
    setNum((n) => Math.min(n, clamped));
  };

  const cx = 150;
  const cy = 95;
  const r = 72;

  return (
    <div className="flex h-full w-full flex-col justify-between gap-2 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-black text-slate-700">Kesir Modeli</span>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 text-[0.6875rem] font-bold">
          <button
            type="button"
            onClick={() => setMode('bar')}
            className={`rounded-md px-2 py-0.5 transition-colors ${mode === 'bar' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
          >
            Çubuk
          </button>
          <button
            type="button"
            onClick={() => setMode('pie')}
            className={`rounded-md px-2 py-0.5 transition-colors ${mode === 'pie' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
          >
            Pasta
          </button>
        </div>
      </div>

      <div className="flex flex-1 min-h-0 items-center justify-center">
        <svg viewBox="0 0 300 190" className="h-full w-full max-h-48">
          {mode === 'bar' ? (
            <g>
              {Array.from({ length: den }).map((_, i) => {
                const w = 260 / den;
                const x = 20 + i * w;
                const filled = i < num;
                return (
                  <g key={i} onClick={() => setNum(i + 1 === num ? i : i + 1)} className="cursor-pointer">
                    <rect
                      x={x}
                      y={55}
                      width={Math.max(4, w - 3)}
                      height={64}
                      rx={6}
                      fill={filled ? accent.bar : '#F1F5F9'}
                      stroke={filled ? accent.to : '#CBD5E1'}
                      strokeWidth={1.5}
                    />
                    <text
                      x={x + (w - 3) / 2}
                      y={92}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={filled ? '#FFFFFF' : '#64748B'}
                    >
                      1/{den}
                    </text>
                  </g>
                );
              })}
              <text x="150" y="152" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1E293B">
                {num} / {den} = %{Math.round((num / den) * 100)}
              </text>
            </g>
          ) : (
            <g>
              {Array.from({ length: den }).map((_, i) => {
                const startAngle = (i * 2 * Math.PI) / den - Math.PI / 2;
                const endAngle = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
                const x1 = cx + r * Math.cos(startAngle);
                const y1 = cy + r * Math.sin(startAngle);
                const x2 = cx + r * Math.cos(endAngle);
                const y2 = cy + r * Math.sin(endAngle);
                const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
                const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                const filled = i < num;
                return (
                  <path
                    key={i}
                    d={d}
                    fill={filled ? accent.bar : '#F1F5F9'}
                    stroke="#FFFFFF"
                    strokeWidth={2.5}
                    onClick={() => setNum(i + 1 === num ? i : i + 1)}
                    className="cursor-pointer transition-opacity hover:opacity-85"
                  />
                );
              })}
              <text x="150" y="185" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">
                {num} / {den} ({Math.round((num / den) * 100)}%)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-2.5 py-1.5 text-xs">
        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-500">Pay:</span>
          <button type="button" onClick={() => setNum((n) => Math.max(0, n - 1))} aria-label="Pay azalt" className="rounded bg-white p-1 shadow-sm hover:bg-slate-100">
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-5 text-center font-black text-slate-800">{num}</span>
          <button type="button" onClick={() => setNum((n) => Math.min(den, n + 1))} aria-label="Pay artır" className="rounded bg-white p-1 shadow-sm hover:bg-slate-100">
            <Plus className="h-3 w-3" />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-500">Payda:</span>
          <button type="button" onClick={() => changeDen(den - 1)} aria-label="Payda azalt" className="rounded bg-white p-1 shadow-sm hover:bg-slate-100">
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-5 text-center font-black text-slate-800">{den}</span>
          <button type="button" onClick={() => changeDen(den + 1)} aria-label="Payda artır" className="rounded bg-white p-1 shadow-sm hover:bg-slate-100">
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

function NumberLineInteractiveSvg({
  initialFocus = 3,
  min = -6,
  max = 6,
  accent,
}: {
  initialFocus?: number;
  min?: number;
  max?: number;
  accent: SlideAccent;
}) {
  const [selected, setSelected] = useState(Math.max(min, Math.min(max, initialFocus)));
  const count = max - min;
  const startX = 24;
  const endX = 276;
  const stepX = (endX - startX) / count;
  const xFor = (val: number) => startX + (val - min) * stepX;

  return (
    <div className="flex h-full w-full flex-col justify-between gap-2 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-black text-slate-700">Sayı Doğrusu</span>
        <button
          type="button"
          onClick={() => setSelected(0)}
          className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[0.6875rem] font-bold text-slate-600 hover:bg-slate-200"
        >
          <RotateCcw className="h-3 w-3" /> Sıfırla
        </button>
      </div>

      <div className="flex flex-1 min-h-0 items-center justify-center">
        <svg viewBox="0 0 300 150" className="h-full w-full max-h-44">
          <defs>
            <marker id="nl-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#475569" />
            </marker>
            <marker id="nl-arrow-l" markerWidth="8" markerHeight="6" refX="1" refY="3" orient="auto">
              <polygon points="8 0, 0 3, 8 6" fill="#475569" />
            </marker>
          </defs>
          <line x1="12" y1="82" x2="288" y2="82" stroke="#475569" strokeWidth="2.5" markerEnd="url(#nl-arrow-r)" markerStart="url(#nl-arrow-l)" />

          {min <= 0 && max >= 0 && selected !== 0 && (
            <path
              d={`M ${xFor(0)} 74 Q ${(xFor(0) + xFor(selected)) / 2} 32 ${xFor(selected)} 74`}
              fill="none"
              stroke={accent.bar}
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />
          )}

          {Array.from({ length: count + 1 }).map((_, idx) => {
            const val = min + idx;
            const x = xFor(val);
            const isSel = val === selected;
            const isZero = val === 0;
            return (
              <g key={val} onClick={() => setSelected(val)} className="cursor-pointer">
                <line x1={x} y1={isZero ? 70 : 75} x2={x} y2={isZero ? 94 : 89} stroke={isSel ? accent.bar : '#475569'} strokeWidth={isZero || isSel ? 2.5 : 1.5} />
                {isSel && <circle cx={x} cy={82} r={8} fill={accent.bar} />}
                <text
                  x={x}
                  y={112}
                  textAnchor="middle"
                  fontSize={isSel ? '12' : '10'}
                  fontWeight={isSel || isZero ? '800' : '600'}
                  fill={isSel ? accent.bar : isZero ? '#0F172A' : '#64748B'}
                >
                  {val}
                </text>
              </g>
            );
          })}

          <text x="150" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
            Seçili: {selected} · Sıfıra uzaklık: |{selected}| = {Math.abs(selected)}
          </text>
        </svg>
      </div>

      <p className="text-center text-[0.6875rem] font-medium text-slate-400">
        Noktaları seçmek için sayı doğrusuna dokunun
      </p>
    </div>
  );
}

function AngleInteractiveSvg({ initialDegrees = 60, accent }: { initialDegrees?: number; accent: SlideAccent }) {
  const [deg, setDeg] = useState(Math.max(10, Math.min(180, initialDegrees)));
  const rad = (deg * Math.PI) / 180;
  const cx = 150;
  const cy = 135;
  const len = 95;
  const x2 = cx + len * Math.cos(rad);
  const y2 = cy - len * Math.sin(rad);
  const arcR = 36;
  const ax = cx + arcR * Math.cos(rad);
  const ay = cy - arcR * Math.sin(rad);

  const label = deg < 90 ? 'Dar Açı' : deg === 90 ? 'Dik Açı' : deg < 180 ? 'Geniş Açı' : 'Doğru Açı';

  return (
    <div className="flex h-full w-full flex-col justify-between gap-2 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-black text-slate-700">Açı Ölçer</span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[0.6875rem] font-black text-white"
          style={{ background: accent.bar }}
        >
          {deg}° · {label}
        </span>
      </div>

      <div className="flex flex-1 min-h-0 items-center justify-center">
        <svg viewBox="0 0 300 165" className="h-full w-full max-h-44">
          <path d={`M ${cx - 105} ${cy} A 105 105 0 0 1 ${cx + 105} ${cy}`} fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
          <path d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay} Z`} fill={accent.soft} opacity="0.85" />
          <path d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}`} fill="none" stroke={accent.bar} strokeWidth="2.5" />
          <line x1={cx} y1={cy} x2={cx + len} y2={cy} stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={accent.bar} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="5" fill="#0F172A" />
        </svg>
      </div>

      <div className="flex flex-col gap-1.5">
        <input
          type="range"
          min={10}
          max={180}
          step={5}
          value={deg}
          onChange={(e) => setDeg(Number(e.target.value))}
          aria-label="Açı derecesi"
          className="w-full accent-indigo-600"
        />
        <div className="flex items-center justify-between gap-1">
          {[30, 45, 60, 90, 120, 180].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDeg(preset)}
              className={`flex-1 rounded-md py-0.5 text-[0.6875rem] font-bold transition-colors ${
                deg === preset ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {preset}°
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SmartSlideVisual({ spec, accent }: { spec: SmartVisualSpec; accent: SlideAccent }) {
  switch (spec.kind) {
    case 'fraction':
      return <FractionInteractiveSvg initialNum={spec.num} initialDen={spec.den} accent={accent} />;
    case 'numberLine':
      return <NumberLineInteractiveSvg initialFocus={spec.focus} min={spec.min} max={spec.max} accent={accent} />;
    case 'angle':
      return <AngleInteractiveSvg initialDegrees={spec.degrees} accent={accent} />;
  }
}
