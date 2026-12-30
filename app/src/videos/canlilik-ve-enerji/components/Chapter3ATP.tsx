import React from 'react';
import { PALETTE, easeInOutCubic, lerp } from '../sceneUtils';

interface Props {
  cue: string;
  p: number;
  t: number;
}

export function Chapter3ATP({ cue, p, t }: Props) {
  const cx = 830;
  const cy = 390;

  if (cue === 'ch3-bridge') {
    const rise = easeInOutCubic(Math.min(1, p * 1.4));
    const bridgeY = lerp(520, 385, rise);

    return (
      <g>
        {/* Sol kutu */}
        <rect x={465} y={280} width={225} height={210} rx={24} fill={PALETTE.coralSoft} stroke={PALETTE.coral} strokeWidth={4} />
        <text x={577} y={372} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.coral}>Ekzergonik</text>
        <text x={577} y={406} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.inkSoft}>Enerji Veren</text>

        {/* Sağ kutu */}
        <rect x={970} y={280} width={225} height={210} rx={24} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={4} />
        <text x={1082} y={372} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.emerald}>Endergonik</text>
        <text x={1082} y={406} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.inkSoft}>Enerji Alan</text>

        {/* Doğrudan aktarım engeli (üstte) */}
        <g opacity={0.8}>
          <path d="M620 250 Q830 165 1040 250" fill="none" stroke={PALETTE.inkMuted} strokeWidth={4} strokeDasharray="10 10" />
          <circle cx={830} cy={205} r={22} fill={PALETTE.surface} stroke={PALETTE.coral} strokeWidth={4} />
          <line x1={820} y1={195} x2={840} y2={215} stroke={PALETTE.coral} strokeWidth={4} strokeLinecap="round" />
          <line x1={840} y1={195} x2={820} y2={215} stroke={PALETTE.coral} strokeWidth={4} strokeLinecap="round" />
          <text x={830} y={160} textAnchor="middle" fontSize={18} fontWeight={700} fill={PALETTE.inkMuted}>Doğrudan aktarım yok</text>
        </g>

        {/* Yükselen ATP Köprüsü */}
        <g transform={`translate(${cx}, ${bridgeY})`}>
          <rect x={-124} y={-54} width={248} height={108} rx={28} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={5} />
          <text x={0} y={-6} textAnchor="middle" fontSize={36} fontWeight={900} fill={PALETTE.ink}>ATP</text>
          <text x={0} y={26} textAnchor="middle" fontSize={17} fontWeight={700} fill={PALETTE.ink}>Enerji Köprüsü</text>
        </g>
      </g>
    );
  }

  if (cue === 'ch3-structure') {
    const glow = 0.5 + 0.5 * Math.sin(t * 4.5);
    const zoom = lerp(0.95, 1.07, easeInOutCubic(p));

    return (
      <g transform={`translate(${cx}, ${cy}) scale(${zoom}) translate(${-cx}, ${-cy})`}>
        {/* Adenin */}
        <g transform="translate(565, 385)">
          <rect x={-72} y={-64} width={144} height={128} rx={22} fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth={4} />
          <text x={0} y={8} textAnchor="middle" fontSize={23} fontWeight={800} fill={PALETTE.indigo}>Adenin</text>
          <text x={0} y={96} textAnchor="middle" fontSize={17} fontWeight={700} fill={PALETTE.inkMuted}>Baz</text>
        </g>

        <line x1={637} y1={385} x2={682} y2={385} stroke={PALETTE.inkSoft} strokeWidth={6} />

        {/* Riboz */}
        <g transform="translate(752, 385)">
          <polygon points="0,-64 68,-14 42,64 -42,64 -68,-14" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.emerald}>Riboz</text>
          <text x={0} y={96} textAnchor="middle" fontSize={17} fontWeight={700} fill={PALETTE.inkMuted}>Şeker</text>
        </g>

        <line x1={812} y1={385} x2={858} y2={385} stroke={PALETTE.inkSoft} strokeWidth={6} />

        {/* 3 Fosfat Grubu */}
        {[900, 1015, 1130].map((px, i) => (
          <g key={px}>
            {i > 0 && (
              <>
                <path
                  d={`M${px - 75} 385 Q${px - 62} 367 ${px - 55} 385 T${px - 38} 385`}
                  fill="none"
                  stroke={PALETTE.amberBright}
                  strokeWidth={14 + glow * 6}
                  opacity={0.45}
                />
                <path
                  d={`M${px - 75} 385 Q${px - 62} 367 ${px - 55} 385 T${px - 38} 385`}
                  fill="none"
                  stroke={PALETTE.coral}
                  strokeWidth={5}
                />
              </>
            )}
            <circle cx={px} cy={385} r={40} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={4.5} />
            <text x={px} y={393} textAnchor="middle" fontSize={28} fontWeight={900} fill={PALETTE.ink}>P</text>
          </g>
        ))}

        <text x={1015} y={482} textAnchor="middle" fontSize={19} fontWeight={800} fill={PALETTE.coral}>
          Yüksek Enerjili Fosfat Bağları
        </text>
        <text x={cx} y={225} textAnchor="middle" fontSize={28} fontWeight={900} fill={PALETTE.ink}>
          Adenozin Trifosfat (ATP)
        </text>
      </g>
    );
  }

  // ch3-carrier: Evrensel enerji taşıyıcısı
  const orbit = t * 1.4;
  return (
    <g>
      <circle cx={cx} cy={cy} r={175} fill="none" stroke={PALETTE.border} strokeWidth={3} strokeDasharray="10 12" />
      <g transform={`translate(${cx}, ${cy})`}>
        <circle cx={0} cy={0} r={96} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={5} />
        <text x={0} y={2} textAnchor="middle" fontSize={40} fontWeight={900} fill={PALETTE.ink}>ATP</text>
        <text x={0} y={34} textAnchor="middle" fontSize={17} fontWeight={700} fill={PALETTE.amber}>Evrensel Taşıyıcı</text>
      </g>

      {[0, 1, 2].map((i) => {
        const a = orbit + (i * Math.PI * 2) / 3;
        const x = cx + Math.cos(a) * 175;
        const y = cy + Math.sin(a) * 175;
        return (
          <g key={i} transform={`translate(${x}, ${y})`}>
            <circle cx={0} cy={0} r={26} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontSize={16} fontWeight={900} fill={PALETTE.ink}>E</text>
          </g>
        );
      })}

      <text x={cx} y={625} textAnchor="middle" fontSize={21} fontWeight={800} fill={PALETTE.inkSoft}>
        Kısa süreli saklama · Hızlı aktarım
      </text>
    </g>
  );
}
