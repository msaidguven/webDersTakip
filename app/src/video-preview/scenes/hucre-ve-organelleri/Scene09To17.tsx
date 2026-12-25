'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BIO_COLORS, BioHeader, BioLabBg, PlantCellModel } from './shared';

function OrganelleBadge({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <g transform="translate(640, 622)">
      <rect x="-240" y="-32" width="480" height="64" rx="32" fill={bg} stroke={color} strokeWidth="3" />
      <text y="9" textAnchor="middle" fill={color} fontSize="26" fontWeight="900" letterSpacing="1">
        {label}
      </text>
    </g>
  );
}

/** SAHNE 9 — MİTOKONDRİ */
export function HvScene09Mitokondri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const inT = easeInOutCubic(cueProgress(props, 'oksijen', 0.25, 0.6, 1.4));
  const outT = easeOutCubic(cueProgress(props, 'enerji açığa', 0.55, 0.88, 1.3));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.orange} />
      <BioHeader title="Mitokondri" subtitle="Hücrenin enerji santrali" thumbnail={thumbnail} accent={BIO_COLORS.orange} />

      {/* Giren maddeler */}
      <g transform={`translate(${lerp(200, 420, inT)}, 305)`}>
        <circle r="24" fill={BIO_COLORS.greenSoft} stroke={BIO_COLORS.green} strokeWidth="3" />
        <text y="6" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="14" fontWeight="800">Besin</text>
      </g>
      <g transform={`translate(${lerp(200, 420, inT)}, 415)`}>
        <circle r="24" fill={BIO_COLORS.skySoft} stroke={BIO_COLORS.sky} strokeWidth="3" />
        <text y="6" textAnchor="middle" fill={BIO_COLORS.sky} fontSize="14" fontWeight="800">O₂</text>
      </g>

      {/* Çift zarlı ve iç kıvrımlı mitokondri */}
      <g transform="translate(640, 360)">
        <ellipse rx="205" ry="105" fill="#FFEDD5" stroke={BIO_COLORS.orange} strokeWidth="10" />
        <ellipse rx="184" ry="84" fill="#FED7AA" stroke="#C2410C" strokeWidth="4" />
        <path
          d="M -145 0 Q -115 -60 -85 0 Q -55 60 -25 0 Q 5 -60 35 0 Q 65 60 95 0 Q 125 -60 150 0"
          fill="none"
          stroke="#EA580C"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </g>

      {/* Enerji çıkışı */}
      <g transform={`translate(${lerp(870, 1060, outT)}, 360)`} opacity={Math.max(0.25, outT)}>
        <polygon points="0,-42 18,-8 -2,-8 12,42 -22,-4 -2,-4" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <text y="68" textAnchor="middle" fill="#B45309" fontSize="20" fontWeight="800">
          ENERJİ
        </text>
      </g>

      <OrganelleBadge label="ENERJİ ÜRETİMİ" color={BIO_COLORS.orange} bg={BIO_COLORS.orangeSoft} />
    </svg>
  );
}

