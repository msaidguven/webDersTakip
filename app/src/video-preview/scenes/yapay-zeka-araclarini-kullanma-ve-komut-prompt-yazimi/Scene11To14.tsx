'use client';

import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Lock,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserX,
  XCircle,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  createAudioCueClock,
  ScanRevealBox,
} from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  PRM_COLORS,
  PromptStage,
  r2,
  SpaceLandscapeCanvas,
  StudentChip,
  useSceneSfx,
} from './shared';

/** SAHNE 11 – Komut Yazarken Kişisel Verileri Koruyalım */
export function Scene11SafePrompt(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const shieldT = clk.cueTime('güvenliğimizi de düşünmeliyiz', 0.15);
  const rejectT = clk.cueTime('kişisel verilerimizi eklememeliyiz', 0.45);
  const lockT = clk.cueTime('özel bilgilerimizi korumak', 0.76);

  const shieldP = clk.windowProgress(shieldT, 0.9);
  const rejectP = clk.windowProgress(rejectT, 1.4);
  const lockP = clk.windowProgress(lockT, 0.9);
  const isLocked = props.thumbnail || hasReachedCue(props, 'özel bilgilerimizi korumak', 0.76);

  return (
    <PromptStage
      ariaLabel="Komut Yazarken Kişisel Verileri Koruyalım"
      title="Komut Yazarken Kişisel Verileri Koruyalım"
      rightTag="Güvenlik"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={clamp01(lockP * 0.35)}
    >
      <div className="absolute left-[64px] right-[64px] top-[152px] bottom-[102px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-center">
          {/* Left: Safe prompt box */}
          <div className="col-span-6 rounded-3xl border-2 border-emerald-400 bg-white p-6 shadow-md flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[20px] font-extrabold text-emerald-900">
                <Terminal className="w-6 h-6 text-emerald-600" />
                Güvenli Komut Alanı
              </span>
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold inline-flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5" />
                Korunuyor
              </span>
            </div>
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4 text-[21px] font-bold text-slate-900 leading-relaxed">
              &ldquo;6. sınıf bilim kulübü afişi için renkli bir uzay sahnesi çiz.&rdquo;
            </div>
            <div className="flex items-center gap-2 text-[19px] font-extrabold text-emerald-800">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              Gerekli bilgileri paylaş.
            </div>
          </div>

          {/* Center: Shield & Lock indicator */}
          <div className="col-span-2 flex flex-col items-center justify-center gap-2">
            <div
              className="w-20 h-20 rounded-full border-4 flex items-center justify-center shadow-md bg-white"
              style={{
                borderColor: lockP > 0.15 ? PRM_COLORS.emerald : PRM_COLORS.rose,
                color: lockP > 0.15 ? PRM_COLORS.emeraldDark : PRM_COLORS.roseDark,
                transform: `scale(${r2(0.9 + shieldP * 0.12)})`,
              }}
            >
              <Lock className="w-9 h-9" />
            </div>
            <div className="text-[18px] font-black text-slate-800 text-center">
              {isLocked ? 'Kilitli' : 'Dur!'}
            </div>
          </div>

          {/* Right: Abstract Personal Data Card pulled back (NO real data) */}
          <div className="col-span-4">
            <div
              className="rounded-3xl border-2 border-rose-400 bg-rose-50/90 p-5 shadow-md flex flex-col gap-3"
              style={{
                transform: `translate3d(${r2(rejectP * 26)}px, 0, 0)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[19px] font-extrabold text-rose-900">
                  <UserX className="w-6 h-6 text-rose-600" />
                  Kişisel Veri Kartı
                </span>
                <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
              </div>
              <div className="flex flex-col gap-2">
                {['Ad - Soyad', 'Ev Adresi', 'Telefon Numarası', 'Kimlik Bilgisi'].map((label) => (
                  <div
                    key={label}
                    className="rounded-xl border border-rose-200 bg-white px-4 py-2 text-[19px] font-bold text-slate-800 flex items-center justify-between"
                  >
                    <span>{label}</span>
                    <Lock className="w-4 h-4 text-rose-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom concise warning pills */}
        <div className="grid grid-cols-3 gap-4 shrink-0">
          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 py-2.5 px-4 text-center text-[19px] font-extrabold text-rose-900">
            Kişisel veri ekleme!
          </div>
          <div className="rounded-2xl border-2 border-sky-300 bg-sky-50 py-2.5 px-4 text-center text-[19px] font-extrabold text-sky-900">
            Gizliliğini koru.
          </div>
          <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 py-2.5 px-4 text-center text-[19px] font-extrabold text-emerald-900">
            Gerekli bilgileri paylaş.
          </div>
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 12 – Yapay Zekâ ile Yaratıcı Görseller */
export function Scene12CreativeVisuals(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const glowT = clk.cueTime('fantastik görseller', 0.12);
  const robotT = clk.cueTime('bir robotun rüya gördüğü anı', 0.36);
  const rabbitT = clk.cueTime('fantastik bir tavşanı', 0.60);
  const tagT = clk.cueTime('bu sahneleri oluşturmasını', 0.80);

  const glowP = clk.windowProgress(glowT, 0.9);
  const robotP = clk.windowProgress(robotT, 1.5);
  const rabbitP = clk.windowProgress(rabbitT, 1.5);
  const tagP = clk.windowProgress(tagT, 0.9);
  const showTag = props.thumbnail || hasReachedCue(props, 'bu sahneleri oluşturmasını', 0.80);

  return (
    <PromptStage
      ariaLabel="Yapay Zekâ ile Yaratıcı Görseller"
      title="Yapay Zekâ ile Yaratıcı Görseller"
      rightTag="Hayal Gücü"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={clamp01(glowP * 0.3)}
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] bottom-[102px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Robot dreaming */}
          <div className="min-h-0 rounded-3xl border-2 border-violet-400 bg-white p-4 shadow-md flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-violet-100 text-violet-900 text-[18px] font-extrabold">
                Bir robotun rüyası
              </span>
              <Sparkles className="w-5 h-5 text-violet-600" />
            </div>
            <div className="relative flex-1 min-h-0 rounded-2xl overflow-hidden border border-slate-700/60">
              <svg viewBox="0 0 460 280" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
                <rect width="460" height="280" fill="#1E1B4B" />
                <circle cx="80" cy="54" r="2.2" fill="#FDE047" />
                <circle cx="385" cy="48" r="2.4" fill="#BAE6FD" />
                <circle cx="420" cy="110" r="2" fill="#F9A8D4" />
                {/* Geometric seated robot */}
                <g transform="translate(115 162)">
                  <line x1="0" y1="-56" x2="0" y2="-74" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="0" cy="-78" r="6" fill="#38BDF8" />
                  <rect x="-34" y="-56" width="68" height="48" rx="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" />
                  <rect x="-22" y="-42" width="44" height="20" rx="8" fill="#0F172A" />
                  <path d="M -12 -32 Q -8 -36 -4 -32" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <path d="M 4 -32 Q 8 -36 12 -32" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <rect x="-28" y="-2" width="56" height="58" rx="12" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
                  <rect x="-14" y="14" width="28" height="18" rx="5" fill="#7C3AED" opacity="0.85" />
                  <rect x="-36" y="54" width="72" height="16" rx="8" fill="#94A3B8" />
                </g>
                {/* Dream bubble dots */}
                <circle cx="176" cy="122" r="7" fill="#F5F3FF" opacity={r2(props.thumbnail ? 1 : Math.max(0.25, robotP))} />
                <circle cx="204" cy="100" r="11" fill="#F5F3FF" opacity={r2(props.thumbnail ? 1 : Math.max(0.25, robotP))} />
                {/* Dream bubble */}
                <g
                  transform={`translate(310 108) scale(${r2(props.thumbnail ? 1 : 0.72 + robotP * 0.28)})`}
                  opacity={r2(props.thumbnail ? 1 : Math.max(0.25, robotP))}
                >
                  <ellipse cx="0" cy="0" rx="112" ry="74" fill="#F5F3FF" stroke="#C4B5FD" strokeWidth="4" />
                  <circle cx="-38" cy="-8" r="24" fill="#A855F7" />
                  <ellipse cx="-38" cy="-8" rx="44" ry="10" fill="none" stroke="#FB923C" strokeWidth="4" transform="rotate(-14 -38 -8)" />
                  <circle cx="38" cy="-16" r="16" fill="#38BDF8" />
                  <circle cx="28" cy="24" r="12" fill="#F472B6" />
                  <circle cx="-8" cy="30" r="8" fill="#FACC15" />
                </g>
              </svg>
            </div>
          </div>

          {/* Card 2: Fantastic rabbit in nature */}
          <div className="min-h-0 rounded-3xl border-2 border-emerald-400 bg-white p-4 shadow-md flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold">
                Doğada fantastik bir tavşan
              </span>
              <Sparkles className="w-5 h-5 text-emerald-600" />
            </div>
            <ScanRevealBox
              progress={props.thumbnail ? 1 : rabbitP}
              scanColor={PRM_COLORS.emerald}
              className="relative flex-1 min-h-0 rounded-2xl overflow-hidden border border-emerald-200"
              placeholder={
                <div className="absolute inset-0 bg-emerald-50/70 flex flex-col items-center justify-center gap-2 text-emerald-800">
                  <Sparkles className="w-8 h-8 text-emerald-500" />
                  <span className="text-[19px] font-bold">İkinci sahne hazırlanıyor...</span>
                </div>
              }
            >
              <svg viewBox="0 0 460 280" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="meadowSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="65%" stopColor="#CCFBF1" />
                    <stop offset="100%" stopColor="#D1FAE5" />
                  </linearGradient>
                </defs>
                <rect width="460" height="280" fill="url(#meadowSky)" />
                {/* Soft hills */}
                <ellipse cx="140" cy="260" rx="220" ry="95" fill="#6EE7B7" />
                <ellipse cx="360" cy="270" rx="210" ry="90" fill="#34D399" />
                {/* Glowing fantasy plants */}
                <g opacity={r2(props.thumbnail ? 1 : 0.4 + rabbitP * 0.6)}>
                  <line x1="92" y1="226" x2="92" y2="152" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="92" cy="144" r="18" fill="#C084FC" opacity="0.9" />
                  <circle cx="92" cy="144" r="8" fill="#FEF08A" />
                  <line x1="366" y1="230" x2="366" y2="148" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="366" cy="140" r="20" fill="#38BDF8" opacity="0.9" />
                  <circle cx="366" cy="140" r="9" fill="#FEF08A" />
                </g>
                {/* Clean geometric stylized rabbit */}
                <g transform="translate(230 198)">
                  <ellipse cx="-12" cy="-58" rx="9" ry="26" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" transform="rotate(-10 -12 -58)" />
                  <ellipse cx="12" cy="-58" rx="9" ry="26" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" transform="rotate(10 12 -58)" />
                  <ellipse cx="-12" cy="-56" rx="4.5" ry="15" fill="#FBCFE8" transform="rotate(-10 -12 -56)" />
                  <ellipse cx="12" cy="-56" rx="4.5" ry="15" fill="#FBCFE8" transform="rotate(10 12 -56)" />
                  <ellipse cx="0" cy="8" rx="36" ry="28" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
                  <circle cx="0" cy="-28" r="24" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
                  <circle cx="-8" cy="-32" r="3.5" fill="#0F172A" />
                  <circle cx="8" cy="-32" r="3.5" fill="#0F172A" />
                  <circle cx="0" cy="-24" r="3.5" fill="#F472B6" />
                  <circle cx="34" cy="16" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                </g>
                {/* Floating light sparkles */}
                {[
                  { x: 158, y: 112, c: '#FACC15' },
                  { x: 298, y: 98, c: '#A855F7' },
                  { x: 184, y: 74, c: '#38BDF8' },
                  { x: 320, y: 158, c: '#F472B6' },
                ].map((sp) => (
                  <circle
                    key={`${sp.x}-${sp.y}`}
                    cx={sp.x}
                    cy={sp.y}
                    r="6"
                    fill={sp.c}
                    opacity={r2(props.thumbnail ? 0.9 : rabbitP * 0.9)}
                  />
                ))}
              </svg>
            </ScanRevealBox>
          </div>
        </div>

        <CueReveal visible={showTag} progress={props.thumbnail ? 1 : tagP} className="flex justify-center shrink-0">
          <div className="px-7 py-2 rounded-full bg-violet-600 text-white text-[20px] font-extrabold shadow-sm">
            Hayal et. Tarif et. Üret.
          </div>
        </CueReveal>
      </div>
    </PromptStage>
  );
}

/** SAHNE 13 – Yaratıcı Sürecin Sahibi Kim? */
export function Scene13HumanAgency(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'correct', 0.14);
  const clk = createAudioCueClock(props);

  const hierT = clk.cueTime('önemli bir nokta', 0.10);
  const supT = clk.cueTime('asıl fikrini oluşturan kişi değildir', 0.28);
  const nbT = clk.cueTime('hikâyeyi tasarlayan biziz', 0.46);
  const vizT = clk.cueTime('görselleştirmemize yardımcı olur', 0.64);
  const ownT = clk.cueTime('süreci yöneten yine insandır', 0.80);

  const hierP = clk.windowProgress(hierT, 0.8);
  const supP = clk.windowProgress(supT, 0.9);
  const nbP = clk.windowProgress(nbT, 1.0);
  const vizP = clk.windowProgress(vizT, 1.0);
  const ownP = clk.windowProgress(ownT, 0.9);
  const showSup = props.thumbnail || hasReachedCue(props, 'asıl fikrini oluşturan kişi değildir', 0.28);
  const showNb = props.thumbnail || hasReachedCue(props, 'hikâyeyi tasarlayan biziz', 0.46);
  const showOwn = props.thumbnail || hasReachedCue(props, 'süreci yöneten yine insandır', 0.80);

  return (
    <PromptStage
      ariaLabel="Yaratıcı Sürecin Sahibi Kim?"
      title="Yaratıcı Sürecin Sahibi Kim?"
      rightTag="Temel Mesaj"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={clamp01(ownP * 0.35)}
    >
      <div className="absolute left-[72px] right-[72px] top-[148px] bottom-[102px] flex flex-col justify-between gap-3">
        {/* TOP LEADER LAYER: Human (decision center) */}
        <div
          className="rounded-3xl border-2 border-emerald-500 bg-white p-5 shadow-lg flex items-center justify-between gap-6"
          style={{ opacity: props.thumbnail ? 1 : Math.max(0.85, hierP) }}
        >
          <div className="flex items-center gap-4">
            <StudentChip label="Fikir: İnsan" sublabel="Başlangıç ve karar merkezi" tone="emerald" />
            <ArrowRight className="w-6 h-6 text-emerald-600 shrink-0" />
            <CueReveal visible={showNb} progress={props.thumbnail ? 1 : nbP}>
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-4 py-2.5 flex items-center gap-3">
                <NotebookPen className="w-6 h-6 text-emerald-700 shrink-0" />
                <div className="text-[19px] font-extrabold text-emerald-950">
                  Hikâye, karakter ve ana fikir bizde
                </div>
              </div>
            </CueReveal>
          </div>
          <CueReveal visible={showOwn} progress={props.thumbnail ? 1 : ownP}>
            <span className="px-4 py-2 rounded-full bg-emerald-600 text-white text-[18px] font-extrabold inline-flex items-center gap-2 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
              Onayladı
            </span>
          </CueReveal>
        </div>

        {/* Vertical arrows connecting Leader -> Support */}
        <div className="flex items-center justify-around px-24 shrink-0">
          <div className="inline-flex items-center gap-2 text-[18px] font-extrabold text-sky-800">
            <ArrowDown className="w-6 h-6 text-sky-600" />
            Komut gönderir
          </div>
          <div className="inline-flex items-center gap-2 text-[18px] font-extrabold text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            İnceler ve yönlendirir
          </div>
        </div>

        {/* BOTTOM SUPPORT LAYER: AI as helper tool */}
        <CueReveal visible={showSup} progress={props.thumbnail ? 1 : supP} className="flex-1 min-h-0 flex items-center justify-center">
          <div className="w-full max-w-[820px] rounded-3xl border-2 border-sky-300 bg-sky-50/80 p-5 shadow-sm flex items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white border-2 border-sky-400 text-sky-700 flex items-center justify-center shrink-0">
                <Cpu className="w-9 h-9" />
              </div>
              <div>
                <div className="text-[22px] font-black text-sky-950">Destek: Yapay zekâ</div>
                <div className="text-[19px] font-bold text-slate-700">Yardımcı araç — fikri görselleştirir</div>
              </div>
            </div>
            <svg viewBox="0 0 80 28" className="w-[70px] h-[28px] shrink-0">
              <AnimatedFlowLine x1={4} y1={14} x2={74} y2={14} progress={props.thumbnail ? 1 : vizP} color={PRM_COLORS.blue} />
            </svg>
            <div className="rounded-2xl border-2 border-sky-300 bg-white px-4 py-3 text-[18px] font-extrabold text-sky-900 shrink-0">
              Görsel çıktı desteği
            </div>
          </div>
        </CueReveal>

        {/* Bottom core message */}
        <div className="flex justify-center shrink-0">
          <div className="px-7 py-2.5 rounded-full bg-emerald-600 text-white text-[22px] font-black shadow-md">
            Yaratıcı sürecin sahibi sensin!
          </div>
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 14 – Dene: Kendi Uzay Manzaranı Tasarla */
export function Scene14TryAndBridge(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const canvasT = clk.cueTime('fantastik bir uzay manzarası', 0.14);
  const planetT = clk.cueTime('Konuyu belirle', 0.28);
  const shipT = clk.cueTime('nesneleri seç', 0.42);
  const palT = clk.cueTime('renkleri ayrıntılı olarak açıkla', 0.56);
  const lineT = clk.cueTime('açık ve anlaşılır', 0.68);
  const nextT = clk.cueTime('Bir sonraki bölümde', 0.82);

  const canvasP = clk.windowProgress(canvasT, 0.9);
  const planetP = clk.windowProgress(planetT, 1.0);
  const shipP = clk.windowProgress(shipT, 1.1);
  const palP = clk.windowProgress(palT, 1.1);
  const lineP = clk.windowProgress(lineT, 0.9);
  const nextP = clk.windowProgress(nextT, 0.9);
  const showNext = props.thumbnail || hasReachedCue(props, 'Bir sonraki bölümde', 0.82);

  const steps = [
    { label: 'Konuyu belirt.', active: props.thumbnail || hasReachedCue(props, 'Konuyu belirle', 0.28), c: PRM_COLORS.blue },
    { label: 'Nesneleri ekle.', active: props.thumbnail || hasReachedCue(props, 'nesneleri seç', 0.42), c: PRM_COLORS.violet },
    { label: 'Renkleri açıkla.', active: props.thumbnail || hasReachedCue(props, 'renkleri ayrıntılı olarak açıkla', 0.56), c: PRM_COLORS.amber },
    { label: 'Hayal gücünü kullan!', active: props.thumbnail || hasReachedCue(props, 'açık ve anlaşılır', 0.68), c: PRM_COLORS.emerald },
  ];

  return (
    <PromptStage
      ariaLabel="Dene: Kendi Uzay Manzaranı Tasarla"
      title="DENE! Bir uzay manzarası tasarla."
      rightTag="Sıra Sende"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={clamp01(nextP * 0.35)}
    >
      <div className="absolute left-[56px] right-[56px] top-[146px] bottom-[98px] flex flex-col justify-between gap-3.5">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-5 items-stretch">
          {/* Left: Checklist steps + prompt line */}
          <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
            <div className="flex flex-col gap-2.5">
              {steps.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border-2 bg-white px-4 py-2.5 flex items-center gap-3 shadow-sm"
                  style={{
                    borderColor: s.active ? s.c : PRM_COLORS.border,
                    opacity: s.active ? 1 : 0.55,
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: s.active ? s.c : '#94A3B8' }} />
                  <span className="text-[19px] font-extrabold text-slate-900">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border-2 border-dashed border-sky-400 bg-sky-50/80 px-4 py-3 text-[19px] font-bold text-slate-800">
              {lineP > 0.1 || props.thumbnail
                ? 'Halkalı gezegen, uzay gemisi, yıldızlar...'
                : 'Kendi komutunu buraya yaz...'}
            </div>
          </div>

          {/* Right: Interactive Space Canvas */}
          <div className="col-span-7 flex flex-col min-h-0">
            <div className="flex-1 min-h-0 rounded-3xl border-2 border-slate-300 bg-white p-3.5 shadow-lg flex flex-col">
              <SpaceLandscapeCanvas
                planetP={props.thumbnail ? 1 : Math.max(0.25, planetP)}
                shipP={props.thumbnail ? 1 : shipP}
                starsP={props.thumbnail ? 1 : Math.max(0.4, canvasP)}
                lightsP={props.thumbnail ? 0.9 : palP}
                nebula={props.thumbnail || palP > 0.2}
                className="w-full h-full flex-1"
              />
            </div>
          </div>
        </div>

        {/* Next chapter bridge banner (no outro / subscribe fluff) */}
        <CueReveal visible={showNext} progress={props.thumbnail ? 1 : nextP} className="shrink-0">
          <div className="rounded-2xl border-2 border-sky-400 bg-white px-6 py-2.5 shadow-sm flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[18px] font-extrabold">
                Sonraki bölüm
              </span>
              <span className="text-[20px] font-black text-slate-900">
                Yapay Zekâ Araçlarını Değerlendirme ve İki Yanılgı
              </span>
            </div>
            <ArrowRight className="w-6 h-6 text-sky-600 shrink-0" />
          </div>
        </CueReveal>
      </div>
    </PromptStage>
  );
}
