'use client';

import React from 'react';
import {
  Compass,
  Ear,
  Eye,
  HeartHandshake,
  Lock,
  Brain,
  Sparkles,
  Sun,
  Moon,
  Star,
  BookOpen,
  Scale,
  Clock,
} from 'lucide-react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, HumanFigureSvg, r2, useSceneSfx } from './shared';

/** SAHNE 01: İNSANIN ANLAM ARAYIŞI (Gece gökyüzü odak penceresi — fiziksel olarak karanlık gerektirir) */
export function Scene01MeaningSearch(props: PreviewSceneProps) {
  const starsP = cueProgress(props, 'Bu kadar yıldız', 0.16, 0.42, 1.0);
  const qShow = hasReachedCue(props, 'insan neden var', 0.36);
  const qP = cueProgress(props, 'insan neden var', 0.36, 0.62, 0.7);
  const riseP = cueProgress(props, 'cevaplarını arıyor', 0.56, 0.85, 1.1);
  const headShow = hasReachedCue(props, 'önemli bir rehberdir', 0.76);
  const headP = cueProgress(props, 'önemli bir rehberdir', 0.76, 0.96, 0.7);
  useSceneSfx(qShow, props.isPlaying, 'pop', 0.14);

  const stars = [
    { x: 110, y: 78, r: 2.5 },
    { x: 240, y: 52, r: 3.2 },
    { x: 380, y: 105, r: 2.0 },
    { x: 520, y: 60, r: 3.5 },
    { x: 670, y: 92, r: 2.4 },
    { x: 820, y: 56, r: 3.0 },
    { x: 960, y: 112, r: 2.2 },
    { x: 1050, y: 70, r: 3.4 },
    { x: 170, y: 165, r: 2.0 },
    { x: 460, y: 145, r: 2.6 },
    { x: 750, y: 158, r: 2.2 },
    { x: 910, y: 178, r: 2.8 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İnsan ve anlam arayışı"
      eyebrow="8. Sınıf Din Kültürü • Din ve Hayat"
      title="İnsan neden soru sorar?"
      rightTag="Merak Kancası"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] rounded-[24px] overflow-hidden border-2 border-[#C7D4EA] shadow-lg bg-[#0F1E3A]">
        <CinematicCameraLayer
          progress={props.progress}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.08}
          panYFrom={6}
          panYTo={-14}
        >
          <ParallaxDepthLayer progress={props.progress} depth={-0.6} className="absolute inset-0">
            <svg viewBox="0 0 1168 496" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="dbtNightSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0B1630" />
                  <stop offset="65%" stopColor="#162D54" />
                  <stop offset="100%" stopColor="#264B7F" />
                </linearGradient>
                <radialGradient id="dbtHorizonGlow" cx="50%" cy="100%" r="60%">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0B1630" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1168" height="496" fill="url(#dbtNightSky)" />
              <rect width="1168" height="496" fill="url(#dbtHorizonGlow)" />
              {/* Deterministic Stars */}
              {stars.map((s, i) => {
                const twinkle = Number((0.65 + 0.35 * Math.sin(props.sceneTime * 2.1 + i * 1.3)).toFixed(2));
                const visibleStar = i < 6 ? 1 : clamp01(starsP * 1.5 - (i - 6) * 0.1);
                return (
                  <g key={i} opacity={Number((visibleStar * twinkle).toFixed(2))}>
                    <circle cx={s.x} cy={s.y} r={s.r * 2.6} fill="#BFDBFE" opacity="0.22" />
                    <circle cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" />
                  </g>
                );
              })}
              {/* Rising subtle globe arc representing Earth */}
              <ellipse
                cx="584"
                cy={Number(lerp(565, 535, riseP).toFixed(2))}
                rx="680"
                ry="120"
                fill="#1E3A5F"
                stroke="#60A5FA"
                strokeWidth="3"
                opacity="0.92"
              />
              {/* Student silhouette looking up */}
              <g transform={`translate(240, ${r2(lerp(395, 385, riseP))})`}>
                <circle cx="0" cy="-42" r="14" fill="#E2E8F0" />
                <path d="M -22 -18 C -22 -24 -10 -27 0 -27 C 10 -27 22 -24 22 -18 L 19 26 L -19 26 Z" fill="#0F766E" />
                <line x1="8" y1="-44" x2="210" y2="-195" stroke="#93C5FD" strokeWidth="2" strokeDasharray="8 8" opacity={Number((0.35 + riseP * 0.45).toFixed(2))} />
              </g>
            </svg>
          </ParallaxDepthLayer>
        </CinematicCameraLayer>

        {/* Existential questions floating cleanly on the right */}
        <div className="absolute right-[52px] top-[56px] w-[520px] flex flex-col gap-4 z-10">
          <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-white/95 text-[#1E3A5F] text-[18px] font-extrabold shadow-sm">
            <Sparkles className="w-5 h-5 text-amber-600" />
            İnsan ve anlam arayışı
          </div>
          <CueReveal visible={qShow} progress={qP}>
            <div className="rounded-2xl bg-white/95 border-2 border-sky-200 px-6 py-4 shadow-lg">
              <div className="text-[26px] font-black text-slate-900">İnsan neden var?</div>
              <div className="text-[20px] font-semibold text-slate-600 mt-1">Hayatın bir amacı var mı?</div>
            </div>
          </CueReveal>
          <CueReveal visible={headShow} progress={headP}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-4 shadow-lg flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <Compass className="w-7 h-7" />
              </div>
              <div className="text-[21px] font-extrabold text-slate-900 leading-snug">
                Din, insanın varoluşunu anlamlandıran rehberdir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02: DİNİN TANIMI */
export function Scene02Definition(props: PreviewSceneProps) {
  const pathP = cueProgress(props, 'iyiye ve doğruya yönelten', 0.34, 0.62, 1.0);
  const defShow = hasReachedCue(props, 'ilahi kurallar bütünüdür', 0.48);
  const defP = cueProgress(props, 'ilahi kurallar bütünüdür', 0.48, 0.72, 0.7);
  const goalsShow = hasReachedCue(props, 'dünya hem de ahiret', 0.72);
  const goalsP = cueProgress(props, 'dünya hem de ahiret', 0.72, 0.94, 0.8);
  const freeShow = hasReachedCue(props, 'özgür iradeleriyle', 0.22);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Dinin tanımı"
      eyebrow="Din Kavramı"
      title="Din nedir?"
      rightTag="Tanım ve Amaç"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-[22px] bg-white border-2 border-[#D6CCB8] shadow-sm relative">
          <CinematicCameraLayer progress={pathP} preset="tracking" zoomFrom={1.0} zoomTo={1.05} panXFrom={10} panXTo={-10}>
            <svg viewBox="0 0 680 480" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Forking roads */}
              <path d="M 110 380 Q 240 310 340 240" fill="none" stroke="#CBD5E1" strokeWidth="18" strokeLinecap="round" />
              <path d="M 340 240 Q 460 310 590 360" fill="none" stroke="#E2E8F0" strokeWidth="16" strokeLinecap="round" strokeDasharray="10 10" />
              <path d="M 340 240 Q 445 160 590 120" fill="none" stroke="#CBD5E1" strokeWidth="22" strokeLinecap="round" />
              <path
                d="M 110 380 Q 240 310 340 240 Q 445 160 590 120"
                fill="none"
                stroke="#0F766E"
                strokeWidth="22"
                strokeLinecap="round"
                strokeDasharray="680"
                strokeDashoffset={r2(680 * (1 - pathP))}
              />
              {/* Nodes */}
              <circle cx="340" cy="240" r="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="5" />
              <text x="340" y="294" textAnchor="middle" fill="#1E3A5F" fontSize="20" fontWeight="800" opacity={freeShow ? 1 : 0.4}>
                Özgür İrade
              </text>
              <circle cx="590" cy="120" r="24" fill={pathP > 0.4 ? '#059669' : '#CBD5E1'} />
              <text x="530" y="76" textAnchor="middle" fill="#065F46" fontSize="22" fontWeight="800">
                İyi ve Doğru
              </text>
              <text x="520" y="405" textAnchor="middle" fill="#64748B" fontSize="19" fontWeight="700">
                Farklı Seçenek
              </text>
              {/* Person walking along decision path */}
              <HumanFigureSvg x={lerp(130, 320, pathP * 0.55)} y={lerp(360, 240, pathP * 0.55)} scale={0.95} color="#0F766E" accent="#1E3A5F" />
            </svg>
          </CinematicCameraLayer>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-[#0F766E] p-5 shadow-sm">
            <div className="text-[18px] font-extrabold uppercase tracking-wider text-teal-700">Muhatap</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">Akıl sahibi insanlar</div>
            <div className="text-[19px] font-semibold text-slate-600 mt-1">Özgür iradesiyle seçim yapar.</div>
          </div>

          <CueReveal visible={defShow} progress={defP}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-5 shadow-sm">
              <div className="text-[18px] font-extrabold uppercase tracking-wider text-amber-800">Temel Tanım</div>
              <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
                İyiye ve doğruya yönelten ilahi kurallar bütünüdür.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={goalsShow} progress={goalsP}>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-sky-50 border-2 border-sky-400 px-4 py-3 text-center">
                <div className="text-[19px] font-black text-sky-900">Dünya</div>
                <div className="text-[18px] font-semibold text-sky-800">Mutluluğu</div>
              </div>
              <div className="rounded-xl bg-emerald-50 border-2 border-emerald-500 px-4 py-3 text-center">
                <div className="text-[19px] font-black text-emerald-900">Ahiret</div>
                <div className="text-[18px] font-semibold text-emerald-800">Mutluluğu</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03: DİNİN KAYNAĞI VE ULAŞTIRILMASI (Allah'ı fiziksel varlık gibi tasvir etmeden soyut akış) */
export function Scene03Revelation(props: PreviewSceneProps) {
  const s1Show = hasReachedCue(props, 'kaynağı Yüce Allah', 0.22);
  const s1P = cueProgress(props, 'kaynağı Yüce Allah', 0.22, 0.45, 0.7);
  const s2Show = hasReachedCue(props, 'peygamberler aracılığıyla', 0.44);
  const s2P = cueProgress(props, 'peygamberler aracılığıyla', 0.44, 0.68, 0.7);
  const s3Show = hasReachedCue(props, 'insanlara ulaştırılmıştır', 0.62);
  const s3P = cueProgress(props, 'insanlara ulaştırılmıştır', 0.62, 0.82, 0.7);
  const outShow = hasReachedCue(props, 'sorumluluklarını öğrenmiştir', 0.78);
  const outP = cueProgress(props, 'sorumluluklarını öğrenmiştir', 0.78, 0.96, 0.7);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İlahi kaynak, peygamberler ve insanlar"
      eyebrow="Dinin Kaynağı"
      title="Din insanlara nasıl ulaşır?"
      rightTag="İletişim Şeması"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] px-8 py-9 shadow-sm">
          <div className="grid grid-cols-5 items-center gap-2">
            {/* Step 1: Divine source (abstract label only) */}
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-[144px] h-[144px] rounded-full bg-amber-50 border-4 border-amber-500 flex flex-col items-center justify-center shadow-sm">
                <Sparkles className="w-10 h-10 text-amber-600 mb-1" />
                <div className="text-[20px] font-black text-amber-950">İlahi Kaynak</div>
              </div>
              <div className="text-[19px] font-bold text-slate-700">Yüce Allah</div>
            </div>

            {/* Arrow 1 */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.round(clamp01(s1P) * 100)}%` }} />
              </div>
              <span className="text-[18px] font-extrabold text-amber-800" style={{ opacity: s1Show ? 1 : 0.35 }}>
                Vahiy
              </span>
            </div>

            {/* Step 2: Prophets (no depiction) */}
            <CueReveal visible={s2Show} progress={s2P} className="flex flex-col items-center text-center gap-3">
              <div className="w-[144px] h-[144px] rounded-3xl bg-teal-50 border-4 border-teal-600 flex flex-col items-center justify-center shadow-sm">
                <BookOpen className="w-10 h-10 text-teal-700 mb-1" />
                <div className="text-[19px] font-black text-teal-950">Peygamberler</div>
              </div>
              <div className="text-[19px] font-bold text-slate-700">İlahi Mesaj</div>
            </CueReveal>

            {/* Arrow 2 */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-teal-600 rounded-full" style={{ width: `${Math.round(clamp01(s3P) * 100)}%` }} />
              </div>
              <span className="text-[18px] font-extrabold text-teal-800" style={{ opacity: s3Show ? 1 : 0.35 }}>
                Tebliğ
              </span>
            </div>

            {/* Step 3: Humans */}
            <CueReveal visible={s3Show} progress={s3P} className="flex flex-col items-center text-center gap-3">
              <div className="w-[144px] h-[144px] rounded-3xl bg-sky-50 border-4 border-sky-600 flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 110 80" className="w-24 h-16">
                  <HumanFigureSvg x={32} y={48} scale={0.62} color="#0284C7" accent="#1E3A5F" />
                  <HumanFigureSvg x={76} y={48} scale={0.62} color="#0F766E" accent="#1E3A5F" />
                </svg>
              </div>
              <div className="text-[19px] font-bold text-slate-700">İnsanlar</div>
            </CueReveal>
          </div>
        </div>

        <CueReveal visible={outShow} progress={outP} className="flex justify-center">
          <div className="inline-flex items-center gap-6 px-8 py-4 rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-sm text-[22px] font-black text-emerald-950">
            <span>Doğruyu</span>
            <span className="text-emerald-600">•</span>
            <span>İyiyi</span>
            <span className="text-emerald-600">•</span>
            <span>Sorumlulukları Öğrenir</span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04: DİNİN TEMEL ÖZELLİKLERİ */
export function Scene04ReligionFeatures(props: PreviewSceneProps) {
  const f1Show = true;
  const f1P = cueProgress(props, 'Birincisi', 0.08, 0.25, 0.6);
  const f2Show = hasReachedCue(props, 'İkincisi', 0.32);
  const f2P = cueProgress(props, 'İkincisi', 0.32, 0.56, 0.7);
  const f3Show = hasReachedCue(props, 'Üçüncüsü', 0.62);
  const f3P = cueProgress(props, 'Üçüncüsü', 0.62, 0.86, 0.7);
  const lockShow = hasReachedCue(props, 'değişmemesidir', 0.8);
  const lockP = cueProgress(props, 'değişmemesidir', 0.8, 0.96, 0.6);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Dinin temel özellikleri"
      eyebrow="Temel İlkeler"
      title="Dinin temel özellikleri"
      rightTag="3 Temel Özellik"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white border-2 border-amber-500 p-7 shadow-sm flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Sparkles className="w-9 h-9" />
            </div>
            <div className="px-4 py-1 rounded-full bg-amber-500 text-white text-[18px] font-black">1. Özellik</div>
            <div className="text-[26px] font-black text-slate-900">İlahi Kaynak</div>
            <p className="text-[20px] font-semibold text-slate-600 leading-snug">
              Allah tarafından peygamberler aracılığıyla bildirilir.
            </p>
            <div className="w-full h-2 rounded-full bg-amber-100 overflow-hidden mt-1">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.round(clamp01(0.3 + f1P * 0.7) * 100)}%` }} />
            </div>
          </div>

          <CueReveal visible={f2Show} progress={f2P}>
            <div className="rounded-3xl bg-white border-2 border-teal-600 p-7 shadow-sm flex flex-col items-center text-center gap-4 h-full">
              <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <HeartHandshake className="w-9 h-9" />
              </div>
              <div className="px-4 py-1 rounded-full bg-teal-600 text-white text-[18px] font-black">2. Özellik</div>
              <div className="text-[26px] font-black text-slate-900">Özgür İrade</div>
              <p className="text-[20px] font-semibold text-slate-600 leading-snug">
                Zorlamadan, kendi seçimiyle iyiye yöneltir.
              </p>
              <div className="w-full h-2 rounded-full bg-teal-100 overflow-hidden mt-1">
                <div className="h-full bg-teal-600 rounded-full" style={{ width: `${Math.round(clamp01(f2P) * 100)}%` }} />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={f3Show} progress={f3P}>
            <div className="rounded-3xl bg-white border-2 border-[#1E3A5F] p-7 shadow-sm flex flex-col items-center text-center gap-4 h-full">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-[#1E3A5F] flex items-center justify-center">
                <Lock className="w-9 h-9" />
              </div>
              <div className="px-4 py-1 rounded-full bg-[#1E3A5F] text-white text-[18px] font-black">3. Özellik</div>
              <div className="text-[26px] font-black text-slate-900">Değişmez İlkeler</div>
              <p className="text-[20px] font-semibold text-slate-600 leading-snug">
                Kişiye, zamana ve mekâna göre değişmez.
              </p>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mt-1">
                <div className="h-full bg-[#1E3A5F] rounded-full" style={{ width: `${Math.round(clamp01(f3P) * 100)}%` }} />
              </div>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={lockShow && f1Show} progress={lockP} className="flex justify-center">
          <div className="px-8 py-3 rounded-full bg-[#1E3A5F] text-white text-[21px] font-extrabold shadow-sm">
            İlahi kaynak • Özgür irade • Değişmez ilkeler
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05: İNSANIN DİN İHTİYACI */
export function Scene05HumanNeed(props: PreviewSceneProps) {
  const eyeShow = hasReachedCue(props, 'Gözleriyle görür', 0.16);
  const earShow = hasReachedCue(props, 'kulaklarıyla duyar', 0.26);
  const mindShow = hasReachedCue(props, 'aklıyla düşünür', 0.36);
  const qShow = hasReachedCue(props, 'ölümden sonra insanı ne bekler', 0.52);
  const qP = cueProgress(props, 'ölümden sonra insanı ne bekler', 0.52, 0.72, 0.7);
  const gaybShow = hasReachedCue(props, 'gayb alanıyla ilgilidir', 0.68);
  const gaybP = cueProgress(props, 'gayb alanıyla ilgilidir', 0.68, 0.86, 0.7);
  const vahiyShow = hasReachedCue(props, 'vahyin rehberliğine', 0.82);
  const vahiyP = cueProgress(props, 'vahyin rehberliğine', 0.82, 0.96, 0.6);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Akıl ve duyuların sınırı"
      eyebrow="Anlam ve Rehberlik"
      title="İnsan neden dine ihtiyaç duyar?"
      rightTag="Gayb ve Vahiy"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6">
        {/* Left: Senses & Reason */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="text-[20px] font-black text-[#1E3A5F] uppercase tracking-wider">Bilgi Araçlarımız</div>
          <div className="rounded-2xl bg-white border-2 border-sky-400 p-4 flex items-center gap-4 shadow-sm" style={{ opacity: eyeShow ? 1 : 0.92 }}>
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
              <Eye className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Gözler</div>
              <div className="text-[18px] font-semibold text-slate-600">Çevreyi görerek tanır.</div>
            </div>
          </div>
          <CueReveal visible={earShow} progress={cueProgress(props, 'kulaklarıyla duyar', 0.26, 0.42, 0.5)}>
            <div className="rounded-2xl bg-white border-2 border-teal-500 p-4 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                <Ear className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Kulaklar</div>
                <div className="text-[18px] font-semibold text-slate-600">Sesleri duyarak öğrenir.</div>
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={mindShow} progress={cueProgress(props, 'aklıyla düşünür', 0.36, 0.5, 0.5)}>
            <div className="rounded-2xl bg-white border-2 border-[#1E3A5F] p-4 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-[#1E3A5F] flex items-center justify-center shrink-0">
                <Brain className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Akıl</div>
                <div className="text-[18px] font-semibold text-slate-600">Düşünür ve sorgular.</div>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Right: Beyond Senses -> Gayb -> Vahiy */}
        <div className="col-span-7 min-h-0 rounded-3xl bg-white border-2 border-[#D6CCB8] p-6 shadow-sm flex flex-col justify-center gap-5">
          <div className="text-[22px] font-black text-slate-900">Peki bütün sorulara bunlarla ulaşabilir miyiz?</div>

          <CueReveal visible={qShow} progress={qP}>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-50 border-2 border-slate-300 p-4 text-[20px] font-bold text-slate-800">
                ? Ölümden sonra insanı ne bekler?
              </div>
              <div className="rounded-2xl bg-slate-50 border-2 border-slate-300 p-4 text-[20px] font-bold text-slate-800">
                ? Evren neden yaratılmıştır?
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={gaybShow} progress={gaybP}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 px-5 py-3 text-[20px] font-extrabold text-amber-950 flex items-center gap-3">
              <Compass className="w-7 h-7 text-amber-700 shrink-0" />
              Bu sorular duyu ötesi “gayb” alanıyla ilgilidir.
            </div>
          </CueReveal>

          <CueReveal visible={vahiyShow} progress={vahiyP}>
            <div className="rounded-2xl bg-teal-600 text-white px-6 py-4 text-[22px] font-black flex items-center justify-center gap-3 shadow-md">
              <BookOpen className="w-7 h-7 shrink-0" />
              İnsan bu alanda ilahi vahyin rehberliğine ihtiyaç duyar.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 06: HZ. İBRAHİM'İN HAKİKAT ARAYIŞI (Peygamber tasviri yok — yalnızca gökyüzü ve gök cisimleri) */
export function Scene06AbrahamSearch(props: PreviewSceneProps) {
  const starP = cueProgress(props, 'yıldızı', 0.14, 0.34, 0.9);
  const moonP = cueProgress(props, 'ayı', 0.28, 0.48, 0.9);
  const sunP = cueProgress(props, 'güneşi', 0.40, 0.60, 0.9);
  const setP = cueProgress(props, 'batıp kaybolduğunu', 0.56, 0.78, 1.0);
  const endShow = hasReachedCue(props, 'Allah’a yönelmiştir', 0.76);
  const endP = cueProgress(props, 'Allah’a yönelmiştir', 0.76, 0.96, 0.7);

  const dayBlend = clamp01(sunP * (1 - setP * 0.65));
  const bgStyle = {
    background: dayBlend > 0.4
      ? 'linear-gradient(180deg, #38BDF8 0%, #BAE6FD 72%, #FEF3C7 100%)'
      : 'linear-gradient(180deg, #10203F 0%, #1E3A5F 68%, #3B82F6 100%)',
  };

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hz. İbrahim'in hakikat arayışı"
      eyebrow="Örnek Gözlem"
      title="Hakikati arayan bir insan"
      rightTag="Yıldız • Ay • Güneş"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] rounded-[24px] overflow-hidden border-2 border-[#CBD5E1] shadow-lg" style={bgStyle}>
        <CinematicCameraLayer progress={props.progress} preset="pan-right" zoomFrom={1.0} zoomTo={1.04} panXFrom={14} panXTo={-14}>
          <svg viewBox="0 0 1168 496" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            {/* Horizon line */}
            <path d="M 0 385 Q 584 352 1168 385 L 1168 496 L 0 496 Z" fill={dayBlend > 0.4 ? '#15803D' : '#0F2942'} />
            {/* Star arc */}
            <g transform={`translate(${r2(lerp(240, 290, setP))}, ${r2(lerp(180, 410, setP))})`} opacity={Number(clamp01(0.95 - setP * 0.7).toFixed(2))}>
              <circle cx="0" cy="0" r="24" fill="#FEF08A" opacity="0.28" />
              <Star x={-16} y={-16} size={32} color="#FEF08A" fill="#FEF08A" />
            </g>
            {/* Moon arc */}
            <g transform={`translate(${r2(lerp(584, 620, setP))}, ${r2(lerp(145, 415, setP))})`} opacity={Number(clamp01((moonP > 0 ? 1 : 0.35) - setP * 0.7).toFixed(2))}>
              <circle cx="0" cy="0" r="34" fill="#E0F2FE" opacity="0.25" />
              <Moon x={-22} y={-22} size={44} color="#FFFFFF" fill="#F1F5F9" />
            </g>
            {/* Sun arc */}
            <g transform={`translate(${r2(lerp(910, 940, setP))}, ${r2(lerp(140, 420, setP))})`} opacity={Number(clamp01((sunP > 0 ? 1 : 0.25) - setP * 0.65).toFixed(2))}>
              <circle cx="0" cy="0" r="46" fill="#FDE047" opacity="0.35" />
              <Sun x={-28} y={-28} size={56} color="#F59E0B" fill="#FBBF24" />
            </g>
          </svg>
        </CinematicCameraLayer>

        {/* Bottom overlay labels inside safe frame */}
        <div className="absolute top-[28px] left-[36px] right-[36px] flex items-center justify-between gap-4 z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/95 border border-slate-200 text-[20px] font-black text-slate-900 shadow-sm">
            <span>Yıldız {starP > 0.1 ? '✓' : ''}</span>
            <span className="text-slate-400">→</span>
            <span>Ay {moonP > 0.1 ? '✓' : ''}</span>
            <span className="text-slate-400">→</span>
            <span>Güneş {sunP > 0.1 ? '✓' : ''}</span>
          </div>
          {setP > 0.15 && (
            <div className="px-5 py-2 rounded-full bg-amber-100 border-2 border-amber-500 text-[19px] font-extrabold text-amber-950">
              Hepsi batar ve değişir
            </div>
          )}
        </div>

        <CueReveal visible={endShow} progress={endP} className="absolute bottom-[36px] left-1/2 -translate-x-1/2 z-10 w-[860px]">
          <div className="rounded-2xl bg-white/95 border-2 border-teal-600 px-8 py-4 text-center shadow-lg">
            <div className="text-[24px] font-black text-slate-900">
              Değişen varlıklar değil, gökleri ve yeri yaratan Allah’a yöneliş
            </div>
            <div className="text-[19px] font-semibold text-teal-800 mt-1">
              İnsanın doğuştan gelen hakikati arama çabasına örnektir.
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07: DİNÎ İLKELERİN DEĞİŞMEZLİĞİ (before-after) */
export function Scene07StablePrinciples(props: PreviewSceneProps) {
  const habit1 = hasReachedCue(props, 'giyim tarzı', 0.08);
  const habit2 = hasReachedCue(props, 'yemek alışkanlıkları', 0.22);
  const morphP = cueProgress(props, 'zamanla değişebilir', 0.30, 0.50, 0.8);
  const rightFocus = hasReachedCue(props, 'temel emir ve ilkeleri', 0.46);
  const lockShow = hasReachedCue(props, 'değişmez', 0.62);
  const srcShow = hasReachedCue(props, 'ilahi kaynaklıdır', 0.78);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Örf ve âdetler ile dinî ilkelerin karşılaştırılması"
      eyebrow="Kavram Ayrımı"
      title="Değişen alışkanlıklar, değişmeyen ilkeler"
      rightTag="Karşılaştırma"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-5 items-center">
        {/* Left: Changing customs */}
        <div className="col-span-5 h-full rounded-3xl bg-white border-2 border-amber-400 p-6 shadow-sm flex flex-col justify-center gap-4">
          <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-[18px] font-black">
            <Clock className="w-5 h-5" />
            Örf ve Âdetler
          </div>
          <div className="text-[28px] font-black text-slate-900">Zamanla değişebilir</div>
          <div className="space-y-3">
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-[20px] font-bold text-slate-800" style={{ opacity: habit1 ? 1 : 0.9 }}>
              • Giyim tarzları
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-[20px] font-bold text-slate-800" style={{ opacity: habit2 ? 1 : 0.35 }}>
              • Yemek alışkanlıkları
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-[20px] font-bold text-slate-800" style={{ opacity: morphP > 0.2 ? 1 : 0.35 }}>
              • Toplumsal gelenekler
            </div>
          </div>
          <div className="text-[18px] font-bold text-amber-900">Kaynak: Toplumların alışkanlıkları</div>
        </div>

        <div className="col-span-1 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white border-2 border-[#D6CCB8] flex items-center justify-center text-[24px] font-black text-slate-700 shadow-sm">
            ≠
          </div>
        </div>

        {/* Right: Immutable principles */}
        <SceneRevealMask progress={rightFocus ? Math.max(0.35, cueProgress(props, 'temel emir ve ilkeleri', 0.46, 0.72, 0.7)) : 0.3} mode="wipe-right" className="col-span-5 h-full">
          <div
            className="h-full rounded-3xl bg-white border-2 border-teal-600 p-6 shadow-sm flex flex-col justify-center gap-4"
            style={{ opacity: rightFocus ? 1 : 0.3 }}
          >
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-teal-100 text-teal-900 text-[18px] font-black">
              <Scale className="w-5 h-5" />
              Dinî İlkeler
            </div>
            <div className="text-[28px] font-black text-slate-900">Değişmez ilkeler</div>
            <div className="space-y-3">
              <div className="rounded-xl bg-teal-50 border border-teal-300 px-4 py-3 text-[20px] font-bold text-teal-950">
                • Kişiye göre değişmez
              </div>
              <div className="rounded-xl bg-teal-50 border border-teal-300 px-4 py-3 text-[20px] font-bold text-teal-950">
                • Zamana göre değişmez
              </div>
              <div className="rounded-xl bg-teal-50 border border-teal-300 px-4 py-3 text-[20px] font-bold text-teal-950">
                • Mekâna göre değişmez
              </div>
            </div>
            <div className="text-[18px] font-extrabold text-teal-900" style={{ opacity: lockShow || srcShow ? 1 : 0.55 }}>
              Kaynak: İlahi kaynaklıdır
            </div>
          </div>
        </SceneRevealMask>
      </div>
    </VideoStageFrame>
  );
}