/** SAHNE 10 — RİBOZOM */
export function HvScene10Ribozom(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const buildT = easeOutCubic(cueProgress(props, 'proteinler', 0.3, 0.85, 1.8));
  const colors = ['#2563EB', '#0D9488', '#7C3AED', '#EA580C', '#16A34A', '#E11D48', '#D97706'];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.sky} />
      <BioHeader title="Ribozom" subtitle="Hem bitki hem hayvan hücrelerinde bulunur" thumbnail={thumbnail} accent={BIO_COLORS.sky} />

      {/* Ribozom büyük ve küçük alt birim */}
      <g transform="translate(460, 360)">
        <ellipse cx="0" cy="-35" rx="120" ry="76" fill={BIO_COLORS.skySoft} stroke={BIO_COLORS.sky} strokeWidth="6" />
        <ellipse cx="0" cy="48" rx="95" ry="52" fill="#BAE6FD" stroke={BIO_COLORS.blue} strokeWidth="5" />
        <text y="-28" textAnchor="middle" fill="#0369A1" fontSize="22" fontWeight="800">Ribozom</text>
      </g>

      {/* Oluşan protein zinciri */}
      <g transform="translate(615, 360)">
        {colors.map((c, idx) => {
          const local = Math.max(0, Math.min(1, buildT * colors.length - idx * 0.7));
          const x = idx * 62;
          const y = Number((Math.sin(idx * 0.9) * 32).toFixed(2));
          return (
            <g key={idx} transform={`translate(${x}, ${y})`} opacity={Math.max(0.2, local)}>
              {idx > 0 && (
                <line
                  x1={-62}
                  y1={Number((Math.sin((idx - 1) * 0.9) * 32 - y).toFixed(2))}
                  x2={0}
                  y2={0}
                  stroke={BIO_COLORS.slate}
                  strokeWidth="5"
                />
              )}
              <circle r="24" fill={c} stroke="#FFFFFF" strokeWidth="3" />
            </g>
          );
        })}
        <text x="190" y="96" textAnchor="middle" fill={BIO_COLORS.blue} fontSize="20" fontWeight="800">
          Protein Zinciri
        </text>
      </g>

      <OrganelleBadge label="PROTEİN ÜRETİMİ" color={BIO_COLORS.sky} bg={BIO_COLORS.skySoft} />
    </svg>
  );
}

/** SAHNE 11 — ENDOPLAZMİK RETİKULUM */
export function HvScene11EndoplazmikRetikulum(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'taşınmasına', 0.25, 0.9, 2.2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.teal} />
      <BioHeader title="Endoplazmik Retikulum" subtitle="Hücre içi taşıma kanalları ağı" thumbnail={thumbnail} accent={BIO_COLORS.teal} />

      <g transform="translate(640, 360)">
        {/* Çekirdek referansı */}
        <circle cx="-300" cy="0" r="85" fill={BIO_COLORS.purpleSoft} stroke={BIO_COLORS.purple} strokeWidth="5" />
        <text x="-300" y="8" textAnchor="middle" fill={BIO_COLORS.purple} fontSize="20" fontWeight="800">Çekirdek</text>

        {/* Borucuk/kanal ağı */}
        {[-95, -35, 25, 85].map((dy, idx) => (
          <path
            key={idx}
            d={`M -210 ${dy} C -60 ${dy - 36}, 120 ${dy + 36}, 290 ${dy}`}
            fill="none"
            stroke={BIO_COLORS.teal}
            strokeWidth="22"
            strokeLinecap="round"
            strokeOpacity="0.25"
          />
        ))}
        {[-95, -35, 25, 85].map((dy, idx) => (
          <path
            key={`l-${idx}`}
            d={`M -210 ${dy} C -60 ${dy - 36}, 120 ${dy + 36}, 290 ${dy}`}
            fill="none"
            stroke={BIO_COLORS.teal}
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}

        {/* Taşınan madde parçacıkları */}
        {[-95, -35, 25, 85].map((dy, idx) => {
          const t = (moveT + idx * 0.14) % 1;
          const x = lerp(-190, 275, t);
          return <circle key={`p-${idx}`} cx={x} cy={dy} r="11" fill={BIO_COLORS.amber} stroke="#FFFFFF" strokeWidth="2.5" />;
        })}
      </g>

      <OrganelleBadge label="MADDE İLETİMİ" color={BIO_COLORS.teal} bg={BIO_COLORS.tealSoft} />
    </svg>
  );
}

