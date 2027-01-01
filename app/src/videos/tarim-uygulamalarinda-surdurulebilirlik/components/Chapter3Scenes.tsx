'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { PALETTE } from '../data';
import { easeOutCubic, lerp, segProgress } from '../sceneUtils';

interface SceneProps {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}

type SubSceneProps = Omit<SceneProps, 'cue'>;

export function Chapter3Scenes({ cue, progress, frame }: SceneProps) {
  switch (cue) {
    case 'ch3-aqua-vert':
      return <AquaponicsVerticalScene progress={progress} frame={frame} />;
    case 'ch3-agri40':
      return <Agri40Scene progress={progress} frame={frame} />;
    default:
      return <AquaponicsVerticalScene progress={progress} frame={frame} />;
  }
}

function SceneHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <g transform="translate(64, 42)">
      <rect width={Math.max(175, eyebrow.length * 10 + 30)} height="30" rx="15" fill={PALETTE.slate} />
      <text
        x={Math.max(175, eyebrow.length * 10 + 30) / 2}
        y="20"
        textAnchor="middle"
        fill={PALETTE.inkLight}
        fontSize="13"
        fontWeight="900"
        letterSpacing="1.2"
      >
        {eyebrow}
      </text>
      <text x="0" y="66" fill={PALETTE.ink} fontSize="34" fontWeight="900">
        {title}
      </text>
    </g>
  );
}

/**
 * ch3-aqua-vert: Solda kapalı döngülü akuaponik (balık tankı <-> bitki yatağı),
 * Sağda kent içi çok katlı dikey tarım raf kulesi.
 */
