'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import { Landmark, MapPin, ScrollText, Shield, Sparkles, Users } from 'lucide-react';
import { EurasiaAtlasMap, geoToStage1280, VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { GeoArcRoute, GeoMarker, r2, TOM_COLORS, useSceneSfx } from './shared';

/** SAHNE 1 — TÜRKİSTAN: İLK TÜRK DEVLETLERİNİN COĞRAFYASI (Cold Open + Lower-Third + spatial-transformation) */
export function TomScene01TurkistanCografyasi(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Türkistan bölgesiydi', fallbackProgress: 0.34 },
    { phrase: 'Kingan Dağları', fallbackProgress: 0.56 },
    { phrase: 'Hazar Denizi', fallbackProgress: 0.72 },
    { phrase: 'Ötüken', fallbackProgress: 0.85 },
  ]);

  const hookLinkT = easeInOutCubic(segment(progress, 0.08, 0.32));
  // Monotonic cueProgress (never resets on stage changes) so the map stays continuous without flickering or jumping back
  const mapModeT = easeInOutCubic(cueProgress(props, 'Türkistan bölgesiydi', 0.32, 0.46, 0.8));
  const detailZoomT = easeInOutCubic(cueProgress(props, 'Kingan Dağları', 0.52, 0.72, 0.8));
  const regionT = easeOutCubic(cueProgress(props, 'Türkistan bölgesiydi', 0.32, 0.5, 0.9));
  const kinganT = easeOutCubic(cueProgress(props, 'Kingan Dağları', 0.52, 0.68, 0.8));
  const hazarT = easeOutCubic(cueProgress(props, 'Hazar Denizi', 0.68, 0.82, 0.8));
  const otukenT = easeOutBack(cueProgress(props, 'Ötüken', 0.82, 0.95, 0.8));

  // Lower-third title band appears briefly (~1.8s) right as transition to map begins
  const showLowerThird = stage === 1 && stageProgress >= 0.05 && stageProgress <= 0.75;
  const ltAlpha = showLowerThird
    ? Math.min(1, (stageProgress - 0.05) / 0.14) * (stageProgress > 0.55 ? clamp01((0.75 - stageProgress) / 0.2) : 1)
    : 0;

  useSceneSfx(stage >= 1, props.isPlaying, 'whoosh', 0.2);

  const [hazarX, hazarY] = geoToStage1280(51, 41);
  const [kinganX, kinganY] = geoToStage1280(121, 47);

  const camScale = lerp(1.02, 1.32, clamp01(mapModeT * 0.65 + detailZoomT * 0.35));
  const camOx = lerp(590, (hazarX + kinganX) / 2, mapModeT);
  const camOy = lerp(370, (hazarY + kinganY) / 2 + 12, mapModeT);
  const hookFade = clamp01(1 - mapModeT * 1.4);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Türkistan coğrafyası" thumbnail>
        <EurasiaAtlasMap cameraScale={1.35} cameraOriginX={680} cameraOriginY={390}>
          <ellipse cx={(hazarX + kinganX) / 2} cy={(hazarY + kinganY) / 2} rx="310" ry="110" fill={TOM_COLORS.teal} fillOpacity="0.16" stroke={TOM_COLORS.teal} strokeWidth="2.5" strokeDasharray="8 6" />
          <GeoMarker lon={102.8} lat={47.2} label="Ötüken" t={1} color={TOM_COLORS.warning} pulse />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Açılış merak kancası ve Türkistan coğrafyası"
      eyebrow="6. Sınıf • Sosyal Bilgiler"
      title={stage === 0 ? 'Türkistan’dan İslam Medeniyetine: Ortak Miras' : 'Türkistan: İlk Türk Devletlerinin Coğrafyası'}
      rightTag={stage === 0 ? 'SB.6.3.1 & SB.6.3.2' : 'SB.6.3.1'}
      caption={stage >= 2 ? 'Doğuda Kingan Dağları’ndan batıda Hazar Denizi’ne uzanan geniş coğrafya' : undefined}
    >
      {/* Continuous EurasiaAtlasMap — never unmounts or fades to 0 across cue stages */}
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl overflow-hidden border border-slate-300/90 shadow-lg bg-white">
        <EurasiaAtlasMap cameraScale={camScale} cameraOriginX={camOx} cameraOriginY={camOy}>
          {/* Cold Open (Stage 0) overlay: Law (Turkistan) -> Science Center (Baghdad) */}
          {hookFade > 0.02 && (
            <g opacity={r2(hookFade)}>
              <GeoArcRoute
                from={[102.8, 47.2]}
                to={[44.36, 33.31]}
                t={Math.max(0.25, hookLinkT)}
                color={TOM_COLORS.warning}
                strokeWidth={5}
                arcLift={-52}
              />
              <GeoMarker lon={102.8} lat={47.2} label="Türkistan • Hukuk Düzeni" t={1} color={TOM_COLORS.teal} dyLabel={-22} pulse />
              <GeoMarker lon={44.36} lat={33.31} label="Bilim Merkezi" t={1} color={TOM_COLORS.warning} dyLabel={28} pulse />
            </g>
          )}

          {/* Highlighted Turkistan oval */}
          {regionT > 0.02 && (
            <ellipse
              cx={r2((hazarX + kinganX) / 2)}
              cy={r2((hazarY + kinganY) / 2 + 10)}
              rx={r2(355 * regionT)}
              ry={r2(112 * regionT)}
              fill={TOM_COLORS.teal}
              fillOpacity="0.16"
              stroke={TOM_COLORS.teal}
              strokeWidth="2.5"
              strokeDasharray="9 6"
            />
          )}

          {/* East-West span arc */}
          <GeoArcRoute
            from={[51, 41]}
            to={[121, 47]}
            t={Math.max(kinganT, hazarT)}
            color={TOM_COLORS.navy}
            strokeWidth={3}
            arcLift={-34}
            dashed
          />

          <GeoMarker lon={121} lat={47} label="Kingan Dağları" t={kinganT} color={TOM_COLORS.navy} dyLabel={-22} />
          <GeoMarker lon={51} lat={41} label="Hazar Denizi" t={hazarT} color={TOM_COLORS.info} dyLabel={-22} />
          <GeoMarker lon={102.8} lat={47.2} label="Ötüken" t={otukenT} color={TOM_COLORS.warning} dyLabel={-24} pulse />
        </EurasiaAtlasMap>

        {/* Single bold curiosity question badge at top-center of map during Cold Open */}
        {hookFade > 0.02 && (
          <div
            className="absolute top-5 left-1/2 -translate-x-1/2 px-7 py-2.5 rounded-full bg-white/95 border-2 border-teal-700/70 text-slate-900 shadow-md text-[19px] font-black whitespace-nowrap"
            style={{ opacity: r2(hookFade) }}
          >
            Hukuk ve bilgi toplumlar arasında yeniden gelişebilir mi?
          </div>
        )}

        {/* Compact regional badge */}
        {regionT > 0.25 && (
          <div
            className="absolute top-4 left-4 px-4 py-2 rounded-xl bg-white/95 border border-teal-200 shadow-sm flex items-center gap-2"
            style={{ opacity: r2(regionT) }}
          >
            <MapPin className="w-4 h-4 text-teal-700" />
            <span className="text-[16px] font-black text-slate-900">Türkistan</span>
          </div>
        )}
      </div>

      {/* Brief animated lower-third title band (1.5-2s) */}
      {ltAlpha > 0.02 && (
        <div
          className="absolute left-[72px] bottom-[144px] z-30 px-6 py-3 rounded-xl bg-slate-900/95 text-white border-l-4 border-teal-400 shadow-xl"
          style={{
            opacity: r2(ltAlpha),
            transform: `translate3d(${((1 - ltAlpha) * -28).toFixed(1)}px, 0, 0)`,
          }}
        >
          <div className="text-[22px] font-black tracking-wide">ORTAK MİRASIMIZ</div>
          <div className="text-[13px] font-bold text-teal-300 tracking-widest mt-0.5">
            6. SINIF • SOSYAL BİLGİLER
          </div>
        </div>
      )}
    </VideoStageFrame>
  );
}