/** SAHNE 12 — GOLGİ CİSİMCİĞİ */
export function HvScene12GolgiCisimcigi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const packT = easeInOutCubic(cueProgress(props, 'paketlenmesinde', 0.25, 0.85, 2.0));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.purple} />
      <BioHeader title="Golgi Cisimciği" subtitle="Salgı maddelerinin işlenmesi, paketlenmesi ve dağıtımı" thumbnail={thumbnail} accent={BIO_COLORS.purple} />

      <g transform="translate(640, 355)">
        {/* Üst üste dizilmiş Golgi kesecikleri */}
        {[-85, -42, 0, 42, 85].map((dy, i) => (
          <path
            key={i}
            d={`M ${-160 + Math.abs(i - 2) * 18} ${dy} Q 0 ${dy - 30} ${160 - Math.abs(i - 2) * 18} ${dy}`}
            fill="none"
            stroke={BIO_COLORS.purple}
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.82"
          />
        ))}
        {/* Giren ham madde */}
        <circle cx={lerp(-350, -180, packT)} cy="-20" r="18" fill={BIO_COLORS.sky} stroke="#FFFFFF" strokeWidth="3" />
        {/* Çıkan paketlenmiş kesecikler */}
        {[
          [-55, 195],
          [0, 235],
          [55, 195],
        ].map(([dy, endX], idx) => (
          <g key={idx} transform={`translate(${lerp(170, endX + 120, packT)}, ${dy})`}>
            <circle r="20" fill={BIO_COLORS.amberSoft} stroke={BIO_COLORS.amber} strokeWidth="3" />
            <circle r="8" fill={BIO_COLORS.purple} />
          </g>
        ))}
      </g>

      <OrganelleBadge label="PAKETLEME VE DAĞITIM" color={BIO_COLORS.purple} bg={BIO_COLORS.purpleSoft} />
    </svg>
  );
}

/** SAHNE 13 — KOFUL */
export function HvScene13Koful(props: PreviewSceneProps) {
  const { thumbnail } = props;
  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.sky} />
      <BioHeader title="Koful" subtitle="Su, besin ve atık maddelerin depolama alanı" thumbnail={thumbnail} accent={BIO_COLORS.sky} />

      <g transform="translate(115, 185)">
        <rect width="485" height="360" rx="24" fill={BIO_COLORS.panel} stroke={BIO_COLORS.green} strokeWidth="2.8" />
        <text x="242" y="46" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="24" fontWeight="800">
          Bitki Hücresi
        </text>
        <path
          d="M 140 120 Q 245 78 345 128 Q 375 215 310 265 Q 200 288 135 235 Q 112 175 140 120 Z"
          fill="#BAE6FD"
          stroke={BIO_COLORS.sky}
          strokeWidth="5"
        />
        <text x="242" y="192" textAnchor="middle" fill="#0369A1" fontSize="22" fontWeight="800">Su • Besin • Atık</text>
        <text x="242" y="326" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="20" fontWeight="800">
          Genellikle büyük ve az sayıda
        </text>
      </g>

      <g transform="translate(680, 185)">
        <rect width="485" height="360" rx="24" fill={BIO_COLORS.panel} stroke={BIO_COLORS.rose} strokeWidth="2.8" />
        <text x="242" y="46" textAnchor="middle" fill={BIO_COLORS.rose} fontSize="24" fontWeight="800">
          Hayvan Hücresi
        </text>
        {[
          [145, 145, 34],
          [265, 130, 28],
          [340, 200, 30],
          [205, 225, 26],
          [135, 240, 22],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#BAE6FD" stroke={BIO_COLORS.sky} strokeWidth="4" />
        ))}
        <text x="242" y="326" textAnchor="middle" fill={BIO_COLORS.rose} fontSize="20" fontWeight="800">
          Genellikle küçük ve çok sayıda
        </text>
      </g>

      <OrganelleBadge label="DEPOLAMA" color={BIO_COLORS.sky} bg={BIO_COLORS.skySoft} />
    </svg>
  );
}

