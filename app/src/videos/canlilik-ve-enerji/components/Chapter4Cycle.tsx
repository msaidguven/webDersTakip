import React from 'react';
import { PALETTE, easeInOutCubic, easeOutCubic, lerp, segProgress } from '../sceneUtils';

interface Props {
  cue: string;
  p: number;
  t: number;
}

export function Chapter4Cycle({ cue, p, t }: Props) {
  const cx = 830;
  const cy = 390;

  if (cue === 'ch4-phos') {
    const merge = easeInOutCubic(segProgress(p, 0.1, 0.7));
    const adpX = lerp(540, 690, merge);
    const piX = lerp(740, 690, merge);

    return (
      <g>
        <text x={cx} y={195} textAnchor="middle" fontSize={27} fontWeight={900} fill={PALETTE.emerald}>
          Fosforilasyon (Dehidrasyon)
        </text>

        {/* Girenler */}
        <g transform={`translate(${adpX}, 380)`} opacity={1 - merge * 0.4}>
          <rect x={-72} y={-44} width={144} height={88} rx={20} fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth={4} />
          <text x={0} y={8} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.indigo}>ADP</text>
        </g>
        <g transform={`translate(${piX}, 380)`} opacity={1 - merge * 0.4}>
          <circle cx={0} cy={0} r={34} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" fontSize={24} fontWeight={900} fill={PALETTE.ink}>Pi</text>
        </g>

        {/* Enerji girişi */}
        <g transform="translate(830, 290)">
          <line x1={0} y1={-40} x2={0} y2={30} stroke={PALETTE.amber} strokeWidth={6} strokeLinecap="round" />
          <text x={0} y={-50} textAnchor="middle" fontSize={19} fontWeight={800} fill={PALETTE.amber}>+ Enerji</text>
        </g>

        {/* Oluşan ATP + H2O */}
        <g transform={`translate(${lerp(960, 1020, merge)}, 380)`} opacity={Math.max(0.35, merge)}>
          <rect x={-82} y={-50} width={164} height={100} rx={24} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={5} />
          <text x={0} y={10} textAnchor="middle" fontSize={32} fontWeight={900} fill={PALETTE.ink}>ATP</text>
        </g>
        <g transform={`translate(1090, ${lerp(395, 505, merge)})`} opacity={Math.max(0.25, merge)}>
          <circle cx={0} cy={0} r={36} fill={PALETTE.indigoSoft} stroke={PALETTE.indigoBright} strokeWidth={3.5} />
          <text x={0} y={8} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.indigoBright}>H₂O</text>
        </g>

        <text x={cx} y={605} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.ink}>
          ADP + Pi + Enerji → ATP + H₂O
        </text>
      </g>
    );
  }

  if (cue === 'ch4-dephos') {
    const split = easeInOutCubic(segProgress(p, 0.12, 0.75));
    const wave = Math.sin(t * 5) * 6;

    return (
      <g>
        <text x={cx} y={195} textAnchor="middle" fontSize={27} fontWeight={900} fill={PALETTE.coral}>
          Defosforilasyon (Hidroliz)
        </text>

        {/* ATP + H2O girişi */}
        <g transform={`translate(585, 380)`}>
          <rect x={-82} y={-50} width={164} height={100} rx={24} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={5} />
          <text x={0} y={10} textAnchor="middle" fontSize={32} fontWeight={900} fill={PALETTE.ink}>ATP</text>
        </g>
        <g transform={`translate(715, ${lerp(275, 345, split)})`}>
          <circle cx={0} cy={0} r={34} fill={PALETTE.indigoSoft} stroke={PALETTE.indigoBright} strokeWidth={3.5} />
          <text x={0} y={8} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.indigoBright}>H₂O</text>
        </g>

        {/* Ayrılan ürünler */}
        <g transform={`translate(${lerp(870, 965, split)}, 380)`}>
          <rect x={-72} y={-44} width={144} height={88} rx={20} fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth={4} />
          <text x={0} y={8} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.indigo}>ADP</text>
        </g>
        <g transform={`translate(${lerp(945, 1105, split)}, 380)`}>
          <circle cx={0} cy={0} r={34} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" fontSize={24} fontWeight={900} fill={PALETTE.ink}>Pi</text>
        </g>
        <g transform={`translate(1015, ${500 + wave})`} opacity={Math.max(0.35, split)}>
          <rect x={-110} y={-28} width={220} height={56} rx={16} fill={PALETTE.coralSoft} stroke={PALETTE.coral} strokeWidth={3} />
          <text x={0} y={8} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.coral}>+ Serbest Enerji</text>
        </g>

        <text x={cx} y={605} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.ink}>
          ATP + H₂O → ADP + Pi + Enerji
        </text>
      </g>
    );
  }

  if (cue === 'ch4-uses') {
    const uses = [
      { label: 'Biyosentez', x: 645, y: 270, color: PALETTE.emerald },
      { label: 'Kas Kasılması', x: 1015, y: 270, color: PALETTE.coral },
      { label: 'Sinirsel İletim', x: 645, y: 505, color: PALETTE.indigoBright },
      { label: 'Aktif Taşıma', x: 1015, y: 505, color: PALETTE.amber },
    ];
    const pulse = (t * 0.7) % 1;

    return (
      <g>
        <g transform={`translate(${cx}, ${cy})`}>
          <circle cx={0} cy={0} r={70} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={5} />
          <text x={0} y={6} textAnchor="middle" fontSize={24} fontWeight={900} fill={PALETTE.ink}>Enerji</text>
        </g>
        {uses.map((u, i) => {
          const appear = easeOutCubic(segProgress(p, i * 0.14, i * 0.14 + 0.4));
          const px = lerp(cx, u.x, (pulse + i * 0.25) % 1);
          const py = lerp(cy, u.y, (pulse + i * 0.25) % 1);
          return (
            <g key={u.label} opacity={Math.max(0.35, appear)}>
              <line x1={cx} y1={cy} x2={u.x} y2={u.y} stroke={u.color} strokeWidth={4} opacity={0.35} />
              <circle cx={px} cy={py} r={8} fill={u.color} />
              <g transform={`translate(${u.x}, ${u.y})`}>
                <rect x={-110} y={-44} width={220} height={88} rx={22} fill={PALETTE.surface} stroke={u.color} strokeWidth={4} />
                <text x={0} y={8} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.ink}>
                  {u.label}
                </text>
              </g>
            </g>
          );
        })}
      </g>
    );
  }

  // ch4-cycle: Kesintisiz ATP Döngüsü
  const angle = t * 1.1;
  const dotX = cx + Math.cos(angle) * 165;
  const dotY = cy + Math.sin(angle) * 165;

  return (
    <g>
      {/* Dairesel yörünge */}
      <circle cx={cx} cy={cy} r={165} fill="none" stroke={PALETTE.amber} strokeWidth={10} opacity={0.25} />
      <circle cx={cx} cy={cy} r={165} fill="none" stroke={PALETTE.amberBright} strokeWidth={5} strokeDasharray="24 20" strokeDashoffset={-t * 45} />

      {/* Dönen enerji noktası */}
      <circle cx={dotX} cy={dotY} r={14} fill={PALETTE.amber} stroke={PALETTE.surface} strokeWidth={4} />

      {/* Üst: ATP */}
      <g transform={`translate(${cx}, ${cy - 165})`}>
        <rect x={-78} y={-42} width={156} height={84} rx={24} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={4.5} />
        <text x={0} y={10} textAnchor="middle" fontSize={32} fontWeight={900} fill={PALETTE.ink}>ATP</text>
      </g>

      {/* Alt: ADP + Pi */}
      <g transform={`translate(${cx}, ${cy + 165})`}>
        <rect x={-104} y={-42} width={208} height={84} rx={24} fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth={4.5} />
        <text x={0} y={10} textAnchor="middle" fontSize={27} fontWeight={900} fill={PALETTE.indigo}>ADP + Pi</text>
      </g>

      {/* Sol: Fosforilasyon */}
      <g transform={`translate(${cx - 210}, ${cy})`}>
        <rect x={-110} y={-50} width={220} height={100} rx={20} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={3.5} />
        <text x={0} y={-6} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.emerald}>Fosforilasyon</text>
        <text x={0} y={24} textAnchor="middle" fontSize={16} fontWeight={700} fill={PALETTE.inkSoft}>Ekzergonik → +Enerji</text>
      </g>

      {/* Sağ: Defosforilasyon */}
      <g transform={`translate(${cx + 210}, ${cy})`}>
        <rect x={-112} y={-50} width={224} height={100} rx={20} fill={PALETTE.coralSoft} stroke={PALETTE.coral} strokeWidth={3.5} />
        <text x={0} y={-6} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.coral}>Defosforilasyon</text>
        <text x={0} y={24} textAnchor="middle" fontSize={16} fontWeight={700} fill={PALETTE.inkSoft}>Endergonik → İş</text>
      </g>

      {/* Merkez başlık */}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize={22} fontWeight={900} fill={PALETTE.ink}>ATP</text>
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize={19} fontWeight={700} fill={PALETTE.inkMuted}>Döngüsü</text>
    </g>
  );
}
