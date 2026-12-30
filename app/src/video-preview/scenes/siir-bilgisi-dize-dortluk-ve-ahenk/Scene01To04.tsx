'use client';

import React from 'react';
import { Feather, Sparkles, Layers } from 'lucide-react';
import { clamp01, cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CinematicCameraLayer,
  PaperSheet,
  ParallaxDepthLayer,
  POEM_COLORS,
  PoetryReveal,
  PoetryStage,
  r2,
  RUGZAR_POEM_LINES,
} from './shared';

/** SAHNE 1 — Dört Satırın Sırrı (Merak Uyandıran Açılış) */
export function PoemScene01MysteryOpening(props: PreviewSceneProps) {
  const line1P = cueProgress(props, 'birkaç satır yazılıyor', 0.14, 0.36, 1.8);
  const line2P = cueProgress(props, 'sıradan cümleler gibi', 0.28, 0.52, 1.5);
  const line3P = cueProgress(props, 'bir duygu anlatıyor', 0.48, 0.72, 1.6);
  const line4P = cueProgress(props, 'ritim oluşturuyor', 0.62, 0.84, 1.5);
  const questionFocus = cueProgress(props, 'bu satırların her birine', 0.78, 0.98, 1.8);

  const linePs = [line1P, line2P, line3P, line4P];
  const entryOffsets = [
    { x: 0, y: 0 },
    { x: -42, y: 0 },
    { x: 42, y: 0 },
    { x: 0, y: 26 },
  ];

  const dropX = r2(lerp(56, 560, easeOutCubic(line1P)));
  const showDrop = line1P > 0.01 && line1P < 0.98;

  const camZoom = r2(lerp(1.0, 1.07, easeOutCubic(questionFocus)));
  const camY = r2(lerp(0, 28, easeOutCubic(questionFocus)));

  return (
    <PoetryStage
      ariaLabel="Dört Satırın Sırrı — Şiir kâğıdına mürekkep damlası ve dört satırın yerleşmesi"
      eyebrow="6. Sınıf · Türkçe · Şiir Bilgisi"
      title="Dört Satırın Sırrı"
      rightTag="Merak Kancası"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={questionFocus}
        zoomFrom={1.0}
        zoomTo={camZoom}
        panYFrom={0}
        panYTo={camY}
        tiltXDeg={2.2}
        tiltYDeg={-1.8}
        originXPercent={50}
        originYPercent={42}
      >
        <div className="absolute top-[134px] bottom-[92px] left-[86px] right-[86px] flex items-center justify-center">
          <ParallaxDepthLayer progress={props.progress} depth={-0.35} className="absolute inset-0 pointer-events-none">
            <div
              className="w-[820px] h-[390px] mx-auto mt-[34px] rounded-[24px] border border-amber-200/80"
              style={{
                backgroundColor: 'rgba(255, 251, 235, 0.55)',
                transform: 'rotate(-1.8deg)',
              }}
            />
          </ParallaxDepthLayer>

          <ParallaxDepthLayer progress={props.progress} depth={0.18} className="relative w-[840px]">
            <PaperSheet className="px-14 py-10 relative">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-amber-200/90">
                <div className="inline-flex items-center gap-2.5 text-amber-800">
                  <Feather className="w-5 h-5" />
                  <span className="text-[19px] font-extrabold tracking-wide uppercase">
                    Şiir Defteri
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-bold">
                  4 Satır
                </span>
              </div>

              <div className="space-y-5 relative">
                {RUGZAR_POEM_LINES.map((text, idx) => {
                  const p = easeOutCubic(linePs[idx]);
                  const tx = r2((1 - p) * entryOffsets[idx].x);
                  const ty = r2((1 - p) * entryOffsets[idx].y);
                  const isFirst = idx === 0;
                  const firstHighlight = isFirst && questionFocus > 0.1;

                  return (
                    <div
                      key={text}
                      className="relative flex items-center gap-4 px-5 py-2.5 rounded-xl border-2"
                      style={{
                        borderColor: firstHighlight
                          ? POEM_COLORS.amber
                          : p > 0.6
                            ? '#E7DCC6'
                            : 'transparent',
                        backgroundColor: firstHighlight ? '#FEF3C7' : 'rgba(255,255,255,0.65)',
                        transform: `translate3d(${tx}px, ${ty}px, 0)`,
                        minHeight: 54,
                      }}
                    >
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[18px] font-black shrink-0"
                        style={{
                          backgroundColor: isFirst ? '#FEF3C7' : '#F1ECE1',
                          color: isFirst ? '#92400E' : '#475569',
                          opacity: idx === 0 ? 1 : r2(Math.max(0.22, p)),
                        }}
                      >
                        {idx + 1}
                      </span>

                      <div className="flex-1 overflow-hidden">
                        {isFirst ? (
                          <span
                            className="block text-[26px] font-bold text-slate-900 whitespace-nowrap"
                            style={{
                              clipPath:
                                props.progress < 0.08
                                  ? 'inset(0 100% 0 0)'
                                  : `inset(0 ${r2((1 - p) * 100)}% 0 0)`,
                            }}
                          >
                            {text}
                          </span>
                        ) : (
                          <span
                            className="block text-[26px] font-bold text-slate-900 whitespace-nowrap"
                            style={{ opacity: r2(p) }}
                          >
                            {text}
                          </span>
                        )}
                      </div>

                      {firstHighlight && (
                        <span className="px-3 py-1 rounded-full bg-amber-600 text-white text-[18px] font-black shrink-0">
                          ?
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* Ink droplet tracing line 1 */}
                {showDrop && (
                  <svg
                    width="640"
                    height="60"
                    viewBox="0 0 640 60"
                    className="absolute left-[46px] top-[2px] pointer-events-none"
                    aria-hidden="true"
                  >
                    <line
                      x1="46"
                      y1="44"
                      x2={dropX}
                      y2="44"
                      stroke={POEM_COLORS.amber}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <circle cx={dropX} cy="30" r="8" fill={POEM_COLORS.amber} />
                    <circle cx={r2(dropX - 2)} cy="27" r="2.2" fill="#FEF3C7" />
                  </svg>
                )}
              </div>

              <PoetryReveal t={questionFocus} className="mt-6 flex justify-center">
                <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-amber-100 border border-amber-400 text-amber-950 text-[20px] font-extrabold">
                  <Sparkles className="w-5 h-5 text-amber-700" />
                  Bu satırların her birine ne denir?
                </div>
              </PoetryReveal>
            </PaperSheet>
          </ParallaxDepthLayer>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}

/** SAHNE 2 — Her Satır Bir Dize */
export function PoemScene02LineDefinition(props: PreviewSceneProps) {
  const showDef = hasReachedCue(props, 'dize, yani mısra', 0.14);
  const allFour = hasReachedCue(props, 'dört ayrı satır', 0.28);
  const hl1 = cueProgress(props, 'İlk satır bir dizedir', 0.42, 0.56, 1.0);
  const hl2 = cueProgress(props, 'İkinci satır da bir dizedir', 0.56, 0.72, 1.0);
  const hl3 = cueProgress(props, 'üçüncü ve dördüncü', 0.72, 0.86, 0.9);
  const hl4 = cueProgress(props, 'üçüncü ve dördüncü', 0.8, 0.96, 1.5);

  const highlights = [hl1, hl2, hl3, Math.max(0, (hl4 - 0.35) / 0.65)];
  const activeIdx =
    highlights[3] > 0.1
      ? 3
      : highlights[2] > 0.1
        ? 2
        : highlights[1] > 0.1
          ? 1
          : highlights[0] > 0.1
            ? 0
            : -1;

  const panY = r2(activeIdx >= 0 ? lerp(12, -16, activeIdx / 3) : 0);

  return (
    <PoetryStage
      ariaLabel="Her Satır Bir Dize — Dize (mısra) kavramının dört satır üzerinde vurgulanması"
      eyebrow="6. Sınıf · Türkçe · Kavram"
      title="Her Satır Bir Dize"
      rightTag="Dize = Mısra"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={clamp01((activeIdx + 1) / 4)}
        zoomFrom={1.0}
        zoomTo={1.03}
        panYFrom={0}
        panYTo={panY}
      >
        <div className="absolute top-[134px] bottom-[92px] left-[72px] right-[72px] flex flex-col items-center justify-center gap-6">
          <PaperSheet className="w-[920px] px-10 py-8">
            <div className="space-y-4">
              {RUGZAR_POEM_LINES.map((text, idx) => {
                const p = easeOutCubic(clamp01(highlights[idx]));
                const strokeDash = r2(clamp01(p) * 100);
                return (
                  <div
                    key={text}
                    className="relative flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl bg-white border-2"
                    style={{
                      borderColor: p > 0.1 ? POEM_COLORS.amber : '#E5DEC9',
                      backgroundColor: p > 0.1 ? '#FFFBEB' : '#FFFFFF',
                    }}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-[19px] font-black shrink-0"
                        style={{
                          backgroundColor: p > 0.1 ? POEM_COLORS.amber : '#F1ECE1',
                          color: p > 0.1 ? '#FFFFFF' : '#475569',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-[26px] font-bold text-slate-900 truncate">
                        {text}
                      </span>
                    </div>

                    <div
                      className="px-4 py-1.5 rounded-full text-[18px] font-extrabold shrink-0 border"
                      style={{
                        opacity: allFour || p > 0.1 ? 1 : 0.2,
                        backgroundColor: p > 0.1 ? '#FEF3C7' : '#F8FAFC',
                        borderColor: p > 0.1 ? POEM_COLORS.amberBright : '#CBD5E1',
                        color: p > 0.1 ? '#92400E' : '#475569',
                      }}
                    >
                      Dize {idx + 1}
                    </div>

                    {/* Sweeping underline stroke */}
                    {p > 0.02 && (
                      <div
                        className="absolute left-4 bottom-1 h-[3px] rounded-full"
                        style={{
                          width: `${r2(strokeDash * 0.72)}%`,
                          backgroundColor: POEM_COLORS.amber,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </PaperSheet>

          <PoetryReveal t={showDef ? 1 : 0}>
            <div className="inline-flex items-center gap-3 px-7 py-2.5 rounded-full bg-teal-50 border-2 border-teal-600 text-teal-950 text-[22px] font-black shadow-sm">
              <span>Dize = Şiirin Her Bir Satırı</span>
            </div>
          </PoetryReveal>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}

/** SAHNE 3 — Dört Dize Bir Dörtlük */
export function PoemScene03QuatrainFormation(props: PreviewSceneProps) {
  const groupP = cueProgress(props, 'bir bölümünü oluşturuyor', 0.25, 0.56, 1.8);
  const frameP = cueProgress(props, 'dörtlük denir', 0.52, 0.78, 1.4);
  const eqShow = hasReachedCue(props, 'bir dörtlük oluşur', 0.76);

  const gapPx = r2(lerp(24, 6, easeOutCubic(groupP)));
  const frameOpacity = r2(easeOutCubic(frameP));
  const frameScale = r2(lerp(1.06, 1.0, easeOutCubic(frameP)));

  return (
    <PoetryStage
      ariaLabel="Dört Dize Bir Dörtlük — Dört satırın tek bir dörtlük çerçevesiyle gruplanması"
      eyebrow="6. Sınıf · Türkçe · Yapı"
      title="Dört Dize Bir Dörtlük"
      rightTag="4 Dize = 1 Dörtlük"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={groupP} preset="zoom-out">
        <div className="absolute top-[136px] bottom-[92px] left-[84px] right-[84px] flex flex-col items-center justify-center gap-7">
          <div className="relative w-[920px]">
            {/* Outer grouping quatrain frame drawing around the 4 lines */}
            <div
              className="absolute -inset-4 rounded-[28px] border-[4px] pointer-events-none"
              style={{
                borderColor: POEM_COLORS.teal,
                backgroundColor: 'rgba(204, 251, 241, 0.26)',
                opacity: frameOpacity,
                transform: `scale(${frameScale})`,
              }}
            />

            {frameP > 0.15 && (
              <div
                className="absolute -top-8 right-6 px-5 py-1.5 rounded-full bg-teal-700 text-white text-[19px] font-black shadow-md flex items-center gap-2"
                style={{ opacity: frameOpacity }}
              >
                <Layers className="w-5 h-5" />
                1 DÖRTLÜK
              </div>
            )}

            <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
              {RUGZAR_POEM_LINES.map((text, idx) => (
                <div
                  key={text}
                  className="flex items-center justify-between px-7 py-3.5 rounded-2xl bg-white border-2 shadow-sm"
                  style={{
                    borderColor: frameP > 0.25 ? '#99F6E4' : POEM_COLORS.paperEdge,
                  }}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-[19px] font-black shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-[26px] font-bold text-slate-900 truncate">
                      {text}
                    </span>
                  </div>
                  <span className="text-[18px] font-bold text-slate-600 shrink-0">
                    {idx + 1}. dize
                  </span>
                </div>
              ))}
            </div>
          </div>

          <PoetryReveal t={eqShow ? 1 : 0}>
            <div className="flex items-center gap-4 px-8 py-3 rounded-full bg-white border-2 border-teal-700 shadow-md">
              <span className="text-[24px] font-black text-teal-900">1 Dörtlük</span>
              <span className="text-[26px] font-black text-amber-700">=</span>
              <span className="text-[24px] font-black text-slate-900">4 Dize</span>
            </div>
          </PoetryReveal>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}

/** SAHNE 4 — Ova Çocuk Şiiri: 20 Dize ve 5 Dörtlük */
const OVA_GROUPS = [
  { id: 1, title: '1. Dörtlük', lines: '1 – 4. dizeler' },
  { id: 2, title: '2. Dörtlük', lines: '5 – 8. dizeler' },
  { id: 3, title: '3. Dörtlük', lines: '9 – 12. dizeler' },
  { id: 4, title: '4. Dörtlük', lines: '13 – 16. dizeler' },
  { id: 5, title: '5. Dörtlük', lines: '17 – 20. dizeler' },
] as const;

export function PoemScene04FiveQuatrains(props: PreviewSceneProps) {
  const showAllLines = cueProgress(props, 'yirmi dizeden', 0.2, 0.45, 1.4);
  const firstGroup = cueProgress(props, 'Dört dize bir dörtlük', 0.42, 0.62, 1.2);
  const fiveGroups = cueProgress(props, 'beş ayrı dörtlük', 0.58, 0.92, 2.2);

  const activeGroupCount =
    fiveGroups > 0.02
      ? Math.min(5, Math.max(1, Math.ceil(fiveGroups * 5)))
      : firstGroup > 0.05
        ? 1
        : 0;
  const shownLineCount = activeGroupCount > 0 ? activeGroupCount * 4 : Math.round(showAllLines * 20);

  return (
    <PoetryStage
      ariaLabel="Şiirin İçindeki Beş Grup — Ova Çocuk şiirinin 20 dize ve 5 dörtlüğe ayrılması"
      eyebrow="6. Sınıf · Türkçe · Uygulama"
      title="Şiirin İçindeki Beş Grup"
      rightTag="Ova Çocuk"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[92px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-center">
        {/* Left: 5 quatrain blocks stacked on a tall page */}
        <div className="col-span-7 min-h-0 h-full flex flex-col justify-center gap-2.5 overflow-hidden">
          {OVA_GROUPS.map((grp, idx) => {
            const isHighlighted = idx < activeGroupCount;
            const isCurrent = idx === activeGroupCount - 1 && activeGroupCount > 0;
            return (
              <div
                key={grp.id}
                className="flex items-center justify-between px-5 py-2.5 rounded-2xl border-2"
                style={{
                  backgroundColor: isCurrent
                    ? '#FEF3C7'
                    : isHighlighted
                      ? '#ECFDF5'
                      : '#FFFFFF',
                  borderColor: isCurrent
                    ? POEM_COLORS.amber
                    : isHighlighted
                      ? POEM_COLORS.teal
                      : '#DDD5C5',
                  transform: `translate3d(${isCurrent ? '6px' : '0px'}, 0, 0)`,
                }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-[19px] font-black shrink-0"
                    style={{
                      backgroundColor: isCurrent
                        ? POEM_COLORS.amber
                        : isHighlighted
                          ? POEM_COLORS.teal
                          : '#EFECE4',
                      color: isHighlighted ? '#FFFFFF' : '#334155',
                    }}
                  >
                    {grp.id}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[20px] font-black text-slate-900 leading-tight">
                      {grp.title}
                    </div>
                    <div className="text-[18px] font-semibold text-slate-600 leading-tight">
                      {grp.lines} (4 dize)
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {[0, 1, 2, 3].map((dotIdx) => (
                    <span
                      key={dotIdx}
                      className="w-3.5 h-3.5 rounded-full"
                      style={{
                        backgroundColor: isCurrent
                          ? POEM_COLORS.amber
                          : isHighlighted
                            ? POEM_COLORS.teal
                            : '#CBD5E1',
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: numeric readout cards */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-5">
          <div className="rounded-3xl bg-white border-2 border-amber-400 p-6 shadow-md">
            <div className="text-[18px] font-extrabold uppercase tracking-wider text-amber-800">
              Ova Çocuk · Toplam
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-[58px] font-black text-slate-900 tabular-nums leading-none">
                {activeGroupCount === 5 ? 20 : Math.max(4, shownLineCount)}
              </span>
              <span className="text-[26px] font-black text-amber-800">Dize</span>
            </div>
          </div>

          <div className="rounded-3xl bg-white border-2 border-teal-600 p-6 shadow-md">
            <div className="text-[18px] font-extrabold uppercase tracking-wider text-teal-800">
              Dörderli Grup Sayısı
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-[58px] font-black text-teal-900 tabular-nums leading-none">
                {Math.max(1, activeGroupCount)}
              </span>
              <span className="text-[26px] font-black text-teal-800">Dörtlük</span>
            </div>
            <div className="mt-3 text-[19px] font-bold text-slate-700">
              20 ÷ 4 = 5 dörtlük
            </div>
          </div>
        </div>
      </div>
    </PoetryStage>
  );
}
