import React from 'react';
import { PALETTE, easeOutCubic, lerp, segProgress } from '../sceneUtils';

interface IntroProps {
  p: number;
  t: number;
}

export function IntroStage({ p, t }: IntroProps) {
  const enter = easeOutCubic(segProgress(p, 0, 0.35));
  const ringRot = t * 10;
  const roadmap = [
    { num: '1', label: 'Enerji ve Türleri', color: PALETTE.amber },
    { num: '2', label: 'Endergonik ve Ekzergonik', color: PALETTE.emerald },
    { num: '3', label: 'ATP Molekülü', color: PALETTE.indigo },
    { num: '4', label: 'ATP Döngüsü', color: PALETTE.coral },
  ];

  return (
    <g>
      {/* Dönen organik halkalar */}
      <g transform={`translate(640, 340) rotate(${ringRot})`} opacity={0.45}>
        <circle r={245} fill="none" stroke={PALETTE.amber} strokeWidth={2.5} strokeDasharray="16 14" />
        <circle r={320} fill="none" stroke={PALETTE.emerald} strokeWidth={1.8} strokeDasharray="8 12" />
      </g>

      {/* Ders etiketi */}
      <g transform="translate(640, 86)">
        <rect x={-136} y={-20} width={272} height={40} rx={20} fill={PALETTE.ink} />
        <text x={0} y={6} textAnchor="middle" fontSize={17} fontWeight={800} fill={PALETTE.surface} letterSpacing={0.6}>
          12. SINIF · BİYOLOJİ
        </text>
      </g>

      {/* Ana başlık (orta Play butonunun üstünde net kalır) */}
      <text x={640} y={178} textAnchor="middle" fontSize={62} fontWeight={900} fill={PALETTE.ink}>
        Canlılık ve Enerji
      </text>
      <text x={640} y={224} textAnchor="middle" fontSize={23} fontWeight={600} fill={PALETTE.inkMuted}>
        Yaşamın itici gücü: kimyasal bağlardan ATP döngüsüne
      </text>

      {/* Merkez amblem (Play butonu bunun üzerinde durur) */}
      <g transform={`translate(640, 360) scale(${lerp(0.88, 1, enter)})`}>
        <circle cx={0} cy={0} r={56} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={4} />
        <path d="M7 -24 L-15 3 L2 3 L-7 24 L15 -3 L-2 -3 Z" fill={PALETTE.amber} />
      </g>

      {/* 4 bölüm yol haritası */}
      {roadmap.map((item, i) => {
        const appear = easeOutCubic(segProgress(p, 0.15 + i * 0.12, 0.45 + i * 0.12));
        const x = 190 + i * 300;
        return (
          <g key={item.num} transform={`translate(${x}, ${lerp(540, 515, appear)})`} opacity={Math.max(0.82, appear)}>
            <rect x={-134} y={-40} width={268} height={80} rx={18} fill={PALETTE.surface} stroke={item.color} strokeWidth={3} />
            <circle cx={-92} cy={0} r={20} fill={item.color} />
            <text x={-92} y={7} textAnchor="middle" fontSize={19} fontWeight={900} fill={PALETTE.surface}>
              {item.num}
            </text>
            <foreignObject x={-62} y={-24} width={182} height={50}>
              <div
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 17,
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: PALETTE.ink,
                  display: 'flex',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                {item.label}
              </div>
            </foreignObject>
          </g>
        );
      })}
    </g>
  );
}

interface BumperProps {
  chapterNum: number;
  title: string;
  subtitle: string;
  accent: string;
  accentSoft: string;
  p: number;
  t: number;
}

