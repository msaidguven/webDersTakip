'use client';

import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  FileCheck2,
  Lightbulb,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  createAudioCueClock,
  ParallaxDepthLayer,
  ScanRevealBox,
  StagePointerCursor,
  TypewriterText,
} from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx } from './shared';

const ALIEN_IDEA_TEXT = 'Kayıp ormanda parlayan bir uzaylı tavşan';

/**
 * Clean geometric SVG Alien Rabbit illustration (no raw clipart paths; pure primitives).
 * Supports subtle deterministic breathing/antenna glow and variant backdrops (A, B, C).
 */
function AlienRabbitSvg({
  variant = 'sketch',
  timeSec = 0,
  reveal = 1,
}: {
  variant?: 'sketch' | 'A' | 'B' | 'C';
  timeSec?: number;
  reveal?: number;
}) {
  const bob = Math.sin(timeSec * 2.2) * 2.2;
  const glow = 0.55 + 0.45 * Math.sin(timeSec * 3.4);

  const palette =
    variant === 'A'
      ? {
          bg: '#E0F2FE',
          accent: '#0284C7',
          suit: '#BAE6FD',
          stroke: '#0369A1',
          visor: '#0EA5E9',
        }
      : variant === 'B'
        ? {
            bg: '#D1FAE5',
            accent: '#059669',
            suit: '#A7F3D0',
            stroke: '#047857',
            visor: '#10B981',
          }
        : variant === 'C'
          ? {
              bg: '#EDE9FE',
              accent: '#7C3AED',
              suit: '#DDD6FE',
              stroke: '#6D28D9',
              visor: '#8B5CF6',
            }
          : {
              bg: '#FEF3C7',
              accent: '#D97706',
              suit: '#FDE68A',
              stroke: '#B45309',
              visor: '#F59E0B',
            };

  return (
    <svg viewBox="0 0 180 130" className="w-full h-full" aria-hidden="true">
      <rect x="0" y="0" width="180" height="130" rx="10" fill={palette.bg} />

      {/* Arka plan gezegen / orman / yıldız katmanı */}
      {variant === 'sketch' && (
        <>
          <circle cx="34" cy="26" r="10" fill="#F59E0B" opacity="0.25" />
          <circle cx="148" cy="30" r="6" fill="#D97706" opacity="0.25" />
          <line x1="20" y1="108" x2="160" y2="108" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 5" opacity="0.45" />
        </>
      )}
      {variant === 'A' && (
        <>
          <circle cx="140" cy="32" r="18" fill="#0284C7" opacity="0.22" />
          <ellipse cx="140" cy="32" rx="28" ry="7" fill="none" stroke="#0284C7" strokeWidth="2" opacity="0.4" />
          <circle cx="34" cy="28" r="5" fill="#0284C7" opacity="0.3" />
          <rect x="14" y="96" width="152" height="24" rx="8" fill="#0284C7" opacity="0.18" />
        </>
      )}
      {variant === 'B' && (
        <>
          <circle cx="32" cy="26" r="12" fill="#F59E0B" opacity="0.45" />
          <circle cx="144" cy="84" r="24" fill="#10B981" opacity="0.24" />
          <circle cx="118" cy="92" r="18" fill="#059669" opacity="0.24" />
          <circle cx="34" cy="88" r="20" fill="#10B981" opacity="0.22" />
          <circle cx="54" cy="46" r={r2(3 + glow * 1.6)} fill="#FBBF24" opacity={r2(0.5 + glow * 0.4)} />
          <circle cx="132" cy="40" r={r2(2.5 + glow * 1.4)} fill="#FBBF24" opacity={r2(0.45 + glow * 0.4)} />
        </>
      )}
      {variant === 'C' && (
        <>
          <circle cx="90" cy="65" r="46" fill="none" stroke="#7C3AED" strokeWidth="3" strokeDasharray="8 6" opacity="0.28" />
          <circle cx="36" cy="30" r="6" fill="#7C3AED" opacity="0.35" />
          <circle cx="146" cy="28" r="8" fill="#7C3AED" opacity="0.28" />
          <circle cx="144" cy="96" r="5" fill="#7C3AED" opacity="0.35" />
        </>
      )}

      {/* Uzaylı Tavşan Karakteri (deterministik mikro hareket + reveal) */}
      <g transform={`translate(0, ${r2(bob * reveal)})`} opacity={r2(reveal)}>
        {/* Uzay kıyafeti gövdesi */}
        <rect x="67" y="80" width="46" height="34" rx="16" fill={palette.suit} stroke={palette.stroke} strokeWidth="2.8" />
        <rect x="81" y="90" width="18" height="11" rx="4" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="2" />
        <circle cx="90" cy="95.5" r="2.5" fill={palette.accent} />

        {/* Uzun tavşan kulakları */}
        <rect x="72" y="20" width="11" height="28" rx="5.5" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="2.6" />
        <rect x="75.5" y="25" width="4" height="16" rx="2" fill={palette.suit} />
        <rect x="97" y="20" width="11" height="28" rx="5.5" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="2.6" />
        <rect x="100.5" y="25" width="4" height="16" rx="2" fill={palette.suit} />

        {/* Uzaylı anteni */}
        <line x1="90" y1="36" x2="90" y2="22" stroke={palette.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="90" cy="19" r={r2(4 + glow * 1.1)} fill={palette.visor} stroke={palette.stroke} strokeWidth="2" />

        {/* Kask ve yüz */}
        <circle cx="90" cy="60" r="24" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="3" />
        <ellipse cx="90" cy="61" rx="18" ry="14" fill={palette.bg} stroke={palette.visor} strokeWidth="2" />

        {/* Gözler ve ifade */}
        <circle cx="83" cy="59" r="3" fill="#0F172A" />
        <circle cx="97" cy="59" r="3" fill="#0F172A" />
        <circle cx="84" cy="58" r="1" fill="#FFFFFF" />
        <circle cx="98" cy="58" r="1" fill="#FFFFFF" />
        <ellipse cx="90" cy="64" rx="2.5" ry="1.8" fill={palette.accent} />
      </g>
    </svg>
  );
}

/** SAHNE 20 — Fikrin Sahibi Sensin (Yaratıcılıkta İnsanın Rolü) */
export function Scene20HumanCreativity(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'fantastik bir tavşan', fallbackProgress: 0.14 },
    { phrase: 'farklı görseller', fallbackProgress: 0.3 },
    { phrase: 'ana fikrini', fallbackProgress: 0.56 },
    { phrase: 'sen tasarlarsın', fallbackProgress: 0.72 },
    { phrase: 'insanın kendisidir', fallbackProgress: 0.88 },
  ]);

  // Ses zamanına (wordBoundary / estimateWordTimingsFromNarration) kilitli deterministik saat
  const { cueTime, windowProgress: win, pointerArc } = createAudioCueClock(props);

  // Beat 1: Fikir cümlesinin yazılması ("Bir hikâye" -> "oluşturduğunu" boyunca)
  const ideaStart = cueTime('Bir hikâye', 0.02);
  const ideaEnd = cueTime('oluşturduğunu', 0.22);
  const typingT = easeOutCubic(win(ideaStart, Math.max(1.8, ideaEnd - ideaStart)));

  // Beat 2: Veri köprüsü + 3 taslağın sırayla üretilmesi ("farklı görseller" etrafında)
  const genStart = cueTime('farklı görseller', 0.26);
  const flowT = easeOutCubic(win(genStart - 0.3, 1.1));
  const draftAT = easeOutCubic(win(genStart + 0.1, 0.95));
  const draftBT = easeOutCubic(win(genStart + 0.95, 0.95));
  const draftCT = easeOutCubic(win(genStart + 1.8, 0.95));

  // Beat 3: İnsanın hikâye öğelerini kurgulaması ("karakterlerini", "olaylarını", "ana fikrini")
  const charT = easeOutCubic(win(cueTime('karakterlerini', 0.44), 0.7));
  const plotT = easeOutCubic(win(cueTime('olaylarını', 0.51), 0.7));
  const themeT = easeOutCubic(win(cueTime('ana fikrini', 0.58), 0.7));

  // Beat 4: İmlecin Taslak B'ye gidişi, tıklama, B'nin büyümesi ve deftere bağlanması
  const cursorStart = cueTime('ana fikrini', 0.56);
  const clickStart = cueTime('sen tasarlarsın', 0.7);
  const cursorMoveT = easeInOutCubic(win(cursorStart, Math.max(1.2, clickStart - cursorStart)));
  const clickRingT = win(clickStart, 0.65);
  const selectExpandT = easeOutBack(win(clickStart + 0.25, 1.1));
  const returnFlowT = easeOutCubic(win(clickStart + 0.55, 1.1));

  // Beat 5: Final insan liderliği vurgusu + ince kamera yakınlaşması
  const leadStart = cueTime('insanın kendisidir', 0.86);
  const finalVibeT = easeOutCubic(win(leadStart - 0.4, 1.0));
  const camT = easeInOutCubic(cueProgress(props, 'sen tasarlarsın', 0.64, 0.96, 3.6));

  useSceneSfx(draftAT > 0.15, props.isPlaying, 'soft-pop', 0.12, 0.95);
  useSceneSfx(draftBT > 0.15, props.isPlaying, 'soft-pop', 0.12, 1.05);
  useSceneSfx(draftCT > 0.15, props.isPlaying, 'soft-pop', 0.12, 1.15);
  useSceneSfx(clickRingT > 0.1, props.isPlaying, 'correct', 0.16);

  // İmleç koordinatları (1168x500 sahne içi koordinatlar)
  const { x: cursorX, y: cursorY } = pointerArc(
    { x: 330, y: 165 },
    { x: 822, y: 252 },
    cursorMoveT,
    34
  );
  const cursorOpacity =
    cursorMoveT <= 0.02
      ? 0
      : selectExpandT >= 0.92
        ? clamp01(1 - (selectExpandT - 0.92) / 0.08)
        : 1;

  const isChosenPhase = selectExpandT > 0.05;

  return (
    <BilisimStage
      ariaLabel="Yaratıcılıkta İnsanın Rolü"
      title="Fikrin Sahibi Sensin"
      rightTag="Yaratıcılık ve İnsan"
      cameraPreset="zoom-in"
      cameraProgress={camT}
    >
      <div className="absolute top-[126px] left-[56px] right-[56px] bottom-[94px]">
        {/* Arka Plan SVG Akış Hatları: Defter -> YZ Atölyesi -> Seçilen Taslak B */}
        <svg
          viewBox="0 0 1168 500"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <AnimatedFlowLine x1={416} y1={148} x2={468} y2={148} progress={flowT} color="#0284C7" />
          <AnimatedFlowLine
            x1={468}
            y1={406}
            x2={416}
            y2={406}
            progress={returnFlowT}
            color="#059669"
            trackColor="#E2E8F0"
            keepDotAtEnd
          />
        </svg>

        {/* SOL: Öğrencinin Hikâye Defteri (t=0 tam net ve okunabilir) */}
        <ParallaxDepthLayer
          progress={camT}
          depth={-0.15}
          className="absolute left-0 top-[6px] w-[416px] h-[482px]"
        >
          <div className="w-full h-full rounded-2xl bg-white border-2 border-amber-300 shadow-md overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 text-amber-950 font-black text-[18px]">
                <Lightbulb className="w-5 h-5 text-amber-600" />
                Öğrencinin Hikâye Defteri
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[13px] font-black">
                Yönetmen: İnsan
              </span>
            </div>

            <div className="p-4 flex-1 min-h-0 flex flex-col justify-between gap-3">
              {/* Üst: SVG Uzaylı Tavşan Eskizi + Yazılan Fikir */}
              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-2.5 flex items-center gap-3">
                <div className="w-[120px] h-[90px] rounded-lg overflow-hidden border border-amber-300 shrink-0 bg-white">
                  <AlienRabbitSvg variant="sketch" timeSec={props.sceneTime} reveal={1} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-black uppercase tracking-wider text-amber-800 mb-1">
                    Yazılan Fikir
                  </div>
                  <div className="rounded-lg bg-white border border-amber-200 px-2.5 py-2 text-[15px] font-bold text-slate-900 leading-snug min-h-[58px]">
                    <TypewriterText text={ALIEN_IDEA_TEXT} progress={typingT} minChars={10} />
                  </div>
                </div>
              </div>

              {/* Orta: İnsanın Tasarladığı 3 Hikâye Öğesi */}
              <div className="space-y-2">
                {[
                  { label: 'Karakter', val: 'Uzaylı Tavşan', t: charT, baseActive: true },
                  { label: 'Olay Örgüsü', val: 'Kayıp Ormanda Keşif', t: plotT, baseActive: false },
                  { label: 'Ana Fikir', val: 'Merak ve Cesaret', t: themeT, baseActive: false },
                ].map((row) => {
                  const lit = row.baseActive || row.t > 0.25;
                  return (
                    <div
                      key={row.label}
                      className="rounded-xl border px-3.5 py-2 flex items-center justify-between"
                      style={{
                        backgroundColor: lit ? '#F0F9FF' : '#F8FAFC',
                        borderColor: lit ? '#38BDF8' : '#E2E8F0',
                        opacity: row.baseActive ? 1 : lerp(0.55, 1, row.t),
                      }}
                    >
                      <span className="text-[14px] font-bold text-slate-600">{row.label}</span>
                      <span className="text-[16px] font-black text-slate-900">{row.val}</span>
                    </div>
                  );
                })}
              </div>

              {/* Alt: Seçim & Yönetim Sonucu */}
              <div
                className="rounded-xl border-2 px-3.5 py-3"
                style={{
                  backgroundColor: isChosenPhase ? '#ECFDF5' : '#F8FAFC',
                  borderColor: isChosenPhase ? '#10B981' : '#CBD5E1',
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13px] font-black uppercase tracking-wide text-emerald-900">
                    {isChosenPhase ? 'Seçilen Görsel: Taslak B' : 'Senin Tasarımın'}
                  </span>
                  {isChosenPhase && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </div>
                <div className="text-[15px] font-extrabold text-slate-800 leading-snug">
                  {isChosenPhase
                    ? 'Taslak B hikâyeye eklendi — son karar insanın!'
                    : 'Karakteri, olayları ve ana fikri sen belirlersin.'}
                </div>
              </div>
            </div>
          </div>
        </ParallaxDepthLayer>

        {/* SAĞ: Yapay Zekâ Görsel Taslak Atölyesi */}
        <ParallaxDepthLayer
          progress={camT}
          depth={0.15}
          className="absolute right-0 top-[6px] w-[700px] h-[482px]"
        >
          <div className="w-full h-full rounded-2xl bg-white border-2 border-violet-300 shadow-md overflow-hidden flex flex-col">
            <div className="px-5 py-2.5 bg-violet-50 border-b border-violet-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 text-violet-950 font-black text-[18px]">
                <Sparkles className="w-5 h-5 text-violet-600" />
                Yapay Zekâ Görsel Taslak Atölyesi
              </div>
              <span className="px-3 py-0.5 rounded-full bg-violet-200 text-violet-950 text-[13px] font-black">
                Yardımcı Araç
              </span>
            </div>

            <div className="p-4 flex-1 min-h-0 flex flex-col justify-between">
              {/* 3 Taslak Kartı — Sırayla üretilir, ardından B seçilip büyür */}
              <div className="relative w-full h-[332px]">
                {[
                  {
                    id: 'A' as const,
                    title: 'Taslak A',
                    tag: 'Kristal Gezegen',
                    genT: draftAT,
                    baseLeft: 0,
                  },
                  {
                    id: 'B' as const,
                    title: 'Taslak B',
                    tag: 'Kayıp Orman',
                    genT: draftBT,
                    baseLeft: 228,
                  },
                  {
                    id: 'C' as const,
                    title: 'Taslak C',
                    tag: 'Yıldız Geçidi',
                    genT: draftCT,
                    baseLeft: 456,
                  },
                ].map((item) => {
                  const isB = item.id === 'B';
                  const exp = clamp01(selectExpandT);
                  const cardLeft = isB
                    ? lerp(item.baseLeft, 150, exp)
                    : item.id === 'A'
                      ? lerp(item.baseLeft, -4, exp)
                      : lerp(item.baseLeft, 496, exp);
                  const cardWidth = isB ? lerp(208, 364, exp) : lerp(208, 172, exp);
                  const cardHeight = isB ? lerp(310, 326, exp) : lerp(310, 260, exp);
                  const cardTop = isB ? lerp(10, 2, exp) : lerp(10, 35, exp);
                  const cardOpacity = isB ? 1 : lerp(1, 0.38, exp);

                  return (
                    <div
                      key={item.id}
                      className="absolute rounded-2xl border-2 p-3 flex flex-col justify-between overflow-hidden"
                      style={{
                        left: `${cardLeft.toFixed(1)}px`,
                        top: `${cardTop.toFixed(1)}px`,
                        width: `${cardWidth.toFixed(1)}px`,
                        height: `${cardHeight.toFixed(1)}px`,
                        opacity: Number(cardOpacity.toFixed(2)),
                        zIndex: isB ? 20 : 10,
                        backgroundColor: isB && isChosenPhase ? '#ECFDF5' : '#F8FAFC',
                        borderColor: isB && isChosenPhase ? '#10B981' : '#CBD5E1',
                        boxShadow:
                          isB && isChosenPhase
                            ? '0 14px 30px -10px rgba(16, 185, 129, 0.45)'
                            : '0 2px 6px rgba(15, 23, 42, 0.06)',
                      }}
                    >
                      {/* Görsel Üretim Alanı */}
                      <ScanRevealBox
                        progress={item.genT}
                        placeholder={
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center">
                            <div className="w-10 h-10 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700 font-black text-[16px]">
                              {item.id}
                            </div>
                            <span className="text-[14px] font-bold text-slate-600">
                              Fikirden üretilecek
                            </span>
                          </div>
                        }
                      >
                        <AlienRabbitSvg
                          variant={item.id}
                          timeSec={props.sceneTime}
                          reveal={clamp01(item.genT)}
                        />
                      </ScanRevealBox>

                      {/* Kart Alt Bilgi */}
                      <div className="mt-2.5 flex items-center justify-between shrink-0">
                        <div>
                          <div className="text-[16px] font-black text-slate-900 leading-tight">
                            {item.title}
                          </div>
                          <div className="text-[13px] font-bold text-slate-600">{item.tag}</div>
                        </div>
                        {isB && isChosenPhase ? (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[13px] font-black">
                            Seçildi ✓
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-800 text-[12px] font-bold">
                            {item.genT >= 0.98 ? 'Hazır' : item.genT > 0.02 ? 'Üretiliyor' : 'Sırada'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Alt Özet / Durum Çubuğu */}
              <div
                className="rounded-xl border px-4 py-2.5 flex items-center justify-between shrink-0"
                style={{
                  backgroundColor: finalVibeT > 0.3 ? '#EFF6FF' : '#F8FAFC',
                  borderColor: finalVibeT > 0.3 ? '#38BDF8' : '#E2E8F0',
                }}
              >
                <div className="flex items-center gap-2 text-[15px] font-extrabold text-slate-800">
                  <UserCheck className="w-5 h-5 text-sky-600 shrink-0" />
                  <span>
                    {stage >= 4
                      ? 'Yapay zekâ seçenek üretir; fikri ve seçimi insan yönetir.'
                      : stage >= 2
                        ? 'Yapay zekâ aynı fikirden 3 farklı görsel taslak üretiyor...'
                        : 'Önce insan fikrini yazar, sonra yapay zekâ seçenekler sunar.'}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-black shrink-0">
                  {isChosenPhase ? 'İnsan Kararı' : '3 Taslak'}
                </span>
              </div>
            </div>
          </div>
        </ParallaxDepthLayer>

        {/* İmleç (Taslak B'yi seçer ve tıklar) */}
        <StagePointerCursor
          x={cursorX}
          y={cursorY}
          clicking={clickRingT > 0.05 && clickRingT < 0.75}
          opacity={cursorOpacity}
        />
      </div>
    </BilisimStage>
  );
}

/** SAHNE 21 — Hızlı Olmak Yeterli mi? (Verimlilik) */
export function Scene21Efficiency(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'on saniyede', fallbackProgress: 0.08 },
    { phrase: 'çok hızlı', fallbackProgress: 0.25 },
    { phrase: 'bilimsel hatalar', fallbackProgress: 0.45 },
    { phrase: 'doğru ve kullanılabilir', fallbackProgress: 0.68 },
    { phrase: 'yalnızca hız değildir', fallbackProgress: 0.86 },
  ]);

  const fastBarT = easeOutCubic(cueProgress(props, 'çok hızlı', 0.08, 0.34));
  const balancedBarT = easeOutCubic(cueProgress(props, 'doğru ve kullanılabilir', 0.48, 0.78));
  const gaugeT = easeInOutCubic(cueProgress(props, 'yalnızca hız değildir', 0.72, 0.94));
  const shiftT = easeInOutCubic(cueProgress(props, 'doğru ve kullanılabilir', 0.55, 0.92));

  useSceneSfx(stage === 3, props.isPlaying, 'wrong', 0.14);
  useSceneSfx(stage === 4, props.isPlaying, 'correct', 0.14);

  return (
    <BilisimStage
      ariaLabel="Verimlilik Nedir?"
      title="Hızlı Olmak Yeterli mi?"
      rightTag="Verimlilik = Hız + Doğruluk"
      caption={stage >= 5 ? 'Verimlilik yalnızca hız değil; doğru ve az düzeltme gerektiren sonuç üretmektir.' : undefined}
      cameraPreset="perspective-shift"
      cameraProgress={shiftT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] flex flex-col justify-between gap-4">
        {/* İki Paralel Üretim Hattı Simülasyonu */}
        <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
          {/* HAT 1: Hızlı ama Hatalı */}
          <div className="rounded-2xl bg-white border-2 border-rose-300 shadow-md p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-slate-900">1. Araç (Sadece Hız)</span>
              <span className="px-3 py-1 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-[15px] font-black flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {Math.round(fastBarT * 10)} sn
              </span>
            </div>

            {/* İlerleme Çubuğu + Hata Tarama */}
            <div className="my-2">
              <div className="h-4 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                <div
                  className="h-full rounded-lg bg-orange-500 transition-all"
                  style={{ width: `${Math.round(fastBarT * 100)}%` }}
                />
              </div>
              <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                <div className="text-[16px] font-extrabold text-slate-800">Fen Ödevi Çıktısı</div>
                <div className="grid grid-cols-2 gap-2">
                  {['Hata 1: Yanlış birim', 'Hata 2: Eksik tanım', 'Hata 3: Hatalı örnek', 'Hata 4: Kaynak yok'].map(
                    (err, idx) => (
                      <div
                        key={err}
                        className="px-2.5 py-1.5 rounded-lg border text-[13px] font-black flex items-center gap-1.5 transition-all duration-300"
                        style={{
                          opacity: stage >= 3 ? 1 : 0.2,
                          backgroundColor: stage >= 3 ? '#FFE4E6' : '#FFFFFF',
                          borderColor: stage >= 3 ? '#F43F5E' : '#E2E8F0',
                          color: stage >= 3 ? '#881337' : '#64748B',
                          transitionDelay: `${idx * 70}ms`,
                        }}
                      >
                        <XCircle className="w-4 h-4 shrink-0 text-rose-600" />
                        <span className="truncate">{err}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            <div
              className="rounded-xl px-4 py-2.5 text-[15px] font-black flex items-center justify-between transition-opacity duration-300"
              style={{
                opacity: stage >= 3 ? 1 : 0.3,
                backgroundColor: '#FFF1F2',
                color: '#9F1239',
              }}
            >
              <span>Baştan düzeltme gerekir</span>
              <span>Verimsiz</span>
            </div>
          </div>

          {/* HAT 2: Dengeli Süre + Doğru */}
          <div className="rounded-2xl bg-white border-2 border-emerald-300 shadow-md p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-slate-900">2. Araç (Hız + Doğruluk)</span>
              <span className="px-3 py-1 rounded-full bg-cyan-100 border border-cyan-300 text-cyan-900 text-[15px] font-black flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {Math.round(balancedBarT * 25)} sn
              </span>
            </div>

            <div className="my-2">
              <div className="h-4 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                <div
                  className="h-full rounded-lg bg-emerald-500 transition-all"
                  style={{ width: `${Math.round(balancedBarT * 100)}%` }}
                />
              </div>
              <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                <div className="text-[16px] font-extrabold text-slate-800">Doğrulanmış Fen Ödevi</div>
                <div className="grid grid-cols-2 gap-2">
                  {['Doğru kavramlar', 'Açık örnekler', 'Tutarlı yapı', 'Az düzeltme'].map((ok, idx) => (
                    <div
                      key={ok}
                      className="px-2.5 py-1.5 rounded-lg border text-[13px] font-black flex items-center gap-1.5 transition-all duration-300"
                      style={{
                        opacity: stage >= 4 ? 1 : 0.2,
                        backgroundColor: stage >= 4 ? '#D1FAE5' : '#FFFFFF',
                        borderColor: stage >= 4 ? '#10B981' : '#E2E8F0',
                        color: stage >= 4 ? '#065F46' : '#64748B',
                        transitionDelay: `${idx * 70}ms`,
                      }}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span className="truncate">{ok}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="rounded-xl px-4 py-2.5 text-[15px] font-black flex items-center justify-between transition-opacity duration-300"
              style={{
                opacity: stage >= 4 ? 1 : 0.3,
                backgroundColor: '#ECFDF5',
                color: '#065F46',
              }}
            >
              <span>Doğrudan kullanılabilir</span>
              <span>Verimli</span>
            </div>
          </div>
        </div>

        {/* Alt SVG Verimlilik İbresi / Denge Göstergesi */}
        <div className="h-[88px] rounded-2xl bg-white border-2 border-slate-200 shadow-sm px-6 flex items-center justify-between">
          <div className="text-[17px] font-black text-slate-800">
            Verimlilik Dengesi:
          </div>
          <svg viewBox="0 0 640 56" className="w-[620px] h-[56px]">
            <rect x="20" y="20" width="600" height="16" rx="8" fill="#E2E8F0" />
            <rect x="20" y="20" width="180" height="16" rx="8" fill="#FDA4AF" />
            <rect x="200" y="20" width="200" height="16" fill="#FDE68A" />
            <rect x="400" y="20" width="220" height="16" rx="8" fill="#6EE7B7" />
            <text x="110" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9F1239">
              Hızlı ama Hatalı
            </text>
            <text x="300" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">
              Orta Düzey
            </text>
            <text x="510" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">
              Hızlı + Doğru (Verimli)
            </text>
            <circle
              cx={110 + (510 - 110) * gaugeT}
              cy="28"
              r="11"
              fill="#0F172A"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
          </svg>
          <div className="text-[16px] font-black text-emerald-700">
            {stage >= 5 ? 'Doğru Sonuç' : 'Ölçülüyor...'}
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 22 — Her Bilgiye Hemen İnanma (Çıktı Doğrulama) */
export function Scene22OutputVerification(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'doğrudan ödevine ekleme', fallbackProgress: 0.1 },
    { phrase: 'kontrol et', fallbackProgress: 0.32 },
    { phrase: 'ders kaynaklarıyla karşılaştır', fallbackProgress: 0.58 },
    { phrase: 'ayrıntıların', fallbackProgress: 0.82 },
  ]);

  const scanT = easeInOutCubic(cueProgress(props, 'ayrıntıların', 0.65, 0.94));
  const zoomT = easeOutCubic(cueProgress(props, 'kontrol et', 0.25, 0.9));

  useSceneSfx(stage === 3, props.isPlaying, 'correct', 0.14);

  return (
    <BilisimStage
      ariaLabel="Çıktı Doğrulama"
      title="Her Bilgiye Hemen İnanma"
      rightTag="Kaynak Doğrulama"
      caption={stage >= 3 ? 'Üretilen metinleri güvenilir ders kaynaklarıyla, görselleri ise ayrıntılarıyla kontrol et.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* SOL: Canlı Metin Düzeltme & Kaynak Karşılaştırma Simülasyonu */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-cyan-300 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-900 font-black text-[19px]">
              <FileCheck2 className="w-6 h-6" /> Metin Doğrulama Laboratuvarı
            </div>
            <span
              className="px-3 py-1 rounded-full text-[13px] font-black"
              style={{
                backgroundColor: stage >= 3 ? '#D1FAE5' : '#FEF3C7',
                color: stage >= 3 ? '#065F46' : '#92400E',
              }}
            >
              {stage >= 3 ? 'Kaynakla Doğrulandı' : 'Doğrulama Bekliyor'}
            </span>
          </div>

          {/* Yapay Zekâ Çıktısı -> Canlı Dönüşüm */}
          <div className="rounded-xl bg-slate-50 border-2 border-slate-200 p-5 space-y-3">
            <div className="text-[14px] font-black text-slate-500 uppercase">Yapay Zekâ Cümlesi</div>
            <div className="text-[20px] font-extrabold text-slate-900 leading-relaxed">
              “Plastik atıklar doğada{' '}
              <span
                className="px-2 py-0.5 rounded transition-all duration-300"
                style={{
                  backgroundColor: stage >= 2 ? '#FFE4E6' : 'transparent',
                  color: stage >= 2 ? '#BE123C' : '#0F172A',
                  textDecoration: stage >= 3 ? 'line-through' : 'none',
                }}
              >
                çok hızlı çözünür
              </span>
              {stage >= 3 && (
                <span className="ml-2 px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-black">
                  yüzyıllar boyunca çözünmez
                </span>
              )}
              .”
            </div>
          </div>

          {/* Alt Kaynak Çubuğu */}
          <div
            className="rounded-xl border-2 p-4 flex items-center gap-3.5 transition-all duration-500"
            style={{
              opacity: stage >= 3 ? 1 : 0.3,
              backgroundColor: stage >= 3 ? '#ECFDF5' : '#F8FAFC',
              borderColor: stage >= 3 ? '#10B981' : '#CBD5E1',
            }}
          >
            <BookOpen className="w-7 h-7 text-emerald-700 shrink-0" />
            <div className="text-[16px] font-extrabold text-slate-800">
              {stage >= 3
                ? 'Ders kaynağı ile karşılaştırıldı ve hatalı ifade düzeltildi.'
                : 'Ödevine eklemeden önce güvenilir ders kaynağını aç.'}
            </div>
          </div>
        </div>

        {/* SAĞ: Hareketli Büyüteç ile Görsel Ayrıntı Denetimi */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-violet-300 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-violet-950 font-black text-[19px]">
            <Eye className="w-6 h-6 text-violet-700" /> Görsel Ayrıntı Denetimi
          </div>

          <div className="relative flex-1 my-3 rounded-xl bg-violet-50 border-2 border-violet-200 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 360 220" className="w-full h-full">
              {/* İncelenen basit geometrik sahne */}
              <rect x="40" y="34" width="280" height="152" rx="14" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="3" />
              <circle cx="120" cy="96" r="28" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="3" />
              <rect x="176" y="70" width="108" height="20" rx="6" fill="#E2E8F0" />
              <rect x="176" y="102" width="84" height="20" rx="6" fill="#E2E8F0" />
              <circle
                cx="260"
                cy="145"
                r="14"
                fill={stage >= 4 ? '#FFE4E6' : '#E2E8F0'}
                stroke={stage >= 4 ? '#E11D48' : '#94A3B8'}
                strokeWidth="3"
              />

              {/* Hareketli Tarama Büyüteci */}
              <g
                transform={`translate(${r2(80 + 180 * scanT)}, ${r2(76 + 68 * Math.sin(scanT * Math.PI * 0.5))})`}
                opacity={stage >= 4 ? 1 : 0.45}
              >
                <circle cx="0" cy="0" r="32" fill="#FFFFFF" fillOpacity="0.35" stroke="#6D28D9" strokeWidth="4" />
                <line x1="23" y1="23" x2="42" y2="42" stroke="#6D28D9" strokeWidth="6" strokeLinecap="round" />
              </g>
            </svg>
            {stage >= 4 && (
              <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-white/95 border border-violet-300 px-3 py-1.5 text-[14px] font-black text-violet-950 flex items-center gap-2 shadow-sm">
                <Search className="w-4 h-4 text-violet-700 shrink-0" />
                Eksik veya hatalı ayrıntıları kontrol et!
              </div>
            )}
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 23 — Yapay Zekâ Yanılabilir */
export function Scene23AiMistakes(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'yüzde yüz doğru', fallbackProgress: 0.1 },
    { phrase: 'insanların hazırladığı verilerle', fallbackProgress: 0.34 },
    { phrase: 'hatalı veya önyargılı', fallbackProgress: 0.58 },
    { phrase: 'olmayan bilgileri', fallbackProgress: 0.82 },
  ]);

  const flowT = clamp01(cueProgress(props, 'insanların hazırladığı verilerle', 0.25, 0.72));
  const zoomT = easeOutCubic(cueProgress(props, 'hatalı veya önyargılı', 0.45, 0.92));

  useSceneSfx(stage === 4, props.isPlaying, 'wrong', 0.14);

  return (
    <BilisimStage
      ariaLabel="Yapay Zekâ Yanılabilir"
      title="Yapay Zekâ Yanılabilir"
      rightTag="Hata ve Önyargı Farkındalığı"
      caption={stage >= 3 ? 'İnsan verileriyle eğitilen sistemler bazen hatalı, önyargılı veya uydurma bilgi üretebilir.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] flex flex-col justify-between gap-4">
        {/* Veri -> Model -> Hatalı Çıktı SVG Boru Hattı */}
        <div className="flex-1 rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-center">
          <svg viewBox="0 0 1080 280" className="w-full h-full">
            {/* 1. Sol: İnsan Verileri */}
            <rect x="20" y="34" width="270" height="212" rx="18" fill="#FFF7ED" stroke="#FB923C" strokeWidth="3" />
            <text x="155" y="70" textAnchor="middle" fontSize="20" fontWeight="900" fill="#9A3412">
              İnsan Verileri
            </text>
            <rect x="48" y="92" width="214" height="36" rx="10" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="2" />
            <text x="155" y="116" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F172A">
              Doğru Bilgiler
            </text>
            <rect x="48" y="140" width="214" height="36" rx="10" fill={stage >= 3 ? '#FFE4E6' : '#FFFFFF'} stroke="#FDA4AF" strokeWidth="2" />
            <text x="155" y="164" textAnchor="middle" fontSize="15" fontWeight="800" fill="#9F1239">
              Eksik / Önyargılı Veri
            </text>
            <rect x="48" y="188" width="214" height="36" rx="10" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="2" />
            <text x="155" y="212" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F172A">
              Güncel Olmayan Kayıt
            </text>

            {/* Akış Yolu 1 -> 2 */}
            <line x1="290" y1="140" x2="410" y2="140" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="10 8" />
            <circle cx={290 + 120 * flowT} cy="140" r="8" fill="#EA580C" opacity={stage >= 2 ? 1 : 0.3} />

            {/* 2. Orta: Yapay Zekâ Modeli */}
            <rect x="410" y="62" width="250" height="156" rx="20" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="3" />
            <text x="535" y="118" textAnchor="middle" fontSize="22" fontWeight="900" fill="#4C1D95">
              Yapay Zekâ
            </text>
            <text x="535" y="148" textAnchor="middle" fontSize="16" fontWeight="800" fill="#5B21B6">
              Verideki kalıpları öğrenir
            </text>
            <rect x="455" y="166" width="160" height="30" rx="15" fill="#EDE9FE" />
            <text x="535" y="186" textAnchor="middle" fontSize="14" fontWeight="900" fill="#6D28D9">
              {stage >= 3 ? 'Hata Riski Taşır!' : 'Eğitim Süreci'}
            </text>

            {/* Akış Yolu 2 -> 3 */}
            <line x1="660" y1="140" x2="780" y2="140" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="10 8" />
            <circle cx={660 + 120 * flowT} cy="140" r="8" fill="#E11D48" opacity={stage >= 3 ? 1 : 0.3} />

            {/* 3. Sağ: Sonuç / Doğruluk Göstergesi */}
            <rect x="780" y="34" width="280" height="212" rx="18" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="3" />
            <text x="920" y="74" textAnchor="middle" fontSize="20" fontWeight="900" fill="#9F1239">
              Çıktı Güvenilirliği
            </text>
            <text x="920" y="128" textAnchor="middle" fontSize="34" fontWeight="900" fill="#BE123C">
              {stage >= 2 ? '%100 Değil!' : '%100?'}
            </text>
            <rect x="810" y="154" width="220" height="66" rx="12" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
            <text x="920" y="182" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F172A">
              {stage >= 4 ? 'Olmayan bilgiyi bile' : 'Sonuçlar mutlaka'}
            </text>
            <text x="920" y="204" textAnchor="middle" fontSize="15" fontWeight="800" fill="#BE123C">
              {stage >= 4 ? 'doğru gibi sunabilir!' : 'kontrol edilmelidir.'}
            </text>
          </svg>
        </div>

        {/* Alt Uyarı Bandı */}
        <div
          className="rounded-2xl bg-rose-50 border-2 border-rose-300 px-6 py-4 flex items-center justify-center gap-3.5 transition-all duration-400"
          style={{ opacity: stage >= 4 ? 1 : 0.35 }}
        >
          <AlertTriangle className="w-7 h-7 text-rose-600 shrink-0" />
          <span className="text-[19px] font-black text-rose-950">
            Yapay zekâ yanılabilir ve önyargılı sonuç üretebilir — son kontrol daima sende!
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 24 — Son Kararı İnsan Verir (İş Birliği) */
export function Scene24HumanAiCollaboration(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'bütün kararları ona', fallbackProgress: 0.08 },
    { phrase: 'Konuyu seçen', fallbackProgress: 0.28 },
    { phrase: 'sonucu inceleyen', fallbackProgress: 0.48 },
    { phrase: 'düzeltmeleri yapan', fallbackProgress: 0.68 },
    { phrase: 'sorumluluğun devam eder', fallbackProgress: 0.86 },
  ]);

  const paraT = easeInOutCubic(cueProgress(props, 'Konuyu seçen', 0.2, 0.9));
  const loopT = clamp01(cueProgress(props, 'Konuyu seçen', 0.25, 0.82));

  useSceneSfx(stage === 5, props.isPlaying, 'correct', 0.14);

  return (
    <BilisimStage
      ariaLabel="İnsan ve Yapay Zekâ İş Birliği"
      title="Son Kararı İnsan Verir"
      rightTag="İnsan Denetimi"
      caption={stage >= 5 ? 'Yapay zekâ işini kolaylaştırır; düşünme ve karar verme sorumluluğu insana aittir.' : undefined}
      cameraPreset="pan-right"
      cameraProgress={paraT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] flex flex-col justify-between gap-4">
        {/* İnteraktif İş Birliği Döngüsü SVG */}
        <div className="flex-1 rounded-2xl bg-white border-2 border-slate-200 shadow-md p-5">
          <svg viewBox="0 0 1080 310" className="w-full h-full">
            {/* Adım 1: Konuyu Seç (İnsan) */}
            <rect x="30" y="34" width="220" height="104" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            <text x="140" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0369A1">İNSAN</text>
            <text x="140" y="102" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0F172A">1. Konuyu Seç</text>

            {/* Ok 1 -> 2 */}
            <line x1="250" y1="86" x2="310" y2="86" stroke="#0284C7" strokeWidth="4" />
            <polygon points="310,86 298,79 298,93" fill="#0284C7" />

            {/* Adım 2: Komut Yaz (İnsan) */}
            <rect
              x="310"
              y="34"
              width="220"
              height="104"
              rx="16"
              fill={stage >= 2 ? '#E0F2FE' : '#F8FAFC'}
              stroke={stage >= 2 ? '#0284C7' : '#CBD5E1'}
              strokeWidth="3"
            />
            <text x="420" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0369A1">İNSAN</text>
            <text x="420" y="102" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0F172A">2. Komut Yaz</text>

            {/* Ok 2 -> 3 (Aşağı YZ'ye iniş) */}
            <path
              d="M 420 138 L 420 198 L 530 198"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="4"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 * (1 - clamp01(loopT * 1.4))}
            />

            {/* Adım 3: Taslak Üret (Yapay Zekâ) */}
            <rect
              x="530"
              y="148"
              width="240"
              height="104"
              rx="16"
              fill={stage >= 3 ? '#EDE9FE' : '#F8FAFC'}
              stroke={stage >= 3 ? '#7C3AED' : '#CBD5E1'}
              strokeWidth="3"
            />
            <text x="650" y="186" textAnchor="middle" fontSize="14" fontWeight="900" fill="#5B21B6">YAPAY ZEKÂ</text>
            <text x="650" y="216" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0F172A">3. Taslak Üret</text>

            {/* Ok 3 -> 4 (Yukarı İnsana dönüş) */}
            <path
              d="M 770 198 L 830 198 L 830 86 L 850 86"
              fill="none"
              stroke="#10B981"
              strokeWidth="4"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 * (1 - clamp01((loopT - 0.35) * 1.6))}
            />

            {/* Adım 4: İncele & Düzelt (İnsan) */}
            <rect
              x="850"
              y="34"
              width="210"
              height="104"
              rx="16"
              fill={stage >= 4 ? '#D1FAE5' : '#F8FAFC'}
              stroke={stage >= 4 ? '#059669' : '#CBD5E1'}
              strokeWidth="3"
            />
            <text x="955" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#065F46">İNSAN</text>
            <text x="955" y="102" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0F172A">4. İncele &amp; Düzelt</text>
          </svg>
        </div>

        {/* Alt Karar Bandı */}
        <div
          className="rounded-2xl bg-emerald-600 text-white shadow-md px-6 py-4 flex items-center justify-center gap-3.5 transition-all duration-400"
          style={{ opacity: stage >= 5 ? 1 : 0.35 }}
        >
          <UserCheck className="w-7 h-7 shrink-0" />
          <span className="text-[20px] font-black">
            Son Kontrol ve Karar Sorumluluğu İnsandadır
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 25 — Özel Bilgilerini Koru (Mahremiyet) */
export function Scene25PrivacySecurity(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'adını', fallbackProgress: 0.1 },
    { phrase: 'adresini', fallbackProgress: 0.28 },
    { phrase: 'kişisel fotoğraflarını', fallbackProgress: 0.48 },
    { phrase: 'izin almadan', fallbackProgress: 0.68 },
    { phrase: 'mahremiyet', fallbackProgress: 0.86 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'izin almadan', 0.55, 0.92));

  useSceneSfx(stage === 5, props.isPlaying, 'correct', 0.14);

  const items = [
    { label: 'Adın ve Soyadın', masked: 'Ad: ***', minStage: 1 },
    { label: 'Adres ve Telefon', masked: 'Adres: ***', minStage: 2 },
    { label: 'Kişisel Fotoğraflar', masked: 'Görsel: Engellendi', minStage: 3 },
    { label: 'Başkasının Bilgisi', masked: 'İzin Yok: Engellendi', minStage: 4 },
  ];

  return (
    <BilisimStage
      ariaLabel="Kişisel Veriler ve Mahremiyet"
      title="Özel Bilgilerini Koru"
      rightTag="Mahremiyet"
      caption={stage >= 4 ? 'Kendi özel bilgilerini ve başkalarının fotoğraf/bilgilerini izinsiz paylaşmamalısın.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        {/* SOL: Paylaşılmaya Çalışılan Veri Paketleri */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-rose-200 shadow-md p-5 flex flex-col justify-between">
          <div className="text-[18px] font-black text-rose-900">Hassas Kişisel Veriler</div>
          <div className="space-y-3 my-2">
            {items.map((item) => {
              const blocked = stage >= item.minStage;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border-2 px-4 py-3 flex items-center justify-between transition-all duration-400"
                  style={{
                    backgroundColor: blocked ? '#FFF1F2' : '#F8FAFC',
                    borderColor: blocked ? '#FB7185' : '#E2E8F0',
                    opacity: blocked ? 1 : 0.4,
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Lock className="w-5 h-5 text-rose-600 shrink-0" />
                    <span className="text-[16px] font-black text-slate-900">{item.label}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md bg-rose-600 text-white text-[12px] font-black">
                    {blocked ? item.masked : 'Bekliyor'}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="text-[14px] font-bold text-slate-600">
            Özel veriler asla komut kutusuna yazılmaz.
          </div>
        </div>

        {/* ORTA: Mahremiyet Kalkanı Geçişi */}
        <div className="col-span-3 flex flex-col items-center justify-center">
          <div
            className="w-full h-full rounded-2xl border-2 flex flex-col items-center justify-center p-5 text-center transition-all duration-500"
            style={{
              backgroundColor: stage >= 5 ? '#ECFDF5' : '#F0F9FF',
              borderColor: stage >= 5 ? '#10B981' : '#38BDF8',
            }}
          >
            <ShieldCheck
              className="w-16 h-16 mb-3 transition-transform duration-500"
              style={{
                color: stage >= 5 ? '#059669' : '#0284C7',
                transform: stage >= 5 ? 'scale(1.08)' : 'scale(1)',
              }}
            />
            <div className="text-[20px] font-black text-slate-900">Mahremiyet Kalkanı</div>
            <div className="text-[15px] font-bold text-slate-700 mt-2">
              Hassas bilgileri süzer, anonim soruya izin verir.
            </div>
          </div>
        </div>

        {/* SAĞ: Güvenli Prompt Örneği */}
        <div className="col-span-4 rounded-2xl bg-white border-2 border-emerald-300 shadow-md p-5 flex flex-col justify-between">
          <div className="text-[18px] font-black text-emerald-900">Güvenli Komut Örneği</div>
          <div className="rounded-xl bg-emerald-50 border-2 border-emerald-200 p-4 text-[17px] font-extrabold text-slate-900 leading-relaxed">
            “6. sınıf fen dersi için güneş sistemi hakkında kısa bir özet hazırlar mısın?”
          </div>
          <div className="rounded-xl bg-emerald-600 text-white px-4 py-3 text-[15px] font-black flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            Kişisel veri içermez — güvenli!
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 26 — Başkasının Eseri, Başkasının Hakkı (Telif Hakkı) */
export function Scene26Copyright(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'bir görsel veya poster', fallbackProgress: 0.1 },
    { phrase: 'izin durumunu', fallbackProgress: 0.3 },
    { phrase: 'izinsiz kullanmak', fallbackProgress: 0.5 },
    { phrase: 'kaynakları', fallbackProgress: 0.7 },
    { phrase: 'açıklamaları belirtmelisin', fallbackProgress: 0.86 },
  ]);

  const trackT = easeInOutCubic(cueProgress(props, 'izin durumunu', 0.2, 0.9));
  useSceneSfx(stage === 5, props.isPlaying, 'correct', 0.14);

  return (
    <BilisimStage
      ariaLabel="Telif Hakkı ve Kaynak Gösterme"
      title="Başkasının Eseri, Başkasının Hakkı"
      rightTag="Telif Hakkı"
      caption={stage >= 4 ? 'Kullandığın görsellerin izin durumunu kontrol etmeli, kaynak ve atıf belirtmelisin.' : undefined}
      cameraPreset="tracking"
      cameraProgress={trackT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* SOL: Canlı Poster Düzenleyici Simülasyonu */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-sky-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900">Okul Panosu Posteri</span>
            <span
              className="px-3 py-1 rounded-full text-[13px] font-black"
              style={{
                backgroundColor: stage >= 4 ? '#D1FAE5' : '#FEF3C7',
                color: stage >= 4 ? '#065F46' : '#92400E',
              }}
            >
              {stage >= 4 ? '© İzin & Atıf Tamam' : 'İzin Kontrolü'}
            </span>
          </div>

          <div className="flex-1 my-3 rounded-xl bg-sky-50 border-2 border-sky-200 p-5 flex flex-col justify-between">
            <div>
              <div className="text-[24px] font-black text-sky-950">Doğa Dostu Okul</div>
              <div className="mt-2 h-24 rounded-lg bg-white border border-sky-200 flex items-center justify-center">
                <svg viewBox="0 0 280 76" className="w-full h-full">
                  <circle cx="56" cy="38" r="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
                  <path d="M 48 38 L 54 44 L 66 31" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="96" y="34" fontSize="15" fontWeight="900" fill="#0F172A">Geri Dönüşüm</text>
                  <text x="96" y="54" fontSize="13" fontWeight="700" fill="#475569">Okul Ağaçlandırma Günü</text>
                </svg>
              </div>
            </div>

            {/* Alt Atıf Satırı — Aşama 4+ açılır */}
            <div
              className="rounded-lg border px-3.5 py-2 text-[14px] font-black transition-all duration-500"
              style={{
                opacity: stage >= 4 ? 1 : 0.25,
                backgroundColor: stage >= 4 ? '#ECFDF5' : '#FFFFFF',
                borderColor: stage >= 4 ? '#10B981' : '#CBD5E1',
                color: stage >= 4 ? '#065F46' : '#64748B',
              }}
            >
              Kaynak: Açık Lisanslı Arşiv • Yapay Zekâ Desteğiyle Hazırlandı
            </div>
          </div>
        </div>

        {/* SAĞ: 2 Adımlı Telif Kontrol Paneli */}
        <div className="col-span-6 flex flex-col justify-center gap-5">
          <div
            className="rounded-2xl border-2 p-6 flex items-start gap-4 transition-all duration-400 bg-white shadow-sm"
            style={{
              opacity: stage >= 2 ? 1 : 0.35,
              borderColor: stage >= 2 ? '#F59E0B' : '#E2E8F0',
            }}
          >
            <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-[20px] font-black text-slate-900">1. Kullanım İznini Kontrol Et</div>
              <div className="text-[16px] font-bold text-slate-700 mt-1">
                Başkasının eserini izinsiz kullanmak telif hakkı ihlalidir.
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl border-2 p-6 flex items-start gap-4 transition-all duration-400 bg-white shadow-sm"
            style={{
              opacity: stage >= 4 ? 1 : 0.35,
              borderColor: stage >= 4 ? '#10B981' : '#E2E8F0',
            }}
          >
            <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-[20px] font-black text-slate-900">2. Kaynak ve Atıf Ekle</div>
              <div className="text-[16px] font-bold text-slate-700 mt-1">
                Kullandığın kaynakları ve yapay zekâ açıklamasını açıkça belirt.
              </div>
            </div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}