function AquaponicsVerticalScene({ frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch3-av-2';
  const flow = (frame.sentenceTimeSec * 44) % 80;
  const fishShift = Math.sin(frame.sentenceTimeSec * 1.4) * 14;

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch3-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 03 • MODERN SİSTEMLER"
        title="Akuaponik Döngü ve Dikey Tarım"
      />

      {/* SOL: AKUAPONİK */}
      <g transform="translate(64, 152)">
        <rect
          width="558"
          height="508"
          rx="26"
          fill={PALETTE.surface}
          stroke={!isSecond ? PALETTE.blueWater : PALETTE.borderDark}
          strokeWidth={!isSecond ? 4 : 2.5}
        />
        <rect x="24" y="22" width="174" height="30" rx="15" fill={PALETTE.blueWater} />
        <text x="111" y="42" textAnchor="middle" fill={PALETTE.inkLight} fontSize="13" fontWeight="900">
          BALIK + BİTKİ DÖNGÜSÜ
        </text>
        <text x="24" y="88" fill={PALETTE.ink} fontSize="28" fontWeight="900">
          Akuaponik Sistem
        </text>

        <g transform="translate(46, 118)">
          {/* Üst: Bitki Yatağı (filtre görevi görür) */}
          <rect x="78" y="34" width="310" height="68" rx="14" fill="#CBD8D0" stroke={PALETTE.ink} strokeWidth="3" />
          <rect x="86" y="42" width="294" height="28" rx="8" fill={PALETTE.soilLight} />
          {/* Bitkiler */}
          {[132, 198, 264, 330].map((px) => (
            <g key={px} transform={`translate(${px}, 42)`}>
              <path d="M 0 0 C -22 -14, -22 -42, -2 -34" fill={PALETTE.green} />
              <path d="M 0 0 C 22 -14, 22 -42, 2 -34" fill={PALETTE.greenLight} />
            </g>
          ))}

          {/* Alt: Balık Tankı */}
          <rect x="78" y="186" width="310" height="128" rx="18" fill={PALETTE.blueWaterPale} stroke={PALETTE.blueWater} strokeWidth="3.5" />
          <rect x="82" y="210" width="302" height="100" rx="14" fill={PALETTE.blueWater} fillOpacity="0.45" />
          {/* Yüzme hareketli balıklar */}
          {[
            { cx: 185 + fishShift, cy: 252, dir: 1 },
            { cx: 295 - fishShift * 0.8, cy: 278, dir: -1 },
          ].map((f, idx) => (
            <g key={idx} transform={`translate(${f.cx}, ${f.cy}) scale(${f.dir}, 1)`}>
              <ellipse rx="24" ry="11" fill={PALETTE.amber} stroke={PALETTE.ink} strokeWidth="1.5" />
              <polygon points="-22,0 -36,-10 -36,10" fill={PALETTE.amberLight} stroke={PALETTE.ink} strokeWidth="1.5" />
              <circle cx="12" cy="-2" r="2.8" fill={PALETTE.ink} />
            </g>
          ))}
          <text x="233" y="203" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="900">
            Balık Tankı
          </text>

          {/* Sol Boru: Besinli Su Yukarı */}
          <path
            d="M 78 250 H 32 V 68 H 78"
            fill="none"
            stroke={PALETTE.amber}
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <path
            d="M 78 250 H 32 V 68 H 78"
            fill="none"
            stroke="#FFF4D6"
            strokeWidth="4"
            strokeDasharray="12 12"
            strokeDashoffset={-flow}
          />
          <rect x="-12" y="138" width="90" height="32" rx="10" fill={PALETTE.amber} />
          <text x="33" y="159" textAnchor="middle" fill={PALETTE.inkLight} fontSize="12" fontWeight="900">
            Besinli Su
          </text>

          {/* Sağ Boru: Temiz Su Aşağı */}
          <path
            d="M 388 68 H 434 V 250 H 388"
            fill="none"
            stroke={PALETTE.green}
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <path
            d="M 388 68 H 434 V 250 H 388"
            fill="none"
            stroke="#E3F5E9"
            strokeWidth="4"
            strokeDasharray="12 12"
            strokeDashoffset={-flow}
          />
          <rect x="390" y="138" width="90" height="32" rx="10" fill={PALETTE.green} />
          <text x="435" y="159" textAnchor="middle" fill={PALETTE.inkLight} fontSize="12" fontWeight="900">
            Temiz Su
          </text>
        </g>

        <text x="34" y="482" fill={PALETTE.inkSoft} fontSize="16" fontWeight="700">
          Atıklar bitkiler için besin olur; temizlenen su balıklara geri döner.
        </text>
      </g>

      {/* SAĞ: DİKEY TARIM KULESİ */}
      <g transform="translate(658, 152)">
        <rect
          width="558"
          height="508"
          rx="26"
          fill={PALETTE.surface}
          stroke={isSecond ? PALETTE.green : PALETTE.borderDark}
          strokeWidth={isSecond ? 4 : 2.5}
        />
        <rect x="24" y="22" width="168" height="30" rx="15" fill={PALETTE.green} />
        <text x="108" y="42" textAnchor="middle" fill={PALETTE.inkLight} fontSize="13" fontWeight="900">
          DAR ALANDA VERİM
        </text>
        <text x="24" y="88" fill={PALETTE.ink} fontSize="28" fontWeight="900">
          Dikey Tarım Kulesi
        </text>

        <g transform="translate(52, 118)">
          {/* Arka plan kent silueti */}
          <g fill="#CBD8D0">
            <rect x="0" y="150" width="60" height="170" rx="4" />
            <rect x="66" y="190" width="44" height="130" rx="4" />
            <rect x="358" y="130" width="54" height="190" rx="4" />
            <rect x="418" y="180" width="42" height="140" rx="4" />
          </g>

          {/* Dikey Sera Çerçevesi */}
          <rect x="118" y="14" width="232" height="308" rx="18" fill="#E3EEE7" stroke={PALETTE.ink} strokeWidth="4" />

          {/* 4 Katlı Üretim Rafları */}
          {[76, 148, 220, 292].map((ry) => (
            <g key={ry}>
              {/* Üst mor-mavi değil yumuşak kehribar büyüme ışığı şeridi */}
              <rect x="136" y={ry - 50} width="196" height="7" rx="3.5" fill={PALETTE.amberLight} />
              <polygon points={`136,${ry - 43} 332,${ry - 43} 342,${ry} 126,${ry}`} fill={PALETTE.amberPale} opacity="0.35" />
              {/* Raf */}
              <rect x="132" y={ry} width="204" height="10" rx="4" fill={PALETTE.slate} />
              {/* Yeşillikler */}
              {[162, 208, 254, 300].map((lx) => (
                <g key={lx} transform={`translate(${lx}, ${ry})`}>
                  <path d="M 0 0 C -14 -8, -14 -24, -2 -20" fill={PALETTE.green} />
                  <path d="M 0 0 C 14 -8, 14 -24, 2 -20" fill={PALETTE.greenLight} />
                </g>
              ))}
            </g>
          ))}

          {/* Sağ rozet: Çok katlı */}
          <g transform="translate(362, 42)">
            <rect width="102" height="62" rx="14" fill={PALETTE.green} />
            <text x="51" y="29" textAnchor="middle" fill={PALETTE.inkLight} fontSize="22" fontWeight="900">
              4×
            </text>
            <text x="51" y="48" textAnchor="middle" fill="#DCF2E3" fontSize="12" fontWeight="700">
              Katlı Alan
            </text>
          </g>
        </g>

        <text x="34" y="482" fill={PALETTE.inkSoft} fontSize="16" fontWeight="700">
          Kentlerde dikey alanlar kullanılarak dar yüzeyde yüksek verim alınır.
        </text>
      </g>
    </svg>
  );
}

