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
 * SCENE 05 – KUT, KURULTAY VE TÖRE (process-flow)
 * Authority line physically stops at the Töre legal boundary.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene05KutKurultayTore(props: PreviewSceneProps) {
  const kutP = easeOutCubic(cueProgress(props, 'Gök Tanrı', 0.08, 0.28, 1.0));
  const kurultayP = easeOutCubic(cueProgress(props, 'Kurultay veya toy', 0.28, 0.48, 1.0));
  const hatunP = easeOutCubic(cueProgress(props, 'hatun da', 0.46, 0.64, 0.9));
  const toreP = easeOutCubic(cueProgress(props, 'Töre ise adalet', 0.62, 0.80, 1.0));
  const limitP = easeInOutCubic(cueProgress(props, 'yetkilerini de sınırlandırırdı', 0.78, 0.96, 1.0));

  useCueSfx(limitP > 0.7, props.isPlaying, 'impact', 's05-stop', 0.16, 0.9);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s05" accent={PALETTE.petrol} secondary={PALETTE.warnDark} variant="grid" />
      <SceneHeader eyebrow="05 · Devlet Yönetimi" title="Kut, Kurultay ve Töre" accent={PALETTE.petrol} />

      {/* Top Kut beam descending to Kağan seal */}
      <g opacity={round2(Math.max(0.25, kutP))}>
        <InfoPill x={490} y={146} w={300} text="KUT · Yönetme Yetkisi İnancı" fill={PALETTE.warnSoft} textColor={PALETTE.warnDark} stroke={PALETTE.warnBorder} fontSize={18} />
        <line x1="640" y1="186" x2="640" y2={round2(lerp(186, 268, kutP))} stroke={PALETTE.warnDark} strokeWidth="4" strokeDasharray="7 5" />
      </g>

      {/* Center Kağan seal */}
      <g transform="translate(640, 326)">
        <circle cx="0" cy="0" r="58" fill={PALETTE.surface} stroke={PALETTE.petrol} strokeWidth="4" />
        <polygon points="0,-32 14,-10 38,-14 22,8 28,28 0,16 -28,28 -22,8 -38,-14 -14,-10" fill={PALETTE.petrolSoft} stroke={PALETTE.petrol} strokeWidth="2.5" />
        <text x="0" y="79" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Kağan
        </text>
      </g>

      {/* Left: Kurultay / Toy council ring + Hatun */}
      <g transform="translate(245, 326)" opacity={round2(Math.max(0.25, kurultayP))}>
        <circle cx="0" cy="0" r="96" fill={PALETTE.surface} stroke={PALETTE.info} strokeWidth="3" strokeDasharray="10 6" />
        <circle cx="0" cy="0" r="54" fill={PALETTE.infoSoft} stroke={PALETTE.info} strokeWidth="2.5" />
        <text x="0" y="6" textAnchor="middle" fill={PALETTE.infoDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Kurultay
        </text>
        <text x="0" y="124" textAnchor="middle" fill={PALETTE.muted} fontSize="18" fontWeight="700" fontFamily={FONT_FAMILY}>
          (Toy · Meclis)
        </text>
        {/* Hatun node */}
        <g opacity={round2(Math.max(0.2, hatunP))}>
          <circle cx="0" cy="-96" r="24" fill={PALETTE.petrol} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="-90" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
            H
          </text>
          <InfoPill x={-70} y={-152} w={140} text="Hatun" fill={PALETTE.petrol} fontSize={18} />
        </g>
        {/* Link to Kağan */}
        <line x1="96" y1="0" x2={round2(lerp(96, 335, kurultayP))} y2="0" stroke={PALETTE.info} strokeWidth="3.5" />
      </g>

      {/* Right: Töre tablet with 4 principles + Yargu */}
      <g transform="translate(888, 196)" opacity={round2(Math.max(0.25, toreP))}>
        <rect x="0" y="0" width="304" height="270" rx="20" fill={PALETTE.surface} stroke={PALETTE.resultDark} strokeWidth="3.5" />
        <rect x="0" y="0" width="304" height="54" rx="20" fill={PALETTE.resultDark} />
        <text x="152" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          TÖRE (Hukuk)
        </text>
        {['Adalet', 'İyilik', 'Eşitlik', 'İnsanlık'].map((p, idx) => (
          <g key={p} transform={`translate(28, ${76 + idx * 38})`}>
            <circle cx="10" cy="0" r="6" fill={PALETTE.result} />
            <text x="28" y="6" fill={PALETTE.ink} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
              {p}
            </text>
          </g>
        ))}
        <InfoPill x={28} y={214} w={248} h={38} text="Yargı Organı: Yargu" fill={PALETTE.resultSoft} textColor={PALETTE.resultDark} stroke={PALETTE.result} fontSize={18} />
      </g>

      {/* Authority arrow hitting Töre legal boundary and stopping */}
      <g>
        <line
          x1="700"
          y1="326"
          x2={round2(lerp(700, 874, limitP))}
          y2="326"
          stroke={PALETTE.ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {limitP > 0.65 && (
          <g>
            <line x1="876" y1="268" x2="876" y2="384" stroke={PALETTE.error} strokeWidth="6" strokeLinecap="round" />
            <InfoPill x={708} y={348} w={158} h={36} text="Yetki Sınırı" fill={PALETTE.errorSoft} textColor={PALETTE.errorDark} stroke={PALETTE.error} fontSize={18} />
          </g>
        )}
      </g>

      <SceneCaption text="Kut yönetme yetkisi inancıdır; Töre ise bu yetkiyi sınırlayan hukuk düzenidir" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 06 – ONLUK SİSTEM VE TÜRK ORDU YAPISI (data-visualization)
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene06OnlukSistemVeOrdu(props: PreviewSceneProps) {
  const tenP = easeOutCubic(cueProgress(props, 'onluk sistem', 0.06, 0.28, 1.0));
  const tierP = easeInOutCubic(cueProgress(props, 'on, yüz, bin ve tümen', 0.24, 0.50, 1.3));
  const armyP = easeOutCubic(cueProgress(props, 'ordu-millet anlayışı', 0.46, 0.66, 0.9));
  const retreatP = easeInOutCubic(cueProgress(props, 'sahte geri çekilme', 0.62, 0.82, 1.1));
  const pincerP = easeInOutCubic(cueProgress(props, 'pusu önemli', 0.78, 0.96, 1.1));

  useCueSfx(pincerP > 0.6, props.isPlaying, 'tick', 's06-pincer', 0.14, 1.2);

  const bars = [
    { label: 'Onluk', value: '10', w: 90, color: PALETTE.turq },
    { label: 'Yüzlük', value: '100', w: 170, color: PALETTE.info },
    { label: 'Binlik', value: '1.000', w: 265, color: PALETTE.petrol },
    { label: 'Tümen', value: '10.000', w: 365, color: PALETTE.ink },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s06" accent={PALETTE.petrol} secondary={PALETTE.info} variant="grid" />
      <SceneHeader eyebrow="06 · Ordu Teşkilatı" title="Onluk Sistem ve Turan Taktiği" accent={PALETTE.petrol} rightTag="MÖ 209 · Mete Han" />

      {/* Left: 10-dot base & hierarchical bar chart */}
      <g transform="translate(88, 152)">
        <rect x="0" y="0" width="540" height="340" rx="22" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
        <text x="28" y="42" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Onluk Birim Hiyerarşisi
        </text>
        {/* 10 individual dots */}
        <g transform="translate(28, 60)" opacity={round2(Math.max(0.3, tenP))}>
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={14 + i * 32} cy="12" r="9" fill={PALETTE.petrol} />
          ))}
        </g>
        {/* Bars */}
        {bars.map((b, i) => {
          const prog = easeOutCubic(Math.max(0, Math.min(1, tierP * 1.4 - i * 0.18)));
          const y = 104 + i * 50;
          return (
            <g key={b.label} transform={`translate(28, ${y})`}>
              <text x="0" y="26" fill={PALETTE.ink} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
                {b.label}
              </text>
              <rect x="92" y="4" width={round2(Math.max(12, b.w * prog))} height="30" rx="8" fill={b.color} />
              <text
                x={round2(104 + Math.max(12, b.w * prog))}
                y="26"
                fill={PALETTE.muted}
                fontSize="18"
                fontWeight="800"
                fontFamily={FONT_FAMILY}
                opacity={round2(prog)}
              >
                {b.value}
              </text>
            </g>
          );
        })}
        <g opacity={round2(Math.max(0.25, armyP))}>
          <InfoPill x={28} y={292} w={250} h={34} text="Ordu-Millet Anlayışı" fill={PALETTE.petrolSoft} textColor={PALETTE.petrolDark} stroke={PALETTE.petrolBorder} fontSize={18} />
        </g>
      </g>

      {/* Right: Schematic Turan tactic (non-violent vector movement) */}
      <g transform="translate(656, 152)">
        <rect x="0" y="0" width="536" height="340" rx="22" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
        <text x="28" y="42" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Turan Taktiği (Şematik)
        </text>
        {/* Center bait force pulling back */}
        <rect
          x={round2(lerp(220, 220, retreatP))}
          y={round2(lerp(136, 220, retreatP))}
          width="96"
          height="38"
          rx="10"
          fill={PALETTE.petrol}
        />
        <text
          x="268"
          y={round2(lerp(161, 245, retreatP))}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="800"
          fontFamily={FONT_FAMILY}
        >
          Merkez
        </text>
        {/* Opposing arrow advancing into trap */}
        <path
          d={`M 268 74 L 268 ${round2(lerp(98, 178, retreatP))}`}
          stroke={PALETTE.warnDark}
          strokeWidth="4"
          strokeDasharray="6 5"
        />
        <circle cx="268" cy={round2(lerp(98, 178, retreatP))} r="11" fill={PALETTE.warnDark} />

        {/* Left & right pincer arcs closing around center */}
        <path
          d="M 105 245 Q 88 118 232 104"
          fill="none"
          stroke={PALETTE.info}
          strokeWidth="5"
          strokeLinecap="round"
          {...drawDash(220, pincerP)}
        />
        <path
          d="M 431 245 Q 448 118 304 104"
          fill="none"
          stroke={PALETTE.info}
          strokeWidth="5"
          strokeLinecap="round"
          {...drawDash(220, pincerP)}
        />
        <text x="108" y="276" textAnchor="middle" fill={PALETTE.infoDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Sol Kanat
        </text>
        <text x="428" y="276" textAnchor="middle" fill={PALETTE.infoDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Sağ Kanat
        </text>
        <InfoPill x={136} y={292} w={264} h={34} text={pincerP > 0.4 ? 'Kuşatma Tamamlandı' : 'Sahte Geri Çekilme'} fill={pincerP > 0.4 ? PALETTE.resultSoft : PALETTE.infoSoft} textColor={pincerP > 0.4 ? PALETTE.resultDark : PALETTE.infoDark} fontSize={18} />
      </g>

      <SceneCaption text="Düzenli onluk yapı, savunmayı ve taktiksel hareketi kolaylaştırdı" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 07 – TÜRK TOPLUMU, EKONOMİ VE BALBAL (interface-simulation)
 * 3-tab interactive view: Oguş→Devlet, Economy/Smithing, Balbal vs Stone Statue.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene07ToplumEkonomiBalbal(props: PreviewSceneProps) {
  const econActive = hasReachedCue(props, 'at ve koyun yetiştiriciliğini', 0.42);
  const balbalActive = hasReachedCue(props, 'her insan biçimli taş heykel', 0.72);
  const activeTab = balbalActive ? 2 : econActive ? 1 : 0;

  const ringP = easeOutCubic(cueProgress(props, 'boyların birleşmesiyle millet', 0.16, 0.38, 1.2));
  const smithP = easeOutCubic(cueProgress(props, 'kılıç, mızrak ve temren', 0.54, 0.70, 1.0));
  const balbalP = easeOutCubic(cueProgress(props, 'her insan biçimli taş heykel', 0.72, 0.94, 1.0));

  useCueSfx(activeTab === 2, props.isPlaying, 'pop', 's07-balbal', 0.14, 1.0);

  const tabs = ['1. Toplumsal Yapı', '2. Ekonomi ve Maden', '3. Balbal Ayrımı'];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s07" accent={PALETTE.petrol} secondary={PALETTE.warnDark} variant="grid" />
      <SceneHeader eyebrow="07 · Toplum ve Kültür" title="Türk Toplumu, Ekonomi ve Balbal" accent={PALETTE.petrol} />

      {/* Interactive panel shell */}
      <g transform="translate(88, 150)">
        <rect x="0" y="0" width="1104" height="342" rx="22" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
        {/* Tab bar */}
        <g transform="translate(24, 18)">
          {tabs.map((t, i) => {
            const on = i === activeTab;
            return (
              <g key={t} transform={`translate(${i * 356}, 0)`}>
                <rect x="0" y="0" width="344" height="44" rx="12" fill={on ? PALETTE.petrol : PALETTE.surfaceSoft} />
                <text
                  x="172"
                  y="28"
                  textAnchor="middle"
                  fill={on ? '#FFFFFF' : PALETTE.muted}
                  fontSize="18"
                  fontWeight="800"
                  fontFamily={FONT_FAMILY}
                >
                  {t}
                </text>
              </g>
            );
          })}
        </g>

        {/* TAB 0: Concentric Oguş -> Sülale -> Boy -> Millet -> Devlet */}
        {activeTab === 0 && (
          <g transform="translate(552, 200)">
            {[
              { r: 122, label: 'Devlet', color: '#0F766E', fill: '#CCFBF1' },
              { r: 96, label: 'Millet', color: '#0284C7', fill: '#E0F2FE' },
              { r: 72, label: 'Boy', color: '#D97706', fill: '#FEF3C7' },
              { r: 48, label: 'Sülale', color: '#059669', fill: '#D1FAE5' },
              { r: 26, label: 'Oguş', color: '#0F172A', fill: '#FFFFFF' },
            ].map((ring, idx) => {
              const p = easeOutCubic(Math.max(0.2, Math.min(1, ringP * 1.4 - (4 - idx) * 0.14)));
              return (
                <g key={ring.label} opacity={round2(p)}>
                  <circle cx="0" cy="0" r={round2(ring.r * lerp(0.85, 1, p))} fill={ring.fill} stroke={ring.color} strokeWidth="2.5" />
                  <text
                    x={idx === 4 ? 0 : ring.r + 145}
                    y={idx === 4 ? 6 : -70 + idx * 35}
                    textAnchor={idx === 4 ? 'middle' : 'start'}
                    fill={ring.color}
                    fontSize="20"
                    fontWeight="800"
                    fontFamily={FONT_FAMILY}
                  >
                    {ring.label}
                  </text>
                </g>
              );
            })}
            <text x="-380" y="-12" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
              Aileden Devlete
            </text>
            <text x="-380" y="20" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              Oguşlar birleşerek
            </text>
            <text x="-380" y="46" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              devlet düzenini kurar.
            </text>
          </g>
        )}

        {/* TAB 1: Pastoral economy & metallurgy */}
        {activeTab === 1 && (
          <g transform="translate(48, 92)">
            <rect x="0" y="0" width="480" height="216" rx="18" fill={PALETTE.resultSoft} stroke={PALETTE.result} strokeWidth="2" />
            <text x="28" y="42" fill={PALETTE.resultDark} fontSize="23" fontWeight="900" fontFamily={FONT_FAMILY}>
              Hayvancılık (Bozkır Ekonomisi)
            </text>
            <text x="28" y="84" fill={PALETTE.ink} fontSize="20" fontWeight="700" fontFamily={FONT_FAMILY}>
              • At ve koyun yetiştiriciliği
            </text>
            <text x="28" y="122" fill={PALETTE.ink} fontSize="20" fontWeight="700" fontFamily={FONT_FAMILY}>
              • Deri, yün ve et ürünleri
            </text>
            <text x="28" y="160" fill={PALETTE.ink} fontSize="20" fontWeight="700" fontFamily={FONT_FAMILY}>
              • Mevsimsel otlak göçleri
            </text>

            <rect x="528" y="0" width="480" height="216" rx="18" fill={PALETTE.warnSoft} stroke={PALETTE.warnDark} strokeWidth="2" opacity={round2(Math.max(0.35, smithP))} />
            <text x="556" y="42" fill={PALETTE.warnDark} fontSize="23" fontWeight="900" fontFamily={FONT_FAMILY}>
              Demircilik ve Madencilik
            </text>
            {/* Sword, spear, arrowhead icons drawn */}
            <g transform="translate(566, 78)" stroke={PALETTE.ink} strokeWidth="3.5" strokeLinecap="round" fill="none">
              <line x1="20" y1="90" x2="110" y2="12" {...drawDash(125, smithP)} />
              <line x1="42" y1="54" x2="66" y2="76" />
              <text x="65" y="118" textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" stroke="none" fontFamily={FONT_FAMILY}>Kılıç</text>

              <line x1="170" y1="95" x2="235" y2="12" {...drawDash(115, smithP)} />
              <polygon points="235,8 223,28 241,28" fill={PALETTE.ink} stroke="none" />
              <text x="205" y="118" textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" stroke="none" fontFamily={FONT_FAMILY}>Mızrak</text>

              <polygon points="348,18 330,68 348,58 366,68" fill={PALETTE.warnDark} stroke="none" />
              <text x="348" y="118" textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" stroke="none" fontFamily={FONT_FAMILY}>Temren</text>
            </g>
          </g>
        )}

        {/* TAB 2: Balbal vs Human-shaped Stone Statue */}
        {activeTab === 2 && (
          <g transform="translate(48, 92)" opacity={round2(Math.max(0.35, balbalP))}>
            <rect x="0" y="0" width="480" height="216" rx="18" fill={PALETTE.stoneSoft} stroke={PALETTE.stone} strokeWidth="2" />
            {/* Simple upright balbal stone */}
            <path d="M 88 182 L 80 56 Q 112 36 140 58 L 132 182 Z" fill="#CBD5E1" stroke={PALETTE.ink} strokeWidth="2.5" />
            <text x="180" y="64" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
              Balbal Taşı
            </text>
            <text x="180" y="100" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              Anıt etrafına dikilen
            </text>
            <text x="180" y="128" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              yalın taş dikitler.
            </text>

            <rect x="528" y="0" width="480" height="216" rx="18" fill={PALETTE.infoSoft} stroke={PALETTE.info} strokeWidth="2" />
            {/* Carved stone statue silhouette (stylized, clearly separate) */}
            <path d="M 608 182 L 604 102 L 668 102 L 664 182 Z" fill="#94A3B8" stroke={PALETTE.ink} strokeWidth="2.5" />
            <circle cx="636" cy="76" r="22" fill="#94A3B8" stroke={PALETTE.ink} strokeWidth="2.5" />
            <line x1="616" y1="138" x2="656" y2="138" stroke={PALETTE.ink} strokeWidth="2" />
            <text x="708" y="64" fill={PALETTE.infoDark} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
              Taş Heykel
            </text>
            <text x="708" y="100" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              İşlenmiş insan biçimli
            </text>
            <text x="708" y="128" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              heykeller ayrı değerlendirilir.
            </text>
          </g>
        )}
      </g>

      <SceneCaption text="Her insan biçimli taş heykel, kesin olarak balbal sayılmaz" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 08 – SUFFE, KÜTTÂB VE EĞİTİMİN KURUMSALLAŞMASI (macro-focus)
 * Includes early Tıbb-ı Nebevî / Hendek Savaşı health tent note.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene08SuffeVeKuttab(props: PreviewSceneProps) {
  const planP = easeOutCubic(cueProgress(props, 'Mescid-i Nebevî', 0.06, 0.28, 1.0));
  const suffeP = easeInOutCubic(cueProgress(props, 'arka kısmında bulunan Suffe', 0.26, 0.50, 1.1));
  const kuttabP = easeOutCubic(cueProgress(props, 'Küttâb adı verilen', 0.50, 0.74, 1.0));
  const tentP = easeOutCubic(cueProgress(props, 'Tıbb-ı Nebevî', 0.74, 0.96, 1.0));

  useCueSfx(suffeP > 0.5, props.isPlaying, 'tick', 's08-suffe', 0.14, 1.1);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s08" accent={PALETTE.turq} secondary={PALETTE.result} variant="arch" />
      <SceneHeader eyebrow="08 · Eğitim ve Sağlık" title="Suffe, Küttâb ve Eğitimin Kurumsallaşması" accent={PALETTE.turq} />

      {/* Left: Mescid-i Nebevî schematic architectural plan zooming into Suffe */}
      <g transform="translate(88, 152)">
        <rect x="0" y="0" width="548" height="340" rx="22" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
        <text x="28" y="40" fill={PALETTE.ink} fontSize="21" fontWeight="900" fontFamily={FONT_FAMILY}>
          Mescid-i Nebevî (Şematik Plan)
        </text>
        {/* Outer courtyard */}
        <rect
          x="64"
          y="64"
          width="420"
          height="226"
          rx="10"
          fill={PALETTE.parchment}
          stroke={PALETTE.ink}
          strokeWidth="3"
          opacity={round2(Math.max(0.3, planP))}
        />
        {/* Suffe shaded rear section */}
        <rect
          x="80"
          y="80"
          width="388"
          height="74"
          rx="8"
          fill={PALETTE.turqSoft}
          stroke={PALETTE.turq}
          strokeWidth={suffeP > 0.2 ? 4 : 2}
        />
        <text x="274" y="124" textAnchor="middle" fill={PALETTE.turq} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          SUFFE (İlk Eğitim Alanı)
        </text>
        {/* Inner courtyard */}
        <text x="274" y="226" textAnchor="middle" fill={PALETTE.muted} fontSize="20" fontWeight="700" fontFamily={FONT_FAMILY}>
          Açık Avlu
        </text>
        <InfoPill x={136} y={298} w={276} h={32} text="Bilgi ve Öğrenme Mekânı" fill={PALETTE.turq} fontSize={18} />
      </g>

      {/* Right top: Küttâb */}
      <g transform="translate(664, 152)" opacity={round2(Math.max(0.25, kuttabP))}>
        <rect x="0" y="0" width="528" height="160" rx="20" fill={PALETTE.surface} stroke={PALETTE.info} strokeWidth="2.5" />
        {/* Wooden writing slate */}
        <rect x="28" y="34" width="90" height="92" rx="10" fill={PALETTE.infoSoft} stroke={PALETTE.info} strokeWidth="2.5" />
        <line x1="44" y1="60" x2="100" y2="60" stroke={PALETTE.infoDark} strokeWidth="3" />
        <line x1="44" y1="80" x2="94" y2="80" stroke={PALETTE.infoDark} strokeWidth="3" />
        <line x1="44" y1="100" x2="84" y2="100" stroke={PALETTE.infoDark} strokeWidth="3" />
        <text x="142" y="64" fill={PALETTE.infoDark} fontSize="24" fontWeight="900" fontFamily={FONT_FAMILY}>
          Küttâb
        </text>
        <text x="142" y="98" fill={PALETTE.ink} fontSize="19" fontWeight="700" fontFamily={FONT_FAMILY}>
          Okuma yazma ve temel dinî bilgiler
        </text>
        <text x="142" y="128" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
          Çocuklara yönelik düzenli eğitim ortamı
        </text>
      </g>

      {/* Right bottom: Tıbb-ı Nebevî & Hendek Savaşı health tent */}
      <g transform="translate(664, 332)" opacity={round2(Math.max(0.25, tentP))}>
        <rect x="0" y="0" width="528" height="160" rx="20" fill={PALETTE.surface} stroke={PALETTE.result} strokeWidth="2.5" />
        {/* Simple tent icon */}
        <polygon points="73,36 28,118 118,118" fill={PALETTE.resultSoft} stroke={PALETTE.resultDark} strokeWidth="2.5" />
        <rect x="66" y="76" width="14" height="30" rx="3" fill={PALETTE.resultDark} />
        <rect x="58" y="84" width="30" height="14" rx="3" fill={PALETTE.resultDark} />
        <text x="142" y="64" fill={PALETTE.resultDark} fontSize="23" fontWeight="900" fontFamily={FONT_FAMILY}>
          Tıbb-ı Nebevî & Sağlık Çadırı
        </text>
        <text x="142" y="98" fill={PALETTE.ink} fontSize="19" fontWeight="700" fontFamily={FONT_FAMILY}>
          Hendek Savaşı&apos;nda yaralı bakımı
        </text>
        <text x="142" y="128" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
          Erken dönem bakım uygulaması (modern hastane değil)
        </text>
      </g>

      <SceneCaption text="Erken dönemde düzenli eğitim ve bakım mekânları oluşmaya başladı" />
    </svg>
  );
}