/** SAHNE 14 — LİZOZOM */
export function HvScene14Lizozom(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const splitT = easeOutCubic(cueProgress(props, 'parçalanmasına', 0.35, 0.85, 1.4));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.red} />
      <BioHeader title="Lizozom" subtitle="Büyük molekülleri küçük parçalara ayırır" thumbnail={thumbnail} accent={BIO_COLORS.red} />

      <g transform="translate(640, 355)">
        {/* Lizozom kesesi */}
        <circle cx={lerp(-240, -105, splitT)} cy="0" r="88" fill={BIO_COLORS.redSoft} stroke={BIO_COLORS.red} strokeWidth="6" />
        <text x={lerp(-240, -105, splitT)} y="8" textAnchor="middle" fill="#991B1B" fontSize="22" fontWeight="800">
          Lizozom
        </text>

        {/* Büyük besin -> küçük parçalara ayrılır */}
        {splitT < 0.45 ? (
          <rect x="85" y="-58" width="120" height="116" rx="22" fill={BIO_COLORS.amberSoft} stroke={BIO_COLORS.amber} strokeWidth="5" />
        ) : (
          [
            [115, -52],
            [195, -40],
            [140, 28],
            [225, 42],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x + (splitT - 0.45) * 90}
              cy={y}
              r="24"
              fill={BIO_COLORS.amberSoft}
              stroke={BIO_COLORS.amber}
              strokeWidth="4"
            />
          ))
        )}
      </g>

      <OrganelleBadge label="HÜCRE İÇİ SİNDİRİM" color={BIO_COLORS.red} bg={BIO_COLORS.redSoft} />
    </svg>
  );
}

/** SAHNE 15 — KLOROPLAST */
export function HvScene15Kloroplast(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sunT = easeOutCubic(cueProgress(props, 'Güneş ışığından', 0.2, 0.55, 1.4));
  const outT = easeOutCubic(cueProgress(props, 'besinini üretir', 0.58, 0.9, 1.2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.green} />
      <BioHeader title="Kloroplast" subtitle="Yeşil bitki hücrelerinde fotosentez merkezi" thumbnail={thumbnail} accent={BIO_COLORS.green} />

      {/* Güneş ışığı */}
      <g transform="translate(215, 200)">
        <circle r="52" fill="#FDE047" stroke="#D97706" strokeWidth="4" />
        <line x1="56" y1="32" x2={lerp(120, 250, sunT)} y2={lerp(72, 130, sunT)} stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
        <text y="8" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="900">Işık</text>
      </g>

      {/* Girdi rozetleri */}
      <g transform="translate(200, 395)">
        <rect x="-80" y="-26" width="160" height="52" rx="14" fill={BIO_COLORS.skySoft} stroke={BIO_COLORS.sky} strokeWidth="2.5" />
        <text y="7" textAnchor="middle" fill={BIO_COLORS.sky} fontSize="19" fontWeight="800">Su + CO₂</text>
      </g>

      {/* Büyük yeşil kloroplast */}
      <g transform="translate(640, 360)">
        <ellipse rx="210" ry="112" fill="#22C55E" stroke={BIO_COLORS.greenDark} strokeWidth="8" />
        <ellipse rx="184" ry="88" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
        {[-90, 0, 90].map((gx) => (
          <g key={gx} transform={`translate(${gx}, 0)`}>
            {[-30, -10, 10, 30].map((gy) => (
              <rect key={gy} x="-28" y={gy - 6} width="56" height="12" rx="6" fill="#15803D" />
            ))}
          </g>
        ))}
      </g>

      {/* Çıktı rozeti */}
      <g transform="translate(1070, 360)" opacity={Math.max(0.28, outT)}>
        <rect x="-110" y="-42" width="220" height="84" rx="18" fill={BIO_COLORS.greenSoft} stroke={BIO_COLORS.green} strokeWidth="3" />
        <text y="-6" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="21" fontWeight="900">Besin</text>
        <text y="26" textAnchor="middle" fill={BIO_COLORS.teal} fontSize="20" fontWeight="800">+ Oksijen (O₂)</text>
      </g>

      <OrganelleBadge label="FOTOSENTEZ" color={BIO_COLORS.greenDark} bg={BIO_COLORS.greenSoft} />
    </svg>
  );
}