/** SAHNE 2 — ASYA HUN DEVLETİ VE METE HAN (timeline-map) */
export function TomScene02AsyaHunMeteHan(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const t220 = easeOutCubic(cueProgress(props, 'MÖ 220 yılında', 0.08, 0.28, 0.8));
  const teomanT = easeOutBack(cueProgress(props, 'Teoman tarafından kuruldu', 0.24, 0.45, 0.8));
  const meteT = easeInOutCubic(cueProgress(props, 'Türk boyları birleştirildi', 0.48, 0.72, 1.0));
  const chinaT = easeInOutCubic(cueProgress(props, 'ekonomik üstünlük', 0.74, 0.94, 0.9));

  const [hunX, hunY] = geoToStage1280(99, 46);
  const [chinaX, chinaY] = geoToStage1280(113, 35);

  const tribeOffsets = [
    [-70, -35],
    [65, -40],
    [-85, 32],
    [72, 30],
    [0, -56],
  ];

  useSceneSfx(meteT > 0.35, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Asya Hun Devleti" thumbnail>
        <EurasiaAtlasMap cameraScale={1.55} cameraOriginX={hunX + 40} cameraOriginY={hunY + 20}>
          <GeoMarker lon={99} lat={46} label="Asya Hun" t={1} color={TOM_COLORS.teal} pulse />
          <GeoArcRoute from={[99, 46]} to={[113, 35]} t={1} color={TOM_COLORS.warning} />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Asya Hun Devleti ve Mete Han zaman haritası"
      eyebrow="İlk Türk Devletleri"
      title="Asya Hun Devleti ve Mete Han"
      rightTag="SB.6.3.1"
      caption={chinaT > 0.3 ? 'Boyların birleşmesi Çin karşısında siyasi ve ekonomik güç oluşturdu' : undefined}
    >
      {/* Top Timeline Strip */}
      <div className="absolute left-[56px] right-[56px] top-[128px] h-[74px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm px-8 flex items-center justify-between">
        <div className="relative flex-1 h-2 bg-slate-200 rounded-full mr-6">
          <div
            className="h-full bg-teal-600 rounded-full"
            style={{ width: `${Math.round(lerp(12, 92, Math.max(t220 * 0.4, meteT * 0.85, chinaT)))}%` }}
          />
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div
            className="px-4 py-1.5 rounded-xl border text-[16px] font-black"
            style={{
              backgroundColor: teomanT > 0.3 ? TOM_COLORS.tealSoft : '#F8FAFC',
              borderColor: teomanT > 0.3 ? TOM_COLORS.teal : '#CBD5E1',
              color: TOM_COLORS.text,
            }}
          >
            MÖ 220 • Teoman
          </div>
          <div
            className="px-4 py-1.5 rounded-xl border text-[16px] font-black"
            style={{
              backgroundColor: meteT > 0.3 ? TOM_COLORS.warningSoft : '#F8FAFC',
              borderColor: meteT > 0.3 ? TOM_COLORS.warning : '#CBD5E1',
              color: TOM_COLORS.text,
            }}
          >
            Mete Han • Boy Birliği
          </div>
        </div>
      </div>

      {/* Main Map Area */}
      <div className="absolute left-[56px] right-[56px] top-[214px] bottom-[144px] rounded-2xl overflow-hidden border border-slate-300/90 shadow-md bg-white">
        <EurasiaAtlasMap cameraScale={1.55} cameraOriginX={hunX + 45} cameraOriginY={hunY + 25}>
          {/* Tribe Nodes converging to Hun center under Mete Han */}
          {tribeOffsets.map(([ox, oy], idx) => {
            const curX = lerp(hunX + ox, hunX, meteT);
            const curY = lerp(hunY + oy, hunY, meteT);
            return (
              <g key={idx} opacity={r2(Math.max(0.25, t220))}>
                <line
                  x1={r2(hunX + ox)}
                  y1={r2(hunY + oy)}
                  x2={r2(hunX)}
                  y2={r2(hunY)}
                  stroke={TOM_COLORS.teal}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity={r2(meteT * 0.8)}
                />
                <circle cx={r2(curX)} cy={r2(curY)} r="6" fill={TOM_COLORS.warning} stroke="#FFFFFF" strokeWidth="2" />
              </g>
            );
          })}

          {/* Economic & Political Influence Lines toward China (not conquest) */}
          <GeoArcRoute from={[99, 46]} to={[113, 35]} t={chinaT} color={TOM_COLORS.warning} strokeWidth={4} arcLift={-28} />
          <GeoArcRoute from={[103, 44]} to={[115, 38]} t={chinaT} color={TOM_COLORS.info} strokeWidth={2.5} arcLift={-18} dashed />

          <GeoMarker lon={99} lat={46} label="Asya Hun Merkezi" t={teomanT} color={TOM_COLORS.teal} dyLabel={-22} pulse />
          {chinaT > 0.1 && (
            <g transform={`translate(${r2(chinaX)}, ${r2(chinaY)})`} opacity={r2(chinaT)}>
              <rect x="-86" y="-18" width="172" height="36" rx="10" fill="#FFFBEB" stroke={TOM_COLORS.warning} strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fill={TOM_COLORS.text} fontSize="14" fontWeight="800">
                Çin • Ticari & Siyasi Etki
              </text>
            </g>
          )}
        </EurasiaAtlasMap>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 3 — GÖKTÜRKLER VE ORHUN KİTABELERİ (macro-focus) */
export function TomScene03GokturklerOrhun(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const turkT = easeOutBack(cueProgress(props, 'Türk adını resmî devlet adı olarak', 0.08, 0.28, 0.8));
  const buminT = easeOutCubic(cueProgress(props, 'Bumin Kağan', 0.28, 0.45, 0.8));
  const silkT = easeInOutCubic(cueProgress(props, 'İpek Yolu', 0.46, 0.68, 0.9));
  const orhunT = easeInOutCubic(cueProgress(props, 'Orhun Kitabeleri', 0.7, 0.94, 1.0));

  useSceneSfx(orhunT > 0.3, props.isPlaying, 'whoosh', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Göktürkler ve Orhun Kitabeleri" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-[64px] font-black text-teal-800 tracking-wider">GÖKTÜRKLER</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Göktürkler ve Orhun Kitabeleri makro inceleme"
      eyebrow="İlk Türk Devletleri"
      title="Göktürkler ve Orhun Kitabeleri"
      rightTag="SB.6.3.1"
      caption={orhunT > 0.3 ? 'Orhun Kitabeleri Türk tarihinin en önemli ilk yazılı belgelerindendir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 min-h-0 overflow-hidden">
        {/* Left: Map + Silk Road */}
        <div
          className="col-span-7 rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-md relative"
          style={{
            transform: `scale(${lerp(1, 0.97, orhunT).toFixed(3)})`,
            opacity: r2(lerp(1, 0.88, orhunT)),
          }}
        >
          <EurasiaAtlasMap cameraScale={1.45} cameraOriginX={740} cameraOriginY={390}>
            {/* Silk Road Route */}
            <GeoArcRoute from={[108, 34]} to={[68, 41]} t={silkT} color={TOM_COLORS.warning} strokeWidth={4.5} arcLift={-22} />
            <GeoArcRoute from={[68, 41]} to={[44, 38]} t={silkT} color={TOM_COLORS.warning} strokeWidth={4} arcLift={-18} />
            <GeoMarker lon={102.8} lat={47.2} label="Bumin Kağan • Ötüken" t={buminT} color={TOM_COLORS.teal} dyLabel={-22} pulse />
            <GeoMarker lon={82} lat={41} label="Mukan Kağan • İpek Yolu" t={silkT} color={TOM_COLORS.warning} dyLabel={28} />
          </EurasiaAtlasMap>

          {/* Resmî Devlet Adı Vurgusu */}
          <div
            className="absolute top-4 left-4 px-5 py-2.5 rounded-xl bg-slate-900/95 text-white shadow-lg"
            style={{ opacity: r2(turkT), transform: `scale(${lerp(0.9, 1, turkT).toFixed(3)})` }}
          >
            <div className="text-[11px] font-bold uppercase tracking-widest text-teal-300">İlk Resmî Devlet Adı</div>
            <div className="text-[28px] font-black tracking-wider">TÜRK</div>
          </div>
        </div>

        {/* Right: Orhun Yazıtı Macro Focus Panel */}
        <div
          className="col-span-5 rounded-2xl border bg-white p-5 flex flex-col justify-between overflow-hidden"
          style={{
            borderColor: orhunT > 0.35 ? TOM_COLORS.teal : '#CBD5E1',
            boxShadow:
              orhunT > 0.35
                ? '0 12px 28px -8px rgba(15, 118, 110, 0.18)'
                : '0 4px 12px -2px rgba(15, 23, 42, 0.08)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-teal-700" />
              <span className="text-[16px] font-black text-slate-900">II. Göktürk • Kutluk (İlteriş)</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[12px] font-bold">Yazılı Miras</span>
          </div>

          {/* Written Inscription / Document Surface + Real Monument Photo */}
          <div className="mt-3 flex-1 rounded-xl bg-[#FAF6EE] border border-[#D8CBB4] p-4 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E2D6C1] pb-2">
              <div className="flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-amber-800" />
                <span className="text-[13px] font-extrabold text-stone-800 uppercase tracking-[0.14em]">
                  Orhun Kitabeleri
                </span>
              </div>
              <span className="text-[12px] font-bold text-amber-900/80">732–735</span>
            </div>

            <div className="my-2 flex-1 grid grid-cols-12 gap-3 items-stretch min-h-0 overflow-hidden">
              <div className="col-span-5 rounded-lg overflow-hidden border border-[#D8CBB4] bg-[#FAF6EE] flex items-center justify-center relative">
                <img
                  src={videoAssetUrl('turkistan-ortak-miras/orhun-kultigin.jpg')}
                  alt="Kül Tigin Anıtı, Orhun Kitabeleri"
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <div className="col-span-7 flex flex-col justify-center gap-3">
                {[
                  '“Üstte mavi gök, altta yağız yer kılındıkta...”',
                  '“Türk milleti için gece uyumadım, gündüz oturmadım.”',
                ].map((quote, row) => {
                  const lineT = clamp01((orhunT - row * 0.2) / 0.4);
                  return (
                    <div
                      key={row}
                      className="pl-3 pr-2 py-2 rounded-r-lg border-l-2 transition-colors"
                      style={{
                        opacity: r2(0.78 + lineT * 0.22),
                        borderColor: lineT > 0.2 ? '#B45309' : '#D6C7B2',
                        backgroundColor: lineT > 0.2 ? 'rgba(254, 243, 199, 0.55)' : 'rgba(255, 255, 255, 0.55)',
                      }}
                    >
                      <p className="text-[14px] leading-snug font-serif italic font-semibold text-stone-800">
                        {quote}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="pt-2 border-t border-[#E2D6C1] text-[13px] font-bold text-teal-900 leading-snug"
              style={{ opacity: r2(0.78 + clamp01((orhunT - 0.35) / 0.45) * 0.22) }}
            >
              Devlet, millet ve töre anlayışını anlatan ilk yazılı belgeler
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 4 — UYGURLAR: YERLEŞİK YAŞAM VE KÜLTÜR (before-after) */
export function TomScene04UygurlarYerlesik(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const boguT = easeOutCubic(cueProgress(props, 'Bögü Kağan döneminde', 0.1, 0.28, 0.8));
  const maniT = easeOutCubic(cueProgress(props, 'Manihaizm dinini', 0.26, 0.45, 0.8));
  const settledT = easeInOutCubic(cueProgress(props, 'yerleşik yaşam', 0.48, 0.75, 1.0));
  const artT = easeOutBack(cueProgress(props, 'Minyatür sanatı', 0.74, 0.94, 0.8));

  useSceneSfx(settledT > 0.3, props.isPlaying, 'whoosh', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Uygurlar yerleşik yaşam" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[42px] font-black text-teal-800">
          Uygurlar: Yerleşik Yaşam
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Uygurların konargöçer yaşamdan yerleşik düzene geçişi"
      eyebrow="İlk Türk Devletleri"
      title="Uygurlar: Yerleşik Yaşam ve Kültür"
      rightTag="SB.6.3.1"
      caption={artT > 0.2 ? 'Yerleşik yaşam kalıcı şehirleri, tarımı ve minyatür sanatını geliştirdi' : undefined}
    >
      {/* Top Timeline Badges */}
      <div className="absolute left-[56px] right-[56px] top-[128px] flex items-center gap-3">
        <div className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-[14px] font-extrabold text-slate-800 shadow-sm">
          Kurucu: Kutluk Bilge Kül Kağan
        </div>
        <div
          className="px-4 py-1.5 rounded-xl border text-[14px] font-extrabold text-teal-950 shadow-sm"
          style={{
            opacity: r2(Math.max(0.75, boguT)),
            backgroundColor: boguT > 0.3 ? '#CCFBF1' : '#FFFFFF',
            borderColor: boguT > 0.3 ? TOM_COLORS.teal : '#CBD5E1',
          }}
        >
          Bögü Kağan
        </div>
        <div
          className="px-4 py-1.5 rounded-xl border text-[14px] font-extrabold text-amber-950 shadow-sm"
          style={{
            opacity: r2(Math.max(0.75, maniT)),
            backgroundColor: maniT > 0.3 ? '#FFFBEB' : '#FFFFFF',
            borderColor: maniT > 0.3 ? TOM_COLORS.warning : '#CBD5E1',
          }}
        >
          Manihaizm & Beslenme Değişimi
        </div>
      </div>

      {/* Before -> After Transformation Stage */}
      <div className="absolute left-[56px] right-[56px] top-[184px] bottom-[144px] rounded-2xl border border-slate-300 bg-white shadow-md overflow-hidden">
        {/* BEFORE: Steppe / Nomadic Life (using existing public/video-assets/turkistan-steppe.jpg) */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={videoAssetUrl('turkistan-steppe.jpg')}
            alt="Bozkır coğrafyası"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.88)' }}
          />
          <div className="absolute top-4 left-4 px-4 py-2 rounded-xl bg-slate-900/85 text-white text-[15px] font-bold">
            Önce: Konargöçer Bozkır Düzeni
          </div>
        </div>

        {/* AFTER: Geometric Settled City Plan & Miniature Art revealed via clip-path */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-50 to-teal-50/60 p-6 flex gap-6"
          style={{
            clipPath: `inset(0 0 0 ${Math.round((1 - settledT) * 100)}%)`,
          }}
        >
          {/* Left: Geometric Urban Plan Grid (zero clipart) */}
          <div className="flex-1 rounded-xl bg-white border border-teal-200 p-5 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-black text-teal-900">Sonra: Kalıcı Şehir Planı</span>
              <span className="text-[13px] font-bold text-teal-700">Evler • Tapınaklar • Tarım</span>
            </div>
            <div className="grid grid-cols-4 gap-3 my-3 flex-1">
              {['Saray & Merkez', 'Kalıcı Konutlar', 'Tapınak Alanı', 'Sulama & Tarım', 'Atölyeler', 'Pazar Meydanı', 'Kütüphane', 'Surlar'].map((item, i) => (
                <div
                  key={item}
                  className="rounded-lg border border-teal-200/80 bg-teal-50/50 flex items-center justify-center p-2 text-center text-[13px] font-bold text-slate-800"
                  style={{ opacity: r2(clamp01((settledT - i * 0.05) / 0.4)) }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Bezeklik Miniature & Art Panel */}
          <div className="w-[360px] rounded-xl bg-amber-50/90 border border-amber-300 p-4 flex flex-col justify-between shadow-sm gap-2.5 min-h-0 overflow-hidden">
            <div className="flex items-center gap-2 text-amber-950 shrink-0">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span className="text-[16px] font-black">Uygur Minyatür Sanatı</span>
            </div>
            <div className="h-[155px] shrink-0 rounded-lg overflow-hidden border border-amber-200 bg-[#FAF6EE] flex items-center justify-center">
              <img
                src={videoAssetUrl('turkistan-ortak-miras/bezeklik-uygur.jpg')}
                alt="Bezeklik Uygur duvar resmi ve minyatür sanatı"
                className="w-full h-full object-contain p-1"
              />
            </div>
            <div className="rounded-lg bg-white border border-amber-200 px-3.5 py-2.5 flex flex-col gap-1 shrink-0">
              <div className="text-[13.5px] font-extrabold text-slate-900">Bezeklik Duvar Resimleri & Minyatür</div>
              <div className="text-[12px] text-slate-700 leading-snug">
                Kalıcı şehir yaşamı kitap, duvar süsleme ve minyatür sanatını geliştirdi.
              </div>
            </div>
            <div className="text-[11.5px] font-bold text-amber-900 shrink-0">Dinî, siyasi ve ekonomik etkenler birlikte rol oynadı</div>
          </div>
        </div>

        {/* Vertical Wipe Divider Line */}
        {settledT > 0.02 && settledT < 0.98 && (
          <div
            className="absolute top-0 bottom-0 w-1 bg-teal-600 shadow-lg"
            style={{ left: `${Math.round((1 - settledT) * 100)}%` }}
          />
        )}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 5 — KUT, KURULTAY VE TÖRE (process-flow) */
export function TomScene05KutKurultayTore(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const kutT = easeOutCubic(cueProgress(props, 'kut anlayışı', 0.1, 0.32, 0.9));
  const kurultayT = easeOutCubic(cueProgress(props, 'kurultay veya toy', 0.34, 0.56, 0.9));
  const hatunT = easeOutBack(cueProgress(props, 'hatun', 0.52, 0.72, 0.8));
  const toreT = easeInOutCubic(cueProgress(props, 'yetkilerini de sınırlandırırdı', 0.72, 0.94, 1.0));

  useSceneSfx(toreT > 0.3, props.isPlaying, 'impact', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kut, Kurultay ve Töre" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[44px] font-black text-slate-900">
          Kut • Kurultay • Töre
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kut, Kurultay ve Töre yönetim ilişkisi"
      eyebrow="Devlet Yönetimi"
      title="Kut, Kurultay ve Töre"
      rightTag="SB.6.3.1"
      caption={toreT > 0.25 ? 'Kut yönetme yetkisinin kaynağıdır; Töre ise bu yetkiyi sınırlandıran hukuktur' : undefined}
    >
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full">
        {/* Töre Outer Legal Boundary Ring */}
        <rect
          x="330"
          y="165"
          width="620"
          height="360"
          rx="32"
          fill="none"
          stroke={TOM_COLORS.error}
          strokeWidth="4"
          strokeDasharray="1960 1960"
          strokeDashoffset={r2(1960 * (1 - toreT))}
        />
        {toreT > 0.3 && (
          <g transform="translate(640, 165)" opacity={r2(toreT)}>
            <rect x="-190" y="-20" width="380" height="38" rx="19" fill={TOM_COLORS.error} />
            <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
              TÖRE = Yetkiyi Sınırlandıran Hukuk
            </text>
          </g>
        )}

        {/* Flow 1: Kut -> Kağan */}
        {kutT > 0.02 && (
          <line
            x1="460"
            y1="254"
            x2="460"
            y2={r2(lerp(254, 325, kutT))}
            stroke={TOM_COLORS.warning}
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
        <g transform="translate(460, 232)">
          <rect x="-115" y="-22" width="230" height="44" rx="12" fill={TOM_COLORS.warningSoft} stroke={TOM_COLORS.warning} strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fill={TOM_COLORS.text} fontSize="16" fontWeight="900">
            KUT (Yetki Kaynağı)
          </text>
        </g>

        {/* Center: Kağan Makamı */}
        <g transform="translate(460, 365)">
          <rect x="-105" y="-40" width="210" height="80" rx="18" fill={TOM_COLORS.navy} />
          <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">
            Hükümdar (Kağan)
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#CBD5E1" fontSize="14" fontWeight="700">
            Yönetme Yetkisi
          </text>
        </g>

        {/* Flow 2: Kurultay / Toy + Hatun */}
        <line
          x1="565"
          y1="365"
          x2={r2(lerp(565, 695, kurultayT))}
          y2="365"
          stroke={TOM_COLORS.teal}
          strokeWidth="4"
        />
        <g transform="translate(795, 340)" opacity={r2(kurultayT)}>
          <rect x="-100" y="-42" width="200" height="84" rx="18" fill={TOM_COLORS.tealSoft} stroke={TOM_COLORS.teal} strokeWidth="2.5" />
          <text x="0" y="-6" textAnchor="middle" fill={TOM_COLORS.text} fontSize="18" fontWeight="900">
            Kurultay / Toy
          </text>
          <text x="0" y="18" textAnchor="middle" fill={TOM_COLORS.muted} fontSize="14" fontWeight="700">
            Devlet Meclisi
          </text>
        </g>

        {/* Hatun link */}
        <line
          x1="795"
          y1="382"
          x2="795"
          y2={r2(lerp(382, 435, hatunT))}
          stroke={TOM_COLORS.info}
          strokeWidth="3"
        />
        <g transform="translate(795, 465)" opacity={r2(hatunT)}>
          <rect x="-92" y="-26" width="184" height="52" rx="14" fill={TOM_COLORS.infoSoft} stroke={TOM_COLORS.info} strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" fill={TOM_COLORS.text} fontSize="16" fontWeight="800">
            Hatun (Meclis Üyesi)
          </text>
        </g>
      </svg>

      {/* Bottom Icon Legend inside safe zone */}
      <div className="absolute left-[56px] bottom-[156px] flex items-center gap-3 text-[14px] font-bold text-slate-700">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200">
          <Shield className="w-4 h-4 text-amber-600" /> Kut = Yetki
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200">
          <Users className="w-4 h-4 text-teal-700" /> Kurultay = Meclis
        </span>
      </div>
    </VideoStageFrame>
  );
}
