import React from 'react';
import { PALETTE, easeInOutCubic, easeOutCubic, lerp, segProgress } from '../sceneUtils';

interface Props {
  cue: string;
  p: number; // sentenceProgress 0..1
  t: number; // currentTimeSec
}

export function Chapter1Energy({ cue, p, t }: Props) {
  // Ortak sahne alanı: x=430..1230 (w=800), y=120..660 (h=540), merkez (830, 390)
  const cx = 830;
  const cy = 390;

  if (cue === 'ch1-needs') {
    const items = [
      { label: 'Büyüme', angle: -90, color: PALETTE.emerald, icon: 'grow' },
      { label: 'Doku Onarımı', angle: -18, color: PALETTE.indigoBright, icon: 'repair' },
      { label: 'Organlar', angle: 54, color: PALETTE.coral, icon: 'heart' },
      { label: 'Vücut Sıcaklığı', angle: 126, color: PALETTE.amber, icon: 'temp' },
      { label: 'Hareket', angle: 198, color: PALETTE.indigo, icon: 'move' },
    ];
    const rot = t * 8;
    const pulse = 1 + Math.sin(t * 2.8) * 0.035;

    return (
      <g>
        {/* Yumuşak yörünge halkaları */}
        <circle cx={cx} cy={cy} r={205} fill="none" stroke={PALETTE.border} strokeWidth={2} strokeDasharray="8 10" />
        <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
          <circle cx={0} cy={0} r={148} fill="none" stroke={PALETTE.amberBright} strokeWidth={2} opacity={0.45} strokeDasharray="16 14" />
        </g>

        {/* Merkez canlı hücre çekirdeği */}
        <g transform={`translate(${cx}, ${cy}) scale(${pulse})`}>
          <circle cx={0} cy={0} r={86} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={4} />
          <circle cx={0} cy={0} r={64} fill={PALETTE.surface} stroke={PALETTE.amberBright} strokeWidth={2} opacity={0.9} />
          {/* Enerji şimşeği */}
          <path
            d="M8 -32 L-18 4 L2 4 L-8 32 L18 -4 L-2 -4 Z"
            fill={PALETTE.amber}
          />
          <text x={0} y={52} textAnchor="middle" fontSize={18} fontWeight={800} fill={PALETTE.ink}>
            ENERJİ
          </text>
        </g>

        {/* Çevredeki 5 yaşamsal olay */}
        {items.map((item, idx) => {
          const appear = easeOutCubic(segProgress(p, idx * 0.14, idx * 0.14 + 0.35));
          const rad = (item.angle * Math.PI) / 180;
          const r = 205;
          const x = cx + Math.cos(rad) * r;
          const y = cy + Math.sin(rad) * r;
          const energyDotT = (t * 0.55 + idx * 0.2) % 1;
          const dx = lerp(cx, x, energyDotT);
          const dy = lerp(cy, y, energyDotT);

          return (
            <g key={item.label} opacity={Math.max(0.85, appear)}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={item.color} strokeWidth={2} opacity={0.28} />
              <circle cx={dx} cy={dy} r={5} fill={item.color} opacity={0.9} />
              <g transform={`translate(${x}, ${y}) scale(${lerp(0.94, 1, appear)})`}>
                <rect x={-78} y={-34} width={156} height={68} rx={18} fill={PALETTE.surface} stroke={item.color} strokeWidth={3} />
                <text x={0} y={-4} textAnchor="middle" fontSize={19} fontWeight={800} fill={PALETTE.ink}>
                  {item.label}
                </text>
                <circle cx={0} cy={18} r={5} fill={item.color} />
              </g>
            </g>
          );
        })}
      </g>
    );
  }

  if (cue === 'ch1-sun') {
    const camScale = lerp(1.04, 1, easeOutCubic(p));
    const rayShift = (t * 50) % 44;

    return (
      <g transform={`translate(${cx}, ${cy}) scale(${camScale}) translate(${-cx}, ${-cy})`}>
        {/* Güneş (sol üst) */}
        <g transform={`translate(565, 285)`}>
          <g transform={`rotate(${t * 14})`}>
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={0}
                y1={-96}
                x2={0}
                y2={-118}
                stroke={PALETTE.amberBright}
                strokeWidth={7}
                strokeLinecap="round"
                transform={`rotate(${i * 30})`}
              />
            ))}
          </g>
          <circle cx={0} cy={0} r={80} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={5} />
          <circle cx={0} cy={0} r={58} fill="#FDE68A" opacity={0.6} />
          <text x={0} y={8} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.ink}>
            Güneş
          </text>
          <text x={0} y={136} textAnchor="middle" fontSize={18} fontWeight={700} fill={PALETTE.amber}>
            Nihai Kaynak
          </text>
        </g>

        {/* Akan ışık dalgaları */}
        {[0, 1, 2].map((i) => {
          const yOff = -26 + i * 26;
          return (
            <path
              key={i}
              d={`M665 ${315 + yOff} Q735 ${290 + yOff} 805 ${330 + yOff} T935 ${365 + yOff}`}
              fill="none"
              stroke={PALETTE.amber}
              strokeWidth={5}
              strokeDasharray="18 26"
              strokeDashoffset={-rayShift}
              strokeLinecap="round"
            />
          );
        })}

        {/* Besin maddesi / Yaprak & Elma temsilî simgesi */}
        <g transform={`translate(1035, 420)`}>
          <circle cx={0} cy={0} r={108} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={4} />
          {/* Yaprak */}
          <path
            d="M0 44 C-56 26 -62 -46 0 -64 C62 -46 56 26 0 44 Z"
            fill={PALETTE.emeraldBright}
            stroke={PALETTE.emerald}
            strokeWidth={3}
          />
          <line x1={0} y1={44} x2={0} y2={-42} stroke={PALETTE.surface} strokeWidth={4} strokeLinecap="round" />
          <line x1={0} y1={10} x2={-24} y2={-10} stroke={PALETTE.surface} strokeWidth={3} strokeLinecap="round" />
          <line x1={0} y1={10} x2={24} y2={-10} stroke={PALETTE.surface} strokeWidth={3} strokeLinecap="round" />
          <text x={0} y={142} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.ink}>
            Besin Maddeleri
          </text>
          <text x={0} y={169} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.emerald}>
            Temel enerji kaynağı
          </text>
        </g>

        {/* Alt denklem bandı */}
        <g transform="translate(830, 622)">
          <rect x={-260} y={-28} width={520} height={56} rx={16} fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth={2} />
          <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={700} fill={PALETTE.inkSoft}>
            Enerji = İş yapabilme yeteneği
          </text>
        </g>
      </g>
    );
  }

  if (cue === 'ch1-types') {
    const ballRoll = (Math.sin(t * 2.1) + 1) / 2;
    const kx = lerp(520, 745, ballRoll);
    const potHeight = lerp(260, 385, easeInOutCubic(Math.sin(t * 1.4) * 0.5 + 0.5));

    return (
      <g>
        {/* Sol: Kinetik Enerji */}
        <g transform="translate(465, 165)">
          <rect x={0} y={0} width={345} height={415} rx={26} fill={PALETTE.surface} stroke={PALETTE.indigoBright} strokeWidth={3} />
          <text x={172} y={50} textAnchor="middle" fontSize={24} fontWeight={800} fill={PALETTE.indigo}>
            Kinetik Enerji
          </text>
          <text x={172} y={78} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.inkMuted}>
            Hareket enerjisi
          </text>
          {/* Zemin çizgisi */}
          <line x1={38} y1={275} x2={307} y2={275} stroke={PALETTE.border} strokeWidth={5} strokeLinecap="round" />
          {/* Hareket eden hız çizgileri */}
          {[0, 1, 2].map((i) => (
            <line
              key={i}
              x1={kx - 465 - 30 - i * 18}
              y1={222 + i * 14}
              x2={kx - 465 - 58 - i * 22}
              y2={222 + i * 14}
              stroke={PALETTE.indigoBright}
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.7 - i * 0.18}
            />
          ))}
          <circle cx={kx - 465} cy={238} r={34} fill={PALETTE.indigoBright} stroke={PALETTE.indigo} strokeWidth={4} />
          <text x={172} y={350} textAnchor="middle" fontSize={19} fontWeight={700} fill={PALETTE.inkSoft}>
            Hareket halindeki nesne
          </text>
        </g>

        {/* Sağ: Potansiyel Enerji */}
        <g transform="translate(855, 165)">
          <rect x={0} y={0} width={345} height={415} rx={26} fill={PALETTE.surface} stroke={PALETTE.amber} strokeWidth={3} />
          <text x={172} y={50} textAnchor="middle" fontSize={24} fontWeight={800} fill={PALETTE.amber}>
            Potansiyel Enerji
          </text>
          <text x={172} y={78} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.inkMuted}>
            Depolanmış enerji
          </text>
          {/* Yükseklik cetveli */}
          <line x1={96} y1={130} x2={96} y2={280} stroke={PALETTE.border} strokeWidth={3} strokeDasharray="6 6" />
          <line x1={76} y1={280} x2={269} y2={280} stroke={PALETTE.border} strokeWidth={5} strokeLinecap="round" />
          {/* Yüksekteki küre */}
          <rect x={144} y={potHeight - 135} width={56} height={56} rx={14} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={4} />
          {/* Konum oku */}
          <line x1={232} y1={276} x2={232} y2={potHeight - 108} stroke={PALETTE.amber} strokeWidth={4} strokeLinecap="round" />
          <text x={172} y={350} textAnchor="middle" fontSize={19} fontWeight={700} fill={PALETTE.inkSoft}>
            Durum ve konumdan doğar
          </text>
        </g>
      </g>
    );
  }

  if (cue === 'ch1-store') {
    const molecules = [
      { label: 'Karbonhidrat', x: 1035, y: 235, color: PALETTE.emerald },
      { label: 'Yağ', x: 1035, y: 390, color: PALETTE.amber },
      { label: 'Protein', x: 1035, y: 545, color: PALETTE.indigoBright },
    ];
    const flow = (t * 48) % 40;

    return (
      <g>
        {/* Işık yakalayan üretici hücre / yaprak */}
        <g transform="translate(610, 390)">
          <circle cx={0} cy={0} r={116} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={4} />
          <path d="M0 58 C-70 30 -72 -62 0 -80 C72 -62 70 30 0 58 Z" fill={PALETTE.emeraldBright} stroke={PALETTE.emerald} strokeWidth={3} />
          <line x1={0} y1={58} x2={0} y2={-52} stroke={PALETTE.surface} strokeWidth={4} />
          <text x={0} y={148} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.ink}>
            Üretici Canlılar
          </text>
        </g>

        {/* Güneş ışını girişi */}
        <g>
          <path d="M475 185 L560 275" stroke={PALETTE.amberBright} strokeWidth={8} strokeLinecap="round" strokeDasharray="16 14" strokeDashoffset={-flow} />
          <circle cx={465} cy={175} r={28} fill={PALETTE.amberBright} stroke={PALETTE.amber} strokeWidth={3} />
        </g>

        {/* 3 organik molekül kutusuna akış */}
        {molecules.map((m, i) => {
          const appear = easeOutCubic(segProgress(p, i * 0.18, i * 0.18 + 0.4));
          return (
            <g key={m.label} opacity={Math.max(0.3, appear)}>
              <path
                d={`M728 390 Q825 ${lerp(390, m.y, 0.55)} ${m.x - 120} ${m.y}`}
                fill="none"
                stroke={m.color}
                strokeWidth={4}
                strokeDasharray="12 10"
                strokeDashoffset={-flow}
              />
              <g transform={`translate(${m.x}, ${m.y})`}>
                <rect x={-115} y={-44} width={230} height={88} rx={20} fill={PALETTE.surface} stroke={m.color} strokeWidth={3.5} />
                {/* Küçük bağ halkaları */}
                <circle cx={-74} cy={0} r={14} fill={m.color} opacity={0.22} stroke={m.color} strokeWidth={2.5} />
                <circle cx={-44} cy={0} r={14} fill={m.color} opacity={0.22} stroke={m.color} strokeWidth={2.5} />
                <line x1={-60} y1={0} x2={-58} y2={0} stroke={m.color} strokeWidth={4} />
                <text x={24} y={7} textAnchor="middle" fontSize={21} fontWeight={800} fill={PALETTE.ink}>
                  {m.label}
                </text>
              </g>
            </g>
          );
        })}
      </g>
    );
  }

  if (cue === 'ch1-covalent') {
    const zoom = lerp(0.92, 1.12, easeInOutCubic(p));
    const glow = 0.5 + 0.5 * Math.sin(t * 4);

    return (
      <g transform={`translate(${cx}, ${cy}) scale(${zoom}) translate(${-cx}, ${-cy})`}>
        {/* Molekül gövdesi */}
        <g transform={`translate(${cx}, ${cy - 20})`}>
          {/* Parlayan kovalent bağlar */}
          <line x1={-150} y1={0} x2={-20} y2={0} stroke={PALETTE.amberBright} strokeWidth={18 + glow * 8} opacity={0.35} strokeLinecap="round" />
          <line x1={20} y1={0} x2={150} y2={0} stroke={PALETTE.amberBright} strokeWidth={18 + glow * 8} opacity={0.35} strokeLinecap="round" />
          <line x1={-150} y1={0} x2={-20} y2={0} stroke={PALETTE.amber} strokeWidth={7} strokeLinecap="round" />
          <line x1={20} y1={0} x2={150} y2={0} stroke={PALETTE.amber} strokeWidth={7} strokeLinecap="round" />

          {/* Atomlar */}
          <circle cx={-165} cy={0} r={54} fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth={5} />
          <circle cx={0} cy={0} r={62} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={5} />
          <circle cx={165} cy={0} r={54} fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth={5} />

          <text x={-165} y={8} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.indigo}>Atom</text>
          <text x={0} y={8} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.emerald}>Atom</text>
          <text x={165} y={8} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.indigo}>Atom</text>

          {/* Ortadaki elektron çifti */}
          <circle cx={-92} cy={Math.sin(t * 5) * 8} r={8} fill={PALETTE.amber} />
          <circle cx={-92} cy={-Math.sin(t * 5) * 8} r={8} fill={PALETTE.amberBright} />
          <circle cx={92} cy={Math.cos(t * 5) * 8} r={8} fill={PALETTE.amber} />
          <circle cx={92} cy={-Math.cos(t * 5) * 8} r={8} fill={PALETTE.amberBright} />
        </g>

        <g transform={`translate(${cx}, 565)`}>
          <rect x={-235} y={-34} width={470} height={68} rx={18} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={3} />
          <text x={0} y={8} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.ink}>
            Kovalent Bağ = Kimyasal Enerji
          </text>
        </g>
      </g>
    );
  }

  // ch1-compare: Benzin Pistonu vs Canlı Hücre
  const pistonY = Math.sin(t * 5.2) * 38;
  const spark = Math.max(0, Math.sin(t * 5.2 - 1.2));

  return (
    <g>
      {/* Sol: Araba Pistonu */}
      <g transform="translate(460, 155)">
        <rect x={0} y={0} width={350} height={445} rx={26} fill={PALETTE.surface} stroke={PALETTE.coral} strokeWidth={3} />
        <text x={175} y={48} textAnchor="middle" fontSize={23} fontWeight={800} fill={PALETTE.coral}>
          Oktan (Benzin)
        </text>
        {/* Silindir */}
        <rect x={100} y={88} width={150} height={210} rx={14} fill={PALETTE.surfaceSoft} stroke={PALETTE.inkSoft} strokeWidth={4} />
        {/* Kıvılcım/tutuşma */}
        <ellipse cx={175} cy={128} rx={52} ry={24 + spark * 18} fill={PALETTE.coralBright} opacity={0.28 + spark * 0.6} />
        {/* Hareketli piston başlığı */}
        <rect x={108} y={165 + pistonY} width={134} height={46} rx={8} fill={PALETTE.ink} />
        <line x1={175} y1={211 + pistonY} x2={175} y2={302} stroke={PALETTE.inkMuted} strokeWidth={12} strokeLinecap="round" />
        <text x={175} y={358} textAnchor="middle" fontSize={20} fontWeight={700} fill={PALETTE.ink}>
          Kimyasal → Kinetik
        </text>
        <text x={175} y={390} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.inkMuted}>
          Piston hareket eder
        </text>
      </g>

      {/* Sağ: Canlı Hücre */}
      <g transform="translate(855, 155)">
        <rect x={0} y={0} width={350} height={445} rx={26} fill={PALETTE.surface} stroke={PALETTE.emerald} strokeWidth={3} />
        <text x={175} y={48} textAnchor="middle" fontSize={23} fontWeight={800} fill={PALETTE.emerald}>
          Canlı Hücre
        </text>
        {/* Hücre zarı */}
        <circle cx={175} cy={195} r={96} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={4} />
        {/* Kopan bağ & yayılan dalgalar */}
        <circle cx={175} cy={195} r={46 + spark * 26} fill="none" stroke={PALETTE.amberBright} strokeWidth={5} opacity={0.85 - spark * 0.5} />
        <circle cx={148 - spark * 18} cy={195} r={18} fill={PALETTE.indigo} />
        <circle cx={202 + spark * 18} cy={195} r={18} fill={PALETTE.indigo} />
        <text x={175} y={358} textAnchor="middle" fontSize={20} fontWeight={700} fill={PALETTE.ink}>
          Kimyasal → Kinetik + Isı
        </text>
        <text x={175} y={390} textAnchor="middle" fontSize={18} fontWeight={600} fill={PALETTE.inkMuted}>
          Hücresel işler yürür
        </text>
      </g>
    </g>
  );
}