/** SAHNE 16 — SENTROZOM */
export function HvScene16Sentrozom(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const splitT = easeInOutCubic(cueProgress(props, 'bölünme sürecine', 0.3, 0.88, 1.8));
  const leftX = lerp(-24, -210, splitT);
  const rightX = lerp(24, 210, splitT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.amber} />
      <BioHeader title="Sentrozom" subtitle="Hayvan hücrelerinde hücre bölünmesine yardımcı yapı" thumbnail={thumbnail} accent={BIO_COLORS.amber} />

      <g transform="translate(640, 360)">
        {/* Bölünen hayvan hücresi sınırı */}
        <ellipse rx={lerp(220, 290, splitT)} ry="165" fill="#FFF1F2" stroke={BIO_COLORS.rose} strokeWidth="5" />
        {/* İğ iplikleri */}
        {[-65, -28, 28, 65].map((dy, i) => (
          <path
            key={i}
            d={`M ${leftX} 0 Q 0 ${dy * 1.4} ${rightX} 0`}
            fill="none"
            stroke={BIO_COLORS.amber}
            strokeWidth="3"
            strokeDasharray="8 5"
          />
        ))}
        {/* Sentrozom çiftleri */}
        <g transform={`translate(${leftX}, 0)`}>
          <rect x="-14" y="-6" width="24" height="11" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <rect x="0" y="-18" width="11" height="24" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        </g>
        <g transform={`translate(${rightX}, 0)`}>
          <rect x="-10" y="-6" width="24" height="11" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <rect x="-11" y="-18" width="11" height="24" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        </g>
      </g>

      <OrganelleBadge label="HÜCRE BÖLÜNMESİ" color={BIO_COLORS.amber} bg={BIO_COLORS.amberSoft} />
    </svg>
  );
}

/** SAHNE 17 — ORGANELLERİN BÜYÜK BULUŞMASI */
export function HvScene17OrganellerinBulusmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stage = cueStage(props, [
    { phrase: 'Ribozom', fallbackProgress: 0.2 },
    { phrase: 'endoplazmik retikulum', fallbackProgress: 0.36 },
    { phrase: 'Golgi', fallbackProgress: 0.5 },
    { phrase: 'mitokondri', fallbackProgress: 0.64 },
    { phrase: 'koful', fallbackProgress: 0.78 },
    { phrase: 'lizozom', fallbackProgress: 0.9 },
  ]).stage;

  const items = [
    { title: 'Ribozom', role: 'Protein üretir', color: BIO_COLORS.sky },
    { title: 'Endoplazmik R.', role: 'Madde taşır', color: BIO_COLORS.teal },
    { title: 'Golgi Cisimciği', role: 'Paketler & dağıtır', color: BIO_COLORS.purple },
    { title: 'Mitokondri', role: 'Enerji sağlar', color: BIO_COLORS.orange },
    { title: 'Koful', role: 'Depolar', color: BIO_COLORS.blue },
    { title: 'Lizozom', role: 'Sindirime yardımcı olur', color: BIO_COLORS.red },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.teal} />
      <BioHeader
        title="Organellerin Büyük Buluşması"
        subtitle="Her organel farklı bir görevle hücreyi yaşatır"
        thumbnail={thumbnail}
        accent={BIO_COLORS.teal}
      />

      <PlantCellModel x={365} y={375} scale={1.08} highlight="all" />

      {items.map((item, idx) => {
        const hi = stage === idx + 1;
        return (
          <g key={item.title} transform={`translate(690, ${162 + idx * 78})`} opacity={1}>
            <rect
              width="500"
              height="62"
              rx="16"
              fill={hi ? BIO_COLORS.tealSoft : BIO_COLORS.panel}
              stroke={item.color}
              strokeWidth="2.8"
            />
            <circle cx="32" cy="31" r="11" fill={item.color} />
            <text x="58" y="38" fill={BIO_COLORS.ink} fontSize="20" fontWeight="800">
              {item.title}
            </text>
            <text x="476" y="38" textAnchor="end" fill={item.color} fontSize="17" fontWeight="800">
              {item.role}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
