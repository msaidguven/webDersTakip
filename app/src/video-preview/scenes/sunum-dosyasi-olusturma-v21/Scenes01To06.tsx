'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  FileText,
  FolderCheck,
  LayoutTemplate,
  Palette,
  PenLine,
  Presentation,
  Save,
  Sparkles,
  Users,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, SampleGeoGraphic, ThinkTimerBar, useV21Sfx, V21_COLORS } from './shared';

/**
 * s01 — macro-focus
 * First frame (t=0 / stage 0): Clean, crisp, high-contrast modern EdTech studio slide.
 * During playback (stage 1-3): Simulates the broken design issues (yellow/white contrast,
 * stretched graphic, spinning line inside slide window) with camera push-in/pan,
 * then pulls back to the clean studio slide + 1.5-2s title ribbon.
 */
export function S01OkunmayanSlaytScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'neden okuyamıyoruz', fallbackProgress: 0.22 },
    { phrase: 'Fotoğraf da tuhaf', fallbackProgress: 0.44 },
    { phrase: 'neler ters gidiyor', fallbackProgress: 0.68 },
    { phrase: 'birlikte onaracağız', fallbackProgress: 0.84 },
  ]);

  const showRibbon = hasReachedCue(props, 'birlikte onaracağız', 0.84);
  const isCleanStudio = stage === 0 || stage >= 4;
  const isBrokenSim = stage >= 1 && stage <= 3;
  const spinActive = stage === 2 || stage === 3;
  const spinDeg = spinActive ? Math.round(easeInOutCubic(stage === 2 ? stageProgress : 1) * 360) : 0;

  useV21Sfx(stage === 3, props.isPlaying, 'whoosh', 0.2);

  // Camera transform: 0 clean studio -> 1 zoom to text -> 2 pan to stretched graphic -> 3-4 pull back
  let camScale = 1;
  let camX = 0;
  let camY = 0;
  if (stage === 0) {
    const t = easeOutCubic(stageProgress);
    camScale = lerp(1, 1.02, t);
    camX = 0;
    camY = 0;
  } else if (stage === 1) {
    const t = easeInOutCubic(stageProgress);
    camScale = lerp(1, 1.32, t);
    camX = lerp(0, 130, t);
    camY = lerp(0, 35, t);
  } else if (stage === 2) {
    const t = easeInOutCubic(stageProgress);
    camScale = lerp(1.32, 1.28, t);
    camX = lerp(130, -140, t);
    camY = lerp(35, -10, t);
  } else if (stage === 3) {
    const t = easeOutCubic(stageProgress);
    camScale = lerp(1.28, 1.04, t);
    camX = lerp(-140, 0, t);
    camY = lerp(-10, 0, t);
  } else {
    const t = easeOutCubic(stageProgress);
    camScale = lerp(1.04, 1, t);
    camX = 0;
    camY = 0;
  }

  return (
    <BilisimStage
      ariaLabel="Sunum Dosyası Oluşturma giriş sahnesi"
      title={isCleanStudio && !showRibbon ? 'Sunum Dosyası Oluşturma' : undefined}
      tag={isCleanStudio && !showRibbon ? '5. Sınıf · Bilişim' : undefined}
      thumbnail={props.thumbnail}
    >
      {/* Camera wrapper */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${camScale.toFixed(3)})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Single big slide: crisp white/indigo studio at t=0 & stage 4; simulated broken slide in stage 1-3 */}
        <div
          className="relative rounded-2xl border-2 shadow-xl overflow-hidden flex flex-col justify-between p-10"
          style={{
            width: 780,
            height: 390,
            marginTop: isCleanStudio && !showRibbon ? 48 : 0,
            backgroundColor: isBrokenSim ? '#FEF08A' : '#FFFFFF',
            borderColor: isBrokenSim ? '#EAB308' : V21_COLORS.borderStrong,
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[28px] font-black"
              style={{
                color: isBrokenSim ? '#FFFFFF' : V21_COLORS.text,
                textShadow: isBrokenSim ? '0 1px 2px rgba(0,0,0,0.08)' : undefined,
              }}
            >
              Çevre Bilinci
            </span>
            <span
              className="px-3.5 py-1 rounded-full text-[16px] font-bold"
              style={{
                backgroundColor: isBrokenSim ? 'rgba(255,255,255,0.4)' : V21_COLORS.accentSoft,
                color: isBrokenSim ? '#FFFFFF' : V21_COLORS.accent,
              }}
            >
              {isBrokenSim ? 'Hatalı Örnek' : 'Slayt 1'}
            </span>
          </div>

          <div className="flex items-center gap-8 my-auto">
            <div className="flex-1 space-y-4">
              <div
                className="text-[22px] font-bold leading-snug inline-block"
                style={{
                  color: isBrokenSim ? '#FFFFFF' : V21_COLORS.text,
                  transform: `rotate(${isBrokenSim ? spinDeg : 0}deg)`,
                  transformOrigin: 'center center',
                }}
              >
                Geri dönüşüm doğayı korur
              </div>
              <div
                className="text-[19px] font-semibold"
                style={{ color: isBrokenSim ? '#FFFFFF' : V21_COLORS.muted }}
              >
                Atıkları kaynağında ayırmak önemlidir.
              </div>
            </div>

            {/* Crisp graphic in studio mode; stretched graphic during problem demo */}
            <div className="shrink-0 flex flex-col items-center gap-2">
              <SampleGeoGraphic
                width={250}
                height={140}
                stretchX={isBrokenSim ? 1.65 : 1}
                tint={isBrokenSim ? '#D97706' : V21_COLORS.accent}
              />
              {isBrokenSim && (
                <span className="text-[18px] font-bold text-white/95">Sündürülmüş görsel</span>
              )}
            </div>
          </div>

          <div
            className="h-2 rounded-full w-1/3"
            style={{ backgroundColor: isBrokenSim ? 'rgba(255,255,255,0.4)' : V21_COLORS.accentSoft }}
          />
        </div>
      </div>

      {/* Short 1.5-2s title ribbon appearing after hook */}
      {!props.thumbnail && showRibbon && (
        <div
          className="absolute left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 px-7 py-3.5 rounded-2xl bg-white/95 border shadow-lg"
          style={{
            top: 56,
            borderColor: V21_COLORS.border,
            opacity: easeOutCubic(cueProgress(props, 'birlikte onaracağız', 0.84, 0.94)),
          }}
        >
          <span className="text-[26px] font-black" style={{ color: V21_COLORS.text }}>
            Sunum Dosyası Oluşturma
          </span>
          <span className="px-3 py-1 rounded-full text-[18px] font-bold" style={{ backgroundColor: V21_COLORS.accentSoft, color: V21_COLORS.accent }}>
            5. Sınıf
          </span>
          <span className="px-3 py-1 rounded-full text-[18px] font-bold" style={{ backgroundColor: V21_COLORS.infoSoft, color: V21_COLORS.info }}>
            Bilişim
          </span>
        </div>
      )}
    </BilisimStage>
  );
}

