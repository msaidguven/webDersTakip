'use client';

import React from 'react';
import { BookOpen, CheckCircle2, Gift, Heart, HeartHandshake, ShieldCheck, Sparkles, XCircle } from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { PrayerPostureSvg, TAHIYYAT_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 01 — NAMAZDA BİR AN, BÜYÜK BİR ANLAM (macro-focus / scene-reveal) */
export function TahiyyatScene01Opening(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Namaz kılarken', fallbackProgress: 0.05 },
    { phrase: 'ayakta', fallbackProgress: 0.24 },
    { phrase: 'otururken', fallbackProgress: 0.44 },
    { phrase: 'çok önemli anlamlar taşır', fallbackProgress: 0.72 },
  ]);

  const standingFocus = hasReachedCue(props, 'ayakta', 0.22);
  const sittingFocus = hasReachedCue(props, 'otururken', 0.42);
  const sittingZoomT = easeInOutCubic(cueProgress(props, 'otururken', 0.42, 0.78, 0.9));
  const titleShow = hasReachedCue(props, 'çok önemli anlamlar taşır', 0.7);
  const titleT = easeOutCubic(cueProgress(props, 'çok önemli anlamlar taşır', 0.7, 0.94, 0.9));

  useSceneSfx(stage >= 3, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bir Dua Öğreniyorum: Tahiyyat Duası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center gap-10 p-8">
          <div className="w-[220px] h-[220px]">
            <PrayerPostureSvg posture="sitting" highlight />
          </div>
          <div className="max-w-[560px]">
            <div className="text-[18px] font-extrabold text-teal-800 uppercase tracking-wider">
              5. Sınıf • Din Kültürü ve Ahlak Bilgisi
            </div>
            <div className="text-[42px] font-black text-slate-900 mt-2">Tahiyyat Duası</div>
            <div className="text-[22px] font-semibold text-slate-700 mt-2">
              Namazın oturuşunda okunan özel dua
            </div>
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Namazda Bir An, Büyük Bir Anlam"
      eyebrow="5. Sınıf • Din Kültürü ve Ahlak Bilgisi"
      title="Namazda Bir An, Büyük Bir Anlam"
      rightTag="DKAB.5.2.4"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl overflow-hidden border border-amber-300/90 bg-white shadow-sm">
        <CinematicCameraLayer
          progress={sittingZoomT}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.09}
          originXPercent={64}
          originYPercent={54}
        >
          {/* Arka plan: Aydınlık mimari kemer ve huzurlu namaz ortamı */}
          <ParallaxDepthLayer progress={progress} depth={-0.6} className="absolute inset-0">
            <svg viewBox="0 0 1168 496" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="tahiyyat-arch-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FDFBF7" />
                  <stop offset="100%" stopColor="#F3EFE6" />
                </linearGradient>
              </defs>
              <rect width="1168" height="496" fill="url(#tahiyyat-arch-bg)" />
              <circle cx="584" cy="230" r="240" fill="#FEF3C7" opacity="0.45" />
              <rect x="74" y="424" width="1020" height="16" rx="8" fill="#E6DEC8" />
            </svg>
          </ParallaxDepthLayer>

          {/* Orta katman: Ayakta ve Oturuş karşılaştırması */}
          <ParallaxDepthLayer progress={progress} depth={0.2} className="absolute inset-0 flex items-center justify-center px-12">
            <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-8 w-full items-center">
              {/* Sol: Ayakta duruş */}
              <div
                className="col-span-5 rounded-2xl border-2 p-6 flex flex-col items-center justify-center bg-white/95 shadow-sm"
                style={{
                  borderColor: standingFocus && !sittingFocus ? TAHIYYAT_COLORS.teal : '#CBD5E1',
                  opacity: sittingFocus ? 0.55 : 1,
                  transform: `scale(${r2(standingFocus && !sittingFocus ? 1.03 : 0.97)})`,
                }}
              >
                <div className="w-[180px] h-[180px]">
                  <PrayerPostureSvg posture="standing" highlight={standingFocus && !sittingFocus} />
                </div>
                <div className="mt-3 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-[19px] font-bold text-slate-900">
                  Ayakta Duruş (Kıyam)
                </div>
              </div>

              {/* Orta ok */}
              <div className="col-span-2 flex flex-col items-center justify-center">
                <svg viewBox="0 0 120 40" className="w-full h-[36px]">
                  <AnimatedFlowLine
                    x1={10}
                    y1={20}
                    x2={108}
                    y2={20}
                    progress={sittingZoomT}
                    color={TAHIYYAT_COLORS.goldBright}
                    trackColor="#CBD5E1"
                    keepDotAtEnd
                  />
                </svg>
              </div>

              {/* Sağ: Oturuş pozisyonu (Tahiyyat odağı) */}
              <div
                className="col-span-5 rounded-2xl border-2 p-6 flex flex-col items-center justify-center bg-white shadow-md"
                style={{
                  borderColor: sittingFocus ? TAHIYYAT_COLORS.goldBright : '#CBD5E1',
                  backgroundColor: sittingFocus ? '#FFFBEB' : '#FFFFFF',
                  transform: `scale(${r2(lerp(1.0, 1.05, sittingZoomT))})`,
                }}
              >
                <div className="w-[180px] h-[180px]">
                  <PrayerPostureSvg posture="sitting" highlight={sittingFocus} />
                </div>
                <div className="mt-3 px-5 py-1.5 rounded-full bg-amber-100 border border-amber-400 text-[20px] font-extrabold text-amber-950">
                  Oturuş Bölümü
                </div>
              </div>
            </div>
          </ParallaxDepthLayer>
        </CinematicCameraLayer>

        {/* Ön katman: Başlık bandı (cue ile açılır) */}
        {titleShow && (
          <div className="absolute bottom-5 left-6 right-6 z-20">
            <SceneRevealMask progress={titleT} mode="wipe-right">
              <div className="rounded-2xl bg-white/95 border-l-4 border-teal-700 border border-amber-300 px-6 py-4 shadow-lg flex items-center justify-between gap-4">
                <div>
                  <div className="text-[28px] font-black text-slate-900">Tahiyyat Duası</div>
                  <div className="text-[19px] font-semibold text-teal-800">
                    Namazın oturuşunda okunan özel dua
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  {['Selam', 'Sevgi', 'İnanç', 'Kardeşlik'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-300 text-[18px] font-bold text-teal-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SceneRevealMask>
          </div>
        )}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — TAHİYYAT NE ZAMAN OKUNUR? (spatial-transformation) */
export function TahiyyatScene02PrayerPosition(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'farklı bölümlerinde', fallbackProgress: 0.1 },
    { phrase: 'oturuş bölümleridir', fallbackProgress: 0.38 },
    { phrase: 'başında ayakta', fallbackProgress: 0.62 },
    { phrase: 'oturduğumuz zaman', fallbackProgress: 0.82 },
  ]);

  const flowT = easeInOutCubic(cueProgress(props, 'farklı bölümlerinde', 0.08, 0.55, 0.9));
  const sittingV1 = hasReachedCue(props, 'oturuş bölümleridir', 0.36);
  const standingCompare = hasReachedCue(props, 'başında ayakta', 0.6);
  const sittingFinal = hasReachedCue(props, 'oturduğumuz zaman', 0.8);
  const finalZoomT = easeInOutCubic(cueProgress(props, 'oturduğumuz zaman', 0.8, 0.98, 0.9));

  useSceneSfx(stage === 2, props.isPlaying, 'tick', 0.18);
  useSceneSfx(stage >= 4, props.isPlaying, 'victory', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tahiyyat Ne Zaman Okunur?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[34px] font-black text-slate-900">Tahiyyat = Oturuşta okunur</div>
        </div>
      </VideoStageFrame>
    );
  }

  const postures: Array<{
    id: 'standing' | 'bowing' | 'prostrating' | 'sitting';
    label: string;
    sub: string;
    showAt: number;
  }> = [
    { id: 'standing', label: '1. Ayakta Duruş', sub: 'Kıyam', showAt: 0 },
    { id: 'bowing', label: '2. Rükû', sub: 'Eğilme', showAt: 0.2 },
    { id: 'prostrating', label: '3. Secde', sub: 'Alın yerde', showAt: 0.45 },
    { id: 'sitting', label: '4. Oturuş', sub: 'Ka’de', showAt: 0.7 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tahiyyat Duasının Namazdaki Yeri"
      eyebrow="Namazın Bölümleri"
      title="Tahiyyat Ne Zaman Okunur?"
      rightTag="Tahiyyat = Oturuş"
      caption={sittingFinal ? 'Tahiyyat duası namazın oturuş (ka’de) bölümlerinde okunur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        <CinematicCameraLayer
          progress={finalZoomT}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.04}
          originXPercent={80}
          originYPercent={50}
          className="relative flex-1 min-h-0"
        >
          {/* Üst yatay akış çizgisi */}
          <svg viewBox="0 0 1168 44" className="w-full h-[38px] shrink-0">
            <AnimatedFlowLine
              x1={140}
              y1={22}
              x2={1028}
              y2={22}
              progress={flowT}
              color={TAHIYYAT_COLORS.teal}
              trackColor="#CBD5E1"
              keepDotAtEnd
            />
          </svg>

          {/* 4 Namaz hareketi kartı */}
          <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 flex-1 min-h-0 mt-1">
            {postures.map((item) => {
              const revealed = item.id === 'standing' || flowT >= item.showAt || sittingV1;
              const isSitting = item.id === 'sitting';
              const isStandingWarn = item.id === 'standing' && standingCompare && !sittingFinal;
              const isHighlighted = isSitting && (sittingV1 || sittingFinal);
              const isDimmed = sittingFinal && !isSitting;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border-2 p-4 flex flex-col items-center justify-between bg-white shadow-sm min-h-0 overflow-hidden"
                  style={{
                    borderColor: isHighlighted
                      ? TAHIYYAT_COLORS.goldBright
                      : isStandingWarn
                        ? TAHIYYAT_COLORS.error
                        : '#CBD5E1',
                    backgroundColor: isHighlighted ? '#FFFBEB' : '#FFFFFF',
                    opacity: !revealed ? 0.2 : isDimmed ? 0.45 : 1,
                    transform: `scale(${r2(isHighlighted ? 1.03 : 1)})`,
                  }}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[19px] font-black text-slate-900">{item.label}</span>
                    {isHighlighted && <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />}
                    {isStandingWarn && <XCircle className="w-6 h-6 text-rose-600 shrink-0" />}
                  </div>

                  <div className="w-[150px] h-[150px] shrink-0">
                    <PrayerPostureSvg posture={item.id} highlight={isHighlighted} />
                  </div>

                  <div
                    className="w-full text-center py-1.5 rounded-xl text-[18px] font-bold"
                    style={{
                      backgroundColor: isHighlighted ? '#FEF3C7' : '#F1F5F9',
                      color: isHighlighted ? '#78350F' : '#334155',
                    }}
                  >
                    {isHighlighted ? 'Tahiyyat Burada Okunur' : item.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — TAHİYYAT KAVRAMININ ANLAMI (data-visualization) */
export function TahiyyatScene03Meaning(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Selam', fallbackProgress: 0.16 },
    { phrase: 'İkram', fallbackProgress: 0.3 },
    { phrase: 'İhsan', fallbackProgress: 0.44 },
    { phrase: 'Hürmet', fallbackProgress: 0.58 },
    { phrase: 'ibadet anlamı', fallbackProgress: 0.72 },
    { phrase: 'bütün bu anlamları', fallbackProgress: 0.86 },
  ]);

  const c1 = hasReachedCue(props, 'Selam', 0.15);
  const c2 = hasReachedCue(props, 'İkram', 0.29);
  const c3 = hasReachedCue(props, 'İhsan', 0.43);
  const c4 = hasReachedCue(props, 'Hürmet', 0.57);
  const c5 = hasReachedCue(props, 'ibadet anlamı', 0.71);
  const unify = hasReachedCue(props, 'bütün bu anlamları', 0.85);
  const unifyT = easeOutCubic(cueProgress(props, 'bütün bu anlamları', 0.85, 0.98, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.16);

  const nodes = [
    {
      title: 'Selam',
      desc: 'Esenlik dilemek',
      show: c1,
      x: 230,
      y: 120,
      color: '#0F766E',
      bg: '#CCFBF1',
      Icon: HeartHandshake,
    },
    {
      title: 'İkram',
      desc: 'Güzel sunumda bulunmak',
      show: c2,
      x: 938,
      y: 120,
      color: '#B45309',
      bg: '#FEF3C7',
      Icon: Gift,
    },
    {
      title: 'İhsan',
      desc: 'İyilik etmek',
      show: c3,
      x: 210,
      y: 345,
      color: '#0369A1',
      bg: '#E0F2FE',
      Icon: Heart,
    },
    {
      title: 'Hürmet',
      desc: 'Saygı göstermek',
      show: c4,
      x: 958,
      y: 345,
      color: '#7C3AED',
      bg: '#EDE9FE',
      Icon: ShieldCheck,
    },
    {
      title: 'İbadet',
      desc: 'Kulluk ve yöneliş',
      show: c5,
      x: 584,
      y: 410,
      color: '#059669',
      bg: '#ECFDF5',
      Icon: Sparkles,
    },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tahiyyat Ne Demektir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex flex-col items-center justify-center p-6">
          <div className="text-[42px] font-black text-teal-800">TAHİYYAT</div>
          <div className="text-[22px] font-bold text-slate-700 mt-3">
            Selam • İkram • İhsan • Hürmet • İbadet
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tahiyyat Kavramının Beş Anlamı"
      eyebrow="Kavram Keşfi"
      title="Tahiyyat Ne Demektir?"
      rightTag="5 Güzel Anlam"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl bg-white/75 border border-amber-200 overflow-hidden">
        <CinematicCameraLayer
          progress={unifyT}
          preset="zoom-out"
          zoomFrom={1.04}
          zoomTo={1.0}
          className="relative w-full h-full"
        >
          {/* SVG bağlantı çizgileri */}
          <svg viewBox="0 0 1168 496" className="absolute inset-0 w-full h-full pointer-events-none">
            {nodes.map((n) => (
              <AnimatedFlowLine
                key={n.title}
                x1={584}
                y1={210}
                x2={n.x}
                y2={n.y}
                progress={n.show ? 1 : 0}
                color={n.color}
                trackColor="#E2E8F0"
              />
            ))}
          </svg>

          {/* Merkezdeki Tahiyyat Düğümü (t=0'da tam net) */}
          <div
            className="absolute left-1/2 top-[210px] -translate-x-1/2 -translate-y-1/2 z-20 rounded-3xl bg-white border-4 px-9 py-5 shadow-lg text-center"
            style={{
              borderColor: unify ? TAHIYYAT_COLORS.goldBright : TAHIYYAT_COLORS.teal,
              transform: `translate(-50%, -50%) scale(${r2(unify ? 1.05 : 1)})`,
            }}
          >
            <div className="text-[16px] font-extrabold uppercase tracking-wider text-teal-800">
              Kavram Merkezi
            </div>
            <div className="text-[38px] font-black text-slate-900 leading-tight">Tahiyyat</div>
          </div>

          {/* 5 Anlam Kartı */}
          {nodes.map((n) => {
            const Icon = n.Icon;
            return (
              <div
                key={n.title}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-[260px] rounded-2xl bg-white border-2 px-4 py-3 shadow-md flex items-center gap-3.5"
                style={{
                  left: n.x,
                  top: n.y,
                  borderColor: n.show ? n.color : '#E2E8F0',
                  opacity: n.show ? 1 : 0,
                  transform: `translate(-50%, ${n.show ? '-50%' : '-38%'})`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: n.bg, color: n.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[22px] font-black text-slate-900 leading-tight">{n.title}</div>
                  <div className="text-[18px] font-semibold text-slate-700 leading-snug">{n.desc}</div>
                </div>
              </div>
            );
          })}
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — DUANIN İÇİNDEKİ DERİN ANLAM (process-flow) */
export function TahiyyatScene04SpiritualImportance(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Yüce Allah\'a sunulan övgüler', fallbackProgress: 0.2 },
    { phrase: 'rahmet ve bereket', fallbackProgress: 0.46 },
    { phrase: 'bütün iyi kullara selam', fallbackProgress: 0.68 },
    { phrase: 'bir araya getirir', fallbackProgress: 0.86 },
  ]);

  const s1 = true;
  const s2 = hasReachedCue(props, 'rahmet ve bereket', 0.44);
  const s3 = hasReachedCue(props, 'bütün iyi kullara selam', 0.66);
  const unify = hasReachedCue(props, 'bir araya getirir', 0.84);

  const flow12 = easeOutCubic(cueProgress(props, 'rahmet ve bereket', 0.42, 0.56, 0.9));
  const flow23 = easeOutCubic(cueProgress(props, 'bütün iyi kullara selam', 0.64, 0.78, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'tick', 0.16);

  const items = [
    {
      num: '1',
      title: 'Övgü',
      desc: 'Yüce Allah’a sunulan övgü ve ibadet',
      show: s1,
      color: TAHIYYAT_COLORS.teal,
      bg: '#CCFBF1',
    },
    {
      num: '2',
      title: 'Rahmet ve Bereket',
      desc: 'Hz. Peygamber’e esenlik ve rahmet dileği',
      show: s2,
      color: TAHIYYAT_COLORS.gold,
      bg: '#FEF3C7',
    },
    {
      num: '3',
      title: 'Selam',
      desc: 'Müminlere ve bütün salih kullara esenlik',
      show: s3,
      color: TAHIYYAT_COLORS.success,
      bg: '#ECFDF5',
    },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Duanın İçindeki Derin Anlam" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-300 flex items-center justify-center p-6">
          <div className="text-[34px] font-black text-slate-900">Övgü • Rahmet ve Bereket • Selam</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tahiyyat Duasının Manevi İçeriği"
      eyebrow="Manevi Bütünlük"
      title="Duanın İçindeki Derin Anlam"
      rightTag="3 Temel Yön"
      caption={unify ? 'Tahiyyat duası Allah’a bağlılığımızı ve güzel dileklerimizi birleştirir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center min-h-0 overflow-hidden">
        <CinematicCameraLayer progress={progress} preset="pan-right" panXFrom={10} panXTo={-10} className="relative w-full h-full flex flex-col justify-center">
          {/* Yatay akış çizgileri */}
          <svg viewBox="0 0 1168 50" className="w-full h-[44px] shrink-0">
            <AnimatedFlowLine x1={220} y1={25} x2={584} y2={25} progress={flow12} color={TAHIYYAT_COLORS.goldBright} keepDotAtEnd />
            <AnimatedFlowLine x1={584} y1={25} x2={948} y2={25} progress={flow23} color={TAHIYYAT_COLORS.success} keepDotAtEnd />
          </svg>

          <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-6 mt-2 min-h-0">
            {items.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden"
                style={{
                  borderColor: unify ? TAHIYYAT_COLORS.teal : item.show ? item.color : '#E2E8F0',
                  opacity: item.show ? 1 : 0,
                  transform: `translateY(${item.show ? 0 : 14}px)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-full text-white font-black text-[19px] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.num}
                  </span>
                  <div className="text-[24px] font-black text-slate-900">{item.title}</div>
                </div>

                {/* Geometrik anlam simgesi (süs değil kavram ayrımı) */}
                <div
                  className="my-4 h-[120px] rounded-xl flex items-center justify-center border"
                  style={{ backgroundColor: item.bg, borderColor: `${item.color}40` }}
                >
                  <svg viewBox="0 0 140 80" className="w-[140px] h-[80px]">
                    {item.num === '1' && (
                      <>
                        <circle cx="70" cy="40" r="24" fill="none" stroke={item.color} strokeWidth="4" />
                        <circle cx="70" cy="40" r="10" fill={item.color} />
                      </>
                    )}
                    {item.num === '2' && (
                      <>
                        <circle cx="52" cy="40" r="18" fill="none" stroke={item.color} strokeWidth="4" />
                        <circle cx="88" cy="40" r="18" fill="none" stroke={item.color} strokeWidth="4" />
                        <circle cx="70" cy="40" r="7" fill={item.color} />
                      </>
                    )}
                    {item.num === '3' && (
                      <>
                        <circle cx="44" cy="40" r="12" fill={item.color} />
                        <circle cx="70" cy="40" r="12" fill={item.color} opacity="0.75" />
                        <circle cx="96" cy="40" r="12" fill={item.color} opacity="0.5" />
                      </>
                    )}
                  </svg>
                </div>

                <p className="text-[20px] font-semibold text-slate-800 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — ÖZENLE ÖĞRETİLEN BİR DUA (macro-focus) */
export function TahiyyatScene05Teaching(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'namazlarında bizzat okumuş', fallbackProgress: 0.1 },
    { phrase: 'sahabilerine de öğretmiştir', fallbackProgress: 0.35 },
    { phrase: 'özenle öğretmiştir', fallbackProgress: 0.62 },
    { phrase: 'ne kadar önemli', fallbackProgress: 0.84 },
  ]);

  const learnersShow = hasReachedCue(props, 'sahabilerine de öğretmiştir', 0.33);
  const careZoomT = easeInOutCubic(cueProgress(props, 'özenle öğretmiştir', 0.6, 0.9, 0.9));
  const importanceShow = hasReachedCue(props, 'ne kadar önemli', 0.82);

  useSceneSfx(stage >= 3, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Özenle Öğretilen Bir Dua" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-300 flex items-center justify-center p-6">
          <div className="text-[34px] font-black text-slate-900">Özenle Öğretilen Bir Dua</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hz. Peygamber'in Tahiyyatı Öğretmesi"
      eyebrow="Öğretim Özeni"
      title="Özenle Öğretilen Bir Dua"
      rightTag="Hadis Bilgisi"
      caption={importanceShow ? 'Kur’an suresi öğretir gibi gösterilen özen, duanın değerini gösterir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl bg-white border border-amber-300 overflow-hidden shadow-sm">
        <CinematicCameraLayer
          progress={careZoomT}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.08}
          originXPercent={42}
          originYPercent={48}
          className="relative w-full h-full grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 p-7 items-center"
        >
          {/* Sol/Orta: Açık kitap ve ışık odak çizimi (Peygamber tasviri yok) */}
          <div className="col-span-7 flex flex-col items-center justify-center">
            <svg viewBox="0 0 420 270" className="w-full max-w-[440px] h-auto">
              {/* Soft light halo */}
              <circle
                cx="210"
                cy="125"
                r={r2(lerp(88, 118, careZoomT))}
                fill="#FEF3C7"
                opacity="0.7"
              />
              {/* Open book stand */}
              <rect x="64" y="62" width="144" height="148" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="4" />
              <rect x="212" y="62" width="144" height="148" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="4" />
              <line x1="210" y1="62" x2="210" y2="210" stroke="#B45309" strokeWidth="4" />
              {/* Real readable labels inside book instead of bar-placeholders */}
              <text x="136" y="122" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="800">
                Tahiyyat
              </text>
              <text x="136" y="154" textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="700">
                Duası
              </text>
              <text x="284" y="122" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
                Özenle
              </text>
              <text x="284" y="154" textAnchor="middle" fill="#B45309" fontSize="18" fontWeight="700">
                Öğretildi
              </text>
            </svg>
          </div>

          {/* Sağ: Soyut öğrenen halkası + Önem vurgusu */}
          <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
            <div
              className="rounded-2xl bg-teal-50/70 border-2 border-teal-300 p-5"
              style={{
                opacity: learnersShow ? 1 : 0.25,
                transform: `translateY(${learnersShow ? 0 : 8}px)`,
              }}
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-7 h-7 text-teal-800 shrink-0" />
                <div className="text-[22px] font-black text-slate-900">Sahabilere Öğretimi</div>
              </div>
              <p className="text-[19px] font-semibold text-slate-700 mt-2 leading-snug">
                Hz. Peygamber bu duayı namazlarında okumuş ve özenle öğretmiştir.
              </p>
              {/* Soyut yüzsüz dinleyici siluetleri */}
              <div className="flex items-center gap-3 mt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-teal-700/85 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-white/90" />
                  </div>
                ))}
                <span className="text-[18px] font-bold text-teal-900 ml-1">Dikkatle takip</span>
              </div>
            </div>

            <div
              className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 flex items-center gap-3"
              style={{
                opacity: importanceShow ? 1 : 0,
                transform: `translateY(${importanceShow ? 0 : 10}px)`,
              }}
            >
              <Sparkles className="w-6 h-6 text-amber-700 shrink-0" />
              <div className="text-[19px] font-extrabold text-amber-950">
                Özenle öğretilen dua: Namazın temel bir parçası
              </div>
            </div>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}
