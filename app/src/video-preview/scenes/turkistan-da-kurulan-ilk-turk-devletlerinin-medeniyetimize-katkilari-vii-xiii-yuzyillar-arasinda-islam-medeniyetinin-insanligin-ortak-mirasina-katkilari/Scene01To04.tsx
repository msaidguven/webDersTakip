'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CinemaStage1280,
  drawDash,
  FONT_FAMILY,
  geoTo1280,
  InfoPill,
  PALETTE,
  RealEurasiaMapLayer,
  round2,
  SceneBackdrop,
  SceneCaption,
  SceneHeader,
  useCueSfx,
} from './shared';

const STEPPE_ART_SRC = '/video-assets/turkistan-steppe.jpg';

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 01 – TÜRKİSTAN: TARİHİN BAŞLADIĞI COĞRAFYA (spatial-transformation)
 * Full-bleed documentary illustration cold open -> Real Natural Earth 50m Eurasia map
 * with smooth cinematic camera push-in, real Caspian-Kingan span & Ötüken sonar focus.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene01TurkistanCografyasi(props: PreviewSceneProps) {
  const mapEntered = hasReachedCue(props, 'Orta Asya', 0.22);
  const hookZoom = cueProgress(props, 'Orta Asya', 0.18, 0.36, 1.2);
  const pinsProgress = cueProgress(props, 'Türkistan adı verilen', 0.32, 0.56, 1.1);
  const borderProgress = cueProgress(props, 'Kingan Dağları', 0.50, 0.78, 1.3);
  const otukenProgress = cueProgress(props, 'Ötüken ise', 0.76, 0.96, 1.0);

  const mapReveal = easeInOutCubic(hookZoom);
  const hookFade = 1 - easeOutCubic(cueProgress(props, 'Orta Asya', 0.18, 0.30, 0.6));
  const lowerThirdShow = mapEntered && !hasReachedCue(props, 'Kingan Dağları', 0.56);
  const lowerThirdT = easeOutCubic(cueProgress(props, 'Orta Asya', 0.22, 0.36, 0.7));

  useCueSfx(mapEntered, props.isPlaying, 'tick', 's01-map', 0.16, 1.0);

  // Continuous Ken Burns drift during cold open + deep push-in on Real Eurasia Map
  const coldKenBurns = lerp(1.02, 1.12, Math.min(1, props.sceneTime / 6));
  const coldArcP = easeInOutCubic(Math.min(1, props.sceneTime / 4.2));
  const mapCamScale = lerp(1.06, 1.34, easeInOutCubic(Math.min(1, mapReveal * 0.6 + otukenProgress * 0.4)));

  // Real Mercator coordinates (lon, lat) projected to 1280x720
  const [caspianX, caspianY] = geoTo1280(51.0, 41.8);
  const [kinganX, kinganY] = geoTo1280(121.0, 47.2);
  const [otukenX, otukenY] = geoTo1280(101.2, 47.4);
  const [hunX, hunY] = geoTo1280(96.0, 46.8);
  const [gokturkX, gokturkY] = geoTo1280(87.0, 45.2);
  const [uygurX, uygurY] = geoTo1280(102.8, 47.4);
  const [baghdadX, baghdadY] = geoTo1280(44.4, 33.3);

  return (
    <CinemaStage1280 ariaLabel="Türkistan coğrafyası ve Orta Asya haritası">
      {/* LAYER 1: REAL NATURAL EARTH EURASIA MAP (smoothly revealed as narrator enters Orta Asya) */}
      <div className="absolute inset-0" style={{ opacity: mapReveal }}>
        <RealEurasiaMapLayer
          cameraScale={mapCamScale}
          cameraOriginX={lerp(660, otukenX, otukenProgress * 0.45)}
          cameraOriginY={lerp(360, otukenY, otukenProgress * 0.45)}
        >
          {/* Soft highlighted Turkistan corridor ellipse between Caspian & Kingan */}
          <ellipse
            cx={round2((caspianX + kinganX) / 2)}
            cy={round2((caspianY + kinganY) / 2 + 8)}
            rx={round2(Math.abs(kinganX - caspianX) * 0.52)}
            ry="96"
            fill={PALETTE.petrol}
            opacity={round2(0.14 * easeOutCubic(borderProgress))}
          />

          {/* Geopolitical West <-> East span arc (Hazar Denizi -> Kingan Dağları) */}
          <path
            d={`M ${caspianX} ${caspianY} Q ${round2((caspianX + kinganX) / 2)} ${round2(Math.min(caspianY, kinganY) - 44)} ${kinganX} ${kinganY}`}
            fill="none"
            stroke={PALETTE.petrol}
            strokeWidth="3.5"
            strokeLinecap="round"
            {...drawDash(760, easeInOutCubic(borderProgress))}
          />

          {/* Caspian Sea & Kingan Mountains markers */}
          <g opacity={round2(Math.max(0.2, borderProgress))}>
            <circle cx={caspianX} cy={caspianY} r="7" fill={PALETTE.info} stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x={round2(caspianX - 72)} y={round2(caspianY + 14)} width="144" height="30" rx="15" fill="#0F172A" opacity="0.9" />
            <text x={caspianX} y={round2(caspianY + 34)} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily={FONT_FAMILY}>
              Hazar Denizi
            </text>

            <circle cx={kinganX} cy={kinganY} r="7" fill={PALETTE.warnDark} stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x={round2(kinganX - 78)} y={round2(kinganY + 14)} width="156" height="30" rx="15" fill="#0F172A" opacity="0.9" />
            <text x={kinganX} y={round2(kinganY + 34)} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily={FONT_FAMILY}>
              Kingan Dağları
            </text>
          </g>

          {/* Early Turkish State Center Pins */}
          {[
            { x: gokturkX, y: gokturkY, label: 'Göktürk' },
            { x: hunX, y: hunY - 26, label: 'Asya Hun' },
            { x: uygurX + 24, y: uygurY + 26, label: 'Uygur' },
          ].map((pt, i) => {
            const p = easeOutCubic(Math.max(0, Math.min(1, pinsProgress * 1.6 - i * 0.25)));
            return (
              <g key={pt.label} opacity={round2(p)}>
                <circle cx={pt.x} cy={pt.y} r="6.5" fill={PALETTE.warnDark} stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={pt.x}
                  y={round2(pt.y - 12)}
                  textAnchor="middle"
                  fill={PALETTE.ink}
                  fontSize="15"
                  fontWeight="900"
                  fontFamily={FONT_FAMILY}
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Ötüken pulsing sonar beacon */}
          <g opacity={round2(easeOutCubic(otukenProgress))}>
            <circle
              cx={otukenX}
              cy={otukenY}
              r={round2(lerp(10, 32, otukenProgress))}
              fill="none"
              stroke={PALETTE.petrol}
              strokeWidth="2.5"
              opacity={round2(1 - otukenProgress * 0.45)}
            />
            <circle cx={otukenX} cy={otukenY} r="9" fill={PALETTE.petrol} stroke="#FFFFFF" strokeWidth="3" />
            <rect x={round2(otukenX - 54)} y={round2(otukenY + 16)} width="108" height="30" rx="15" fill={PALETTE.petrol} />
            <text x={otukenX} y={round2(otukenY + 36)} textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily={FONT_FAMILY}>
              Ötüken
            </text>
          </g>

          {/* Subtle distant Baghdad reference dot connecting back to cold open */}
          <circle cx={baghdadX} cy={baghdadY} r="4.5" fill={PALETTE.info} opacity="0.45" />
        </RealEurasiaMapLayer>

        {/* Floating Editorial Map Header (glassmorphic, no PowerPoint white card) */}
        <div className="absolute top-[36px] left-[56px] right-[56px] flex items-center justify-between pointer-events-none">
          <div
            className="px-5 py-3 rounded-2xl bg-white/88 border border-slate-200/90 shadow-lg"
            style={{ backdropFilter: 'blur(10px)' }}
          >
            <div className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-teal-700">
              01 · Coğrafya & Başlangıç
            </div>
            <div className="text-[28px] font-black text-slate-900 tracking-tight leading-tight">
              Türkistan: Tarihin Başladığı Coğrafya
            </div>
          </div>

          {borderProgress > 0.25 && (
            <div
              className="px-4 py-2 rounded-full bg-teal-700 text-white text-[15px] font-extrabold shadow-md"
              style={{ opacity: easeOutCubic(borderProgress) }}
            >
              Hazar Denizi ↔ Kingan Dağları
            </div>
          )}
        </div>

        {/* Safe Editorial Caption Pill above y=635 */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[562px] px-6 py-2 rounded-full bg-white/90 border border-slate-200/90 shadow-md text-[18px] font-bold text-slate-700 whitespace-nowrap">
          Doğuda Kingan Dağları&apos;ndan batıda Hazar Denizi&apos;ne uzanan ana yurt
        </div>
      </div>

      {/* LAYER 2: FULL-BLEED DOCUMENTARY COLD OPEN (0..~5s) */}
      {hookFade > 0.01 && (
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: hookFade }}>
          {/* Full-bleed generated editorial documentary illustration with continuous Ken Burns zoom */}
          <img
            src={STEPPE_ART_SRC}
            alt="Türkistan Bozkırı"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: `scale(${coldKenBurns.toFixed(4)}) translate3d(${lerp(-14, 10, coldArcP).toFixed(1)}px, 0, 0)`,
            }}
          />
          {/* Cinematic dark editorial vignette for razor-sharp typography */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.34) 48%, rgba(15,23,42,0.78) 100%)',
            }}
          />

          {/* Dramatic Vox-style Curiosity Question */}
          <div className="absolute inset-x-[96px] top-[118px] text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-teal-200 text-[14px] font-extrabold uppercase tracking-[0.16em] mb-4">
              <span>Ortak Mirasımız · Belgesel Anlatım</span>
            </div>
            <h1 className="text-[44px] font-black text-white leading-[1.18] tracking-tight drop-shadow-lg">
              Bir devletin mirası, yüzyıllar sonra{' '}
              <span className="text-amber-300">başka bir medeniyetin bilimine</span> nasıl ulaşır?
            </h1>
          </div>

          {/* Animated Knowledge Bridge Arc across the steppe horizon */}
          <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 270 470 Q 640 310 1010 470"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2.5"
              strokeDasharray="8 8"
            />
            <path
              d="M 270 470 Q 640 310 1010 470"
              fill="none"
              stroke="#5EEAD4"
              strokeWidth="4.5"
              strokeLinecap="round"
              {...drawDash(820, coldArcP)}
            />
            <circle cx="270" cy="470" r="10" fill="#5EEAD4" stroke="#0F172A" strokeWidth="3" />
            <circle cx="1010" cy="470" r="10" fill="#FCD34D" stroke="#0F172A" strokeWidth="3" />
          </svg>

          {/* Two minimal glass location anchors */}
          <div className="absolute left-[148px] top-[492px] px-5 py-2.5 rounded-xl bg-slate-900/75 border border-teal-400/40 text-white shadow-xl">
            <div className="text-[12px] font-bold uppercase tracking-wider text-teal-300">Başlangıç</div>
            <div className="text-[20px] font-black">Türkistan Bozkırı</div>
          </div>
          <div className="absolute right-[148px] top-[492px] px-5 py-2.5 rounded-xl bg-slate-900/75 border border-amber-300/40 text-white shadow-xl text-right">
            <div className="text-[12px] font-bold uppercase tracking-wider text-amber-300">Bilim Köprüsü</div>
            <div className="text-[20px] font-black">Bağdat İlim Merkezi</div>
          </div>
        </div>
      )}

      {/* LOWER-THIRD TITLE BAND (5..10s overlay, strictly above y>=635) */}
      {lowerThirdShow && (
        <div
          className="absolute left-[56px] top-[538px] flex items-center overflow-hidden rounded-xl bg-slate-900/95 text-white shadow-2xl border border-slate-700/80"
          style={{
            opacity: lowerThirdT,
            transform: `translate3d(${lerp(-180, 0, lowerThirdT).toFixed(1)}px, 0, 0)`,
          }}
        >
          <div className="w-2.5 self-stretch bg-teal-400" />
          <div className="px-5 py-2.5">
            <div className="text-[20px] font-black tracking-tight">ORTAK MİRASIMIZ</div>
            <div className="text-[14px] font-semibold text-teal-300">6. Sınıf · Sosyal Bilgiler</div>
          </div>
        </div>
      )}
    </CinemaStage1280>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 02 – ASYA HUN, GÖKTÜRK VE UYGUR DEVLETLERİ (timeline-map)
 * Full-bleed Real Eurasia Map with cinematic pan + floating Vox timeline & era card.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene02IlkTurkDevletleri(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Mete Han döneminde', fallbackProgress: 0.22 },
    { phrase: 'Bumin Kağan', fallbackProgress: 0.42 },
    { phrase: 'Orhun Yazıtları dikildi', fallbackProgress: 0.64 },
    { phrase: 'Kutluk Bilge Kül Kağan', fallbackProgress: 0.80 },
  ]);

  const hunMerge = cueProgress(props, 'Mete Han döneminde', 0.22, 0.38, 1.1);
  const silkRoadP = cueProgress(props, 'Bumin Kağan', 0.42, 0.60, 1.2);
  const orhunP = cueProgress(props, 'Orhun Yazıtları dikildi', 0.64, 0.78, 1.0);
  const uygurP = cueProgress(props, 'Kutluk Bilge Kül Kağan', 0.80, 0.96, 1.1);

  useCueSfx(stage >= 2, props.isPlaying, 'tick', 's02-gokturk', 0.16, 1.1);

  const activeIdx = stage <= 1 ? 0 : stage <= 3 ? 1 : 2;

  // Real Mercator coordinates for key historical hubs
  const [otukenX, otukenY] = geoTo1280(101.2, 47.4);
  const [karabalgasunX, karabalgasunY] = geoTo1280(102.6, 47.4);
  const [changanX, changanY] = geoTo1280(108.9, 34.3);
  const [turfanX, turfanY] = geoTo1280(89.2, 42.9);
  const [samarkandX, samarkandY] = geoTo1280(66.9, 39.6);
  const [caspianX, caspianY] = geoTo1280(52.0, 41.0);

  // Smooth camera focus shifting per era
  const focusX = activeIdx === 0 ? otukenX : activeIdx === 1 ? turfanX : karabalgasunX;
  const focusY = activeIdx === 0 ? otukenY + 25 : activeIdx === 1 ? turfanY + 10 : karabalgasunY + 15;
  const camScale = activeIdx === 0 ? lerp(1.18, 1.28, hunMerge) : activeIdx === 1 ? 1.24 : 1.32;

  const timelineTabs = [
    { year: 'MÖ 220', label: 'Asya Hun', sub: 'Teoman · Mete Han' },
    { year: '552 – 744', label: 'Göktürkler', sub: 'Bumin · İlteriş · Orhun' },
    { year: '744 – 840', label: 'Uygurlar', sub: 'Karabalgasun' },
  ];

  const eraDetails = [
    {
      badge: 'MÖ 220 · ASYA HUN DEVLETİ',
      leader: 'Kurucu: Teoman · Birleştirici: Mete Han',
      points: [
        'Türk boyları ilk kez tek siyasi çatı altında birleşti.',
        'Çin üzerinde siyasi ve ekonomik üstünlük sağlandı.',
      ],
    },
    {
      badge: stage === 2 ? '552 · I. GÖKTÜRK DEVLETİ' : '682 · II. GÖKTÜRK DEVLETİ',
      leader: stage === 2 ? 'Bumin Kağan · Mukan Kağan' : 'Kutluk Kağan (İlteriş Unvanı)',
      points: [
        'Türk adını resmî devlet adı olarak kullanan ilk devlet.',
        stage === 2
          ? "Mukan Kağan döneminde İpek Yolu'nun kontrolü güçlendi."
          : 'Ötüken bölgesinde Türk tarihinin ilk yazılı belgeleri (Orhun Yazıtları) dikildi.',
      ],
    },
    {
      badge: '744 – 840 · UYGUR DEVLETİ',
      leader: 'Kurucu: Kutluk Bilge Kül Kağan',
      points: [
        'Karabalgasun önemli merkez oldu; yerleşik kültür gelişti.',
        '840 yılında Kırgızların saldırılarıyla yıkıldı.',
      ],
    },
  ][activeIdx];

  return (
    <CinemaStage1280 ariaLabel="Asya Hun, Göktürk ve Uygur devletlerinin harita ve kronoloji akışı">
      {/* FULL-BLEED REAL EURASIA MAP */}
      <RealEurasiaMapLayer cameraScale={camScale} cameraOriginX={focusX} cameraOriginY={focusY}>
        {/* ERA 0: Tribe Nodes Physically Converging into Hun Unity + Vector to China */}
        {activeIdx === 0 && (
          <g>
            {[
              { x: otukenX - 95, y: otukenY - 38 },
              { x: otukenX + 82, y: otukenY - 46 },
              { x: otukenX - 110, y: otukenY + 42 },
              { x: otukenX + 94, y: otukenY + 34 },
              { x: otukenX - 24, y: otukenY - 66 },
            ].map((n, i) => {
              const cx = round2(lerp(n.x, otukenX, easeInOutCubic(hunMerge) * 0.62));
              const cy = round2(lerp(n.y, otukenY, easeInOutCubic(hunMerge) * 0.62));
              return (
                <g key={i}>
                  <line x1={cx} y1={cy} x2={otukenX} y2={otukenY} stroke={PALETTE.petrol} strokeWidth="2.2" opacity={round2(hunMerge)} />
                  <circle cx={cx} cy={cy} r="6" fill={PALETTE.info} stroke="#FFFFFF" strokeWidth="2" />
                </g>
              );
            })}
            <circle cx={otukenX} cy={otukenY} r="14" fill={PALETTE.petrol} stroke="#FFFFFF" strokeWidth="3" />
            <path
              d={`M ${otukenX} ${otukenY} Q ${round2(otukenX + 46)} ${round2((otukenY + changanY) / 2)} ${changanX} ${changanY}`}
              fill="none"
              stroke={PALETTE.warnDark}
              strokeWidth="3.5"
              strokeLinecap="round"
              {...drawDash(260, hunMerge)}
            />
            <circle cx={changanX} cy={changanY} r="7" fill={PALETTE.warnDark} stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}

        {/* ERA 1: Real Silk Road Route illuminating across Central Asia + Orhun Marker */}
        {activeIdx === 1 && (
          <g>
            <path
              d={`M ${changanX} ${changanY} Q ${round2((changanX + turfanX) / 2)} ${round2(turfanY + 36)} ${turfanX} ${turfanY} T ${samarkandX} ${samarkandY} T ${caspianX} ${caspianY}`}
              fill="none"
              stroke={PALETTE.warnDark}
              strokeWidth="4.5"
              strokeLinecap="round"
              {...drawDash(740, easeInOutCubic(silkRoadP))}
            />
            {[
              { x: turfanX, y: turfanY, lbl: 'İpek Yolu' },
              { x: samarkandX, y: samarkandY, lbl: 'Semerkant' },
            ].map((hub) => (
              <g key={hub.lbl} opacity={round2(Math.max(0.25, silkRoadP))}>
                <circle cx={hub.x} cy={hub.y} r="6.5" fill={PALETTE.warnDark} stroke="#FFFFFF" strokeWidth="2" />
                <text x={hub.x} y={round2(hub.y + 20)} textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="900" fontFamily={FONT_FAMILY}>
                  {hub.lbl}
                </text>
              </g>
            ))}
            {/* Orhun Yazıtları beacon at Ötüken */}
            <g opacity={round2(stage >= 3 ? Math.max(0.25, easeOutCubic(orhunP)) : 0.25)}>
              <circle cx={otukenX} cy={otukenY} r={round2(lerp(8, 22, orhunP))} fill="none" stroke={PALETTE.petrol} strokeWidth="2.5" />
              <circle cx={otukenX} cy={otukenY} r="8" fill={PALETTE.petrol} stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x={round2(otukenX - 66)} y={round2(otukenY - 40)} width="132" height="26" rx="13" fill={PALETTE.ink} />
              <text x={otukenX} y={round2(otukenY - 22)} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily={FONT_FAMILY}>
                Orhun Yazıtları
              </text>
            </g>
          </g>
        )}

        {/* ERA 2: Karabalgasun Settled Center + 840 Kırgız marker */}
        {activeIdx === 2 && (
          <g opacity={round2(Math.max(0.3, easeOutCubic(uygurP)))}>
            <circle cx={karabalgasunX} cy={karabalgasunY} r={round2(lerp(10, 30, uygurP))} fill="none" stroke={PALETTE.result} strokeWidth="2.5" />
            <circle cx={karabalgasunX} cy={karabalgasunY} r="9" fill={PALETTE.resultDark} stroke="#FFFFFF" strokeWidth="3" />
            <rect x={round2(karabalgasunX - 68)} y={round2(karabalgasunY - 42)} width="136" height="28" rx="14" fill={PALETTE.resultDark} />
            <text x={karabalgasunX} y={round2(karabalgasunY - 23)} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily={FONT_FAMILY}>
              Karabalgasun
            </text>
          </g>
        )}
      </RealEurasiaMapLayer>

      {/* TOP FLOATING TIMELINE SCRUBBER (sleek glass strip, no clunky boxes) */}
      <div className="absolute top-[30px] left-[56px] right-[56px] flex items-center justify-between gap-4">
        {timelineTabs.map((tab, i) => {
          const isActive = i === activeIdx;
          return (
            <div
              key={tab.label}
              className={`flex-1 px-5 py-3 rounded-2xl border transition-all ${
                isActive
                  ? 'bg-teal-700 text-white border-teal-600 shadow-xl'
                  : 'bg-white/86 text-slate-800 border-slate-200/90 shadow-md'
              }`}
              style={{ backdropFilter: 'blur(10px)' }}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[13px] font-extrabold uppercase tracking-wider ${isActive ? 'text-teal-200' : 'text-teal-700'}`}>
                  {tab.year}
                </span>
                <span className={`text-[13px] font-bold ${isActive ? 'text-teal-100' : 'text-slate-500'}`}>
                  {tab.sub}
                </span>
              </div>
              <div className="text-[22px] font-black tracking-tight mt-0.5">{tab.label}</div>
            </div>
          );
        })}
      </div>

      {/* FLOATING FROSTED EDITORIAL DOSSIER CARD (left side over living map) */}
      <div
        className="absolute left-[56px] top-[148px] w-[460px] rounded-2xl bg-white/92 border border-slate-200/90 p-6 shadow-2xl"
        style={{ backdropFilter: 'blur(12px)' }}
      >
        <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-teal-700">
          {eraDetails.badge}
        </div>
        <div className="text-[24px] font-black text-slate-900 leading-snug mt-1">
          {eraDetails.leader}
        </div>
        <div className="mt-4 space-y-2.5">
          {eraDetails.points.map((pt) => (
            <div key={pt} className="flex items-start gap-2.5 text-[17px] font-semibold text-slate-700 leading-snug">
              <span className="w-2 h-2 rounded-full bg-teal-600 mt-2 shrink-0" />
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Safe bottom caption pill above y=635 */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[562px] px-6 py-2 rounded-full bg-white/90 border border-slate-200/90 shadow-md text-[18px] font-bold text-slate-700 whitespace-nowrap">
        Her dönem bir öncekinin devlet birikimini devralıp dönüştürdü
      </div>
    </CinemaStage1280>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 03 – KONARGÖÇER YAŞAMDAN YERLEŞİK HAYATA (before-after)
 * Full-bleed photographic/editorial steppe -> crisp interactive split-wipe into settled city.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene03KonargocerdenYerlesige(props: PreviewSceneProps) {
  const herdP = cueProgress(props, 'hayvancılığın önem', 0.14, 0.40, 1.8);
  const wipeP = easeInOutCubic(cueProgress(props, 'yerleşik yaşam gelişti', 0.44, 0.72, 1.6));
  const cityRise = easeOutCubic(cueProgress(props, 'Kalıcı evler, mabetler', 0.64, 0.90, 1.2));

  const splitPct = round2(lerp(82, 34, wipeP));
  const kenBurns = lerp(1.0, 1.08, Math.min(1, props.progress));

  useCueSfx(wipeP > 0.25, props.isPlaying, 'tick', 's03-wipe', 0.14, 1.05);

  return (
    <CinemaStage1280 ariaLabel="Konargöçer yaşamdan yerleşik hayata geçiş">
      {/* BEFORE LAYER (LEFT): Full-bleed generated Türkistan Steppe illustration with Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={STEPPE_ART_SRC}
          alt="Konargöçer bozkır yaşamı"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            transform: `scale(${kenBurns.toFixed(4)}) translate3d(${lerp(0, -18, herdP).toFixed(1)}px, 0, 0)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,23,42,0.58) 0%, rgba(15,23,42,0.18) 55%, rgba(15,23,42,0.12) 100%)',
          }}
        />

        {/* Editorial Nomadic Tags */}
        <div className="absolute left-[56px] top-[148px] w-[360px] space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/85 text-white text-[15px] font-extrabold border border-white/20">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Konargöçer Yaşam · Göktürkler
          </div>
          <div
            className="p-4 rounded-2xl bg-slate-900/72 border border-white/15 text-white space-y-2"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            <div className="text-[20px] font-black">Bozkır & Hayvancılık</div>
            <div className="text-[15px] font-semibold text-slate-200 leading-snug">
              Mevsimsel göç düzeni, taşınabilir otağ çadırları ve geniş otlaklar.
            </div>
          </div>
        </div>
      </div>

      {/* AFTER LAYER (RIGHT): Full-bleed Settled Uygur Editorial Panel wiped cleanly via clip-path */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: `inset(0 0 0 ${splitPct}%)`,
          background: 'linear-gradient(135deg, #FEF9EF 0%, #F1F7F4 55%, #E3F1EC 100%)',
        }}
      >
        {/* Subtle architectural blueprint grid & sunlit horizon */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0F766E 1px, transparent 1px), linear-gradient(to bottom, #0F766E 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Clean editorial settled-life structured showcase */}
        <div className="absolute right-[56px] top-[148px] w-[660px] space-y-4">
          <div className="flex justify-end">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-700 text-white text-[15px] font-extrabold shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-300" />
              Yerleşik Yaşam · Uygurlar
            </div>
          </div>

          <div
            className="grid grid-cols-3 gap-4"
            style={{
              opacity: Math.max(0.25, cityRise),
              transform: `translate3d(0, ${lerp(22, 0, cityRise).toFixed(1)}px, 0)`,
            }}
          >
            {[
              {
                tag: 'Mimari',
                title: 'Kalıcı Evler & Mabetler',
                desc: 'Taşınabilir çadırların yerini kerpiç ve tuğla şehir yapıları aldı.',
                accent: '#0F766E',
              },
              {
                tag: 'Ekonomi',
                title: 'Tarım & Sulama',
                desc: 'Verimli ovalarda tarım kanalları ve yerleşik üretim gelişti.',
                accent: '#059669',
              },
              {
                tag: 'Kültür',
                title: 'Sanat & Şehir Hayatı',
                desc: 'Duvar resimleri, minyatür ve düzenli sokak dokusu ortaya çıktı.',
                accent: '#D97706',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white/95 border border-slate-200 p-5 shadow-lg flex flex-col justify-between min-h-[210px]"
              >
                <span
                  className="self-start px-2.5 py-0.5 rounded-md text-[12px] font-extrabold uppercase tracking-wider text-white"
                  style={{ background: card.accent }}
                >
                  {card.tag}
                </span>
                <div>
                  <div className="text-[20px] font-black text-slate-900 leading-tight mt-3">
                    {card.title}
                  </div>
                  <p className="text-[15px] font-semibold text-slate-600 leading-snug mt-2">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* VERTICAL DOCUMENTARY WIPE DIVIDER HANDLE */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-teal-600 shadow-lg z-20 pointer-events-none"
        style={{ left: `${splitPct}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white border-[3px] border-teal-600 shadow-xl flex items-center justify-center text-teal-700 text-[18px] font-black">
          ⇄
        </div>
      </div>

      {/* FLOATING TOP HEADER BAR */}
      <div className="absolute top-[32px] left-[56px] z-30">
        <div
          className="px-5 py-2.5 rounded-2xl bg-white/92 border border-slate-200/90 shadow-lg"
          style={{ backdropFilter: 'blur(10px)' }}
        >
          <div className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-teal-700">
            03 · Yaşam Biçimi Dönüşümü
          </div>
          <div className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
            Konargöçer Yaşamdan Yerleşik Hayata
          </div>
        </div>
      </div>

      {/* Safe bottom caption above y=635 */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[562px] z-30 px-6 py-2 rounded-full bg-slate-900/90 text-white text-[18px] font-bold shadow-lg whitespace-nowrap">
        Göktürklerde bozkır ve hayvancılık; Uygurlarda kalıcı şehir, tarım ve sanat
      </div>
    </CinemaStage1280>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 04 – MANİHAİZM, MİNYATÜR VE UYGUR SANATI (macro-focus)
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene04ManihaizmVeUygurSanati(props: PreviewSceneProps) {
  const zoomP = easeInOutCubic(cueProgress(props, 'Bögü Kağan', 0.08, 0.30, 1.0));
  const linkP = easeOutCubic(cueProgress(props, 'hayvansal gıdalara', 0.25, 0.50, 1.0));
  const templeP = easeOutCubic(cueProgress(props, 'yerleşik yaşamın', 0.45, 0.68, 1.0));
  const frescoP = easeInOutCubic(cueProgress(props, 'minyatür sanatı da', 0.62, 0.88, 1.2));
  const bezeklikP = easeOutCubic(cueProgress(props, 'Bezeklik Mağarası', 0.78, 0.96, 0.9));

  const scale = round2(lerp(0.95, 1.02, zoomP));

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s04" accent={PALETTE.warnDark} secondary={PALETTE.petrol} variant="paper" />
      <SceneHeader eyebrow="04 · İnanç ve Sanat" title="Manihaizm, Minyatür ve Uygur Sanatı" accent={PALETTE.warnDark} />

      {/* Left: Stylized Bezeklik arch mural */}
      <g transform={`translate(350, 322) scale(${scale}) translate(-350, -322)`}>
        <rect x="88" y="152" width="524" height="340" rx="22" fill={PALETTE.parchment} stroke={PALETTE.parchmentBorder} strokeWidth="2.5" />
        {/* Arch frame */}
        <path
          d="M 155 462 L 155 270 Q 350 148 545 270 L 545 462 Z"
          fill="#FFFFFF"
          stroke={PALETTE.warnDark}
          strokeWidth="3.5"
        />
        {/* Layered geometric fresco pattern drawing */}
        <g opacity={round2(Math.max(0.2, frescoP))}>
          <circle cx="350" cy="318" r="78" fill={PALETTE.warnSoft} stroke={PALETTE.warnDark} strokeWidth="2.5" {...drawDash(500, frescoP)} />
          <circle cx="350" cy="318" r="50" fill={PALETTE.petrolSoft} stroke={PALETTE.petrol} strokeWidth="2.5" {...drawDash(320, frescoP)} />
          <polygon
            points="350,248 395,318 350,388 305,318"
            fill={PALETTE.infoSoft}
            stroke={PALETTE.info}
            strokeWidth="2.5"
          />
          <circle cx="350" cy="318" r="16" fill={PALETTE.warnDark} />
          {/* Side floral-inspired geometric arcs */}
          <path d="M 192 435 Q 230 355 268 435" fill="none" stroke={PALETTE.petrol} strokeWidth="3" {...drawDash(140, frescoP)} />
          <path d="M 432 435 Q 470 355 508 435" fill="none" stroke={PALETTE.petrol} strokeWidth="3" {...drawDash(140, frescoP)} />
        </g>
        <g opacity={round2(Math.max(0.25, bezeklikP))}>
          <InfoPill x={205} y={444} w={290} text="Bezeklik · Stilize Duvar Resmi" fill={PALETTE.ink} fontSize={18} />
        </g>
      </g>

      {/* Right: Multi-factor cause-effect flow */}
      <g transform="translate(652, 152)">
        {[
          { y: 0, title: 'Bögü Kağan · Manihaizm', sub: 'Hayvansal gıdalara kısıtlama', active: linkP, color: PALETTE.warnDark },
          { y: 118, title: 'Ekonomi + Coğrafya + İnanç', sub: 'Tarım ve kalıcı mimari gelişimi', active: templeP, color: PALETTE.petrol },
          { y: 236, title: 'Minyatür ve Duvar Resmi', sub: 'El yazmalarını süsleyen sanat', active: frescoP, color: PALETTE.info },
        ].map((item, idx) => (
          <g key={item.title} opacity={round2(Math.max(0.25, item.active))}>
            {idx > 0 && (
              <line x1="268" y1={item.y - 34} x2="268" y2={item.y} stroke={item.color} strokeWidth="3" />
            )}
            <rect x="0" y={item.y} width="536" height="84" rx="16" fill={PALETTE.surface} stroke={item.color} strokeWidth="2.2" />
            <text x="26" y={item.y + 34} fill={item.color} fontSize="21" fontWeight="800" fontFamily={FONT_FAMILY}>
              {item.title}
            </text>
            <text x="26" y={item.y + 64} fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              {item.sub}
            </text>
          </g>
        ))}
      </g>

      <SceneCaption text="Yerleşik hayat; inanç, ekonomi ve coğrafyanın birlikte etkisiyle güçlendi" />
    </svg>
  );
}