export function ChapterBumperStage({ chapterNum, title, subtitle, accent, accentSoft, p, t }: BumperProps) {
  const enter = easeOutCubic(segProgress(p, 0, 0.35));
  const ringRot = t * 18;
  const lineW = 1280 * Math.max(0.35, enter);

  return (
    <g>
      <rect x={0} y={0} width={1280} height={720} fill={accentSoft} opacity={0.42} />

      {/* Kinetik çizgiler */}
      <line x1={0} y1={185} x2={lineW} y2={185} stroke={accent} strokeWidth={3} opacity={0.35} />
      <line x1={1280 - lineW} y1={535} x2={1280} y2={535} stroke={accent} strokeWidth={3} opacity={0.35} />

      {/* Dönen halkalar */}
      <g transform={`translate(640, 360) rotate(${ringRot})`} opacity={0.32}>
        <circle r={215} fill="none" stroke={accent} strokeWidth={3} strokeDasharray="18 14" />
        <circle r={290} fill="none" stroke={accent} strokeWidth={2} />
      </g>

      {/* Merkez içerik */}
      <g transform={`translate(640, 360) scale(${lerp(0.92, 1, enter)})`}>
        <rect x={-102} y={-118} width={204} height={46} rx={23} fill={accent} />
        <text x={0} y={-88} textAnchor="middle" fontSize={20} fontWeight={900} fill={PALETTE.surface} letterSpacing={1}>
          BÖLÜM {chapterNum} / 4
        </text>
        <text x={0} y={-2} textAnchor="middle" fontSize={54} fontWeight={900} fill={PALETTE.ink}>
          {title}
        </text>
        <text x={0} y={54} textAnchor="middle" fontSize={24} fontWeight={600} fill={PALETTE.inkSoft}>
          {subtitle}
        </text>
        {/* İlerleme çizgisi */}
        <rect x={-160} y={92} width={320} height={6} rx={3} fill={PALETTE.surface} opacity={0.85} />
        <rect x={-160} y={92} width={320 * Math.max(0.12, p)} height={6} rx={3} fill={accent} />
      </g>
    </g>
  );
}

interface OutroProps {
  p: number;
  t: number;
}

export function OutroStage({ p, t }: OutroProps) {
  const flow = (t * 48) % 36;
  const steps = [
    { label: 'Güneş & Besin', desc: 'Kimyasal bağ enerjisi', color: PALETTE.amber },
    { label: 'Eşleşmiş Tepkimeler', desc: 'Ekzergonik ↔ Endergonik', color: PALETTE.emerald },
    { label: 'ATP Köprüsü', desc: 'Evrensel taşıyıcı', color: PALETTE.indigo },
    { label: 'ATP Döngüsü', desc: 'Fosforilasyon ↔ Hidroliz', color: PALETTE.coral },
  ];

  return (
    <g>
      <text x={640} y={138} textAnchor="middle" fontSize={44} fontWeight={900} fill={PALETTE.ink}>
        Büyük Resim: Canlılık ve Enerji
      </text>
      <text x={640} y={178} textAnchor="middle" fontSize={22} fontWeight={600} fill={PALETTE.inkMuted}>
        Tüm yaşamsal olaylar kesintisiz bir enerji döngüsüyle sürer.
      </text>

      {/* Bağlantı çizgisi */}
      <line
        x1={190}
        y1={360}
        x2={1090}
        y2={360}
        stroke={PALETTE.amber}
        strokeWidth={6}
        strokeDasharray="14 22"
        strokeDashoffset={-flow}
      />

      {steps.map((s, i) => {
        const appear = easeOutCubic(segProgress(p, i * 0.14, i * 0.14 + 0.35));
        const x = 190 + i * 300;
        return (
          <g key={s.label} transform={`translate(${x}, 360) scale(${lerp(0.92, 1, appear)})`} opacity={Math.max(0.86, appear)}>
            <rect x={-128} y={-92} width={256} height={184} rx={24} fill={PALETTE.surface} stroke={s.color} strokeWidth={4} />
            <circle cx={0} cy={-38} r={24} fill={s.color} />
            <text x={0} y={-30} textAnchor="middle" fontSize={22} fontWeight={900} fill={PALETTE.surface}>
              {i + 1}
            </text>
            <text x={0} y={24} textAnchor="middle" fontSize={21} fontWeight={800} fill={PALETTE.ink}>
              {s.label}
            </text>
            <text x={0} y={56} textAnchor="middle" fontSize={17} fontWeight={600} fill={PALETTE.inkMuted}>
              {s.desc}
            </text>
          </g>
        );
      })}

      <g transform="translate(640, 560)">
        <rect x={-295} y={-34} width={590} height={68} rx={20} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.emerald}>
          Tebrikler! Canlılık ve Enerji dersini tamamladın.
        </text>
      </g>
    </g>
  );
}
