'use client';

import React from 'react';
import {
  BookOpen,
  Compass,
  HelpCircle,
  MapPin,
  Microscope,
  Stethoscope,
  Sun,
  Snowflake,
  Users,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  EurasiaAtlasMap,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
  createAudioCueClock,
  geoToStage1280,
} from '../../kit';
import { hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  ElephantDiagramSvg,
  useSceneSfx,
} from './shared';

/* -------------------------------------------------------------------------- */
/* SAHNE 06: MESNEVİ'DEKİ FİL KISSASI (process-flow)                          */
/* -------------------------------------------------------------------------- */
export function DaScene06MasnaviElephant(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const storyOpen = hasReachedCue(props, 'karanlıkta dokundukları', 0.28);
  const thoughtsOpen = hasReachedCue(props, 'farklı düşüncelere', 0.52);
  const wholeOpen = hasReachedCue(props, 'farklı yönlerden bakmak', 0.76);

  useSceneSfx(storyOpen, props.isPlaying, 'pop', 0.18, 1.0);
  useSceneSfx(wholeOpen, props.isPlaying, 'victory', 0.2, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Mesnevî’deki Fil Kıssası"
      eyebrow="Kültürel Mirasımızdan"
      title="Farklı Bakış Açıları"
      rightTag="Mevlâna • Mesnevî"
      caption="Her bakış, farklı bir yönü gösterir."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[18px] font-black text-amber-900">
              Mesnevî El Yazması
            </span>
            <span className="text-[14px] font-semibold text-slate-500">
              Wikimedia Commons • Public Domain
            </span>
          </div>
          <div className="h-[270px] shrink-0 min-h-0 overflow-hidden rounded-xl bg-amber-50/60 border border-amber-100 flex items-center justify-center">
            <CinematicCameraLayer
              progress={clock.windowProgress(0, Math.max(3, props.durationSec * 0.45))}
              preset="zoom-in"
              zoomFrom={1.0}
              zoomTo={1.06}
              className="w-full h-full flex items-center justify-center"
            >
              <img
                src={`${ASSET_BASE}/mesnevi-el-yazmasi.jpg`}
                alt="Mevlâna Celâleddîn-i Rûmî Mesnevî el yazması çift sayfa"
                className="w-full h-full object-contain"
              />
            </CinematicCameraLayer>
          </div>
          <p className="text-[18px] text-slate-600 mt-2.5 leading-snug shrink-0">
            Mevlâna, bilgi ve kavrayış farkını anlatmak için karanlıkta fil kıssasını örnek verir.
          </p>
        </div>

        {/* Right: Story schema -> whole perspective */}
        <div className="col-span-6 min-h-0 overflow-hidden flex flex-col justify-center gap-3.5">
          <CueReveal visible={storyOpen}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[19px] font-extrabold text-teal-900 mb-2">
                {wholeOpen ? 'Bütüne Bakış: Tüm Yönler Bir Arada' : 'Kıssanın Şeması: Kısmi Dokunma'}
              </div>
              <div className="h-[195px] w-full">
                <ElephantDiagramSvg
                  wholeLit={wholeOpen}
                  highlightEar={storyOpen && !wholeOpen}
                  highlightLeg={thoughtsOpen && !wholeOpen}
                  highlightTrunk={thoughtsOpen && !wholeOpen}
                />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={thoughtsOpen}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[18px] font-bold text-amber-950">
              İnsanların bilgi ve kavrayış düzeyleri farklı olduğundan aynı konuyu farklı yorumlayabilirler.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 07: İSLAM COĞRAFYASININ GENİŞLEMESİ (timeline-map)                   */
/* -------------------------------------------------------------------------- */
export function DaScene07HistoricalExpansion(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const arabiaOpen = hasReachedCue(props, 'Arap Yarımadası', 0.44);
  const africaOpen = hasReachedCue(props, 'Kuzey Afrika', 0.54);
  const andalusOpen = hasReachedCue(props, 'Endülüs', 0.64);
  const maveraOpen = hasReachedCue(props, 'Maveraünnehir', 0.74);
  const hazarOpen = hasReachedCue(props, 'Hazar çevresine', 0.84);

  useSceneSfx(africaOpen, props.isPlaying, 'pop', 0.16, 1.0);
  useSceneSfx(maveraOpen, props.isPlaying, 'pop', 0.16, 1.1);

  const [arabiaX, arabiaY] = geoToStage1280(41.5, 24.5);
  const [egyptX, egyptY] = geoToStage1280(30.5, 30.2);
  const [maveraX, maveraY] = geoToStage1280(66.9, 39.6);
  const [hazarX, hazarY] = geoToStage1280(50.5, 41.5);

  const africaProg = clock.windowProgress(clock.cueTime('Kuzey Afrika', 0.52), 2.0);
  const andalusProg = clock.windowProgress(clock.cueTime('Endülüs', 0.62), 2.0);
  const maveraProg = clock.windowProgress(clock.cueTime('Maveraünnehir', 0.72), 2.0);
  const hazarProg = clock.windowProgress(clock.cueTime('Hazar çevresine', 0.82), 2.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İslam Dünyası Genişliyor"
      eyebrow="Tarihsel Süreç • 7–9. Yüzyıllar"
      title="İslam Dünyası Genişliyor"
      rightTag="Coğrafi Yayılma"
      caption="Farklı coğrafyalar, farklı toplumlar"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Left: Real Natural Earth 50m Map */}
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border-2 border-amber-200 shadow-sm bg-[#D3E5F2]">
          <EurasiaAtlasMap cameraScale={1.32} cameraOriginX={420} cameraOriginY={500}>
            {/* Route 1: Arabia -> North Africa (Egypt/Westward) */}
            {africaOpen && (
              <AnimatedFlowLine
                x1={arabiaX}
                y1={arabiaY}
                x2={egyptX}
                y2={egyptY}
                progress={africaProg}
                color="#0F766E"
                trackColor="rgba(15,118,110,0.3)"
                keepDotAtEnd
              />
            )}
            {/* Route 2: North Africa -> Westward toward Andalusia (exiting west edge 24°E) */}
            {andalusOpen && (
              <AnimatedFlowLine
                x1={egyptX}
                y1={egyptY}
                x2={14}
                y2={395}
                progress={andalusProg}
                color="#0284C7"
                trackColor="rgba(2,132,199,0.3)"
                keepDotAtEnd
              />
            )}
            {/* Route 3: Arabia -> Transoxiana (Maveraünnehir) */}
            {maveraOpen && (
              <AnimatedFlowLine
                x1={arabiaX}
                y1={arabiaY}
                x2={maveraX}
                y2={maveraY}
                progress={maveraProg}
                color="#B45309"
                trackColor="rgba(180,83,9,0.3)"
                keepDotAtEnd
              />
            )}
            {/* Route 4: Arabia -> Caspian (Hazar Çevresi) */}
            {hazarOpen && (
              <AnimatedFlowLine
                x1={arabiaX}
                y1={arabiaY}
                x2={hazarX}
                y2={hazarY}
                progress={hazarProg}
                color="#7C3AED"
                trackColor="rgba(124,58,237,0.3)"
                keepDotAtEnd
              />
            )}

            {/* Markers */}
            <g opacity={arabiaOpen ? 1 : 0.9}>
              <circle cx={arabiaX} cy={arabiaY} r="7" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x={arabiaX - 66} y={arabiaY - 34} width="132" height="24" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
              <text x={arabiaX} y={arabiaY - 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F172A">
                Arap Yarımadası
              </text>
            </g>

            {africaOpen && (
              <g>
                <circle cx={egyptX} cy={egyptY} r="6.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
                <rect x={egyptX - 58} y={egyptY - 34} width="116" height="23" rx="7" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
                <text x={egyptX} y={egyptY - 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F172A">
                  Kuzey Afrika →
                </text>
              </g>
            )}

            {maveraOpen && (
              <g>
                <circle cx={maveraX} cy={maveraY} r="6.5" fill="#B45309" stroke="#FFFFFF" strokeWidth="2" />
                <rect x={maveraX - 62} y={maveraY - 34} width="124" height="23" rx="7" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
                <text x={maveraX} y={maveraY - 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#78350F">
                  Maveraünnehir
                </text>
              </g>
            )}

            {hazarOpen && (
              <g>
                <circle cx={hazarX} cy={hazarY} r="6.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
                <rect x={hazarX - 58} y={hazarY - 34} width="116" height="23" rx="7" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
                <text x={hazarX} y={hazarY - 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#5B21B6">
                  Hazar Çevresi
                </text>
              </g>
            )}
          </EurasiaAtlasMap>

          {/* Westward continuation pill for Endülüs (west of 24°E map bound) */}
          {andalusOpen && (
            <div className="absolute top-[145px] left-3 px-3.5 py-1.5 rounded-full bg-sky-900 text-white text-[18px] font-bold shadow-md border border-sky-400">
              ← Endülüs (Batı)
            </div>
          )}
        </div>

        {/* Right: Timeline explanation */}
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-[19px] font-black text-teal-900">
              <MapPin className="w-5 h-5 text-teal-700" />
              <span>Yeni Coğrafyalar</span>
            </div>
            <p className="text-[18px] text-slate-600 mt-1.5 leading-snug">
              Hz. Muhammed’in vefatından sonra İslam dini geniş bölgelere yayıldı.
            </p>
          </div>

          <CueReveal visible={africaOpen}>
            <div className="rounded-xl bg-white border border-teal-200 px-4 py-2.5 text-[18px] font-bold text-slate-800">
              • Kuzey Afrika ve Endülüs’e uzanan batı hattı
            </div>
          </CueReveal>

          <CueReveal visible={maveraOpen}>
            <div className="rounded-xl bg-white border border-amber-200 px-4 py-2.5 text-[18px] font-bold text-slate-800">
              • Maveraünnehir ve Hazar çevresi toplumları
            </div>
          </CueReveal>

          <CueReveal visible={hazarOpen}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-[18px] font-extrabold text-amber-950">
              Farklı kültürlerle karşılaşma yeni sorular doğurdu.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 08: FARKLI TOPLUMLAR, FARKLI İHTİYAÇLAR (spatial-transformation)     */
/* -------------------------------------------------------------------------- */
export function DaScene08CulturalInteraction(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const questionsOpen = hasReachedCue(props, 'karşılaşmadıkları sorularla', 0.32);
  const scholarsOpen = hasReachedCue(props, 'âlimlerine danışıldı', 0.56);
  const solutionsOpen = hasReachedCue(props, 'Kur’an ve sünneti esas alarak', 0.76);

  const flow1 = clock.windowProgress(clock.cueTime('karşılaşmadıkları sorularla', 0.32), 2.2);
  const flow2 = clock.windowProgress(clock.cueTime('Kur’an ve sünneti esas alarak', 0.74), 2.2);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kültürel Etkileşim"
      eyebrow="Toplumsal ve Kültürel Etken"
      title="Kültürel Etkileşim"
      rightTag="Yeni Sorular"
      caption="Yeni toplumlar, yeni sorular"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex items-center justify-center">
        <ParallaxDepthLayer progress={props.progress} depth={0.35} className="w-full h-full flex items-center">
          <div className="w-full grid grid-cols-12 gap-4 items-center">
            {/* Step 1: Different Traditions */}
            <div className="col-span-3 rounded-2xl bg-white border-2 border-amber-300 p-5 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-[21px] font-black text-slate-900">Farklı Gelenekler</h3>
              <p className="text-[18px] text-slate-600 mt-1.5 leading-snug">
                Her toplumun kendine özgü yaşam koşulları ve alışkanlıkları vardı.
              </p>
            </div>

            {/* Arrow 1 */}
            <div className="col-span-1">
              <svg viewBox="0 0 80 40" className="w-full h-10" aria-hidden="true">
                <AnimatedFlowLine x1={4} y1={20} x2={76} y2={20} progress={questionsOpen ? flow1 : 0} color="#D97706" keepDotAtEnd />
              </svg>
            </div>

            {/* Step 2: New Questions */}
            <div className="col-span-3">
              <CueReveal visible={questionsOpen}>
                <div className="rounded-2xl bg-white border-2 border-sky-400 p-5 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mb-3">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-[21px] font-black text-slate-900">Yeni Sorular</h3>
                  <p className="text-[18px] text-slate-600 mt-1.5 leading-snug">
                    Daha önce karşılaşılmayan durumlar için sahabilere ve âlimlere danışıldı.
                  </p>
                </div>
              </CueReveal>
            </div>

            {/* Arrow 2 */}
            <div className="col-span-1">
              <svg viewBox="0 0 80 40" className="w-full h-10" aria-hidden="true">
                <AnimatedFlowLine x1={4} y1={20} x2={76} y2={20} progress={solutionsOpen ? flow2 : 0} color="#0F766E" keepDotAtEnd />
              </svg>
            </div>

            {/* Step 3: Solutions based on Quran & Sunnah */}
            <div className="col-span-4">
              <CueReveal visible={scholarsOpen || solutionsOpen}>
                <div className="rounded-2xl bg-teal-900 text-white border-2 border-teal-700 p-5 shadow-md">
                  <div className="w-11 h-11 rounded-xl bg-teal-800 text-amber-300 flex items-center justify-center mb-3">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-[22px] font-black text-white">Kur’an ve Sünnet Esaslı Çözüm</h3>
                  <p className="text-[18px] text-teal-100 mt-1.5 leading-snug">
                    Âlimler temel kaynakları esas alarak yeni sorunlara çözümler üretti.
                  </p>
                </div>
              </CueReveal>
            </div>
          </div>
        </ParallaxDepthLayer>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 09: İNSANLARIN BİLGİ VE YETENEKLERİ (interface-simulation)           */
/* -------------------------------------------------------------------------- */
export function DaScene09HumanDifferences(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const medOpen = hasReachedCue(props, 'tıp eğitimi almış', 0.36);
  const sciLink = hasReachedCue(props, 'bilimsel bilgi birikiminden', 0.56);
  const secondOpen = hasReachedCue(props, 'farklı bir bilgi ve deneyim', 0.76);

  useSceneSfx(medOpen, props.isPlaying, 'pop', 0.18, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İnsanların Yapısı Farklıdır"
      eyebrow="İnsanın Bireysel Yapısı"
      title="İnsanların Yapısı Farklıdır"
      rightTag="Bilgi ve Deneyim"
      caption="Bilgi ve deneyim farklılığı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        {/* Profile 1: Medical specialist */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-sky-400 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
                <Stethoscope className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[18px] font-bold text-sky-800">1. Profil • Uzmanlık</div>
                <h3 className="text-[24px] font-black text-slate-900">Tıp Eğitimi Almış Kişi</h3>
              </div>
            </div>
            <p className="text-[19px] text-slate-600 mt-3 leading-snug">
              Yaratılışla ilgili bir ayeti incelerken kendi bilimsel birikiminden de yararlanır.
            </p>
          </div>

          <CueReveal visible={medOpen || sciLink}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 flex items-center gap-3">
              <Microscope className="w-6 h-6 text-sky-700 shrink-0" />
              <span className="text-[18px] font-bold text-sky-950">
                Bilimsel gözlem + Metin incelemesi
              </span>
            </div>
          </CueReveal>
        </div>

        {/* Center shared topic */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <div className="w-full rounded-2xl bg-teal-900 text-white p-4 text-center shadow-md">
            <BookOpen className="w-7 h-7 text-amber-300 mx-auto mb-1.5" />
            <div className="text-[19px] font-black">Ortak Konu</div>
            <div className="text-[18px] text-teal-100 mt-0.5">Aynı Metin</div>
          </div>
          <svg viewBox="0 0 120 40" className="w-full h-10" aria-hidden="true">
            <AnimatedFlowLine
              x1={10}
              y1={20}
              x2={55}
              y2={20}
              progress={sciLink ? clock.windowProgress(clock.cueTime('bilimsel bilgi birikiminden', 0.54), 1.5) : 0.3}
              color="#0284C7"
              keepDotAtEnd
            />
            <AnimatedFlowLine
              x1={110}
              y1={20}
              x2={65}
              y2={20}
              progress={secondOpen ? clock.windowProgress(clock.cueTime('farklı bir bilgi ve deneyim', 0.74), 1.5) : 0}
              color="#D97706"
              keepDotAtEnd
            />
          </svg>
        </div>

        {/* Profile 2: Different background */}
        <div className="col-span-5">
          <CueReveal visible={secondOpen} className="h-full">
            <div className="h-full rounded-2xl bg-white border-2 border-amber-400 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Compass className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-amber-800">2. Profil • Deneyim</div>
                    <h3 className="text-[24px] font-black text-slate-900">Farklı Bilgi Düzeyi</h3>
                  </div>
                </div>
                <p className="text-[19px] text-slate-600 mt-3 leading-snug">
                  Başka bir kişi aynı konuyu kendi bilgi ve yaşam deneyimi çerçevesinde değerlendirir.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-[18px] font-bold text-amber-950">
                Bilgi, meslek ve yetenek farkı yorumu etkiler.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 10: COĞRAFYA VE CAMİ MİMARİSİ (before-after)                         */
/* -------------------------------------------------------------------------- */
export function DaScene10GeographyArchitecture(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const coldOpen = hasReachedCue(props, 'kalın taş duvarlı', 0.56);
  const coreOpen = hasReachedCue(props, 'temel ilkeleri değil', 0.78);

  useSceneSfx(coldOpen, props.isPlaying, 'pop', 0.18, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Coğrafya Mimariyi Etkiler"
      eyebrow="Coğrafi ve İklimsel Etken"
      title="Coğrafya Mimariyi Etkiler"
      rightTag="İklim ve Mimari"
      caption="Coğrafya, mimariyi etkiler."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Warm climate open courtyard mosque */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-300 p-4 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <div className="flex items-center gap-2 text-[20px] font-black text-amber-900">
              <Sun className="w-6 h-6 text-amber-600" />
              <span>Sıcak İklim • Açık Avlu</span>
            </div>
            <span className="text-[14px] font-semibold text-slate-500">Şam Emeviyye Camii</span>
          </div>
          <div className="h-[240px] shrink-0 min-h-0 overflow-hidden rounded-xl bg-amber-50/50 border border-amber-100 flex items-center justify-center">
            <CinematicCameraLayer
              progress={clock.windowProgress(clock.cueTime('açık avlular', 0.35), 2.5)}
              preset="zoom-in"
              zoomFrom={1.0}
              zoomTo={1.05}
              className="w-full h-full flex items-center justify-center"
            >
              <img
                src={`${ASSET_BASE}/sicak-iklim-avlu-cami.jpg`}
                alt="Sıcak iklim açık avlulu Şam Emeviyye Camii"
                className="w-full h-full object-contain"
              />
            </CinematicCameraLayer>
          </div>
          <p className="text-[18px] text-slate-600 mt-2.5 leading-snug shrink-0">
            Geniş açık avlular ve gölgelikli revaklar sıcak iklime uyum sağlar.
          </p>
        </div>

        {/* Right: Cold climate closed stone mosque */}
        <div className="col-span-6 min-h-0 overflow-hidden flex flex-col gap-3">
          <div
            className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-400 p-4 shadow-sm flex flex-col"
            style={{ opacity: coldOpen ? 1 : 0.32 }}
          >
            <div className="flex items-center justify-between mb-2 shrink-0">
              <div className="flex items-center gap-2 text-[20px] font-black text-sky-950">
                <Snowflake className="w-6 h-6 text-sky-700" />
                <span>Soğuk İklim • Kalın Taş Duvar</span>
              </div>
              <span className="text-[14px] font-semibold text-slate-500">Divriği Ulu Camii</span>
            </div>
            <div className="h-[205px] shrink-0 min-h-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
              <SceneRevealMask
                progress={coldOpen ? clock.windowProgress(clock.cueTime('kalın taş duvarlı', 0.56), 1.4) : 0.2}
                mode="wipe-right"
                className="w-full h-full flex items-center justify-center"
              >
                <img
                  src={`${ASSET_BASE}/soguk-iklim-tas-cami.jpg`}
                  alt="Soğuk iklim kalın taş duvarlı Divriği Ulu Camii"
                  className="w-full h-full object-contain"
                />
              </SceneRevealMask>
            </div>
            <p className="text-[18px] text-slate-600 mt-2 leading-snug shrink-0">
              Kapalı iç mekân ve kalın taş duvarlar soğuk iklim şartlarına göredir.
            </p>
          </div>

          <CueReveal visible={coreOpen}>
            <div className="rounded-xl bg-teal-900 text-white px-4 py-2.5 text-[18px] font-bold text-center shrink-0">
              Değişen dinin ilkeleri değil, coğrafyaya uygun mimari tercihlerdir.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
