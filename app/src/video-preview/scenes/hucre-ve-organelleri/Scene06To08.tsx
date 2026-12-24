'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnimalCellModel, BIO_COLORS, BioHeader, BioLabBg, PlantCellModel } from './shared';

/** SAHNE 6 — HÜCREYE YAKINDAN BAKALIM */
export function HvScene06HucreyeYakindanBakis(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stage = cueStage(props, [
    { phrase: 'hücre zarı', fallbackProgress: 0.45 },
    { phrase: 'sitoplazma', fallbackProgress: 0.68 },
    { phrase: 'çekirdek', fallbackProgress: 0.85 },
  ]).stage;

  const hiMap: Record<number, 'all' | 'membrane' | 'cytoplasm' | 'nucleus'> = {
    0: 'all',
    1: 'membrane',
    2: 'cytoplasm',
    3: 'nucleus',
  };

  const parts = [
    { id: 1, title: 'Hücre Zarı', desc: 'Dış sınırı oluşturur, korur ve madde geçişini kontrol eder.', color: BIO_COLORS.rose },
    { id: 2, title: 'Sitoplazma', desc: 'Hücre içini dolduran yarı akışkan yaşam ortamıdır.', color: BIO_COLORS.teal },
    { id: 3, title: 'Çekirdek', desc: 'Hücrenin yönetim ve kalıtım merkezidir.', color: BIO_COLORS.purple },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.teal} />
      <BioHeader
        title="Hücreye Yakından Bakalım"
        subtitle="Canlıların yapısını oluşturan en küçük yapı birimi"
        thumbnail={thumbnail}
        accent={BIO_COLORS.teal}
      />

      <AnimalCellModel x={420} y={385} scale={1.38} highlight={hiMap[stage] ?? 'all'} />

      {parts.map((p, idx) => (
        <g key={p.id} transform={`translate(760, ${220 + idx * 124})`} opacity={1}>
          <rect
            width="430"
            height="100"
            rx="18"
            fill={BIO_COLORS.panel}
            stroke={p.color}
            strokeWidth="2.8"
          />
          <circle cx="36" cy="50" r="18" fill={p.color} />
          <text x="36" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            {p.id}
          </text>
          <text x="72" y="42" fill={BIO_COLORS.ink} fontSize="22" fontWeight="800">
            {p.title}
          </text>
          <foreignObject x="72" y="52" width="336" height="44">
            <div style={{ color: BIO_COLORS.muted, fontSize: '14px', lineHeight: '1.3', fontWeight: 600, fontFamily: 'system-ui, sans-serif' }}>
              {p.desc}
            </div>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}

/** SAHNE 7 — HÜCRE ZARI VE HÜCRE DUVARI */
export function HvScene07ZarVeDuvar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const particleT = easeInOutCubic(cueProgress(props, 'Seçici geçirgen', 0.35, 0.85, 2.0));
  const wallT = easeInOutCubic(cueProgress(props, 'hücre duvarı', 0.6, 0.92, 1.2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.purple} />
      <BioHeader
        title="Hücre Zarı ve Hücre Duvarı"
        subtitle="Seçici geçirgen zar ve dayanıklı dış duvar"
        thumbnail={thumbnail}
        accent={BIO_COLORS.purple}
      />

      {/* Sol kart: Seçici geçirgen hücre zarı + okul güvenliği analojisi */}
      <g transform="translate(80, 155)">
        <rect width="535" height="450" rx="24" fill={BIO_COLORS.panel} stroke={BIO_COLORS.purple} strokeWidth="2.8" />
        <text x="267" y="46" textAnchor="middle" fill={BIO_COLORS.purple} fontSize="24" fontWeight="800">
          Hücre Zarı (Seçici Geçirgen)
        </text>
        <text x="267" y="76" textAnchor="middle" fill={BIO_COLORS.muted} fontSize="16" fontWeight="600">
          Okul girişindeki güvenlik görevlisi gibi kontrol sağlar
        </text>

        {/* Zar kesiti */}
        <rect x="248" y="110" width="38" height="230" rx="18" fill="#DDD6FE" stroke={BIO_COLORS.purple} strokeWidth="4" />
        {/* Geçebilen küçük parçacıklar */}
        <circle cx={lerp(130, 390, particleT)} cy="168" r="14" fill={BIO_COLORS.teal} />
        <text x="115" y="173" textAnchor="end" fill={BIO_COLORS.teal} fontSize="15" fontWeight="800">Su ✓</text>
        <circle cx={lerp(130, 365, particleT)} cy="226" r="14" fill={BIO_COLORS.green} />
        <text x="115" y="231" textAnchor="end" fill={BIO_COLORS.green} fontSize="15" fontWeight="800">Besin ✓</text>
        {/* Geçemeyen büyük parçacık */}
        <circle cx={lerp(130, 214, particleT)} cy="292" r="24" fill={BIO_COLORS.redSoft} stroke={BIO_COLORS.red} strokeWidth="3" />
        <text x={lerp(130, 214, particleT)} y="298" textAnchor="middle" fill={BIO_COLORS.red} fontSize="18" fontWeight="900">✕</text>

        <rect x="36" y="368" width="463" height="58" rx="14" fill={BIO_COLORS.purpleSoft} />
        <text x="267" y="403" textAnchor="middle" fill="#4C1D95" fontSize="18" fontWeight="800">
          Bütün hücrelerde bulunur • Madde giriş-çıkışını denetler
        </text>
      </g>

      {/* Sağ kart: Bitki hücresi duvarı */}
      <g transform="translate(665, 155)">
        <rect width="535" height="450" rx="24" fill={BIO_COLORS.panel} stroke={BIO_COLORS.green} strokeWidth="2.8" />
        <text x="267" y="46" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="24" fontWeight="800">
          Hücre Duvarı (Bitki Hücresinde)
        </text>
        <text x="267" y="76" textAnchor="middle" fill={BIO_COLORS.muted} fontSize="16" fontWeight="600">
          Hücre zarının dışında yer alan sert koruyucu tabaka
        </text>

        <PlantCellModel x={267} y={236} scale={0.78} highlight={wallT > 0.2 ? 'wall' : 'all'} />

        <rect x="36" y="368" width="463" height="58" rx="14" fill={BIO_COLORS.greenSoft} />
        <text x="267" y="403" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="18" fontWeight="800">
          Dayanıklılık ve köşeli şekil kazandırır
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 8 — SİTOPLAZMA VE ÇEKİRDEK */
export function HvScene08SitoplazmaVeCekirdek(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dnaT = easeInOutCubic(cueProgress(props, 'DNA', 0.55, 0.9, 1.2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.purple} />
      <BioHeader
        title="Sitoplazma ve Çekirdek"
        subtitle="Yaşamsal faaliyetlerin ortamı ve kalıtım merkezi"
        thumbnail={thumbnail}
        accent={BIO_COLORS.purple}
      />

      {/* Sol: Sitoplazma */}
      <g transform="translate(80, 165)">
        <rect width="535" height="440" rx="24" fill={BIO_COLORS.panel} stroke={BIO_COLORS.teal} strokeWidth="2.8" />
        <text x="267" y="46" textAnchor="middle" fill={BIO_COLORS.teal} fontSize="24" fontWeight="800">
          Sitoplazma
        </text>
        <AnimalCellModel x={267} y={220} scale={0.86} highlight="cytoplasm" />
        <rect x="36" y="356" width="463" height="60" rx="14" fill={BIO_COLORS.tealSoft} />
        <text x="267" y="392" textAnchor="middle" fill="#115E59" fontSize="17" fontWeight="700">
          Yarı akışkandır • Organeller burada yaşamsal görev yapar
        </text>
      </g>

      {/* Sağ: Çekirdek ve DNA */}
      <g transform="translate(665, 165)">
        <rect width="535" height="440" rx="24" fill={BIO_COLORS.panel} stroke={BIO_COLORS.purple} strokeWidth="2.8" />
        <text x="267" y="46" textAnchor="middle" fill={BIO_COLORS.purple} fontSize="24" fontWeight="800">
          Çekirdek ve DNA
        </text>

        <circle cx="205" cy="212" r="105" fill="#EDE9FE" stroke={BIO_COLORS.purple} strokeWidth="4" />
        {/* DNA sarmalı */}
        <g transform={`translate(205, 212) scale(${lerp(0.92, 1.05, dnaT)})`}>
          <path d="M -30 -60 C 30 -35 -30 -5 30 20 C -30 45 30 65 0 70" fill="none" stroke={BIO_COLORS.purple} strokeWidth="6" strokeLinecap="round" />
          <path d="M 30 -60 C -30 -35 30 -5 -30 20 C 30 45 -30 65 0 70" fill="none" stroke={BIO_COLORS.blue} strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Kalıtsal özellik örnekleri */}
        <g transform="translate(335, 152)">
          <rect width="165" height="54" rx="12" fill={BIO_COLORS.blueSoft} stroke={BIO_COLORS.blue} strokeWidth="2" />
          <text x="82" y="33" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="700">
            Kedi göz rengi
          </text>
        </g>
        <g transform="translate(335, 224)">
          <rect width="165" height="54" rx="12" fill={BIO_COLORS.greenSoft} stroke={BIO_COLORS.green} strokeWidth="2" />
          <text x="82" y="33" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="15" fontWeight="700">
            Yaprak şekli
          </text>
        </g>

        <rect x="36" y="356" width="463" height="60" rx="14" fill={BIO_COLORS.purpleSoft} />
        <text x="267" y="392" textAnchor="middle" fill="#4C1D95" fontSize="17" fontWeight="700">
          Yönetim ve kalıtım merkezi • Kalıtsal bilgiler DNA’da
        </text>
      </g>
    </svg>
  );
}
