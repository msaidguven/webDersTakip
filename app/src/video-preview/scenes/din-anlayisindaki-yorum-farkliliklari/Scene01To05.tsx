'use client';

import React from 'react';
import {
  BookOpen,
  Compass,
  Eye,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
  createAudioCueClock,
} from '../../kit';
import { hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  ElephantDiagramSvg,
  useSceneSfx,
} from './shared';

/* -------------------------------------------------------------------------- */
/* SAHNE 01: AYNI FİL, FARKLI CEVAPLAR (macro-focus)                          */
/* -------------------------------------------------------------------------- */
export function DaScene01ElephantMystery(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const earReached = hasReachedCue(props, 'filin kulağına dokunuyor', 0.42);
  const legReached = hasReachedCue(props, 'bacağına', 0.56);
  const trunkReached = hasReachedCue(props, 'hortumuna', 0.68);
  const questionReached = hasReachedCue(props, 'neden farklı şeyler', 0.80);

  useSceneSfx(earReached, props.isPlaying, 'pop', 0.18, 1.0);
  useSceneSfx(legReached, props.isPlaying, 'pop', 0.18, 1.08);
  useSceneSfx(trunkReached, props.isPlaying, 'pop', 0.18, 1.15);
  useSceneSfx(questionReached, props.isPlaying, 'impact', 0.2, 1.0);

  const camProgress = clock.windowProgress(
    clock.cueTime('kocaman bir fil', 0.22),
    Math.max(4, props.durationSec * 0.62)
  );

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Aynı Fil, Farklı Cevaplar"
      eyebrow="7. Sınıf Din Kültürü • Merak Kancası"
      title="Aynı Fil, Farklı Cevaplar"
      rightTag="Düşünce Deneyi"
      caption="Aynı şey, neden farklı algılanır?"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* Dark-room experiment window (allowed physical exception in VIDEO_SYSTEM_RULES) */}
        <div className="col-span-8 relative min-h-0 rounded-2xl bg-slate-900 border-2 border-slate-700 shadow-lg overflow-hidden">
          <CinematicCameraLayer
            progress={camProgress}
            preset="zoom-in"
            zoomFrom={1.0}
            zoomTo={1.08}
            originXPercent={trunkReached ? 72 : legReached ? 54 : 58}
            originYPercent={legReached ? 64 : 46}
          >
            <div className="w-full h-full flex items-center justify-center p-5">
              <div className="w-[540px] h-[340px]">
                <ElephantDiagramSvg
                  darkMode
                  highlightEar={earReached}
                  highlightLeg={legReached}
                  highlightTrunk={trunkReached}
                />
              </div>
            </div>
          </CinematicCameraLayer>

          {/* Top-left subtle dark room tag */}
          <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-slate-800/95 border border-slate-600 text-[18px] font-bold text-amber-300 flex items-center gap-2">
            <Eye className="w-5 h-5" />
            <span>Karanlık Oda Gözlemi</span>
          </div>
        </div>

        {/* Right sequential perspective cards */}
        <div className="col-span-4 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[18px] font-extrabold text-teal-800 flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Üç Farklı Dokunma Noktası</span>
            </div>
            <p className="text-[18px] text-slate-600 mt-1 leading-snug">
              Her gözlemci karanlıkta yalnızca dokunduğu yeri tanıyor.
            </p>
          </div>

          <CueReveal visible={earReached}>
            <div className="rounded-xl bg-sky-50 border-2 border-sky-300 px-4 py-3 flex items-center justify-between">
              <span className="text-[19px] font-bold text-sky-950">1. Kişi → Kulak</span>
              <span className="text-[18px] font-extrabold text-sky-800">Geniş &amp; İnce</span>
            </div>
          </CueReveal>

          <CueReveal visible={legReached}>
            <div className="rounded-xl bg-amber-50 border-2 border-amber-300 px-4 py-3 flex items-center justify-between">
              <span className="text-[19px] font-bold text-amber-950">2. Kişi → Bacak</span>
              <span className="text-[18px] font-extrabold text-amber-800">Kalın &amp; Sert</span>
            </div>
          </CueReveal>

          <CueReveal visible={trunkReached}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 px-4 py-3 flex items-center justify-between">
              <span className="text-[19px] font-bold text-emerald-950">3. Kişi → Hortum</span>
              <span className="text-[18px] font-extrabold text-emerald-800">Uzun &amp; Esnek</span>
            </div>
          </CueReveal>

          <CueReveal visible={questionReached}>
            <div className="rounded-xl bg-teal-900 text-white px-4 py-3 flex items-center gap-2.5 shadow-sm">
              <HelpCircle className="w-6 h-6 text-amber-300 shrink-0" />
              <span className="text-[18px] font-bold leading-snug">
                Farklı bakış açıları aynı gerçeği nasıl değiştirir?
              </span>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 02: BÜTÜNÜ GÖRMEK (before-after)                                     */