/**
 * ch3-agri40: Tarım 4.0 — Uydu + Drone + Toprak Sensörleri + Büyük Veri / Yapay Zekâ
 */
function Agri40Scene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch3-a40-2';
  const droneX = lerp(310, 740, (Math.sin(frame.sentenceTimeSec * 0.9) + 1) / 2);
  const pulse = (frame.sentenceTimeSec * 2) % 1;
  const tCard = easeOutCubic(segProgress(progress, 0.1, 0.7));

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch3-a40-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.slateDarkTop} />
          <stop offset="56%" stopColor="#263B4D" />
          <stop offset="100%" stopColor="#1B3027" />
        </linearGradient>
        <linearGradient id="tu-scan-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60B6EB" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#60B6EB" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch3-a40-bg)" />

      {/* Başlık (Koyu mat arduvaz istisna sahne: yüksek kontrastlı açık mürekkep) */}
      <g transform="translate(64, 42)">
        <rect width="236" height="30" rx="15" fill={PALETTE.amber} />
        <text x="118" y="20" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="900" letterSpacing="1.2">
          BÖLÜM 03 • DİJİTALLEŞME
        </text>
        <text x="0" y="68" fill="#F8FAFC" fontSize="34" fontWeight="900">
          Tarım 4.0: Akıllı ve Hassas Üretim Ekosistemi
        </text>
      </g>

      {/* Hafif yıldız/koordinat çizgileri */}
      <g stroke="#94B5CE" strokeOpacity="0.14" strokeWidth="1.2" fill="none">
        <path d="M 0 180 Q 640 120 1280 180" />
        <path d="M 0 280 Q 640 220 1280 280" />
      </g>

      {/* UYDU */}
      <g transform="translate(215, 198)">
        {/* Güneş kanatları */}
        <rect x="-92" y="-12" width="58" height="24" rx="4" fill="#3B82B6" stroke="#DCEBF7" strokeWidth="2" />
        <rect x="34" y="-12" width="58" height="24" rx="4" fill="#3B82B6" stroke="#DCEBF7" strokeWidth="2" />
        <line x1="-63" y1="-12" x2="-63" y2="12" stroke="#DCEBF7" strokeWidth="1.2" />
        <line x1="63" y1="-12" x2="63" y2="12" stroke="#DCEBF7" strokeWidth="1.2" />
        {/* Gövde */}
        <rect x="-26" y="-20" width="52" height="40" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
        <circle cx="0" cy="0" r="8" fill={PALETTE.amber} />
        {/* İndirilen sinyal konisi */}
        <polygon points="-14,22 14,22 175,305 -125,305" fill="url(#tu-scan-beam)" opacity={isSecond ? 0.8 : 0.45} />
        {/* Etiket */}
        <rect x="-54" y="-58" width="108" height="28" rx="14" fill="#3B82B6" />
        <text x="0" y="-39" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="900">
          UYDU VERİSİ
        </text>
      </g>

      {/* DRONE (Hareketli tarayıcı) */}
      <g transform={`translate(${droneX}, 268)`}>
        {/* Tarama konisi */}
        <polygon points="-24,18 24,18 110,192 -110,192" fill="url(#tu-scan-beam)" />
        {/* Kollar & pervaneler */}
        <line x1="-46" y1="0" x2="46" y2="0" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
        <line x1="-44" y1="-8" x2="-44" y2="2" stroke="#94A3B8" strokeWidth="3" />
        <line x1="44" y1="-8" x2="44" y2="2" stroke="#94A3B8" strokeWidth="3" />
        <line x1="-64" y1="-10" x2="-24" y2="-10" stroke="#60B6EB" strokeWidth="4" strokeLinecap="round" />
        <line x1="24" y1="-10" x2="64" y2="-10" stroke="#60B6EB" strokeWidth="4" strokeLinecap="round" />
        {/* Gövde */}
        <rect x="-20" y="-12" width="40" height="24" rx="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
        <circle cx="0" cy="8" r="6" fill={PALETTE.amber} />
        <rect x="-48" y="-50" width="96" height="26" rx="13" fill={PALETTE.amber} />
        <text x="0" y="-32" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="900">
          DRONE
        </text>
      </g>

      {/* SAĞ: BÜYÜK VERİ & YAPAY ZEKÂ PANELİ */}
      <g transform={`translate(876, ${168 + (1 - tCard) * 10})`}>
        <rect width="340" height="244" rx="22" fill="#0F172A" stroke="#60B6EB" strokeWidth="3" />
        <rect x="20" y="20" width="214" height="28" rx="14" fill="#3B82B6" />
        <text x="127" y="39" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="900">
          BÜYÜK VERİ &amp; YAPAY ZEKÂ
        </text>

        {/* Mini canlı barlar */}
        {[
          { label: 'Toprak Nemi', pct: 0.68, color: PALETTE.blueWaterLight },
          { label: 'Sulama İhtiyacı', pct: 0.34, color: PALETTE.amberLight },
          { label: 'Hassas Verim', pct: 0.86, color: '#4ADE80' },
        ].map((m, i) => (
          <g key={m.label} transform={`translate(22, ${78 + i * 50})`}>
            <text x="0" y="0" fill="#E2E8F0" fontSize="15" fontWeight="800">
              {m.label}
            </text>
            <text x="296" y="0" textAnchor="end" fill={m.color} fontSize="15" fontWeight="900">
              %{Math.round(m.pct * 100)}
            </text>
            <rect x="0" y="10" width="296" height="14" rx="7" fill="#1E293B" />
            <rect x="0" y="10" width={296 * m.pct} height="14" rx="7" fill={m.color} />
          </g>
        ))}
      </g>

      {/* ALT: TARLA KESİTİ + SENSÖRLER */}
      <g transform="translate(0, 462)">
        <rect width="1280" height="258" fill="#2A4E3C" />
        <rect width="1280" height="20" fill="#3B7A57" />
        <rect y="94" width="1280" height="164" fill="#4A3425" />

        {/* Tarım şeritleri */}
        <g stroke="#5FA67A" strokeWidth="4" opacity="0.55">
          {[80, 180, 280, 380, 480, 580, 680, 780, 880, 980, 1080, 1180].map((lx) => (
            <line key={lx} x1={lx} y1="20" x2={lx - 26} y2="92" />
          ))}
        </g>

        {/* Sensör direkleri */}
        {[235, 535, 815].map((sx) => (
          <g key={sx} transform={`translate(${sx}, 0)`}>
            {/* Sinyal halkası */}
            <circle cx="0" cy="-22" r={10 + pulse * 26} fill="none" stroke="#60B6EB" strokeWidth="2.5" opacity={1 - pulse} />
            <rect x="-4" y="-18" width="8" height="72" rx="4" fill="#CBD5E1" />
            <circle cx="0" cy="-22" r="9" fill="#60B6EB" stroke="#0F172A" strokeWidth="2" />
          </g>
        ))}

        {/* 5 temel kavram rozeti */}
        <g transform="translate(64, 152)">
          {['Hassas Tarım', 'Büyük Veri', 'Yapay Zekâ', 'Uydu Teknolojisi', 'Drone Taraması'].map((lbl, idx) => (
            <g key={lbl} transform={`translate(${idx * 234}, 0)`}>
              <rect width="214" height="52" rx="26" fill="#0F172A" stroke="#60B6EB" strokeWidth="2" />
              <text x="107" y="32" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="900">
                {lbl}
              </text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
