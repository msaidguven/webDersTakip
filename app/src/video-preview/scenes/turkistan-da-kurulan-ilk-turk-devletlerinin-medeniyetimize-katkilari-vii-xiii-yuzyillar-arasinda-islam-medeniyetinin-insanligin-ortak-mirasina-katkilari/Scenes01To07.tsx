'use client';

import React from 'react';
import { BookOpen, Crown, Landmark, ScrollText, Shield, Sparkles, Sprout } from 'lucide-react';
import { EurasiaAtlasMap, geoToStage1280, VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, GeoArcRoute, GeoMarker, HIST_COLORS, MuseumPhotoCard, r2, useSceneSfx } from './shared';

/** SAHNE 01 — Medeniyetin İzinde (spatial-transformation) */
export function S01CivilizationOpening(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const govReached = hasReachedCue(props, 'yönetim kuralları', 0.14);
  const artP = easeOutCubic(cueProgress(props, 'sanat eserleri', 0.28, 0.48, 0.9));
  const sciP = easeOutCubic(cueProgress(props, 'bilimsel bilgiler', 0.46, 0.66, 0.9));
  const journeyP = easeInOutCubic(cueProgress(props, 'İslam Medeniyetine', 0.72, 0.95, 1.2));

  useSceneSfx(journeyP > 0.1, props.isPlaying, 'whoosh', 0.14);

  const camScale = lerp(1.04, 1.28, journeyP);
  const camOx = lerp(680, 560, journeyP);
  const camOy = lerp(375, 395, journeyP);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medeniyetin İzinde" thumbnail>
        <EurasiaAtlasMap cameraScale={1.15} cameraOriginX={640} cameraOriginY={370}>
          <GeoArcRoute from={[102.8, 47.2]} to={[44.36, 33.31]} t={1} color={HIST_COLORS.amber} strokeWidth={4} />
          <GeoMarker lon={102.8} lat={47.2} label="Türkistan" t={1} color={HIST_COLORS.teal} />
          <GeoMarker lon={44.36} lat={33.31} label="Bağdat" t={1} color={HIST_COLORS.amber} />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medeniyetin İzinde açılış sahnesi"
      eyebrow="6. Sınıf • Sosyal Bilgiler • Ortak Mirasımız"
      title={journeyP > 0.35 ? "Türkistan'dan İslam Medeniyetine" : 'Medeniyetin İzinde'}
      rightTag="Ortak Miras"
      caption="Yüzyıllar içinde oluşan bilgi, yönetim ve sanat birikimi ortak mirasımızdır."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-white relative">
          <EurasiaAtlasMap cameraScale={camScale} cameraOriginX={camOx} cameraOriginY={camOy}>
            <GeoArcRoute
              from={[102.8, 47.2]}
              to={[44.36, 33.31]}
              t={Math.max(0.25, journeyP)}
              color={HIST_COLORS.amber}
              strokeWidth={4.5}
              arcLift={-56}
            />
            <GeoMarker lon={102.8} lat={47.2} label="Türkistan" sublabel="İlk Türk Devletleri" t={1} color={HIST_COLORS.teal} dyLabel={-24} pulse />
            <GeoMarker lon={44.36} lat={33.31} label="Bağdat" sublabel="İslam Medeniyeti" t={Math.max(0.5, journeyP)} color={HIST_COLORS.amber} dyLabel={26} pulse={journeyP > 0.5} />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal show={govReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="flex items-center gap-2.5">
                <Crown className="w-5 h-5 text-teal-700 shrink-0" />
                <span className="text-[17px] font-extrabold text-slate-900">Yönetim Kuralları</span>
              </div>
              <p className="text-[14px] font-semibold text-slate-600 mt-1">Kurultay, töre ve adalet anlayışı</p>
            </div>
          </CueReveal>

          <CueReveal show={artP > 0.1}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="text-[17px] font-extrabold text-slate-900">Sanat Eserleri</span>
              </div>
              <p className="text-[14px] font-semibold text-slate-600 mt-1">Bezeklik freskleri, mimari ve hat</p>
            </div>
          </CueReveal>

          <CueReveal show={sciP > 0.1}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.sky }}>
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-sky-700 shrink-0" />
                <span className="text-[17px] font-extrabold text-slate-900">Bilimsel Bilgiler</span>
              </div>
              <p className="text-[14px] font-semibold text-slate-600 mt-1">El yazmaları, tıp ve çeviri mirası</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — Türkistan'ın Coğrafi Konumu (timeline-map) */
