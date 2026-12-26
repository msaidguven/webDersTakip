'use client';

import React from 'react';
import { Anchor, Shield } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CenteredArcRoute, CenteredAtlasMap, CenteredMarker, CueCard, PhotoFrame, r2 } from './shared';

function MiniHorseman({
  color,
  accent = '#B45309',
  x,
  y,
  scale = 1,
  flip = false,
  hasBanner = false,
}: {
  color: string;
  accent?: string;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  hasBanner?: boolean;
}) {
  const dir = flip ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${dir * scale}, ${scale})`}>
      {/* Soft ground shadow */}
      <ellipse cx="0" cy="11" rx="10" ry="2.6" fill={color} fillOpacity="0.16" />
      {/* Steed silhouette (compact, clean tactical silhouette) */}
      <path
        d="M -9 3 Q -8 -1 -2 -1 L 5 -1 L 8 -6 L 11 -5 L 9 1 L 8 9 L 5 9 L 5 4 L -4 4 L -5 9 L -8 9 L -7 4 L -11 6 Z"
        fill={color}
      />
      {/* Rider torso & pointed Turkic helmet */}
      <path d="M -3 -1 L 3 -1 L 2 -8 L -2 -8 Z" fill={color} />
      <circle cx="0" cy="-11" r="2.8" fill={color} />
      <path d="M -2.5 -12.5 L 0 -16 L 2.5 -12.5 Z" fill={color} />
      {/* Angled lance */}
      <line x1="2" y1="-4" x2="10" y2="-17" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <polygon points="10,-19 7.8,-15 11.4,-14.2" fill={accent} />
      {/* Optional commander tuğ / pennant */}
      {hasBanner && (
        <g>
          <line x1="-4" y1="-2" x2="-4" y2="-20" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M -4 -20 L 4 -17.5 L -4 -15 Z" fill={accent} />
        </g>
      )}
    </g>
  );
}

function CavalryFormation({
  color,
  variant,
  flip = false,
  angleDeg = 0,
}: {
  color: string;
  variant: 'center' | 'wing';
  flip?: boolean;
  angleDeg?: number;
}) {
  const slots =
    variant === 'center'
      ? [
          { x: -28, y: -14, banner: false },
          { x: 0, y: -16, banner: true },
          { x: 26, y: -12, banner: false },
          { x: -34, y: 12, banner: false },
          { x: -6, y: 10, banner: false },
          { x: 22, y: 12, banner: false },
        ]
      : [
          { x: -20, y: -12, banner: false },
          { x: 8, y: -14, banner: true },
          { x: -24, y: 10, banner: false },
          { x: 4, y: 8, banner: false },
          { x: 28, y: -1, banner: false },
        ];

  return (
    <g transform={angleDeg !== 0 ? `rotate(${angleDeg})` : undefined}>
      <ellipse
        cx="0"
        cy="2"
        rx={variant === 'center' ? 54 : 44}
        ry={variant === 'center' ? 32 : 28}
        fill="#FFFFFF"
        fillOpacity="0.88"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      {slots.map((slot, idx) => (
        <MiniHorseman
          key={idx}
          color={color}
          x={slot.x}
          y={slot.y}
          scale={variant === 'center' ? 0.92 : 0.84}
          flip={flip}
          hasBanner={slot.banner}
        />
      ))}
    </g>
  );
}

function MiniFootSoldier({
  color,
  x,
  y,
  hasBanner = false,
}: {
  color: string;
  x: number;
  y: number;
  hasBanner?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="10" rx="6" ry="2" fill={color} fillOpacity="0.16" />
      {/* Spear */}
      <line x1="-6" y1="-15" x2="-6" y2="9" stroke="#7F1D1D" strokeWidth="1.4" strokeLinecap="round" />
      <polygon points="-6,-18 -7.8,-13.5 -4.2,-13.5" fill="#7F1D1D" />
      {/* Body & helmet */}
      <rect x="-4" y="-5" width="8" height="12" rx="2.5" fill={color} />
      <circle cx="0" cy="-9" r="3" fill={color} />
      {/* Round shield */}
      <circle cx="4.5" cy="1" r="4.2" fill="#FEE2E2" stroke={color} strokeWidth="1.6" />
      {hasBanner && (
        <g>
          <line x1="6" y1="-2" x2="6" y2="-19" stroke="#991B1B" strokeWidth="1.5" />
          <rect x="6" y="-19" width="7" height="5" rx="1" fill="#DC2626" />
        </g>
      )}
    </g>
  );
}

function InfantryFormation({ color }: { color: string }) {
  const cols = [-36, -12, 12, 36];
  const rows = [-16, 4, 24];
  return (
    <g>
      <rect
        x="-56"
        y="-34"
        width="112"
        height="72"
        rx="18"
        fill="#FFF1F2"
        fillOpacity="0.9"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      {rows.map((ry, rIdx) =>
        cols.map((cx, cIdx) => (
          <MiniFootSoldier
            key={`${rIdx}-${cIdx}`}
            color={color}
            x={cx}
            y={ry}
            hasBanner={rIdx === 0 && cIdx === 1}
          />
        ))
      )}
    </g>
  );
}

/** SAHNE 15 — TURAN TAKTİĞİ (SAHTE GERİ ÇEKİLME) */
export function IkdScene15TuranTaktigi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const retreatT = easeInOutCubic(cueProgress(props, 'geri çekiliyormuş gibi', 0.14, 0.36, 0.85));
  const pursuitT = easeInOutCubic(cueProgress(props, 'takip etmeye başladı', 0.36, 0.56, 0.85));
  const turnT = easeInOutCubic(cueProgress(props, 'yeniden yön değiştirdi', 0.56, 0.76, 0.85));
  const encircleT = easeInOutCubic(cueProgress(props, 'çevrelenerek', 0.76, 0.94, 0.85));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Turan Taktiği" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Turan Taktiği • Hilal Çevrelemesi
        </div>
      </VideoStageFrame>
    );
  }

  const centerTurkX = lerp(330, 165, retreatT) + lerp(0, 55, turnT);
  const enemyX = lerp(635, 420, pursuitT);
  const wingTopX = lerp(320, 555, clamp01(turnT * 0.7 + encircleT * 0.3));
  const wingTopY = lerp(95, 155, encircleT);
  const wingBotX = lerp(320, 555, clamp01(turnT * 0.7 + encircleT * 0.3));
  const wingBotY = lerp(345, 285, encircleT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Turan taktiği: sahte geri çekilme ve hilal çevrelemesi"
      eyebrow="Askerî Taktik"
      title="Turan Taktiği (Sahte Geri Çekilme)"
      rightTag="Malazgirt"
      caption={encircleT > 0.2 ? 'Sahte geri çekilme sonrası kanatlar kapanarak düşman çevrelendi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl border border-[#D6CCB8] bg-white shadow-sm overflow-hidden">
          <svg viewBox="0 0 800 440" className="w-full h-full">
            <defs>
              <marker id="arrowTeal" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
              </marker>
              <marker id="arrowRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#DC2626" />
              </marker>
            </defs>
            <rect width="800" height="440" fill="#FAF6EE" />
            <line x1="400" y1="24" x2="400" y2="416" stroke="#E2D6C1" strokeDasharray="6 6" strokeWidth="2" />

            {/* Retreat trail arrow */}
            {retreatT > 0.08 && (
              <line
                x1="330"
                y1="220"
                x2={r2(lerp(320, 215, retreatT))}
                y2="220"
                stroke="#0F766E"
                strokeWidth="3"
                strokeDasharray="6 5"
                markerEnd="url(#arrowTeal)"
                opacity={r2(clamp01(1 - turnT * 0.6))}
              />
            )}

            {/* Pursuit trail arrow */}
            {pursuitT > 0.08 && (
              <line
                x1="635"
                y1="220"
                x2={r2(lerp(625, 485, pursuitT))}
                y2="220"
                stroke="#DC2626"
                strokeWidth="3"
                strokeDasharray="6 5"
                markerEnd="url(#arrowRed)"
              />
            )}

            {/* Flanking Hilal arcs */}
            <path
              d={`M 320 95 Q 465 55 ${r2(wingTopX)} ${r2(wingTopY)}`}
              fill="none"
              stroke="#0F766E"
              strokeWidth="4"
              markerEnd={turnT > 0.3 ? 'url(#arrowTeal)' : undefined}
              opacity={r2(0.35 + turnT * 0.65)}
            />
            <path
              d={`M 320 345 Q 465 385 ${r2(wingBotX)} ${r2(wingBotY)}`}
              fill="none"
              stroke="#0F766E"
              strokeWidth="4"
              markerEnd={turnT > 0.3 ? 'url(#arrowTeal)' : undefined}
              opacity={r2(0.35 + turnT * 0.65)}
            />

            {/* Top & Bottom Flanking Cavalry Squadrons */}
            <g transform={`translate(${r2(wingTopX)}, ${r2(wingTopY)})`}>
              <CavalryFormation
                color="#0F766E"
                variant="wing"
                angleDeg={lerp(8, 34, clamp01(turnT * 0.6 + encircleT * 0.4))}
              />
              <rect x="-66" y="34" width="132" height="22" rx="11" fill="#FFFFFF" fillOpacity="0.94" stroke="#99F6E4" strokeWidth="1.2" />
              <text x="0" y="49" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="800">
                Sağ Kanat Süvari
              </text>
            </g>
            <g transform={`translate(${r2(wingBotX)}, ${r2(wingBotY)})`}>
              <CavalryFormation
                color="#0F766E"
                variant="wing"
                angleDeg={lerp(-8, -34, clamp01(turnT * 0.6 + encircleT * 0.4))}
              />
              <rect x="-66" y="34" width="132" height="22" rx="11" fill="#FFFFFF" fillOpacity="0.94" stroke="#99F6E4" strokeWidth="1.2" />
              <text x="0" y="49" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="800">
                Sol Kanat Süvari
              </text>
            </g>

            {/* Center Cavalry Squadrons (non-overlapping) */}
            <g transform={`translate(${r2(centerTurkX)}, 220)`}>
              <CavalryFormation
                color="#0F766E"
                variant="center"
                flip={retreatT > 0.2 && turnT < 0.4}
              />
              <rect x="-70" y="40" width="140" height="24" rx="12" fill="#FFFFFF" fillOpacity="0.94" stroke="#99F6E4" strokeWidth="1.2" />
              <text x="0" y="56" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="900">
                Merkez Atlı Birlik
              </text>
            </g>

            {/* Pursuing Enemy Unit */}
            <g transform={`translate(${r2(enemyX)}, 220)`}>
              <InfantryFormation color="#DC2626" />
              <rect x="-66" y="44" width="132" height="24" rx="12" fill="#FFFFFF" fillOpacity="0.94" stroke="#FECACA" strokeWidth="1.2" />
              <text x="0" y="60" textAnchor="middle" fill="#991B1B" fontSize="14" fontWeight="900">
                Takip Eden Ordu
              </text>
            </g>

            {/* Encirclement ring around enemy */}
            {encircleT > 0.1 && (
              <ellipse
                cx={r2(enemyX)}
                cy="220"
                rx={r2(lerp(135, 96, encircleT))}
                ry={r2(lerp(115, 76, encircleT))}
                fill="none"
                stroke="#D97706"
                strokeWidth="4"
                strokeDasharray="10 6"
                opacity={r2(encircleT)}
              />
            )}
          </svg>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          {[
            { label: '1. Geri Çekil', active: retreatT > 0.1, desc: 'Merkez birlikler geri çekilir.' },
            { label: '2. Takip Ettir', active: pursuitT > 0.1, desc: 'Düşman merkeze çekilir.' },
            { label: '3. Yön Değiştir', active: turnT > 0.1, desc: 'Kanatlar dönüş yapar.' },
            { label: '4. Çevrele', active: encircleT > 0.1, desc: 'Hilal şeklinde kuşatılır.' },
          ].map((step) => (
            <CueCard key={step.label} visible={step.active} t={1}>
              <div className="p-3.5 rounded-2xl bg-white border border-teal-200 shadow-sm">
                <div className="text-[16px] font-black text-teal-900">{step.label}</div>
                <div className="text-[13px] font-semibold text-slate-600">{step.desc}</div>
              </div>
            </CueCard>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — 1176 MİRYOKEFALON SAVAŞI */
export function IkdScene16Miryokefalon(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pushT = easeInOutCubic(cueProgress(props, 'yeniden hâkimiyet', 0.18, 0.38, 0.8));
  const yearT = easeOutCubic(cueProgress(props, '1176 yılında', 0.38, 0.54, 0.8));
  const kiliT = easeOutCubic(cueProgress(props, 'II. Kılıç Arslan', 0.54, 0.72, 0.8));
  const retreatT = easeInOutCubic(cueProgress(props, 'savunmaya çekildi', 0.72, 0.86, 0.8));
  const vatanT = easeOutBack(cueProgress(props, 'vatan koruyan zafer', 0.85, 0.98, 0.8));

  const cLon = 31.2;
  const cLat = 38.8;
  const zoom = 4.8;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="1176 Miryokefalon Savaşı" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <CenteredMarker lon={30.9} lat={38.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1176 Miryokefalon" t={1} color="#0F766E" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="1176 Miryokefalon Savaşı ve Anadolu'nun Türk yurdu olarak kesinleşmesi"
      eyebrow="1176 • Göller Yöresi"
      title="Miryokefalon: Vatan Koruyan Zafer"
      rightTag="II. Kılıç Arslan"
      caption={vatanT > 0.2 ? 'Doğu Roma savunmaya çekildi; Anadolu’nun Türk yurdu olduğu kesinleşti' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute
              from={[28.97, 41.0]}
              to={[30.9, 38.1]}
              centerLon={cLon}
              centerLat={cLat}
              zoom={zoom}
              t={pushT}
              color={retreatT > 0.3 ? '#94A3B8' : '#DC2626'}
              strokeWidth={4.5}
              arcLift={-24}
              dashed={retreatT > 0.3}
            />
            <CenteredMarker lon={28.97} lat={41.0} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Doğu Roma" t={Math.max(0.4, pushT)} color="#7C3AED" dyLabel={-24} />
            <CenteredMarker lon={30.9} lat={38.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1176 Miryokefalon" t={Math.max(yearT, kiliT)} color="#0F766E" dyLabel={-26} pulse />
            <CenteredMarker lon={32.49} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Konya (Selçuklu)" t={kiliT} color="#D97706" dyLabel={28} />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col gap-3 min-h-0 justify-between">
          <PhotoFrame
            file="miryokefalon-cografya.jpg"
            alt="Göller Yöresi Eğirdir dağlık coğrafyası"
            badge="Tarihsel Coğrafya"
            caption="Batı Anadolu dağlık geçit bölgesi"
            imgHeightClass="h-[175px]"
          />

          <CueCard visible={kiliT > 0.05} t={kiliT}>
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200">
              <div className="text-[16px] font-black text-teal-950">II. Kılıç Arslan Zaferi</div>
              <div className="text-[13px] font-semibold text-slate-700 mt-0.5">
                Doğu Roma Anadolu’da savunmaya çekildi.
              </div>
            </div>
          </CueCard>

          <CueCard visible={vatanT > 0.05} t={vatanT}>
            <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-center">
              <div className="text-[18px] font-black text-amber-950">Vatan Koruyan Zafer</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — MALAZGİRT VE MİRYOKEFALON KARŞILAŞTIRMASI */
export function IkdScene17Karsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mT = easeOutCubic(cueProgress(props, 'Malazgirt 1071', 0.2, 0.44, 0.8));
  const miT = easeOutCubic(cueProgress(props, 'Miryokefalon 1176', 0.44, 0.68, 0.8));
  const kuranT = easeOutBack(cueProgress(props, 'vatan kuran', 0.68, 0.84, 0.7));
  const koruyanT = easeOutBack(cueProgress(props, 'vatan koruyan', 0.84, 0.98, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Malazgirt ve Miryokefalon" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          1071 Vatan Kuran • 1176 Vatan Koruyan
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Malazgirt ve Miryokefalon savaşlarının karşılaştırılması"
      eyebrow="Karşılaştırma"
      title="Açılan Kapı ve Korunan Vatan"
      rightTag="SB.6.3.4"
      caption={koruyanT > 0.2 ? '1071 Malazgirt kapıları açtı; 1176 Miryokefalon Türk yurdunu kesinleştirdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-2 gap-6 items-stretch">
        <CueCard visible={true} t={1} className="flex flex-col">
          <div className="flex-1 rounded-2xl bg-white border-2 border-amber-500 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-block px-4 py-1 rounded-full bg-amber-100 text-amber-950 text-[15px] font-black">
                26 Ağustos 1071
              </div>
              <h3 className="text-[28px] font-black text-slate-900 mt-3">Malazgirt Savaşı</h3>
              <p className="text-[17px] font-semibold text-slate-700 mt-2">
                Sultan Alparslan komutasındaki Büyük Selçuklu ordusu Anadolu’nun kapılarını Türklere açtı.
              </p>
            </div>
            <CueCard visible={kuranT > 0.05} t={kuranT}>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-center text-[22px] font-black text-amber-950">
                Vatan Kuran Zafer
              </div>
            </CueCard>
          </div>
        </CueCard>

        <CueCard visible={miT > 0.05} t={miT} className="flex flex-col">
          <div className="flex-1 rounded-2xl bg-white border-2 border-teal-700 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-block px-4 py-1 rounded-full bg-teal-100 text-teal-950 text-[15px] font-black">
                17 Eylül 1176
              </div>
              <h3 className="text-[28px] font-black text-slate-900 mt-3">Miryokefalon Savaşı</h3>
              <p className="text-[17px] font-semibold text-slate-700 mt-2">
                II. Kılıç Arslan zaferiyle Doğu Roma savunmaya çekildi; Anadolu’nun Türk yurdu olduğu kesinleşti.
              </p>
            </div>
            <CueCard visible={koruyanT > 0.05} t={koruyanT}>
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-300 text-center text-[22px] font-black text-teal-950">
                Vatan Koruyan Zafer
              </div>
            </CueCard>
          </div>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — İLK TÜRK BEYLİKLERİNİN KURULMASI */
export function IkdScene18IlkTurkBeylikleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const b1 = easeOutBack(cueProgress(props, 'Saltuklular', 0.16, 0.32, 0.7));
  const b2 = easeOutBack(cueProgress(props, 'Danişmentliler', 0.32, 0.48, 0.7));
  const b3 = easeOutBack(cueProgress(props, 'Mengücekliler', 0.48, 0.64, 0.7));
  const b4 = easeOutBack(cueProgress(props, 'Artuklular', 0.64, 0.8, 0.7));
  const b5 = easeOutBack(cueProgress(props, 'Çaka Beyliği', 0.8, 0.96, 0.7));

  const cLon = 34.8;
  const cLat = 39.0;
  const zoom = 4.4;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İlk Türk Beylikleri" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <CenteredMarker lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Saltuklular" t={1} color="#0F766E" />
          <CenteredMarker lon={36.55} lat={40.31} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Danişmentliler" t={1} color="#D97706" />
          <CenteredMarker lon={39.49} lat={39.75} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Mengücekliler" t={1} color="#0284C7" />
          <CenteredMarker lon={40.73} lat={37.31} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Artuklular" t={1} color="#7C3AED" />
          <CenteredMarker lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Çaka Beyliği" t={1} color="#E11D48" />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  const list = [
    { name: 'Saltuklular', city: 'Erzurum', t: b1, color: '#0F766E' },
    { name: 'Danişmentliler', city: 'Sivas – Tokat', t: b2, color: '#D97706' },
    { name: 'Mengücekliler', city: 'Erzincan', t: b3, color: '#0284C7' },
    { name: 'Artuklular', city: 'Mardin', t: b4, color: '#7C3AED' },
    { name: 'Çaka Beyliği', city: 'İzmir (Denizcilik)', t: b5, color: '#E11D48' },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Birinci Beylikler Dönemi haritası"
      eyebrow="Birinci Beylikler Dönemi"
      title="Anadolu'da Kurulan İlk Beylikler"
      rightTag="Malazgirt Sonrası"
      caption={b5 > 0.2 ? 'Anadolu’nun dört bir yanında kalıcı Türk beylikleri kuruldu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredMarker lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Saltuklular" t={b1} color="#0F766E" dyLabel={-26} />
            <CenteredMarker lon={36.55} lat={40.31} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Danişmentliler" t={b2} color="#D97706" dyLabel={-26} />
            <CenteredMarker lon={39.49} lat={39.75} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Mengücekliler" t={b3} color="#0284C7" dyLabel={28} />
            <CenteredMarker lon={40.73} lat={37.31} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Artuklular" t={b4} color="#7C3AED" dyLabel={28} />
            <CenteredMarker lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Çaka Beyliği" t={b5} color="#E11D48" dyLabel={26} />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-2.5 min-h-0">
          {list.map((b) => (
            <CueCard key={b.name} visible={b.t > 0.05} t={b.t}>
              <div className="px-4 py-2.5 rounded-xl bg-white border border-[#D6CCB8] shadow-sm flex items-center justify-between">
                <span className="text-[16px] font-black text-slate-900">{b.name}</span>
                <span className="text-[13px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {b.city}
                </span>
              </div>
            </CueCard>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 — BEYLİKLERİN MİMARİ MİRASI */
export function IkdScene19BeyliklerMimari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const yagT = easeOutCubic(cueProgress(props, 'Yağıbasan Medresesi', 0.16, 0.36, 0.8));
  const divT = easeOutCubic(cueProgress(props, 'Divriği Ulu Camii', 0.38, 0.58, 0.8));
  const malT = easeOutCubic(cueProgress(props, 'Malabadi Köprüsü', 0.58, 0.78, 0.8));
  const mamT = easeOutCubic(cueProgress(props, 'Mama Hatun Külliyesi', 0.78, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Beyliklerin Mimari Mirası" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Yağıbasan • Divriği • Malabadi • Mama Hatun
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İlk Türk beyliklerinin Anadolu'daki mimari eserleri"
      eyebrow="Mimari Miras"
      title="Taşlara Kazınan Kültür"
      rightTag="SB.6.3.4"
      caption={mamT > 0.2 ? 'Beylikler cami, medrese, darüşşifa ve köprülerle Anadolu’yu imar etti' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-4 gap-4 items-stretch">
        <div className="flex flex-col min-h-0">
          <PhotoFrame
            file="yagibasan-medresesi.jpg"
            alt="Yağıbasan Medresesi"
            badge="Danişmentliler"
            caption="Yağıbasan Medresesi"
            zoomT={yagT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={divT > 0.05} t={divT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="divrigi-ulu-camii.jpg"
            alt="Divriği Ulu Camii ve Darüşşifası"
            badge="Mengücekliler"
            caption="Divriği Ulu Camii"
            zoomT={divT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={malT > 0.05} t={malT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="malabadi-koprusu.jpg"
            alt="Malabadi Köprüsü"
            badge="Artuklular"
            caption="Malabadi Köprüsü"
            zoomT={malT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={mamT > 0.05} t={mamT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="mama-hatun-kulliyesi.jpg"
            alt="Mama Hatun Külliyesi"
            badge="Saltuklular"
            caption="Mama Hatun Külliyesi"
            zoomT={mamT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 — ÇAKA BEYLİĞİ VE DENİZCİLİK */
export function IkdScene20CakaBeyligi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const izmirT = easeOutCubic(cueProgress(props, 'Çaka Beyliği', 0.2, 0.45, 0.8));
  const y1081T = easeOutBack(cueProgress(props, '1081 yılında', 0.45, 0.72, 0.8));
  const routeT = easeInOutCubic(cueProgress(props, 'denizcilik tarihi', 0.72, 0.95, 0.8));

  const cLon = 26.8;
  const cLat = 38.6;
  const zoom = lerp(5.4, 6.2, izmirT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Çaka Beyliği ve 1081 İlk Türk Donanması" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.8}>
          <CenteredMarker lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={5.8} label="1081 Çaka Beyliği" t={1} color="#0284C7" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Çaka Beyliği ve 1081 yılında ilk Türk donanmasının kuruluşu"
      eyebrow="1081 • Ege Denizi"
      title="Türklerde Denizciliğin Başlangıcı"
      rightTag="Çaka Beyliği"
      caption={routeT > 0.2 ? '1081 yılında İzmir’de ilk Türk donanması kuruldu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[27.14, 38.42]} to={[26.1, 39.1]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={routeT} color="#0284C7" strokeWidth={4.5} arcLift={-18} />
            <CenteredArcRoute from={[27.14, 38.42]} to={[26.1, 38.35]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={routeT} color="#0284C7" strokeWidth={4.5} arcLift={18} />
            <CenteredMarker lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İzmir (Çaka Beyliği)" t={Math.max(0.5, izmirT)} color="#0284C7" anchor="start" dxLabel={10} dyLabel={28} pulse />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-3 min-h-0">
          <PhotoFrame
            file="turk-denizcilik.jpg"
            alt="Ortaçağ denizcilik ve donanma temsili"
            badge="Tarihsel Denizcilik"
            caption="Ortaçağ Akdeniz/Ege gemi örneği"
            imgHeightClass="h-[225px]"
          />

          <CueCard visible={y1081T > 0.05} t={y1081T}>
            <div className="p-4 rounded-2xl bg-sky-50 border-2 border-sky-400 flex items-center gap-3">
              <Anchor className="w-8 h-8 text-sky-800 shrink-0" />
              <div>
                <div className="text-[20px] font-black text-sky-950">1081 • İlk Türk Donanması</div>
                <div className="text-[14px] font-semibold text-slate-700">Denizcilik tarihimizin başlangıcı</div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 21 — HAÇLI SEFERLERİ */
export function IkdScene21HacliSeferleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kudusT = easeOutCubic(cueProgress(props, 'Kudüs’ü geri almaktı', 0.2, 0.44, 0.8));
  const bizansT = easeOutCubic(cueProgress(props, 'Bizans’a yardım', 0.44, 0.64, 0.8));
  const anadoluT = easeInOutCubic(cueProgress(props, 'Anadolu’da da', 0.64, 0.82, 0.8));
  const savunmaT = easeOutBack(cueProgress(props, 'savunmak zorunda kaldı', 0.82, 0.96, 0.8));

  const cLon = 33.8;
  const cLat = 36.8;
  const zoom = 3.2;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Haçlı Seferleri" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <CenteredArcRoute from={[28.97, 41.0]} to={[35.2, 31.77]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={1} color="#DC2626" strokeWidth={4} />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Haçlı Seferlerinin amaçları ve Anadolu üzerindeki etkileri"
      eyebrow="XI-XIII. Yüzyıl"
      title="Haçlı Seferleri"
      rightTag="Anadolu Savunması"
      caption={savunmaT > 0.2 ? 'Türkiye Selçukluları Haçlı Seferlerine karşı Anadolu’yu savundu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[25.8, 41.5]} to={[28.97, 41.0]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={bizansT} color="#DC2626" strokeWidth={4} arcLift={-22} />
            <CenteredArcRoute from={[28.97, 41.0]} to={[35.2, 31.77]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={anadoluT} color="#DC2626" strokeWidth={4} arcLift={-20} />

            <CenteredMarker lon={25.8} lat={41.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Avrupa'dan Geliş" t={0.9} color="#475569" anchor="start" dxLabel={8} dyLabel={-24} />
            <CenteredMarker lon={28.97} lat={41.0} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bizans" t={bizansT} color="#7C3AED" dyLabel={26} />
            <CenteredMarker lon={35.2} lat={31.77} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Kudüs" t={kudusT} color="#D97706" dyLabel={26} />
            <CenteredMarker lon={32.49} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Selçuklu Savunması" t={savunmaT} color="#0F766E" dyLabel={-24} pulse />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={kudusT > 0.05} t={kudusT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="text-[16px] font-black text-amber-950">Dinî Amaç</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">Kudüs’ü geri alma hedefi</div>
            </div>
          </CueCard>

          <CueCard visible={bizansT > 0.05} t={bizansT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="text-[16px] font-black text-slate-900">Siyasi Amaç</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">Bizans’a askerî yardım sağlama</div>
            </div>
          </CueCard>

          <CueCard visible={savunmaT > 0.05} t={savunmaT}>
            <div className="p-4 rounded-2xl bg-teal-50 border-2 border-teal-600/60 shadow-sm flex items-center gap-3">
              <Shield className="w-7 h-7 text-teal-800 shrink-0" />
              <div className="text-[15px] font-black text-teal-950">Türkiye Selçukluları Anadolu’yu savundu</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
