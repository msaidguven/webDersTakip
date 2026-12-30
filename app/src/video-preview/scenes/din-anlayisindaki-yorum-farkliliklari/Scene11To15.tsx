'use client';

import React from 'react';
import {
  BookOpen,
  FileText,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  ParallaxDepthLayer,
  VideoStageFrame,
  createAudioCueClock,
} from '../../kit';
import { hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, r2, useSceneSfx } from './shared';

/* -------------------------------------------------------------------------- */
/* SAHNE 11: DİNÎ METİNLERİN ZENGİN YAPISI (macro-focus)                      */
/* -------------------------------------------------------------------------- */
export function DaScene11TextualInterpretation(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const richOpen = hasReachedCue(props, 'dilin zenginliği', 0.36);
  const contextOpen = hasReachedCue(props, 'dil bilgisi, bağlam', 0.68);

  const flowProg = clock.windowProgress(clock.cueTime('dilin zenginliği', 0.36), 2.5);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Metinler Nasıl Yorumlanır?"
      eyebrow="Dilsel Özellikler"
      title="Metinler Nasıl Yorumlanır?"
      rightTag="Metin ve Bağlam"
      caption="Metin + Dil + Bağlam"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[164px] grid grid-cols-12 gap-6 items-center">
        {/* Left: Text source card */}
        <div className="col-span-5 h-full rounded-2xl bg-white border-2 border-teal-600 p-6 shadow-sm flex flex-col justify-center">
          <CinematicCameraLayer
            progress={clock.windowProgress(0, Math.max(3, props.durationSec * 0.6))}
            preset="zoom-in"
            zoomFrom={1.0}
            zoomTo={1.05}
          >
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-5">
              <div className="flex items-center gap-2.5 text-teal-900 font-black text-[22px]">
                <FileText className="w-6 h-6" />
                <span>Kur’an ve Hadis İfadeleri</span>
              </div>
              <p className="text-[19px] text-slate-700 mt-3 leading-relaxed">
                Bazı ifadeler dilin zenginliği nedeniyle birden fazla anlamı düşündürebilir.
              </p>
            </div>
          </CinematicCameraLayer>
        </div>

        {/* Center SVG branches */}
        <div className="col-span-2 h-[260px]">
          <svg viewBox="0 0 180 260" className="w-full h-full" aria-hidden="true">
            <AnimatedFlowLine x1={8} y1={130} x2={172} y2={48} progress={richOpen ? flowProg : 0} color="#0F766E" keepDotAtEnd />
            <AnimatedFlowLine x1={8} y1={130} x2={172} y2={130} progress={richOpen ? flowProg : 0} color="#0284C7" keepDotAtEnd />
            <AnimatedFlowLine x1={8} y1={130} x2={172} y2={212} progress={contextOpen ? flowProg : 0} color="#B45309" keepDotAtEnd />
          </svg>
        </div>

        {/* Right: 3 analytical layers */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={richOpen}>
            <div className="rounded-2xl bg-white border-2 border-teal-400 p-4 shadow-sm">
              <div className="text-[20px] font-black text-teal-900">1. Dil Bilgisi İncelemesi</div>
              <p className="text-[18px] text-slate-600 mt-0.5">Kelime kökleri ve cümle yapısı incelenir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={contextOpen}>
            <div className="rounded-2xl bg-white border-2 border-sky-400 p-4 shadow-sm">
              <div className="text-[20px] font-black text-sky-900">2. Bağlam Bütünlüğü</div>
              <p className="text-[18px] text-slate-600 mt-0.5">İfadenin geçtiği konu ve ortam dikkate alınır.</p>
            </div>
          </CueReveal>

          <CueReveal visible={contextOpen}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[20px] font-black text-amber-900">3. Diğer Dinî Kaynaklar</div>
              <p className="text-[18px] text-slate-600 mt-0.5">İlgili diğer ayet ve hadislerle birlikte değerlendirilir.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 12: SİYASİ VE TOPLUMSAL GELİŞMELER (process-flow)                    */
/* -------------------------------------------------------------------------- */
export function DaScene12SocialPoliticalEvents(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const needsOpen = hasReachedCue(props, 'yeni sorunlar ve ihtiyaçlar', 0.34);
  const studyOpen = hasReachedCue(props, 'dinî kaynakları inceleyerek', 0.56);
  const diversityOpen = hasReachedCue(props, 'yorum çeşitliliği', 0.78);

  useSceneSfx(diversityOpen, props.isPlaying, 'pop', 0.18, 1.0);

  const steps = [
    {
      title: '1. Siyasi ve Toplumsal Gelişmeler',
      desc: 'Toplumların yaşadığı tarihî değişimler.',
      visible: true,
      color: '#0F766E',
      bg: '#F0FDFA',
    },
    {
      title: '2. Yeni Sorunlar ve İhtiyaçlar',
      desc: 'Gündelik hayatta ortaya çıkan yeni meseleler.',
      visible: needsOpen,
      color: '#0284C7',
      bg: '#F0F9FF',
    },
    {
      title: '3. Dinî Kaynakların İncelenmesi',
      desc: 'Âlimlerin Kur’an ve sünnet ışığında araştırması.',
      visible: studyOpen,
      color: '#B45309',
      bg: '#FFFBEB',
    },
    {
      title: '4. Yorum Çeşitliliği',
      desc: 'Farklı çözüm ve açıklamaların oluşması.',
      visible: diversityOpen,
      color: '#059669',
      bg: '#ECFDF5',
    },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Toplumdaki Değişimler"
      eyebrow="Tarihsel ve Toplumsal Etken"
      title="Toplumdaki Değişimler"
      rightTag="Süreç Akışı"
      caption="Toplumsal gelişmeler, yeni sorular doğurur."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-6">
        <CinematicCameraLayer
          progress={clock.windowProgress(0, Math.max(4, props.durationSec * 0.85))}
          preset="tracking"
          panXFrom={12}
          panXTo={-12}
          className="w-full"
        >
          {/* Timeline bar */}
          <div className="px-6 mb-4">
            <svg viewBox="0 0 1000 36" className="w-full h-9" aria-hidden="true">
              <AnimatedFlowLine
                x1={40}
                y1={18}
                x2={960}
                y2={18}
                progress={clock.windowProgress(0.5, Math.max(4, props.durationSec * 0.78))}
                color="#0F766E"
                trackColor="#CBD5E1"
                keepDotAtEnd
              />
            </svg>
          </div>

          <div className="grid grid-cols-4 gap-4 items-stretch">
            {steps.map((step) => (
              <CueReveal key={step.title} visible={step.visible} className="h-full">
                <div
                  className="h-full rounded-2xl border-2 p-5 shadow-sm flex flex-col justify-between"
                  style={{ borderColor: step.color, backgroundColor: step.bg }}
                >
                  <h3 className="text-[20px] font-black text-slate-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[18px] text-slate-700 mt-3 leading-snug">{step.desc}</p>
                </div>
              </CueReveal>
            ))}
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 13: İSLAM İLİMLERİNİN DOĞUŞU (data-visualization)                    */
/* -------------------------------------------------------------------------- */
export function DaScene13IslamicSciences(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tefsirOpen = hasReachedCue(props, 'tefsir ilminin', 0.24);
  const hadisOpen = hasReachedCue(props, 'hadis ilmini', 0.44);
  const fikihOpen = hasReachedCue(props, 'fıkıh ilminin', 0.62);
  const kelamOpen = hasReachedCue(props, 'kelam ilminin', 0.78);

  useSceneSfx(tefsirOpen, props.isPlaying, 'pop', 0.16, 1.0);
  useSceneSfx(kelamOpen, props.isPlaying, 'victory', 0.2, 1.05);

  const cards = [
    {
      name: 'Tefsir',
      desc: 'Kur’an ayetlerinin açıklanması ve yorumlanması çalışmaları.',
      visible: tefsirOpen,
      border: '#0F766E',
      badge: 'Ayet İncelemesi',
    },
    {
      name: 'Hadis',
      desc: 'Hz. Muhammed’in söz ve uygulamalarının incelenmesi.',
      visible: hadisOpen,
      border: '#0284C7',
      badge: 'Sünnet İncelemesi',
    },
    {
      name: 'Fıkıh',
      desc: 'Dinî hükümleri ve ibadet esaslarını anlama çalışmaları.',
      visible: fikihOpen,
      border: '#B45309',
      badge: 'Hüküm ve Uygulama',
    },
    {
      name: 'Kelam',
      desc: 'İslam’ın temel inanç konularının akıl ve nakille incelenmesi.',
      visible: kelamOpen,
      border: '#7C3AED',
      badge: 'İnanç Esasları',
    },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yorumlardan İlimlere"
      eyebrow="Yorum Çeşitliliğinin Katkısı"
      title="Yorumlardan İlimlere"
      rightTag="4 Temel İlim"
      caption="Tefsir – Hadis – Fıkıh – Kelam"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between gap-4">
        {/* Top source bar */}
        <div className="rounded-2xl bg-teal-900 text-white px-6 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-amber-300" />
            <span className="text-[22px] font-black">Kur’an ve Hadis Çalışmaları</span>
          </div>
          <span className="text-[18px] font-bold text-teal-100">
            Yorum zenginliği İslam ilimlerini geliştirdi
          </span>
        </div>

        {/* 4 Sciences grid */}
        <div className="flex-1 min-h-0 grid grid-cols-4 gap-4 items-stretch">
          {cards.map((c) => (
            <CueReveal key={c.name} visible={c.visible} className="h-full">
              <div
                className="h-full rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-between"
                style={{ borderColor: c.border }}
              >
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-[18px] font-bold text-slate-900 bg-slate-100"
                  >
                    {c.badge}
                  </span>
                  <h3 className="text-[28px] font-black text-slate-900 mt-3">{c.name}</h3>
                </div>
                <p className="text-[18px] text-slate-600 leading-snug">{c.desc}</p>
              </div>
            </CueReveal>
          ))}
        </div>

        <div className="h-[18px] px-4">
          <svg viewBox="0 0 1000 18" className="w-full h-full" aria-hidden="true">
            <AnimatedFlowLine
              x1={40}
              y1={9}
              x2={960}
              y2={9}
              progress={clock.windowProgress(clock.cueTime('tefsir ilminin', 0.24), 4.5)}
              color="#0F766E"
              keepDotAtEnd
            />
          </svg>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 14: KÜLTÜREL ZENGİNLİK (spatial-transformation)                      */
/* -------------------------------------------------------------------------- */
export function DaScene14CulturalRichness(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const motifsOpen = hasReachedCue(props, 'düşünce, sanat ve kültür', 0.34);
  const mergeOpen = hasReachedCue(props, 'ortak medeniyetin zenginleşmesine', 0.68);
  const mergeProg = clock.windowProgress(clock.cueTime('ortak medeniyetin zenginleşmesine', 0.66), 2.5);

  const shift = mergeOpen ? (1 - mergeProg) * 52 : 52;

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Farklılıklar Bir Zenginliktir"
      eyebrow="Medeniyet ve Kültür"
      title="Farklılıklar Bir Zenginliktir"
      rightTag="Ortak Zenginlik"
      caption="Farklılıklar, ortak zenginliktir."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[164px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Merging geometric cultural motifs SVG */}
        <div className="col-span-6 h-full min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 p-4 shadow-sm flex items-center justify-center">
          <ParallaxDepthLayer progress={props.progress} depth={0.4} className="w-full h-[340px] flex items-center justify-center">
            <svg viewBox="0 0 360 300" className="w-full h-full" aria-hidden="true">
              {/* 3 merging geometric diamonds representing Thought, Art, Culture */}
              <g transform={`translate(${r2(-shift)}, ${r2(-shift * 0.4)})`}>
                <polygon
                  points="180,45 235,100 180,155 125,100"
                  fill="rgba(15,118,110,0.22)"
                  stroke="#0F766E"
                  strokeWidth="3"
                />
                <text x="180" y="105" textAnchor="middle" fontSize="18" fontWeight="800" fill="#134E4A">
                  Düşünce
                </text>
              </g>
              <g transform={`translate(${r2(-shift * 0.8)}, ${r2(shift * 0.6)})`}>
                <polygon
                  points="130,135 185,190 130,245 75,190"
                  fill="rgba(180,83,9,0.22)"
                  stroke="#B45309"
                  strokeWidth="3"
                />
                <text x="130" y="196" textAnchor="middle" fontSize="18" fontWeight="800" fill="#78350F">
                  Sanat
                </text>
              </g>
              <g transform={`translate(${r2(shift * 0.8)}, ${r2(shift * 0.6)})`}>
                <polygon
                  points="230,135 285,190 230,245 175,190"
                  fill="rgba(2,132,199,0.22)"
                  stroke="#0284C7"
                  strokeWidth="3"
                />
                <text x="230" y="196" textAnchor="middle" fontSize="18" fontWeight="800" fill="#075985">
                  Kültür
                </text>
              </g>

              {mergeOpen && (
                <circle
                  cx="180"
                  cy="160"
                  r="42"
                  fill="#0F766E"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
              )}
              {mergeOpen && (
                <text x="180" y="166" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">
                  Medeniyet
                </text>
              )}
            </svg>
          </ParallaxDepthLayer>
        </div>

        {/* Right: Structured takeaways */}
        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={motifsOpen}>
            <div className="rounded-2xl bg-white border-2 border-teal-500 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-[22px] font-black text-teal-900">
                <Sparkles className="w-6 h-6 text-teal-700" />
                <span>Düşünce, Sanat ve Kültür</span>
              </div>
              <p className="text-[19px] text-slate-600 mt-1.5 leading-snug">
                Yorum çeşitliliği yalnızca farklı görüşler değil, yeni sanat ve düşünce eserleri de doğurdu.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={mergeOpen}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-[22px] font-black text-amber-950">
                <Layers className="w-6 h-6 text-amber-700" />
                <span>Ortak Medeniyet Zenginliği</span>
              </div>
              <p className="text-[19px] text-amber-900 mt-1.5 leading-snug">
                Farklı toplumların bilgi ve gelenekleri ortak İslam medeniyetini zenginleştirdi.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 15: HOŞGÖRÜ VE TOPLUMSAL BARIŞ (interface-simulation)                */
/* -------------------------------------------------------------------------- */
export function DaScene15Tolerance(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const respectOpen = hasReachedCue(props, 'saygı duyduğunda', 0.42);
  const peaceOpen = hasReachedCue(props, 'barış içinde birlikte', 0.72);
  const bridgeProg = clock.windowProgress(clock.cueTime('saygı duyduğunda', 0.40), 2.5);

  useSceneSfx(peaceOpen, props.isPlaying, 'victory', 0.2, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Farklılıklarla Birlikte Yaşamak"
      eyebrow="Toplumsal Katkı"
      title="Farklılıklarla Birlikte Yaşamak"
      rightTag="Hoşgörü ve Barış"
      caption="Farklı düşün, saygıyla yaşa."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[164px] grid grid-cols-12 gap-6 items-center">
        {/* Left: 3 nodes connecting into a respect circle */}
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 540 300" className="w-full h-full" aria-hidden="true">
            <AnimatedFlowLine x1={95} y1={72} x2={270} y2={150} progress={respectOpen ? bridgeProg : 0.15} color="#0F766E" keepDotAtEnd />
            <AnimatedFlowLine x1={95} y1={228} x2={270} y2={150} progress={respectOpen ? bridgeProg : 0.15} color="#0284C7" keepDotAtEnd />
            <AnimatedFlowLine x1={445} y1={150} x2={270} y2={150} progress={respectOpen ? bridgeProg : 0.15} color="#B45309" keepDotAtEnd />

            {/* 3 perspective nodes */}
            <rect x="20" y="42" width="150" height="58" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2.5" />
            <text x="95" y="77" textAnchor="middle" fontSize="19" fontWeight="800" fill="#134E4A">
              1. Görüş
            </text>

            <rect x="20" y="198" width="150" height="58" rx="14" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" />
            <text x="95" y="233" textAnchor="middle" fontSize="19" fontWeight="800" fill="#075985">
              2. Görüş
            </text>

            <rect x="370" y="120" width="150" height="58" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
            <text x="445" y="155" textAnchor="middle" fontSize="19" fontWeight="800" fill="#78350F">
              3. Görüş
            </text>

            {/* Center respect hub */}
            <circle
              cx="270"
              cy="150"
              r={peaceOpen ? '58' : '48'}
              fill={peaceOpen ? '#0F766E' : '#F1F5F9'}
              stroke="#0F766E"
              strokeWidth="3"
            />
            <text
              x="270"
              y="156"
              textAnchor="middle"
              fontSize="19"
              fontWeight="800"
              fill={peaceOpen ? '#FFFFFF' : '#0F172A'}
            >
              Saygı
            </text>
          </svg>
        </div>

        {/* Right: Outcomes */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-2.5 text-[21px] font-black text-slate-900">
              <Users className="w-6 h-6 text-teal-700" />
              <span>Ayrılık Nedeni Değildir</span>
            </div>
            <p className="text-[18px] text-slate-600 mt-1.5 leading-snug">
              Farklı yorumlar çatışma yerine birbirini anlamaya vesile olabilir.
            </p>
          </div>

          <CueReveal visible={respectOpen}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-[21px] font-black text-teal-950">
                <Scale className="w-6 h-6 text-teal-700" />
                <span>Düşünce Özgürlüğü</span>
              </div>
              <p className="text-[18px] text-teal-900 mt-1.5 leading-snug">
                Karşılıklı saygı, insanların fikirlerini özgürce ifade etmesini destekler.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={peaceOpen}>
            <div className="rounded-2xl bg-emerald-900 text-white p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-[21px] font-black">
                <ShieldCheck className="w-6 h-6 text-emerald-300" />
                <span>Toplumsal Barış</span>
              </div>
              <p className="text-[18px] text-emerald-100 mt-1.5 leading-snug">
                Hoşgörü kültürü toplumda huzur içinde birlikte yaşamayı güçlendirir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
