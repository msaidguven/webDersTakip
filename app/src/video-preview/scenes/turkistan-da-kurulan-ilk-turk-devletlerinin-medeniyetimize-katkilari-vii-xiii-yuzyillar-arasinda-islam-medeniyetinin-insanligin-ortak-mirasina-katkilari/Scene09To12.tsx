'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  drawDash,
  FONT_FAMILY,
  InfoPill,
  PALETTE,
  round2,
  SceneBackdrop,
  SceneCaption,
  SceneHeader,
  useCueSfx,
} from './shared';

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 09 – MEDİNE VESİKASI VE DÖRT HALİFE DÖNEMİ (process-flow)
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene09MedineVesikasiDortHalife(props: PreviewSceneProps) {
  const vesikaP = easeOutCubic(cueProgress(props, 'farklı toplumsal ve dinî', 0.06, 0.34, 1.2));
  const compileP = easeOutCubic(cueProgress(props, 'Hz. Ebu Bekir döneminde', 0.34, 0.56, 1.0));
  const copyP = easeOutCubic(cueProgress(props, 'Hz. Osman döneminde çoğaltıldı', 0.52, 0.72, 1.0));
  const omarP = easeOutCubic(cueProgress(props, 'kadılık teşkilatı, Beytülmal', 0.70, 0.94, 1.2));

  useCueSfx(omarP > 0.4, props.isPlaying, 'pop', 's09-omar', 0.14, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s09" accent={PALETTE.turq} secondary={PALETTE.goldBright} variant="paper" />
      <SceneHeader eyebrow="09 · Hukuk ve Kurumlar" title="Medine Vesikası ve Dört Halife Dönemi" accent={PALETTE.turq} />

      {/* Left: Medine Vesikası parchment relationship network */}
      <g transform="translate(88, 152)">
        <rect x="0" y="0" width="520" height="340" rx="22" fill={PALETTE.parchment} stroke={PALETTE.parchmentBorder} strokeWidth="2.5" />
        <text x="260" y="42" textAnchor="middle" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Medine Vesikası
        </text>
        <text x="260" y="68" textAnchor="middle" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
          İlk yazılı anayasal belgelerden biri
        </text>

        {/* Connecting community peace lines */}
        <g opacity={round2(Math.max(0.25, vesikaP))}>
          <line x1="120" y1="150" x2="400" y2="150" stroke={PALETTE.turq} strokeWidth="3.5" {...drawDash(280, vesikaP)} />
          <line x1="120" y1="150" x2="260" y2="256" stroke={PALETTE.turq} strokeWidth="3.5" {...drawDash(180, vesikaP)} />
          <line x1="400" y1="150" x2="260" y2="256" stroke={PALETTE.turq} strokeWidth="3.5" {...drawDash(180, vesikaP)} />
        </g>

        {[
          { x: 120, y: 150, label: 'Grup A' },
          { x: 400, y: 150, label: 'Grup B' },
          { x: 260, y: 256, label: 'Ortak Barış' },
        ].map((g) => (
          <g key={g.label}>
            <circle cx={g.x} cy={g.y} r="36" fill={PALETTE.surface} stroke={PALETTE.turq} strokeWidth="3" />
            <text x={g.x} y={g.y + 6} textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
              {g.label}
            </text>
          </g>
        ))}

        <InfoPill x={100} y={294} w={320} h={34} text="Ortak Sorumluluk ve Güvenlik" fill={PALETTE.turqSoft} textColor={PALETTE.turq} stroke={PALETTE.turqBorder} fontSize={18} />
      </g>

      {/* Right: Dört Halife institutional flow */}
      <g transform="translate(636, 152)">
        {/* Hz. Ebu Bekir */}
        <g opacity={round2(Math.max(0.25, compileP))}>
          <rect x="0" y="0" width="556" height="96" rx="18" fill={PALETTE.surface} stroke={PALETTE.info} strokeWidth="2.2" />
          <rect x="20" y="24" width="44" height="48" rx="6" fill={PALETTE.infoSoft} stroke={PALETTE.info} strokeWidth="2.5" />
          <line x1="28" y1="40" x2="56" y2="40" stroke={PALETTE.infoDark} strokeWidth="2" />
          <line x1="28" y1="54" x2="52" y2="54" stroke={PALETTE.infoDark} strokeWidth="2" />
          <text x="84" y="42" fill={PALETTE.infoDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
            Hz. Ebu Bekir Dönemi
          </text>
          <text x="84" y="72" fill={PALETTE.ink} fontSize="18" fontWeight="700" fontFamily={FONT_FAMILY}>
            Kur&apos;an-ı Kerim kitap hâline getirildi (Mushaf).
          </text>
        </g>

        {/* Hz. Osman */}
        <g transform="translate(0, 114)" opacity={round2(Math.max(0.25, copyP))}>
          <rect x="0" y="0" width="556" height="96" rx="18" fill={PALETTE.surface} stroke={PALETTE.petrol} strokeWidth="2.2" />
          <rect x="18" y="30" width="32" height="40" rx="5" fill={PALETTE.petrolSoft} stroke={PALETTE.petrol} strokeWidth="2" />
          <rect x="30" y="22" width="32" height="40" rx="5" fill={PALETTE.petrolSoft} stroke={PALETTE.petrol} strokeWidth="2" />
          <text x="84" y="42" fill={PALETTE.petrolDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
            Hz. Osman Dönemi
          </text>
          <text x="84" y="72" fill={PALETTE.ink} fontSize="18" fontWeight="700" fontFamily={FONT_FAMILY}>
            Kur&apos;an-ı Kerim nüshaları çoğaltıldı.
          </text>
        </g>

        {/* Hz. Ömer */}
        <g transform="translate(0, 228)" opacity={round2(Math.max(0.25, omarP))}>
          <rect x="0" y="0" width="556" height="112" rx="18" fill={PALETTE.surface} stroke={PALETTE.resultDark} strokeWidth="2.5" />
          <text x="24" y="38" fill={PALETTE.resultDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
            Hz. Ömer Dönemi · Kurumsallaşma
          </text>
          <InfoPill x={24} y={56} w={132} h={38} text="Kadılık" fill={PALETTE.resultSoft} textColor={PALETTE.resultDark} stroke={PALETTE.result} fontSize={18} />
          <InfoPill x={170} y={56} w={152} h={38} text="Beytülmal" fill={PALETTE.resultSoft} textColor={PALETTE.resultDark} stroke={PALETTE.result} fontSize={18} />
          <InfoPill x={336} y={56} w={196} h={38} text="Hicri Takvim (622)" fill={PALETTE.ink} fontSize={18} />
        </g>
      </g>

      <SceneCaption text="Toplumsal sözleşme ve düzenli kurumlar birlikte gelişti" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 10 – EMEVÎLER VE ENDÜLÜS EMEVÎLERİ (timeline-map)
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene10EmevilerVeEndulus(props: PreviewSceneProps) {
  const abdulP = easeOutCubic(cueProgress(props, 'Abdülmelik döneminde', 0.08, 0.28, 1.0));
  const coinP = easeOutCubic(cueProgress(props, 'ilk müstakil İslam parası', 0.22, 0.42, 1.0));
  const langP = easeOutCubic(cueProgress(props, 'Arapça resmî dil', 0.36, 0.56, 1.0));
  const routeP = easeInOutCubic(cueProgress(props, 'Endülüs Emevîleri', 0.52, 0.74, 1.3));
  const cordobaP = easeOutCubic(cueProgress(props, 'Kurtuba Ulu Camii', 0.70, 0.94, 1.1));

  useCueSfx(routeP > 0.35, props.isPlaying, 'tick', 's10-route', 0.14, 1.05);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s10" accent={PALETTE.turq} secondary={PALETTE.warnDark} variant="map" />
      <SceneHeader eyebrow="10 · Emevîler ve Endülüs" title="Emevîler ve Endülüs Emevîleri" accent={PALETTE.turq} />

      {/* Top map spanning Cordoba (west) <-> Damascus (east) */}
      <g transform="translate(88, 152)">
        <rect x="0" y="0" width="1104" height="248" rx="22" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
        {/* Simplified Mediterranean basin */}
        <path
          d="M 80 122 Q 240 60 480 86 Q 720 68 990 120 Q 920 198 620 190 Q 320 202 80 122 Z"
          fill="#E0F2FE"
          opacity="0.7"
        />

        {/* Route line moving East -> West */}
        <path
          d="M 900 132 Q 560 72 220 112"
          fill="none"
          stroke={PALETTE.turq}
          strokeWidth="4.5"
          {...drawDash(740, routeP)}
        />

        {/* East: Damascus / Abdülmelik */}
        <g transform="translate(895, 132)" opacity={round2(Math.max(0.3, abdulP))}>
          <circle cx="0" cy="0" r="14" fill={PALETTE.warnDark} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="38" textAnchor="middle" fill={PALETTE.ink} fontSize="19" fontWeight="900" fontFamily={FONT_FAMILY}>
            Şam · Emevîler
          </text>
          {/* Islamic coin drawing */}
          <g transform="translate(-140, -108)" opacity={round2(Math.max(0.25, coinP))}>
            <circle cx="46" cy="46" r="34" fill={PALETTE.goldSoft} stroke={PALETTE.gold} strokeWidth="3.5" />
            <circle cx="46" cy="46" r="24" fill="none" stroke={PALETTE.gold} strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="46" y="52" textAnchor="middle" fill={PALETTE.gold} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
              Dinar
            </text>
          </g>
        </g>

        {/* West: Cordoba / Endülüs */}
        <g transform="translate(215, 112)" opacity={round2(Math.max(0.25, routeP))}>
          <circle cx="0" cy="0" r="14" fill={PALETTE.turq} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="38" textAnchor="middle" fill={PALETTE.ink} fontSize="19" fontWeight="900" fontFamily={FONT_FAMILY}>
            Kurtuba · Endülüs
          </text>
        </g>

        {/* Cordoba double-tier arches drawing */}
        <g transform="translate(360, 108)" opacity={round2(Math.max(0.2, cordobaP))}>
          <rect x="0" y="0" width="220" height="118" rx="12" fill={PALETTE.parchment} stroke={PALETTE.parchmentBorder} strokeWidth="2" />
          {[36, 90, 144].map((ax) => (
            <g key={ax}>
              <path d={`M ${ax} 96 L ${ax} 52 Q ${ax + 20} 26 ${ax + 40} 52 L ${ax + 40} 96`} fill="none" stroke={PALETTE.errorDark} strokeWidth="4" {...drawDash(120, cordobaP)} />
              <line x1={ax} y1="96" x2={ax} y2="112" stroke={PALETTE.ink} strokeWidth="3" />
            </g>
          ))}
          <text x="110" y="109" textAnchor="middle" fill={PALETTE.ink} fontSize="16" fontWeight="800" fontFamily={FONT_FAMILY}>
            Kurtuba Ulu Camii
          </text>
        </g>

        {/* Official language pill */}
        <g opacity={round2(Math.max(0.2, langP))}>
          <InfoPill x={612} y={182} w={236} text="Arapça: Resmî Dil" fill={PALETTE.ink} fontSize={18} />
        </g>
      </g>

      {/* Bottom: Mevali policy comparison strip */}
      <g transform="translate(88, 418)">
        <rect x="0" y="0" width="1104" height="76" rx="18" fill={PALETTE.errorSoft} stroke={PALETTE.error} strokeWidth="2" />
        <text x="32" y="34" fill={PALETTE.errorDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Mevali Politikası (Emevîler)
        </text>
        <text x="32" y="60" fill={PALETTE.ink} fontSize="18" fontWeight="700" fontFamily={FONT_FAMILY}>
          Arap olmayan Müslümanlara uygulanan ayrımcılık → Abbâsîler bu yaklaşımı terk etti.
        </text>
      </g>

      <SceneCaption text="Abdülmelik idari reformları; Endülüs ise kütüphane ve mimari mirasıyla öne çıktı" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 11 – BEYTÜLHİKME: BİLGİ NASIL ORTAK MİRAS OLDU? (interface-simulation)
 * Flagship scene: Greek, Indian & Persian manuscripts flowing into Arabic
 * translation desk and expanding into a shared knowledge network.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene11Beytulhikme(props: PreviewSceneProps) {
  const baghdadP = easeOutCubic(cueProgress(props, 'Bağdat', 0.04, 0.20, 0.9));
  const booksP = easeOutCubic(cueProgress(props, 'farklı medeniyetlerden gelen', 0.20, 0.44, 1.1));
  const transP = easeInOutCubic(cueProgress(props, 'Arapçaya çevriliyor', 0.42, 0.70, 1.3));
  const netP = easeInOutCubic(cueProgress(props, 'korunuyor ve geliştiriliyordu', 0.68, 0.96, 1.3));

  useCueSfx(netP > 0.55, props.isPlaying, 'victory', 's11-net', 0.14, 1.0);

  const sources = [
    { y: 170, label: 'Yunan Eserleri', sub: 'Geometri & Felsefe', color: PALETTE.info, bg: PALETTE.infoSoft },
    { y: 274, label: 'Hint Eserleri', sub: 'Sayı & Matematik', color: PALETTE.warnDark, bg: PALETTE.warnSoft },
    { y: 378, label: 'İran & Diğer', sub: 'Astronomi & Tıp', color: PALETTE.resultDark, bg: PALETTE.resultSoft },
  ];

  const networkNodes = [
    { x: 960, y: 215, label: 'Matematik' },
    { x: 1110, y: 270, label: 'Astronomi' },
    { x: 960, y: 405, label: 'Tıp' },
    { x: 1105, y: 385, label: 'Felsefe' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s11" accent={PALETTE.petrol} secondary={PALETTE.info} variant="grid" />
      <SceneHeader eyebrow="11 · Bilim Merkezi" title="Beytülhikme: Bilgi Nasıl Ortak Miras Oldu?" accent={PALETTE.petrol} rightTag="Bağdat · Abbâsîler" />

      {/* Left: 3 Source manuscripts opening */}
      <g opacity={round2(Math.max(0.25, booksP))}>
        {sources.map((s) => (
          <g key={s.label} transform={`translate(76, ${s.y})`}>
            <rect x="0" y="0" width="256" height="84" rx="16" fill={PALETTE.surface} stroke={s.color} strokeWidth="2.5" />
            <rect x="14" y="16" width="52" height="52" rx="10" fill={s.bg} stroke={s.color} strokeWidth="2" />
            <line x1="26" y1="34" x2="54" y2="34" stroke={s.color} strokeWidth="2.5" />
            <line x1="26" y1="48" x2="50" y2="48" stroke={s.color} strokeWidth="2.5" />
            <text x="80" y="38" fill={PALETTE.ink} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
              {s.label}
            </text>
            <text x="80" y="64" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              {s.sub}
            </text>
          </g>
        ))}
      </g>

      {/* Flowing translation curves from 3 manuscripts -> Center desk */}
      <g>
        {sources.map((s, idx) => (
          <path
            key={`f-${idx}`}
            d={`M 332 ${s.y + 42} C 390 ${s.y + 42}, 405 316, 466 316`}
            fill="none"
            stroke={s.color}
            strokeWidth="4"
            strokeLinecap="round"
            {...drawDash(220, transP)}
          />
        ))}
      </g>

      {/* Center: Beytülhikme translation & synthesis desk */}
      <g transform="translate(466, 200)" opacity={round2(Math.max(0.35, baghdadP))}>
        <rect x="0" y="0" width="320" height="232" rx="24" fill={PALETTE.surface} stroke={PALETTE.petrol} strokeWidth="4" />
        <rect x="0" y="0" width="320" height="54" rx="24" fill={PALETTE.petrol} />
        <text x="160" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          BEYTÜLHİKME
        </text>
        <text x="160" y="96" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          1. Koruma &amp; Toplama
        </text>
        <text x="160" y="138" textAnchor="middle" fill={PALETTE.infoDark} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          2. Arapçaya Tercüme
        </text>
        <text x="160" y="180" textAnchor="middle" fill={PALETTE.resultDark} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          3. İnceleme &amp; Geliştirme
        </text>
        <InfoPill x={52} y={196} w={216} h={28} text="Bilgi Sentez Merkezi" fill={PALETTE.petrolSoft} textColor={PALETTE.petrolDark} fontSize={16} />
      </g>

      {/* Outgoing lines into expanding shared knowledge network */}
      <g>
        {networkNodes.map((n, i) => (
          <g key={n.label}>
            <line
              x1="786"
              y1="316"
              x2={round2(lerp(786, n.x, netP))}
              y2={round2(lerp(316, n.y, netP))}
              stroke={PALETTE.petrol}
              strokeWidth="3.5"
              strokeDasharray="7 5"
              opacity={round2(netP)}
            />
            {i < networkNodes.length - 1 && (
              <line
                x1={n.x}
                y1={n.y}
                x2={networkNodes[i + 1].x}
                y2={networkNodes[i + 1].y}
                stroke={PALETTE.borderStrong}
                strokeWidth="2"
                opacity={round2(netP)}
              />
            )}
            <g opacity={round2(Math.max(0.2, netP))}>
              <circle cx={n.x} cy={n.y} r="44" fill={PALETTE.surface} stroke={PALETTE.turq} strokeWidth="3" />
              <text x={n.x} y={n.y + 6} textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
                {n.label}
              </text>
            </g>
          </g>
        ))}
      </g>

      <SceneCaption text="Bilim tek bir toplumun değil, insanlığın ortak bilgi birikiminin ürünüdür" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 12 – İBN-İ SİNA VE TIP BİLİMİ (macro-focus)
 * Includes Abbâsî Kâdı'l-kudâtlık institutional note.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene12IbniSinaVeTip(props: PreviewSceneProps) {
  const coverP = easeOutCubic(cueProgress(props, 'İbn-i Sina', 0.06, 0.24, 0.9));
  const openP = easeInOutCubic(cueProgress(props, 'el-Kânûn fi', 0.22, 0.44, 1.1));
  const flowP = easeOutCubic(cueProgress(props, 'sistemli biçimde', 0.38, 0.62, 1.0));
  const europeP = easeInOutCubic(cueProgress(props, 'Avrupa', 0.58, 0.80, 1.2));
  const qadiP = easeOutCubic(cueProgress(props, "kâdı'l-kudâtlık", 0.78, 0.96, 0.9));

  useCueSfx(hasReachedCue(props, 'Avrupa', 0.58), props.isPlaying, 'pop', 's12-eu', 0.14, 1.1);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s12" accent={PALETTE.petrol} secondary={PALETTE.result} variant="paper" />
      <SceneHeader eyebrow="12 · Tıp ve Bilim" title="İbn-i Sina ve el-Kânûn fi't-Tıbb" accent={PALETTE.petrol} />

      {/* Left: Open medical manuscript */}
      <g transform="translate(88, 152)" opacity={round2(Math.max(0.3, coverP))}>
        <rect x="0" y="0" width="540" height="316" rx="22" fill={PALETTE.parchment} stroke={PALETTE.parchmentBorder} strokeWidth="2.5" />
        {/* Book spine */}
        <line x1="270" y1="24" x2="270" y2="292" stroke={PALETTE.gold} strokeWidth="4" />
        {/* Left page */}
        <text x="135" y="64" textAnchor="middle" fill={PALETTE.ink} fontSize="21" fontWeight="900" fontFamily={FONT_FAMILY}>
          İbn-i Sina
        </text>
        <text x="135" y="96" textAnchor="middle" fill={PALETTE.petrolDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          el-Kânûn fi&apos;t-Tıbb
        </text>
        <circle cx="135" cy="182" r="54" fill={PALETTE.petrolSoft} stroke={PALETTE.petrol} strokeWidth="2.5" />
        <text x="135" y="188" textAnchor="middle" fill={PALETTE.petrolDark} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
          Tıp İlmi
        </text>
        {/* Right page: Systematic medical steps */}
        <g opacity={round2(Math.max(0.25, openP * flowP + 0.2))}>
          {[
            { y: 68, text: '1. Gözlem' },
            { y: 136, text: '2. Teşhis' },
            { y: 204, text: '3. Tedavi' },
          ].map((step) => (
            <g key={step.text} transform={`translate(308, ${step.y})`}>
              <rect x="0" y="0" width="196" height="48" rx="12" fill={PALETTE.surface} stroke={PALETTE.result} strokeWidth="2" />
              <text x="98" y="31" textAnchor="middle" fill={PALETTE.resultDark} fontSize="19" fontWeight="800" fontFamily={FONT_FAMILY}>
                {step.text}
              </text>
            </g>
          ))}
        </g>
      </g>

      {/* Right: Diffusion arc to European universities */}
      <g transform="translate(664, 152)">
        <rect x="0" y="0" width="528" height="316" rx="22" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
        <text x="264" y="42" textAnchor="middle" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Kültürlerarası Tıp Eğitimi Ağı
        </text>

        <path
          d="M 105 208 Q 264 78 424 162"
          fill="none"
          stroke={PALETTE.info}
          strokeWidth="5"
          strokeLinecap="round"
          {...drawDash(390, europeP)}
        />
        <circle cx="105" cy="208" r="36" fill={PALETTE.petrolSoft} stroke={PALETTE.petrol} strokeWidth="3" />
        <text x="105" y="214" textAnchor="middle" fill={PALETTE.petrolDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          İslam
        </text>
        <circle cx="424" cy="162" r="46" fill={PALETTE.infoSoft} stroke={PALETTE.info} strokeWidth="3" opacity={round2(Math.max(0.25, europeP))} />
        <text x="424" y="160" textAnchor="middle" fill={PALETTE.infoDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Avrupa
        </text>
        <text x="424" y="182" textAnchor="middle" fill={PALETTE.muted} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
          Üniv.
        </text>
        <InfoPill x={84} y={258} w={360} h={36} text="Yüzyıllarca Temel Tıp Kaynağı" fill={PALETTE.infoSoft} textColor={PALETTE.infoDark} fontSize={18} />
      </g>

      {/* Bottom Abbasid judicial bridge note: Kâdı'l-kudâtlık */}
      <g transform="translate(88, 480)" opacity={round2(Math.max(0.25, qadiP))}>
        <InfoPill x={0} y={0} w={1104} h={36} text="Abbâsî Yargı Kurumu: Kâdı'l-kudâtlık (Baş Kadılık)" fill={PALETTE.stoneSoft} textColor={PALETTE.ink} stroke={PALETTE.borderStrong} fontSize={18} />
      </g>

      <SceneCaption y={544} text="İbn-i Sina'nın eseri farklı toplumların tıp eğitimini derinden etkiledi" />
    </svg>
  );
}