/* -------------------------------------------------------------------------- */
export function DaScene02WholeTruth(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const fanReached = hasReachedCue(props, 'yelpazeye', 0.14);
  const pillarReached = hasReachedCue(props, 'kalın bir sütun', 0.34);
  const pipeReached = hasReachedCue(props, 'uzun bir boruya', 0.52);
  const wholeReached = hasReachedCue(props, 'filin tamamını', 0.76);

  useSceneSfx(wholeReached, props.isPlaying, 'victory', 0.22, 1.0);

  const zoomOutProgress = clock.windowProgress(
    clock.cueTime('filin tamamını', 0.72),
    Math.max(2.5, props.durationSec * 0.24)
  );

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Parçalar ve Bütün"
      eyebrow="Kıssadan Çıkarım"
      title="Parçalar ve Bütün"
      rightTag="Algı ve Gerçek"
      caption="Parçayı bilmek, bütünü bilmek değildir."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* Left: 3 partial metaphors */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="rounded-2xl bg-white border-2 px-5 py-4 shadow-sm"
            style={{
              borderColor: fanReached ? '#0284C7' : '#CBD5E1',
              opacity: 1,
            }}
          >
            <div className="text-[20px] font-black text-slate-900">Kulak → Yelpaze</div>
            <p className="text-[18px] text-slate-600 mt-0.5">
              Dokunduğu bölgeyi doğru algıladı, fakat sadece bir parçayı gördü.
            </p>
          </div>

          <CueReveal visible={pillarReached}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 px-5 py-4 shadow-sm">
              <div className="text-[20px] font-black text-slate-900">Bacak → Kalın Sütun</div>
              <p className="text-[18px] text-slate-600 mt-0.5">
                Dayanıklı ve kalın yapı, bütünün yalnızca bir bölümüdür.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={pipeReached}>
            <div className="rounded-2xl bg-white border-2 border-emerald-500 px-5 py-4 shadow-sm">
              <div className="text-[20px] font-black text-slate-900">Hortum → Uzun Boru</div>
              <p className="text-[18px] text-slate-600 mt-0.5">
                Tek başına doğru olsa da filin tamamını açıklamaz.
              </p>
            </div>
          </CueReveal>
        </div>

        {/* Right: Whole elephant illuminated */}
        <div className="col-span-7 relative min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="text-[19px] font-extrabold text-teal-800">
              {wholeReached ? 'Aydınlıkta Bütün Görünüm' : 'Parçaların Birleşimi'}
            </span>
            <span
              className="px-3.5 py-1 rounded-full text-[18px] font-bold"
              style={{
                backgroundColor: wholeReached ? '#ECFDF5' : '#F1F5F9',
                color: wholeReached ? '#047857' : '#475569',
              }}
            >
              {wholeReached ? 'Bütün Ortaya Çıktı' : 'Kısmi Algılar'}
            </span>
          </div>

          <div className="flex-1 min-h-0 relative overflow-hidden">
            <CinematicCameraLayer
              progress={zoomOutProgress}
              preset="zoom-out"
              zoomFrom={1.12}
              zoomTo={1.0}
            >
              <ParallaxDepthLayer progress={props.progress} depth={0.4} className="w-full h-full flex items-center justify-center">
                <div className="w-[460px] h-[280px]">
                  <ElephantDiagramSvg
                    wholeLit={wholeReached}
                    highlightEar={fanReached && !wholeReached}
                    highlightLeg={pillarReached && !wholeReached}
                    highlightTrunk={pipeReached && !wholeReached}
                  />
                </div>
              </ParallaxDepthLayer>
            </CinematicCameraLayer>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 03: DİN NEDİR, DİN ANLAYIŞI NEDİR? (spatial-transformation)          */
/* -------------------------------------------------------------------------- */
export function DaScene03RevelationAndUnderstanding(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const dinOpen = hasReachedCue(props, 'ilahi kurallar bütünüdür', 0.14);
  const understandingOpen = hasReachedCue(props, 'anlama ve yorumlama', 0.42);
  const revelationFocus = hasReachedCue(props, 'ilahi vahye', 0.65);
  const reasonFocus = hasReachedCue(props, 'insanın aklına', 0.80);

  useSceneSfx(understandingOpen, props.isPlaying, 'pop', 0.18, 1.0);
  useSceneSfx(reasonFocus, props.isPlaying, 'victory', 0.18, 1.05);

  const line1Prog = clock.windowProgress(clock.cueTime('ilahi kurallar bütünüdür', 0.14), 2.5);
  const line2Prog = clock.windowProgress(clock.cueTime('anlama ve yorumlama', 0.42), 2.5);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Din ve Din Anlayışı"
      eyebrow="Temel Kavramlar"
      title="Din ve Din Anlayışı"
      rightTag="Kaynak Farkı"
      caption="Din: İlahi kaynak • Din anlayışı: İnsan yorumu"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center">
        <CinematicCameraLayer
          progress={clock.windowProgress(clock.cueTime('anlama ve yorumlama', 0.42), 4)}
          preset="perspective-shift"
          className="w-full h-full flex items-center justify-center"
        >
          <div className="w-full grid grid-cols-12 gap-5 items-center">
            {/* Left: DİN */}
            <div
              className="col-span-5 rounded-2xl bg-white border-2 p-6 shadow-sm"
              style={{
                borderColor: revelationFocus ? '#0F766E' : '#99F6E4',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-[18px] font-bold text-teal-800 uppercase tracking-wider">
                    VAHİY
                  </div>
                  <h3 className="text-[28px] font-black text-slate-900 leading-tight">Din</h3>
                </div>
              </div>
              <p className="text-[20px] text-slate-700 leading-snug">
                Allah’ın peygamberleri aracılığıyla insanlara ilettiği{' '}
                <strong className="text-teal-900">ilahi kurallar bütünüdür.</strong>
              </p>
              <CueReveal visible={revelationFocus}>
                <div className="mt-4 px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-[18px] font-bold text-teal-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-teal-700" />
                  <span>Kaynağı: İlahi Vahiy</span>
                </div>
              </CueReveal>
            </div>

            {/* Center: SVG Flow connector */}
            <div className="col-span-2 flex flex-col items-center justify-center">
              <svg viewBox="0 0 180 120" className="w-full h-[120px]" aria-hidden="true">
                <AnimatedFlowLine
                  x1={10}
                  y1={42}
                  x2={170}
                  y2={42}
                  progress={dinOpen ? line1Prog : 0}
                  color="#0F766E"
                  trackColor="#CBD5E1"
                  keepDotAtEnd
                />
                <AnimatedFlowLine
                  x1={10}
                  y1={82}
                  x2={170}
                  y2={82}
                  progress={understandingOpen ? line2Prog : 0}
                  color="#B45309"
                  trackColor="#E2E8F0"
                  keepDotAtEnd
                />
              </svg>
              <span className="text-[18px] font-bold text-slate-600 text-center">
                Anlama Süreci
              </span>
            </div>

            {/* Right: DİN ANLAYIŞI */}
            <div className="col-span-5">
              <CueReveal visible={understandingOpen}>
                <div
                  className="rounded-2xl bg-white border-2 p-6 shadow-sm"
                  style={{
                    borderColor: reasonFocus ? '#B45309' : '#FDE68A',
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                      <Lightbulb className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-[18px] font-bold text-amber-800 uppercase tracking-wider">
                        ANLAMA VE YORUMLAMA
                      </div>
                      <h3 className="text-[28px] font-black text-slate-900 leading-tight">
                        Din Anlayışı
                      </h3>
                    </div>
                  </div>
                  <p className="text-[20px] text-slate-700 leading-snug">
                    İnsanların bu ilahi mesajı{' '}
                    <strong className="text-amber-900">anlama ve yorumlama biçimidir.</strong>
                  </p>
                  <CueReveal visible={reasonFocus}>
                    <div className="mt-4 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[18px] font-bold text-amber-950 flex items-center gap-2">
                      <Compass className="w-5 h-5 text-amber-700" />
                      <span>Kaynağı: İnsan Aklı, Bilgi ve Kavrayış</span>
                    </div>
                  </CueReveal>
                </div>
              </CueReveal>
            </div>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 04: DEĞİŞMEYEN VE DEĞİŞEBİLEN (before-after)                         */
/* -------------------------------------------------------------------------- */
export function DaScene04ConstantAndVariable(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const constantLocked = hasReachedCue(props, 'zamanla değişmez', 0.25);
  const variableOpen = hasReachedCue(props, 'insanların kavrayışına', 0.45);
  const branchesOpen = hasReachedCue(props, 'farklılaşabilir', 0.65);
  const summaryOpen = hasReachedCue(props, 'Din değişmez', 0.82);

  const branchProg = clock.windowProgress(clock.cueTime('farklılaşabilir', 0.62), 3.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Din Değişir mi?"
      eyebrow="Temel İlke"
      title="Din Değişir mi?"
      rightTag="Değişmezlik Farkı"
      caption="Din: Değişmez • Din anlayışı: Değişebilir"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* Left: Constant foundation */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-teal-600 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="inline-flex px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[18px] font-extrabold text-teal-900">
              Vahiy ve Sünnet
            </div>
            <h3 className="text-[28px] font-black text-slate-900 mt-3">
              İslam’ın Temel İlkeleri
            </h3>
            <p className="text-[19px] text-slate-600 mt-2 leading-snug">
              Temel inanç ve ibadet ilkeleri evrenseldir; çağlar geçse de sabit kalır.
            </p>
          </div>

          {/* Solid architectural pillar SVG */}
          <div className="h-[150px] w-full flex items-center justify-center">
            <svg viewBox="0 0 320 130" className="w-full h-full" aria-hidden="true">
              <rect x="24" y="96" width="272" height="18" rx="6" fill="#0F766E" />
              <rect x="44" y="34" width="232" height="58" rx="10" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
              <text x="160" y="70" textAnchor="middle" fontSize="22" fontWeight="800" fill="#134E4A">
                {constantLocked ? 'EVRENSEL & DEĞİŞMEZ' : 'SABİT TEMEL'}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Branching interpretations over time */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
          <div className="flex items-center justify-between">
            <h3 className="text-[26px] font-black text-slate-900">
              İnsanların Anlama Biçimi
            </h3>
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[18px] font-bold text-amber-900">
              Zaman • Çevre • Toplum
            </span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <CueReveal visible={variableOpen} className="w-full h-full">
              <svg viewBox="0 0 540 220" className="w-full h-full" aria-hidden="true">
                {/* Root node */}
                <rect x="18" y="84" width="142" height="52" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
                <text x="89" y="116" textAnchor="middle" fontSize="19" fontWeight="800" fill="#78350F">
                  İnsan Kavrayışı
                </text>

                {/* Branching flow lines */}
                <AnimatedFlowLine x1={160} y1={110} x2={310} y2={42} progress={branchesOpen ? branchProg : 0} color="#D97706" keepDotAtEnd />
                <AnimatedFlowLine x1={160} y1={110} x2={310} y2={110} progress={branchesOpen ? branchProg : 0} color="#0284C7" keepDotAtEnd />
                <AnimatedFlowLine x1={160} y1={110} x2={310} y2={178} progress={branchesOpen ? branchProg : 0} color="#059669" keepDotAtEnd />

                {/* 3 branching outcomes */}
                <g opacity={branchesOpen ? 1 : 0.25}>
                  <rect x="316" y="18" width="206" height="48" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
                  <text x="419" y="48" textAnchor="middle" fontSize="18" fontWeight="700" fill="#78350F">
                    Zamana Göre Yorum
                  </text>

                  <rect x="316" y="86" width="206" height="48" rx="12" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
                  <text x="419" y="116" textAnchor="middle" fontSize="18" fontWeight="700" fill="#075985">
                    Çevreye Göre Yorum
                  </text>

                  <rect x="316" y="154" width="206" height="48" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
                  <text x="419" y="184" textAnchor="middle" fontSize="18" fontWeight="700" fill="#065F46">
                    Topluma Göre Yorum
                  </text>
                </g>
              </svg>
            </CueReveal>
          </div>

          <CueReveal visible={summaryOpen}>
            <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-2.5 text-[19px] font-extrabold text-slate-900 text-center">
              Sonuç: Din sabit kalır, din anlayışı şartlara göre farklılaşabilir.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 05: DÜŞÜNMEK VE ANLAMAK (macro-focus)                                */
/* -------------------------------------------------------------------------- */
export function DaScene05Reflection(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const ayetOpen = hasReachedCue(props, 'Sad suresinin 29. ayetinde', 0.32);
  const linksOpen = hasReachedCue(props, 'düşünmenin ve aklı kullanmanın', 0.68);
  const revealProg = clock.windowProgress(clock.cueTime('Sad suresinin 29. ayetinde', 0.30), 2.2);

  useSceneSfx(ayetOpen, props.isPlaying, 'victory', 0.2, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kur’an Üzerinde Düşünmek"
      eyebrow="Kur’an’dan Mesaj"
      title="Kur’an Üzerinde Düşünmek"
      rightTag="Sad Suresi, 29. Ayet"
      caption="Anlamak için düşünmek gerekir."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 gap-6 items-center">
        {/* Left: Respectful book composition */}
        <div className="col-span-6 h-full rounded-2xl bg-white border border-amber-200 shadow-sm p-6 flex flex-col justify-center">
          <CinematicCameraLayer
            progress={clock.windowProgress(0, Math.max(4, props.durationSec * 0.8))}
            preset="zoom-in"
            zoomFrom={1.0}
            zoomTo={1.05}
            className="w-full"
          >
            <div className="rounded-2xl bg-amber-50/70 border-2 border-amber-300 p-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="text-[19px] font-extrabold text-amber-900 uppercase tracking-wider">
                Kur’an-ı Kerim
              </div>
              <SceneRevealMask progress={ayetOpen ? revealProg : 0.35} mode="wipe-up">
                <div className="mt-3 text-[26px] font-black text-slate-900">
                  Sad Suresi, 29. Ayet
                </div>
                <p className="mt-2 text-[20px] text-slate-700 leading-relaxed">
                  Ayetlerin üzerinde düşünülüp anlaşılması ve akıl sahiplerinin öğüt alması vurgulanır.
                </p>
              </SceneRevealMask>
            </div>
          </CinematicCameraLayer>
        </div>

        {/* Right: Reflection & Reason connection */}
        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={ayetOpen}>
            <div className="rounded-2xl bg-white border-2 border-teal-500 p-5 shadow-sm">
              <div className="text-[22px] font-black text-teal-900">1. Derinlemesine Düşünme</div>
              <p className="text-[19px] text-slate-600 mt-1">
                Metni yalnızca okumak değil, anlamını kavramaya çalışmak.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={linksOpen}>
            <div className="rounded-2xl bg-white border-2 border-amber-500 p-5 shadow-sm">
              <div className="text-[22px] font-black text-amber-900">2. Aklı Kullanma</div>
              <p className="text-[19px] text-slate-600 mt-1">
                Akıl sahiplerinin dinî mesajlardan öğüt ve hikmet çıkarması.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