/**
 * s02 — process-flow
 * Sunum (süreç) vs Sunum dosyası (kayıtlı belge) + Dikkat notu.
 */
export function S02SunumVeDosyasiScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'sunum denir', fallbackProgress: 0.28 },
    { phrase: 'bilgisayara kaydettiğimizde', fallbackProgress: 0.50 },
    { phrase: 'bir sunum dosyası olur', fallbackProgress: 0.72 },
    { phrase: 'Dikkat:', fallbackProgress: 0.84 },
  ]);

  useV21Sfx(stage === 1, props.isPlaying, 'tick', 0.2);
  useV21Sfx(stage === 3, props.isPlaying, 'impact', 0.22);

  const alignT = stage >= 1 ? 1 : easeOutCubic(stageProgress);
  const packT = stage === 2 ? easeInOutCubic(stageProgress) : stage >= 3 ? 1 : 0;
  const showDivider = stage >= 4;

  return (
    <BilisimStage
      ariaLabel="Sunum ve sunum dosyası farkı"
      title="Sunum mu, sunum dosyası mı?"
      caption="Sunum: anlatım  |  Sunum dosyası: kayıtlı belge"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[72px] right-[72px] top-[155px] h-[320px] flex items-center justify-between gap-8">
        {/* Left: Sunum (anlatım süreci) */}
        <div
          className="flex-1 h-full rounded-2xl bg-white border p-6 flex flex-col justify-between shadow-sm"
          style={{ borderColor: V21_COLORS.border }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: V21_COLORS.accentSoft, color: V21_COLORS.accent }}>
              <Presentation size={22} />
            </div>
            <span className="text-[22px] font-extrabold" style={{ color: V21_COLORS.text }}>
              Sunum (Anlatım)
            </span>
          </div>

          <div className="relative h-[160px] flex items-center justify-center gap-4">
            {[1, 2, 3].map((num, i) => {
              const offsetY = lerp((i - 1) * 26, 0, alignT);
              const rot = lerp((i - 1) * 8, 0, alignT);
              return (
                <div
                  key={num}
                  className="w-[120px] h-[90px] rounded-xl border-2 bg-slate-50 flex flex-col items-center justify-center gap-1.5 shadow-sm"
                  style={{
                    borderColor: stage >= 1 ? V21_COLORS.accent : V21_COLORS.borderStrong,
                    transform: `translateY(${offsetY.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`,
                  }}
                >
                  <div className="w-14 h-2 rounded bg-indigo-200" />
                  <div className="w-10 h-2 rounded bg-slate-300" />
                  <span className="text-[18px] font-bold text-slate-600">{num}</span>
                </div>
              );
            })}
          </div>

          <div className="text-[18px] font-semibold text-slate-600">
            Slaytların ve görsellerin bütünü
          </div>
        </div>

        {/* Center flow connector + Save action */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div
            className="px-4 py-2.5 rounded-xl border flex items-center gap-2 font-bold shadow-sm"
            style={{
              backgroundColor: stage >= 2 ? V21_COLORS.info : '#FFFFFF',
              color: stage >= 2 ? '#FFFFFF' : V21_COLORS.muted,
              borderColor: stage >= 2 ? V21_COLORS.info : V21_COLORS.border,
              transform: `scale(${stage === 2 ? '1.06' : '1'})`,
            }}
          >
            <Save size={20} />
            <span className="text-[18px]">Kaydet</span>
          </div>
          <ArrowRight size={28} color={stage >= 2 ? V21_COLORS.info : V21_COLORS.borderStrong} />
          {showDivider && (
            <span
              className="px-3 py-1 rounded-full text-[18px] font-bold"
              style={{ backgroundColor: V21_COLORS.warningSoft, color: V21_COLORS.warning }}
            >
              Dikkat: Farklı!
            </span>
          )}
        </div>

        {/* Right: Sunum dosyası (kayıtlı belge) */}
        <div
          className="flex-1 h-full rounded-2xl bg-white border p-6 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: stage >= 3 ? V21_COLORS.success : V21_COLORS.border,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: V21_COLORS.successSoft, color: V21_COLORS.success }}>
              <FolderCheck size={22} />
            </div>
            <span className="text-[22px] font-extrabold" style={{ color: V21_COLORS.text }}>
              Sunum Dosyası
            </span>
          </div>

          <div className="flex items-center justify-center h-[160px]">
            <div
              className="px-6 py-5 rounded-2xl border-2 flex items-center gap-4 shadow-sm"
              style={{
                backgroundColor: stage >= 3 ? V21_COLORS.successSoft : '#F8FAFC',
                borderColor: stage >= 3 ? V21_COLORS.success : V21_COLORS.border,
                transform: `scale(${lerp(0.86, 1, packT).toFixed(2)})`,
                opacity: lerp(0.4, 1, packT),
              }}
            >
              <FileText size={40} color={V21_COLORS.success} />
              <div>
                <div className="text-[20px] font-black text-slate-900">cevre-sunumu</div>
                <div className="text-[18px] font-semibold text-emerald-700">Kayıtlı belge</div>
              </div>
            </div>
          </div>

          <div className="text-[18px] font-semibold text-slate-600">
            Bilgisayarda saklanan dosya
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s03 — before-after
 * Konu, amaç, hedef kitle; Hayal Et: Arkadaşların vs Okul müdürü.
 */
export function S03HedefKitleScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'konu, amaç ve hedef kitle', fallbackProgress: 0.2 },
    { phrase: 'Beşinci sınıf arkadaşların', fallbackProgress: 0.45 },
    { phrase: 'okul müdürüne', fallbackProgress: 0.72 },
  ]);

  useV21Sfx(stage === 2, props.isPlaying, 'tick', 0.2);
  useV21Sfx(stage === 3, props.isPlaying, 'tick', 0.2, 1.12);

  const isPrincipal = stage >= 3;
  const morphT = stage >= 3 ? easeInOutCubic(stageProgress) : 0;

  return (
    <BilisimStage
      ariaLabel="Hedef kitleye göre sunum değişimi"
      title="Kime anlatıyorsun?"
      tag="Konu · Amaç · Kitle"
      caption="Aynı konu, hedef kitleye göre farklı dil ve düzen ister"
      thumbnail={props.thumbnail}
    >
      {/* Top Audience Switcher */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[136px] flex items-center gap-2 p-1.5 rounded-full bg-white border shadow-sm" style={{ borderColor: V21_COLORS.border }}>
        <div
          className="px-5 py-2 rounded-full flex items-center gap-2 font-bold text-[19px]"
          style={{
            backgroundColor: !isPrincipal && stage >= 2 ? V21_COLORS.accent : 'transparent',
            color: !isPrincipal && stage >= 2 ? '#FFFFFF' : V21_COLORS.muted,
          }}
        >
          <Users size={19} />
          <span>Arkadaşların</span>
        </div>
        <div
          className="px-5 py-2 rounded-full flex items-center gap-2 font-bold text-[19px]"
          style={{
            backgroundColor: isPrincipal ? V21_COLORS.info : 'transparent',
            color: isPrincipal ? '#FFFFFF' : V21_COLORS.muted,
          }}
        >
          <Building2 size={19} />
          <span>Okul müdürü</span>
        </div>
      </div>

      {/* Central Transforming Slide */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[208px] w-[760px] h-[270px] rounded-2xl bg-white border-2 p-7 shadow-md flex items-center justify-between gap-8"
        style={{
          borderColor: isPrincipal ? V21_COLORS.info : V21_COLORS.accent,
        }}
      >
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[26px] font-black text-slate-900">Çevre Bilinci</span>
            {stage >= 1 && (
              <span
                className="px-3 py-0.5 rounded-full text-[18px] font-bold"
                style={{
                  backgroundColor: isPrincipal ? V21_COLORS.infoSoft : V21_COLORS.accentSoft,
                  color: isPrincipal ? V21_COLORS.info : V21_COLORS.accent,
                }}
              >
                {isPrincipal ? 'Resmî rapor' : 'Kısa maddeler'}
              </span>
            )}
          </div>

          {!isPrincipal ? (
            <ul className="space-y-2 text-[20px] font-bold text-slate-700">
              <li className="flex items-center gap-2">
                <Sparkles size={18} color={V21_COLORS.accent} />
                <span>Plastik şişeleri ayrı kutuya at</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles size={18} color={V21_COLORS.success} />
                <span>Kâğıdı geri dönüşüme ver</span>
              </li>
            </ul>
          ) : (
            <div className="space-y-2" style={{ opacity: lerp(0.3, 1, morphT) }}>
              <p className="text-[19px] font-semibold text-slate-700 leading-snug">
                Okul koridorlarında ayrıştırma kutularının planlanması ve aylık takip çizelgesi:
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[18px] font-bold text-slate-800">
                <div className="px-3 py-1.5 rounded-lg bg-slate-100">Hedef: 12 sınıf</div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-100">Sorumlu: Kulüp</div>
              </div>
            </div>
          )}
        </div>

        <div className="shrink-0">
          <SampleGeoGraphic
            width={210}
            height={165}
            tint={isPrincipal ? V21_COLORS.info : V21_COLORS.success}
          />
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s04 — timeline-map
 * İçerik taslağı -> 5 bölüm zaman çizgisi (Başlık, Giriş, Gelişme, Özet, Kaynakça).
 */
export function S04TaslakVeBolumlerScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'içerik taslağı', fallbackProgress: 0.2 },
    { phrase: 'başlık slaydı', fallbackProgress: 0.44 },
    { phrase: 'giriş ve gelişme', fallbackProgress: 0.65 },
    { phrase: 'özet ve kaynakça', fallbackProgress: 0.85 },
  ]);

  useV21Sfx(stage >= 2, props.isPlaying, 'tick', 0.18, 1 + stage * 0.05);

  const stops = ['Başlık', 'Giriş', 'Gelişme', 'Özet', 'Kaynakça'];
  const activeIdx =
    stage <= 1 ? -1 : stage === 2 ? 0 : stage === 3 ? (stageProgress < 0.5 ? 1 : 2) : stageProgress < 0.5 ? 3 : 4;

  const linePct = stage <= 1 ? 0 : Math.min(100, Math.round(((activeIdx + 1) / stops.length) * 100));

  return (
    <BilisimStage
      ariaLabel="İçerik taslağı ve beş bölüm"
      title="Önce taslak, sonra slayt"
      caption="İyi bir sunum beş bölümlü net bir akışla ilerler"
      thumbnail={props.thumbnail}
    >
      {/* Paper outline on left -> flows into timeline */}
      <div className="absolute left-[72px] right-[72px] top-[160px] flex items-center gap-8">
        <div
          className="w-[260px] rounded-2xl bg-white border p-5 shadow-sm shrink-0"
          style={{ borderColor: stage >= 1 ? V21_COLORS.accent : V21_COLORS.border }}
        >
          <div className="flex items-center gap-2 mb-3 text-[20px] font-extrabold text-slate-900">
            <PenLine size={20} color={V21_COLORS.accent} />
            <span>Taslak Notu</span>
          </div>
          <div className="space-y-2.5 text-[18px] font-semibold text-slate-600">
            {stops.map((s, idx) => (
              <div key={s} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center text-[15px] font-bold">
                  {idx + 1}
                </span>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal timeline */}
        <div className="flex-1 flex flex-col gap-8">
          <div className="relative flex items-center justify-between px-4">
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1.5 bg-slate-200 rounded-full" />
            <div
              className="absolute left-8 top-1/2 -translate-y-1/2 h-1.5 rounded-full"
              style={{
                width: `${Math.max(0, linePct - 8)}%`,
                backgroundColor: V21_COLORS.accent,
              }}
            />
            {stops.map((s, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              return (
                <div key={s} className="relative z-10 flex flex-col items-center gap-2">
                  <div
                    className="rounded-full border-2 flex items-center justify-center font-black"
                    style={{
                      width: isActive ? 54 : 40,
                      height: isActive ? 54 : 40,
                      backgroundColor: isActive ? V21_COLORS.accent : isDone ? V21_COLORS.success : '#FFFFFF',
                      borderColor: isActive ? V21_COLORS.accent : isDone ? V21_COLORS.success : V21_COLORS.borderStrong,
                      color: isActive || isDone ? '#FFFFFF' : V21_COLORS.muted,
                      fontSize: 18,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <span
                    className="font-bold"
                    style={{
                      fontSize: isActive ? 20 : 18,
                      color: isActive ? V21_COLORS.accent : V21_COLORS.text,
                    }}
                  >
                    {s}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Active slide preview */}
          <div
            className="mx-auto w-[460px] h-[145px] rounded-2xl bg-white border-2 px-7 py-5 shadow-md flex items-center justify-between"
            style={{ borderColor: activeIdx >= 0 ? V21_COLORS.accent : V21_COLORS.border }}
          >
            <div>
              <div className="text-[18px] font-bold uppercase tracking-wider" style={{ color: V21_COLORS.accent }}>
                {activeIdx >= 0 ? `${activeIdx + 1}. Bölüm` : 'Hazırlık'}
              </div>
              <div className="text-[28px] font-black text-slate-900 mt-1">
                {activeIdx >= 0 ? `${stops[activeIdx]} Slaydı` : 'İçerik Taslağı'}
              </div>
            </div>
            <FileText size={40} color={V21_COLORS.accent} />
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s05 — interface-simulation
 * Şablon (düzen) vs Tema (görünüm) + tek tema tutarlılığı.
 */
export function S05TemaSablonScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Şablon, belirli bir düzeni', fallbackProgress: 0.2 },
    { phrase: 'Tema ise', fallbackProgress: 0.45 },
    { phrase: 'bütün slaytlar uyumlu', fallbackProgress: 0.68 },
    { phrase: 'Dikkat:', fallbackProgress: 0.85 },
  ]);

  useV21Sfx(stage === 1, props.isPlaying, 'tick', 0.2);
  useV21Sfx(stage === 2, props.isPlaying, 'whoosh', 0.2);

  const layoutApplied = stage >= 1;
  const themeApplied = stage >= 2;
  const allUnified = stage >= 3;

  // Pointer moves from Template button -> Theme button
  let cursorX = 280;
  let cursorY = 230;
  let clicking = false;
  if (stage === 1) {
    cursorX = lerp(280, 220, easeOutCubic(stageProgress));
    cursorY = lerp(230, 210, easeOutCubic(stageProgress));
    clicking = stageProgress > 0.4 && stageProgress < 0.7;
  } else if (stage >= 2) {
    cursorX = lerp(220, 440, easeOutCubic(stage === 2 ? stageProgress : 1));
    cursorY = 210;
    clicking = stage === 2 && stageProgress > 0.4 && stageProgress < 0.7;
  }

  return (
    <BilisimStage
      ariaLabel="Şablon ve tema farkı"
      title="Şablon ve tema"
      caption="Şablon: düzen  |  Tema: görünüm (tek tema ile uyum)"
      thumbnail={props.thumbnail}
    >
      {/* Clean Presentation Editor Mockup */}
      <div
        className="absolute left-[110px] right-[110px] top-[148px] h-[335px] rounded-2xl bg-white border shadow-md overflow-hidden flex flex-col"
        style={{ borderColor: V21_COLORS.borderStrong }}
      >
        {/* Top toolbar */}
        <div className="h-[58px] px-6 border-b bg-slate-50 flex items-center gap-4" style={{ borderColor: V21_COLORS.border }}>
          <div
            className="px-4 py-1.5 rounded-lg border flex items-center gap-2 font-bold text-[18px]"
            style={{
              backgroundColor: layoutApplied ? V21_COLORS.infoSoft : '#FFFFFF',
              borderColor: layoutApplied ? V21_COLORS.info : V21_COLORS.border,
              color: layoutApplied ? V21_COLORS.info : V21_COLORS.text,
            }}
          >
            <LayoutTemplate size={18} />
            <span>Şablon: Düzen</span>
          </div>
          <div
            className="px-4 py-1.5 rounded-lg border flex items-center gap-2 font-bold text-[18px]"
            style={{
              backgroundColor: themeApplied ? V21_COLORS.accentSoft : '#FFFFFF',
              borderColor: themeApplied ? V21_COLORS.accent : V21_COLORS.border,
              color: themeApplied ? V21_COLORS.accent : V21_COLORS.text,
            }}
          >
            <Palette size={18} />
            <span>Tema: Görünüm</span>
          </div>
          {stage >= 4 && (
            <span className="ml-auto px-3 py-1 rounded-full text-[18px] font-bold bg-amber-50 text-amber-700">
              Tek tema = Uyum
            </span>
          )}
        </div>

        {/* Slide strip */}
        <div className="flex-1 p-6 grid grid-cols-3 gap-6 items-center">
          {[1, 2, 3].map((idx) => {
            const unified = allUnified || idx === 1;
            const bg = themeApplied && unified ? '#EEF2FF' : idx === 2 ? '#FEF3C7' : idx === 3 ? '#FCE7F3' : '#F8FAFC';
            const borderCol = themeApplied && unified ? V21_COLORS.accent : V21_COLORS.borderStrong;
            return (
              <div
                key={idx}
                className="h-[195px] rounded-xl border-2 p-4 flex flex-col justify-between"
                style={{ backgroundColor: bg, borderColor: borderCol }}
              >
                <div
                  className="h-5 rounded font-bold text-[18px] flex items-center px-2"
                  style={{
                    backgroundColor: themeApplied && unified ? V21_COLORS.accent : '#CBD5E1',
                    color: '#FFFFFF',
                    width: layoutApplied ? '85%' : '55%',
                  }}
                >
                  Slayt {idx}
                </div>
                <div className="flex gap-3 items-center flex-1 pt-3">
                  <div className="flex-1 space-y-2">
                    <div className="h-3 rounded bg-slate-400/60 w-full" />
                    <div className="h-3 rounded bg-slate-400/40 w-4/5" />
                  </div>
                  {layoutApplied && <div className="w-16 h-16 rounded-lg bg-white/80 border border-slate-300" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <StagePointerCursor x={cursorX} y={cursorY} clicking={clicking} opacity={props.thumbnail ? 0 : 1} />
    </BilisimStage>
  );
}

/**
 * s06 — knowledge-challenge
 * Karşıtlık sorusu + 3-2-1 sayaç + cevaplacivert zemin + sarı slayt onarımı.
 */
export function S06KontrastScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'hangi slayttaki yazı', fallbackProgress: 0.12 },
    { phrase: 'Üç saniye düşün', fallbackProgress: 0.42 },
    { phrase: 'Cevap lacivert zemin', fallbackProgress: 0.60 },
    { phrase: 'koyu yazı', fallbackProgress: 0.85 },
  ]);

  const showAnswer = hasReachedCue(props, 'Cevap lacivert zemin', 0.60);
  const repairYellow = hasReachedCue(props, 'koyu yazı', 0.85);
  const timerActive = stage === 2 && !showAnswer;

  useV21Sfx(showAnswer, props.isPlaying, 'victory', 0.22);

  return (
    <BilisimStage
      ariaLabel="Metin ve arka plan karşıtlığı sorusu"
      title="Hangisi okunur?"
      caption="Belirgin karşıtlık okumayı kolaylaştırır"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[150px] grid grid-cols-2 gap-10">
        {/* Option A: Yellow bg with white text -> repaired to dark text */}
        <div
          className="relative h-[300px] rounded-2xl border-2 p-7 flex flex-col justify-between shadow-sm"
          style={{
            backgroundColor: '#FEF08A',
            borderColor: repairYellow ? V21_COLORS.success : '#EAB308',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-white/90 font-black text-[19px] text-slate-900">
              A
            </span>
            {repairYellow && (
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-white font-bold text-[18px]">
                Onarıldı
              </span>
            )}
          </div>
          <div
            className="text-[32px] font-black leading-snug"
            style={{ color: repairYellow ? '#0F172A' : '#FFFFFF' }}
          >
            Çevreyi Korumak
          </div>
          <div
            className="text-[20px] font-bold"
            style={{ color: repairYellow ? '#334155' : '#FFFFFF' }}
          >
            {repairYellow ? 'Açık zeminde koyu yazı' : 'Açık sarı + beyaz yazı'}
          </div>
        </div>

        {/* Option B: Navy bg with white text */}
        <div
          className="relative h-[300px] rounded-2xl border-4 p-7 flex flex-col justify-between shadow-md"
          style={{
            backgroundColor: '#1E3A8A',
            borderColor: showAnswer ? V21_COLORS.success : '#1E40AF',
            transform: `scale(${showAnswer ? '1.03' : '1'})`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-white font-black text-[19px] text-slate-900">
              B
            </span>
            {showAnswer && (
              <span className="px-3.5 py-1 rounded-full bg-emerald-500 text-white font-bold text-[18px] flex items-center gap-1.5">
                <Check size={18} /> Doğru Cevap
              </span>
            )}
          </div>
          <div className="text-[32px] font-black text-white leading-snug">
            Çevreyi Korumak
          </div>
          <div className="text-[20px] font-bold text-blue-100">
            Lacivert + beyaz yazı (yüksek karşıtlık)
          </div>
        </div>
      </div>

      {!props.thumbnail && timerActive && <ThinkTimerBar y={592} label="Düşün" progress={stageProgress} />}
      {!props.thumbnail && !timerActive && !showAnswer && (
        <div className="absolute left-1/2 -translate-x-1/2 top-[568px] flex items-center gap-2 text-[19px] font-bold text-amber-700">
          <AlertTriangle size={20} />
          <span>İki seçeneği karşılaştır</span>
        </div>
      )}
    </BilisimStage>
  );
}