export function S02TurkistanGeography(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const labelP = easeOutCubic(cueProgress(props, 'Türkistan denir', 0.12, 0.3, 0.8));
  const kinganP = easeOutCubic(cueProgress(props, "Kingan Dağları'ndan", 0.35, 0.56, 0.9));
  const hazarP = easeOutCubic(cueProgress(props, "Hazar Denizi'ne", 0.56, 0.78, 0.9));
  const homelandP = easeOutCubic(cueProgress(props, 'ilk ana yurdu', 0.78, 0.96, 0.9));

  const [hazarX, hazarY] = geoToStage1280(51, 41.5);
  const [kinganX, kinganY] = geoToStage1280(121, 47);

  const camOx = lerp(kinganX - 120, (hazarX + kinganX) / 2, hazarP);
  const camScale = lerp(1.18, 1.32, homelandP);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Türkistan Coğrafyası" thumbnail>
        <EurasiaAtlasMap cameraScale={1.3} cameraOriginX={720} cameraOriginY={370}>
          <GeoArcRoute from={[121, 47]} to={[51, 41.5]} t={1} color={HIST_COLORS.teal} strokeWidth={4} />
          <GeoMarker lon={121} lat={47} label="Kingan Dağları" t={1} color={HIST_COLORS.amber} />
          <GeoMarker lon={51} lat={41.5} label="Hazar Denizi" t={1} color={HIST_COLORS.sky} />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkistan'ın Coğrafi Konumu"
      eyebrow="Bölüm 1 • Coğrafya"
      title="Türklerin İlk Ana Yurdu: Türkistan"
      rightTag="SB.6.3.1"
      caption="Doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan geniş coğrafya"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-white">
        <EurasiaAtlasMap cameraScale={camScale} cameraOriginX={camOx} cameraOriginY={365}>
          <ellipse
            cx={r2((hazarX + kinganX) / 2)}
            cy={r2((hazarY + kinganY) / 2 + 6)}
            rx={r2(345 * Math.max(0.45, labelP))}
            ry={r2(108 * Math.max(0.45, labelP))}
            fill={HIST_COLORS.teal}
            fillOpacity={r2(0.14 + 0.1 * homelandP)}
            stroke={HIST_COLORS.teal}
            strokeWidth="2.5"
            strokeDasharray="10 6"
          />
          <GeoArcRoute
            from={[121, 47]}
            to={[51, 41.5]}
            t={Math.max(0.2, Math.max(kinganP, hazarP))}
            color={HIST_COLORS.amber}
            strokeWidth={4}
            arcLift={-38}
          />
          <GeoMarker lon={121} lat={47} label="Kingan Dağları" sublabel="Doğu Sınırı" t={Math.max(0.35, kinganP)} color={HIST_COLORS.amber} dyLabel={-26} />
          <GeoMarker lon={51} lat={41.5} label="Hazar Denizi" sublabel="Batı Sınırı" t={Math.max(0.35, hazarP)} color={HIST_COLORS.sky} dyLabel={28} />
          <GeoMarker lon={86} lat={45} label="TÜRKİSTAN" sublabel="İlk Ana Yurt" t={Math.max(0.6, homelandP)} color={HIST_COLORS.teal} dyLabel={-22} pulse={homelandP > 0.3} />
        </EurasiaAtlasMap>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — Asya Hun Devleti (timeline-map) */
export function S03AsianHuns(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hunP = easeOutCubic(cueProgress(props, "Asya Hun Devleti'dir", 0.12, 0.35, 0.9));
  const teomanReached = hasReachedCue(props, 'Teoman tarafından', 0.35);
  const dateReached = hasReachedCue(props, '220 yılında', 0.55);
  const otukenP = easeOutBack(cueProgress(props, 'Ötüken merkezli', 0.65, 0.9, 0.9));

  const [otukenX, otukenY] = geoToStage1280(102.8, 47.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Asya Hun Devleti" thumbnail>
        <EurasiaAtlasMap cameraScale={1.38} cameraOriginX={otukenX} cameraOriginY={otukenY}>
          <GeoMarker lon={102.8} lat={47.2} label="Ötüken • MÖ 220" t={1} color={HIST_COLORS.amber} pulse />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Asya Hun Devleti kuruluşu"
      eyebrow="Bölüm 1 • İlk Türk Devleti"
      title="Asya Hun Devleti – MÖ 220 – Teoman"
      rightTag="İlk Siyasi Teşkilat"
      caption="Ötüken merkezli Asya Hun Devleti, bilinen ilk Türk devletidir."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="relative col-span-7 rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-white min-h-0">
          <EurasiaAtlasMap
            cameraScale={lerp(1.22, 1.48, otukenP)}
            cameraOriginX={lerp(820, otukenX, otukenP)}
            cameraOriginY={lerp(350, otukenY, otukenP)}
          >
            <ellipse
              cx={otukenX}
              cy={otukenY}
              rx={r2(180 * Math.max(0.5, hunP))}
              ry={r2(90 * Math.max(0.5, hunP))}
              fill={HIST_COLORS.amber}
              fillOpacity="0.18"
              stroke={HIST_COLORS.amber}
              strokeWidth="2.5"
            />
            <GeoMarker lon={102.8} lat={47.2} label="Ötüken" sublabel="Devlet Merkezi" t={Math.max(0.5, otukenP)} color={HIST_COLORS.teal} dyLabel={-24} pulse />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col gap-3.5 min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/otuken-vadi.jpg`}
            alt="Orhun Vadisi / Ötüken bozkır coğrafyası"
            title="Ötüken / Orhun Vadisi"
            subtitle="Asya Hun Devleti'nin tarihî merkezi"
            badge="Tarihî Coğrafya"
            imgHeight={195}
          />
          <div className="grid grid-cols-2 gap-3">
            <CueReveal show={teomanReached}>
              <div className="p-3.5 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
                <div className="text-[12px] font-extrabold uppercase text-teal-800">Kurucu Hükümdar</div>
                <div className="text-[20px] font-black text-slate-900 mt-0.5">Teoman</div>
              </div>
            </CueReveal>
            <CueReveal show={dateReached}>
              <div className="p-3.5 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber }}>
                <div className="text-[12px] font-extrabold uppercase text-amber-800">Kuruluş Tarihi</div>
                <div className="text-[20px] font-black text-slate-900 mt-0.5">MÖ 220</div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — Mete Han ve Türk Boylarının Birleşmesi (process-flow) */
export function S04MeteHan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const meteReached = hasReachedCue(props, 'en parlak dönemini', 0.12);
  const mergeP = easeInOutCubic(cueProgress(props, 'Türk boylarını bir araya getirerek', 0.25, 0.55, 1.0));
  const tributeP = easeOutCubic(cueProgress(props, "Çin'i vergiye bağlayarak", 0.55, 0.78, 0.9));
  const powerReached = hasReachedCue(props, 'ekonomik üstünlüğünü', 0.8);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Mete Han" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Mete Han: Siyasi Birlik
        </div>
      </VideoStageFrame>
    );
  }

  const tribes = [
    { name: 'Boy 1', sx: 140, sy: 105 },
    { name: 'Boy 2', sx: 380, sy: 90 },
    { name: 'Boy 3', sx: 135, sy: 295 },
    { name: 'Boy 4', sx: 385, sy: 300 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Mete Han ve Türk Boylarının Birleşmesi"
      eyebrow="Bölüm 1 • Mete Han"
      title="Mete Han: Siyasi Birlik ve Ekonomik Güç"
      rightTag="En Parlak Dönem"
      caption="Türk boyları tek çatı altında birleşti; Çin vergiye bağlandı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 rounded-2xl bg-white border border-slate-300 shadow-md p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-teal-800 mb-2 shrink-0">1. Türk Boylarının Tek Merkezde Birleşmesi</div>
          <svg viewBox="0 0 540 340" className="w-full flex-1 min-h-0">
            <circle cx="265" cy="175" r={r2(44 + 22 * mergeP)} fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
            <text x="265" y="171" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Asya Hun</text>
            <text x="265" y="192" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="800">Mete Han</text>
            {tribes.map((tr) => {
              const cx = lerp(tr.sx, 265 + (tr.sx < 265 ? -86 : 86), mergeP);
              const cy = lerp(tr.sy - 18, 175 + (tr.sy < 195 ? -56 : 56), mergeP);
              return (
                <g key={tr.name}>
                  <line x1={r2(cx)} y1={r2(cy)} x2="265" y2="175" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="6 4" opacity={r2(0.35 + 0.65 * mergeP)} />
                  <rect x={r2(cx - 46)} y={r2(cy - 20)} width="92" height="40" rx="12" fill="#FFFFFF" stroke={meteReached ? '#0F766E' : '#94A3B8'} strokeWidth="2.5" />
                  <text x={r2(cx)} y={r2(cy + 6)} textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">{tr.name}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="col-span-5 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div>
            <div className="text-[15px] font-extrabold text-amber-800">2. Ekonomik Üstünlük</div>
            <h3 className="text-[24px] font-black text-slate-900 mt-1">Çin Vergiye Bağlandı</h3>
            <p className="text-[16px] font-medium text-slate-700 mt-2 leading-relaxed">
              Güçlü siyasi birlik sayesinde Hun Devleti sınır güvenliğini sağladı ve ticaret yollarından gelir elde etti.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300">
            <div className="flex items-center justify-between text-[16px] font-extrabold text-slate-900">
              <span>Çin</span>
              <span className="text-amber-700">━━ Vergi Akışı ━━▶</span>
              <span>Hunlar</span>
            </div>
            <div className="mt-3 h-3 w-full rounded-full bg-amber-200 overflow-hidden">
              <div className="h-full bg-amber-600 rounded-full" style={{ width: `${r2(Math.max(25, tributeP * 100))}%` }} />
            </div>
          </div>
          <CueReveal show={powerReached}>
            <div className="p-3.5 rounded-xl border-2 text-[15px] font-extrabold flex items-center gap-2" style={{ borderColor: '#047857', backgroundColor: '#ECFDF5', color: '#065F46' }}>
              <Shield className="w-5 h-5 shrink-0" />
              <span>Sonuç: Siyasi birlik + ekonomik güç</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — Göktürkler ve Türk Adı (before-after) */
export function S05Gokturks(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const turkNameReached = hasReachedCue(props, 'Türk adını resmî devlet adı', 0.14);
  const gokturkP = easeOutCubic(cueProgress(props, 'Göktürklerdir', 0.25, 0.48, 0.9));
  const buminReached = hasReachedCue(props, 'Bumin Kağan tarafından', 0.5);
  const silkP = easeInOutCubic(cueProgress(props, 'İpek Yolu üzerinde', 0.68, 0.94, 1.0));

  const [otukenX, otukenY] = geoToStage1280(100, 46.5);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Göktürkler" thumbnail>
        <EurasiaAtlasMap cameraScale={1.26} cameraOriginX={740} cameraOriginY={375}>
          <GeoArcRoute from={[108, 34]} to={[38, 37]} t={1} color={HIST_COLORS.amber} strokeWidth={4} />
          <GeoMarker lon={100} lat={46.5} label="Göktürkler" t={1} color={HIST_COLORS.teal} />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Göktürkler ve Türk Adı"
      eyebrow="Bölüm 1 • Göktürk Devleti"
      title="Türk Adını Kullanan İlk Devlet: Göktürkler"
      rightTag="Bumin & Mukan Kağan"
      caption="Bumin Kağan kurdu; Mukan Kağan döneminde İpek Yolu hâkimiyeti güçlendi."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="relative col-span-8 rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-white min-h-0">
          <EurasiaAtlasMap cameraScale={lerp(1.18, 1.3, gokturkP)} cameraOriginX={740} cameraOriginY={385}>
            <ellipse
              cx={r2(otukenX - 65)}
              cy={r2(otukenY + 8)}
              rx={r2(240 * Math.max(0.5, gokturkP))}
              ry={r2(95 * Math.max(0.5, gokturkP))}
              fill={HIST_COLORS.teal}
              fillOpacity="0.16"
              stroke={HIST_COLORS.teal}
              strokeWidth="2.5"
            />
            <GeoArcRoute
              from={[108.9, 34.3]}
              to={[51.4, 35.7]}
              t={Math.max(0.2, silkP)}
              color={HIST_COLORS.amber}
              strokeWidth={4.5}
              arcLift={-26}
            />
            <GeoMarker lon={100} lat={46.5} label="Göktürk Devleti" sublabel="Türk Adı Resmî" t={1} color={HIST_COLORS.teal} dyLabel={-24} pulse />
            <GeoMarker lon={76} lat={42} label="İpek Yolu" t={Math.max(0.35, silkP)} color={HIST_COLORS.amber} dyLabel={26} />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4">
          <CueReveal show={turkNameReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="text-[12px] font-extrabold uppercase text-teal-800">İlk Kez Resmî Ad</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">“Türk” Adı</div>
              <p className="text-[14px] font-semibold text-slate-600 mt-1">Tarihte Türk adını devlet adı olarak kullanan ilk devlettir.</p>
            </div>
          </CueReveal>
          <CueReveal show={buminReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.sky }}>
              <div className="text-[12px] font-extrabold uppercase text-sky-800">Kurucu</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Bumin Kağan</div>
            </div>
          </CueReveal>
          <CueReveal show={silkP > 0.15}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="text-[12px] font-extrabold uppercase text-amber-800">Ekonomik Güç</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Mukan Kağan & İpek Yolu</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 06 — Orhun Kitabeleri (macro-focus) */
export function S06OrhunInscriptions(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gokturk2Reached = hasReachedCue(props, 'İkinci Göktürk Devleti döneminde', 0.12);
  const zoomP = easeInOutCubic(cueProgress(props, 'Orhun Kitabeleri', 0.2, 0.45, 0.9));
  const quoteReached = hasReachedCue(props, 'aç milleti doyurdum', 0.54);
  const scanP = easeInOutCubic(cueProgress(props, 'sosyal devlet anlayışını', 0.58, 0.78, 0.9));
  const sourceReached = hasReachedCue(props, 'tarihî kaynaklardır', 0.82);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Orhun Kitabeleri" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/orhun-kultigin.jpg`} alt="Orhun Kitabeleri" title="Orhun Kitabeleri" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Orhun Kitabeleri"
      eyebrow="Bölüm 1 • İlk Yazılı Belgeler"
      title="Orhun Kitabeleri – İlk Yazılı Türk Belgeleri"
      rightTag="II. Göktürk Dönemi"
      caption="Taş yazıtlar, devlet yönetimi ve toplum hakkında doğrudan tarihî bilgi verir."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-4 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/orhun-kultigin.jpg`}
            alt="Kül Tigin / Orhun Kitabeleri"
            title="Kül Tigin Yazıtı"
            subtitle="Orhun • Gerçek tarihî anıt"
            badge="İlk Yazılı Belge"
            zoom={lerp(1.0, 1.14, zoomP)}
            panY={lerp(0, -10, scanP)}
            imgHeight={345}
          />
        </div>

        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal show={gokturk2Reached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="flex items-center gap-2 text-teal-800 text-[13px] font-extrabold uppercase">
                <Landmark className="w-4 h-4" />
                <span>II. Göktürk (Kutluk) Devleti</span>
              </div>
              <p className="text-[18px] font-bold text-slate-900 mt-1">
                Türk tarihinin ve edebiyatının bilinen ilk yazılı belgeleridir.
              </p>
            </div>
          </CueReveal>

          <CueReveal show={quoteReached}>
            <div className="p-5 rounded-2xl bg-[#FDFBF7] border-2 border-amber-300 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase text-amber-800">Yazıttan Gerçek İçerik</div>
              <p className="text-[19px] font-extrabold text-slate-900 mt-1.5 leading-snug">
                “Türk milleti için gece uyumadım, gündüz oturmadım. Aç milleti doyurdum, çıplağı giydirdim.”
              </p>
            </div>
          </CueReveal>

          <CueReveal show={sourceReached}>
            <div className="p-5 rounded-2xl border-2 flex items-center gap-3.5 shadow-sm" style={{ borderColor: '#047857', backgroundColor: '#ECFDF5' }}>
              <ScrollText className="w-6 h-6 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">Birinci Elden Tarihî Kaynak</div>
                <div className="text-[15px] font-semibold text-slate-700">Devlet, toplum ve yönetim bilgisi sunar.</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — Uygurlar ve Yerleşik Hayat (before-after) */
export function S07UyghursSettlement(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const founderReached = hasReachedCue(props, 'Kutluk Bilge Kül Kağan', 0.14);
  const maniReached = hasReachedCue(props, 'Manihaizm dini benimsenmiştir', 0.35);
  const settleP = easeInOutCubic(cueProgress(props, 'yerleşik hayata geçmiş', 0.52, 0.78, 1.0));
  const cityP = easeOutCubic(cueProgress(props, 'şehirler kurmuştur', 0.78, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Uygurlar ve Yerleşik Hayat" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/karabalgasun-uygur.jpg`} alt="Uygur şehir kalıntıları" title="Uygur Yerleşik Hayatı" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Uygurlar ve Yerleşik Hayat"
      eyebrow="Bölüm 1 • Uygur Devleti"
      title="Uygurlar: Yerleşik Hayata Geçen İlk Türk Devleti"
      rightTag="Bögü Kağan & Manihaizm"
      caption="Manihaizm inancının etkisiyle tarım, mimari ve kalıcı şehirler gelişti."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal show={founderReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="text-[12px] font-extrabold uppercase text-teal-800">Kuruluş</div>
              <div className="text-[19px] font-black text-slate-900 mt-0.5">Kutluk Bilge Kül Kağan</div>
            </div>
          </CueReveal>

          <CueReveal show={maniReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="text-[12px] font-extrabold uppercase text-amber-800">Dönüm Noktası</div>
              <div className="text-[19px] font-black text-slate-900 mt-0.5">Bögü Kağan → Manihaizm</div>
              <p className="text-[14px] font-semibold text-slate-600 mt-1">Hayvansal gıdaların yasaklanması tarımı teşvik etti.</p>
            </div>
          </CueReveal>

          <CueReveal show={settleP > 0.15}>
            <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-900 text-[16px] font-black">
                <Sprout className="w-5 h-5" />
                <span>Konargöçerlik → Tarım ve Şehir</span>
              </div>
            </div>
          </CueReveal>
        </div>

        <div className="col-span-7 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/karabalgasun-uygur.jpg`}
            alt="Turfan / Uygur dönemi tarihî şehir kalıntıları"
            title="Uygur Şehir ve Mimari Kalıntıları"
            subtitle="Kalıcı yapılar, tarım kanalları ve surlu şehirler"
            badge="Yerleşik Yaşam"
            zoom={lerp(1.0, 1.12, cityP)}
            imgHeight={290}
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}
