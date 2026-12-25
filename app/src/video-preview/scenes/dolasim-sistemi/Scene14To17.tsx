'use client';

import React from 'react';
import { cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CircBackdrop, DS_COLORS, DS_FONT, SceneHeader, ThinkBadge } from './shared';

/** Sahne 14: Bir ünite umut */
export function Scene14BirUniteUmut(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'Türk Kızılay', fallbackProgress: 0.401 },
    { phrase: 'on sekiz ile altmış', fallbackProgress: 0.486 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bir ünite umut">
      <CircBackdrop id="s14" accent={DS_COLORS.rich} secondary={DS_COLORS.success} />
      <SceneHeader title="Bir Ünite Umut" subtitle="Gönüllü kan bağışı • Türk Kızılay" />

      {/* Left: Donation illustration (original SVG, no emblem/logo) */}
      <g transform="translate(88, 190)" fontFamily={DS_FONT}>
        <rect width="500" height="390" rx="28" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
        {/* Recliner chair */}
        <path d="M100,260 L290,260 L340,180 L380,196 L320,300 L100,300 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Donor silhouette */}
        <circle cx="290" cy="148" r="24" fill="#FDE6C4" stroke="#92400E" strokeWidth="2" />
        <rect x="205" y="182" width="76" height="58" rx="18" fill={DS_COLORS.poor} />
        {/* Blood bag (original simple icon) */}
        <path d="M220,224 C170,224 140,210 132,175" fill="none" stroke={DS_COLORS.rich} strokeWidth="4" />
        <rect x="104" y="114" width="56" height="72" rx="12" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
        <rect x="110" y="140" width="44" height="40" rx="8" fill={DS_COLORS.rich} />
        <text x="250" y="346" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
          {st.stage >= 1 ? 'Türk Kızılay yürütür' : 'Gönüllü kan bağışı'}
        </text>
        <text x="250" y="372" textAnchor="middle" fill={DS_COLORS.muted} fontSize="16" fontWeight="600">
          Ameliyat • Kaza • Kan hastalığı
        </text>
      </g>

      {/* Right: 3 criteria cards */}
      <g transform="translate(626, 190)" fontFamily={DS_FONT}>
        {[
          { title: '18–65 Yaş', sub: 'İlk bağışta üst sınır daha düşüktür (61’den gün almamış olmak)', bg: DS_COLORS.richSoft, border: DS_COLORS.rich, fg: DS_COLORS.richDark },
          { title: 'En az 50 kg', sub: 'Bağışçının sağlığını korumak için temel vücut ağırlığı sınırı', bg: DS_COLORS.poorSoft, border: DS_COLORS.poor, fg: DS_COLORS.poorDark },
          { title: 'Sağlık Kontrolü', sub: 'Bulaşıcı/ağır hastalık olmamalı; son karar sağlık kontrolüyle verilir', bg: DS_COLORS.successSoft, border: DS_COLORS.success, fg: DS_COLORS.successDark },
        ].map((card, i) => (
          <g key={card.title} transform={`translate(0, ${i * 136})`}>
            <rect width="566" height="118" rx="22" fill={card.bg} stroke={card.border} strokeWidth="3" />
            <text x="28" y="48" fill={card.fg} fontSize="25" fontWeight="800">
              {card.title}
            </text>
            <text x="28" y="84" fill={DS_COLORS.ink} fontSize="16.5" fontWeight="600">
              {card.sub}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 15: Dayanışma zinciri (FB.7.3.4a) */
export function Scene15DayanismaZinciri(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'O halde ihtiyaç', fallbackProgress: 0.259 },
    { phrase: 'Tanımadığımız insanlara', fallbackProgress: 0.585 },
  ]);

  const links = [
    { title: '1. Kanın kaynağı insan', sub: 'Fabrikada üretilemez', color: DS_COLORS.rich, bg: DS_COLORS.richSoft },
    { title: '2. Gönüllü bağış', sub: 'İhtiyaç duyan bağışçıya güvenir', color: DS_COLORS.poor, bg: DS_COLORS.poorSoft },
    { title: '3. Güçlü dayanışma', sub: 'Tanımadığımız birine destek', color: DS_COLORS.success, bg: DS_COLORS.successSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Dayanışma zinciri">
      <CircBackdrop id="s15" accent={DS_COLORS.success} secondary={DS_COLORS.poor} />
      <SceneHeader title="Dayanışma Zinciri" subtitle="Neden–sonuç temellendirmesi" accent={DS_COLORS.success} />

      <g transform="translate(88, 250)" fontFamily={DS_FONT}>
        {links.map((item, i) => (
          <g key={item.title} transform={`translate(${i * 384}, 0)`}>
            <rect width="336" height="220" rx="28" fill={item.bg} stroke={st.stage >= i ? item.color : DS_COLORS.borderSoft} strokeWidth="3.5" />
            <text x="168" y="88" textAnchor="middle" fill={DS_COLORS.ink} fontSize="24" fontWeight="800">
              {item.title}
            </text>
            <text x="168" y="138" textAnchor="middle" fill={DS_COLORS.body} fontSize="19" fontWeight="600">
              {item.sub}
            </text>
            {i < 2 ? (
              <path d="M342,110 L378,110 M366,98 L378,110 L366,122" fill="none" stroke={DS_COLORS.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 16: Çelişkiyi yakala (FB.7.3.4b, c) */
export function Scene16CeliskiyiYakala(props: PreviewSceneProps) {
  const showFix = hasReachedCue(props, 'Herkesten beklediği', 0.354);
  const showCampaign = hasReachedCue(props, 'Sen bir kampanya', 0.606);
  const showExampleCall = hasReachedCue(props, 'Bugünkü bağışın', 0.903);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çelişkiyi yakala">
      <CircBackdrop id="s16" accent={DS_COLORS.violet} secondary={DS_COLORS.accentDark} />
      <SceneHeader title="Çelişkiyi Yakala" subtitle="Tutarlı fikir ve kampanya çağrısı" accent={DS_COLORS.violet} />

      <g fontFamily={DS_FONT}>
        {/* Two conflicting parts of the quote */}
        <g transform="translate(88, 194)">
          <rect width="530" height="148" rx="24" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="3" />
          <text x="265" y="64" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="26" fontWeight="800">
            “Herkes bağış yapsın.”
          </text>
          <text x="265" y="106" textAnchor="middle" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
            Genel kural beklentisi
          </text>
        </g>

        <g transform="translate(662, 194)">
          <rect width="530" height="148" rx="24" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
          <text x="265" y="58" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="23" fontWeight="800">
            “Sağlıklıyım, yetişkinim
          </text>
          <text x="265" y="90" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="23" fontWeight="800">
            ama ben yapmam.”
          </text>
          <text x="265" y="122" textAnchor="middle" fill={DS_COLORS.body} fontSize="17" fontWeight="600">
            Kendini dışarıda tutma
          </text>
        </g>

        {/* Resolution after pause 1 */}
        {showFix ? (
          <g transform="translate(88, 376)">
            <rect width="1104" height="106" rx="22" fill={DS_COLORS.successSoft} stroke={DS_COLORS.success} strokeWidth="3" />
            <text x="552" y="44" textAnchor="middle" fill={DS_COLORS.successDark} fontSize="22" fontWeight="800">
              Çelişki: Herkesten beklediği davranışın dışında kendini tutuyor.
            </text>
            <text x="552" y="80" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
              Tutarlı fikir: Uygunsam ben de sorumluluk alabilirim. Bağış gönüllüdür.
            </text>
          </g>
        ) : (
          <ThinkBadge x={640} y={428} label="Çelişki nerede?" />
        )}

        {/* Campaign prompt / example after pause 2 */}
        {showCampaign ? (
          <g transform="translate(88, 508)">
            <rect width="1104" height="92" rx="22" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="3" />
            <text x="552" y="38" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="19" fontWeight="800">
              {showExampleCall ? 'Örnek kampanya çağrısı' : 'Sen olsan nasıl çağrı yapardın?'}
            </text>
            <text x="552" y="72" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
              {showExampleCall
                ? '“Bugünkü bağışın, yarın tanımadığın birine umut olsun.”'
                : 'Kendi çağrı cümleni aklından geçir...'}
            </text>
          </g>
        ) : null}
      </g>
    </svg>
  );
}

/** Sahne 17: Organ bağışı */
export function Scene17OrganBagisi(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'Bağış, kişinin', fallbackProgress: 0.306 },
    { phrase: 'Nakilde cinsiyet', fallbackProgress: 0.598 },
  ]);

  const steps = [
    { badge: '1. Kim?', title: '18+ ve akli dengesi yerinde', sub: 'Her birey organ bağışçısı olabilir.', color: DS_COLORS.teal, bg: DS_COLORS.tealSoft },
    { badge: '2. Nasıl Onay?', title: 'Kendi iradesi veya aile onayı', sub: 'Vefat sonrası ailenin onayı gerekir.', color: DS_COLORS.poor, bg: DS_COLORS.poorSoft },
    { badge: '3. Nakilde Ölçüt', title: 'Aciliyet • kan ve doku uyumu', sub: 'Cinsiyet, ırk, din, maddi durum ayrımı yok.', color: DS_COLORS.success, bg: DS_COLORS.successSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Organ bağışı">
      <CircBackdrop id="s17" accent={DS_COLORS.teal} secondary={DS_COLORS.success} />
      <SceneHeader title="Organ Bağışı" subtitle="Etik ölçütler ve toplumsal sorumluluk" accent={DS_COLORS.teal} />

      <g transform="translate(88, 224)" fontFamily={DS_FONT}>
        {steps.map((s, i) => (
          <g key={s.badge} transform={`translate(${i * 380}, 0)`}>
            <rect width="344" height="320" rx="26" fill={s.bg} stroke={st.stage >= i ? s.color : DS_COLORS.borderSoft} strokeWidth="3" />
            <rect x="28" y="34" width="168" height="38" rx="19" fill={s.color} />
            <text x="112" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
              {s.badge}
            </text>
            <text x="28" y="138" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
              {s.title}
            </text>
            <text x="28" y="192" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
              {s.sub}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
