'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AngleArc,
  AnimatedRay,
  buildRoughSegments,
  computeReflection,
  FlatMirrorSurface,
  NormalLine,
  OPTICS_COLORS,
  OpticsHeader,
  OpticsLabBg,
  RoughMirrorSurface,
} from './shared';

/** SAHNE 13 — DAĞINIK YANSIMADA DA KANUN GEÇERLİ */
export function IyScene13DaginikKanun(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const normT = easeOutCubic(cueProgress(props, 'yüzey normaline', 0.12, 0.45, 0.9));
  const rayT = easeInOutCubic(cueProgress(props, 'yansıma açısına', 0.25, 0.82, 1.0));
  const roughSegs = buildRoughSegments(180, 1100, 415, [14, -22, 24, -18, 26, -20, 14]);
  const hitIndices = [1, 3, 5];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <RoughMirrorSurface segments={roughSegs} baseY={415} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader
        title="Dağınık Yansımada da Kanun Geçerli"
        subtitle="Her ışın çarptığı noktadaki yerel yüzey normaline göre eşit açıyla yansır"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.yellow}
      />

      <g transform="translate(80, 112)">
        <rect width="1120" height="430" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <RoughMirrorSurface
          segments={roughSegs.map((s) => ({
            ...s,
            x1: s.x1 - 80,
            x2: s.x2 - 80,
            midX: s.midX - 80,
            y1: s.y1 - 112,
            y2: s.y2 - 112,
            midY: s.midY - 112,
          }))}
          baseY={303}
          label="Pürüzlü Yüzeyin Büyütülmüş Kesiti"
        />

        {hitIndices.map((si, idx) => {
          const seg = roughSegs[si];
          const mx = seg.midX - 80;
          const my = seg.midY - 112;
          const refl = computeReflection(0, 1, seg.nx, seg.ny);
          return (
            <g key={si}>
              <NormalLine x={mx} y={my} height={155} t={normT} label={`N${idx + 1}`} showRightAngle={false} angleDeg={seg.slopeDeg} />
              <AnimatedRay x1={mx} y1={52} x2={mx} y2={my} t={segment(rayT, 0, 0.5)} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
              <AnimatedRay x1={mx} y1={my} x2={mx + refl.dx * 215} y2={my + refl.dy * 215} t={segment(rayT, 0.5, 1)} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
            </g>
          );
        })}
      </g>

      <g transform="translate(140, 566)">
        <rect width="1000" height="80" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="500" y="49" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="24" fontWeight="900">
          Her iki yansıma türünde de aynı kanun! (Gelme açısı = Yansıma açısı)
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 14 — İBNÜLHEYSEM VE BİLİMSEL ÇALIŞMALAR */
export function IyScene14Ibnulheysem(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const portraitIn = easeOutCubic(cueProgress(props, 'İbnülheysem', 0.06, 0.36, 0.9));
  const geomT = easeInOutCubic(cueProgress(props, 'geometrik', 0.3, 0.82, 1.1));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <rect x="140" y="130" width="1000" height="460" rx="28" fill="#1A2642" stroke={OPTICS_COLORS.yellow} strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader
        title="İbnülheysem ve Bilimsel Çalışmalar"
        subtitle="Aynalardaki yansımayı geometrik yöntemlerle açıklayan bilim insanı"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.yellow}
      />

      {/* Sol: Temsili Bilim İnsanı Çizimi */}
      <g transform="translate(86, 130)" opacity={Math.max(0.95, portraitIn)}>
        <rect width="430" height="460" rx="24" fill="#172440" stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <g transform="translate(215, 200)">
          <circle cx="0" cy="0" r="122" fill="#0F182E" stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" strokeDasharray="8 6" />
          <path d="M -78 104 C -74 44 -36 30 0 30 C 36 30 74 44 78 104 Z" fill="#1E3A5F" stroke={OPTICS_COLORS.sky} strokeWidth="2" />
          <ellipse cx="0" cy="-16" rx="34" ry="42" fill="#D4A373" />
          <path d="M -30 -4 C -26 30 26 30 30 -4 C 18 14 -18 14 -30 -4 Z" fill="#334155" />
          <path d="M -42 -36 C -48 -84 48 -84 42 -36 C 24 -48 -24 -48 -42 -36 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        </g>
        <text x="215" y="368" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="26" fontWeight="900">
          İbnülheysem
        </text>
        <foreignObject x="34" y="384" width="362" height="68">
          <div style={{ color: OPTICS_COLORS.white, fontSize: '16px', textAlign: 'center', lineHeight: 1.4, fontFamily: 'system-ui, sans-serif' }}>
            Işığın davranışını inceledi ve aynalardaki yansımayı geometrik yöntemlerle açıkladı.
          </div>
        </foreignObject>
      </g>

      {/* Sağ: Ayna ve Geometrik Işın Çizimi */}
      <g transform="translate(556, 130)">
        <rect width="638" height="460" rx="24" fill="#1C2742" stroke={OPTICS_COLORS.border} strokeWidth="2.5" />
        <rect x="34" y="30" width="570" height="330" rx="18" fill="#F3E8D2" stroke="#D4B483" strokeWidth="3" />
        <text x="319" y="66" textAnchor="middle" fill="#3E2723" fontSize="19" fontWeight="900">
          Geometrik Yansıma İncelemesi (Temsili)
        </text>

        <line x1="110" y1="295" x2="528" y2="295" stroke="#4E342E" strokeWidth="4" />
        <line x1="319" y1="295" x2="319" y2="115" stroke="#5D4037" strokeWidth="2" strokeDasharray="6 5" />
        <text x="319" y="106" textAnchor="middle" fill="#3E2723" fontSize="15" fontWeight="900">N</text>

        <AngleArc cx={319} cy={295} radius={64} angleDeg={42} side="left" color="#B45309" t={geomT} label="i" />
        <AngleArc cx={319} cy={295} radius={64} angleDeg={42} side="right" color="#0F766E" t={geomT} label="r" />

        <AnimatedRay x1={170} y1={130} x2={319} y2={295} t={segment(geomT, 0, 0.5)} color="#D97706" strokeWidth={4.5} arrowAtMid />
        <AnimatedRay x1={319} y1={295} x2={468} y2={130} t={segment(geomT, 0.5, 1)} color="#0D9488" strokeWidth={4.5} arrowAtMid />

        <rect x="34" y="378" width="570" height="58" rx="14" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2" />
        <text x="319" y="413" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="17" fontWeight="800">
          Işığın davranışı matematiksel ve geometrik ilişkilerle açıklanır.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 15 — ÖĞRENDİKLERİMİZİ HATIRLAYALIM (Gruplanmış Temiz Özet) */
export function IyScene15Ozet(props: PreviewSceneProps) {
  const { thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <rect x="140" y="160" width="1000" height="400" rx="28" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="3" />
        <text x="640" y="370" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="42" fontWeight="900">
          Öğrendiklerimizi Hatırlayalım
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader
        title="Öğrendiklerimizi Hatırlayalım"
        subtitle="Ana kavramlar üç temiz grupta"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.cyan}
      />

      {/* 3 Ana Grup Kartı (her zaman opacity: 1) */}
      <g transform="translate(64, 122)">
        {/* Grup 1: Yansıma ve Türleri */}
        <g transform="translate(0, 0)">
          <rect width="368" height="400" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
          <text x="184" y="44" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="21" fontWeight="900">
            1. Yansıma Türleri
          </text>
          {[
            { t: 'Yansıma', d: 'Işığın yüzeye çarpıp geri dönmesi' },
            { t: 'Düzgün Yansıma', d: 'Paralel ışınlar paralel yansır' },
            { t: 'Dağınık Yansıma', d: 'Pürüzlü yüzeyde ışınlar dağılır' },
          ].map((item, idx) => (
            <g key={item.t} transform={`translate(22, ${76 + idx * 102})`}>
              <rect width="324" height="84" rx="14" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.border} strokeWidth="1.8" />
              <text x="16" y="34" fill={OPTICS_COLORS.yellow} fontSize="18" fontWeight="800">{item.t}</text>
              <text x="16" y="62" fill={OPTICS_COLORS.white} fontSize="15" fontWeight="600">{item.d}</text>
            </g>
          ))}
        </g>

        {/* Grup 2: Yansıma Elemanları */}
        <g transform="translate(392, 0)">
          <rect width="368" height="400" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
          <text x="184" y="44" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="21" fontWeight="900">
            2. Yansıma Elemanları
          </text>
          {[
            { t: 'Gelen Işın', d: 'Yüzeye ulaşan ışık ışını' },
            { t: 'Yansıyan Işın', d: 'Yüzeyden geri dönen ışın' },
            { t: 'Yüzey Normali (N)', d: 'Yüzeye 90° dik hayalî çizgi' },
          ].map((item, idx) => (
            <g key={item.t} transform={`translate(22, ${76 + idx * 102})`}>
              <rect width="324" height="84" rx="14" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.border} strokeWidth="1.8" />
              <text x="16" y="34" fill={OPTICS_COLORS.cyan} fontSize="18" fontWeight="800">{item.t}</text>
              <text x="16" y="62" fill={OPTICS_COLORS.white} fontSize="15" fontWeight="600">{item.d}</text>
            </g>
          ))}
        </g>

        {/* Grup 3: Açılar ve Kanun */}
        <g transform="translate(784, 0)">
          <rect width="368" height="400" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
          <text x="184" y="44" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="21" fontWeight="900">
            3. Açılar ve Kanun
          </text>
          {[
            { t: 'Gelme Açısı', d: 'Gelen ışın ile normal arası' },
            { t: 'Yansıma Açısı', d: 'Yansıyan ışın ile normal arası' },
            { t: 'Temel Kural', d: 'Gelme açısı = Yansıma açısı' },
          ].map((item, idx) => (
            <g key={item.t} transform={`translate(22, ${76 + idx * 102})`}>
              <rect width="324" height="84" rx="14" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.border} strokeWidth="1.8" />
              <text x="16" y="34" fill={OPTICS_COLORS.sky} fontSize="18" fontWeight="800">{item.t}</text>
              <text x="16" y="62" fill={OPTICS_COLORS.white} fontSize="15" fontWeight="600">{item.d}</text>
            </g>
          ))}
        </g>
      </g>

      <g transform="translate(240, 558)">
        <rect width="800" height="76" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="400" y="47" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="26" fontWeight="900">
          Gelme açısı = Yansıma açısı
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 16A — KONTROL SORUSU 1 */
export function IyScene16aSoru1(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const revealed = hasReachedCue(props, 'Doğru cevap', 0.65);
  const thinkP = revealed ? 1 : segment(progress, 0.04, 0.65);
  const animT = easeInOutCubic(cueProgress(props, 'Doğru cevap', 0.65, 0.94, 1.4));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <text x="640" y="360" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="40" fontWeight="900">
          Kontrol Sorusu 1: Düzgün Yansıma
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader title="Kontrol Sorusu 1" subtitle="Düşün ve doğru yüzeyi seç" thumbnail={thumbnail} accent={OPTICS_COLORS.cyan} />

      <g transform="translate(90, 114)">
        <rect width="1100" height="96" rx="20" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <text x="550" y="57" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="23" fontWeight="800">
          Aşağıdaki yüzeylerden hangisinde düzgün yansıma gerçekleşmesi beklenir?
        </text>
      </g>

      {/* 3 Seçenek */}
      <g transform="translate(90, 236)">
        {[
          { label: 'Ayna', sub: 'Düzgün ve parlak', isCorrect: true, x: 0 },
          { label: 'Halı', sub: 'Lifli ve pürüzlü', isCorrect: false, x: 380 },
          { label: 'Buruşturulmuş Folyo', sub: 'Girintili çıkıntılı', isCorrect: false, x: 760 },
        ].map((opt) => (
          <g key={opt.label} transform={`translate(${opt.x}, 0)`}>
            <rect
              width="340"
              height="240"
              rx="22"
              fill={OPTICS_COLORS.panel}
              stroke={revealed && opt.isCorrect ? OPTICS_COLORS.success : OPTICS_COLORS.border}
              strokeWidth={revealed && opt.isCorrect ? 4 : 2.5}
            />
            <text x="170" y="56" textAnchor="middle" fill={revealed && opt.isCorrect ? OPTICS_COLORS.success : OPTICS_COLORS.white} fontSize="24" fontWeight="900">
              {opt.label}
            </text>
            <text x="170" y="88" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="16" fontWeight="600">
              {opt.sub}
            </text>
            {opt.isCorrect ? (
              <g transform="translate(30, 110)">
                <FlatMirrorSurface x1={20} x2={260} y={85} />
                {revealed && (
                  <g>
                    <AnimatedRay x1={70} y1={15} x2={115} y2={85} t={segment(animT, 0, 0.5)} color={OPTICS_COLORS.yellow} strokeWidth={3.5} />
                    <AnimatedRay x1={115} y1={85} x2={160} y2={15} t={segment(animT, 0.5, 1)} color={OPTICS_COLORS.cyan} strokeWidth={3.5} />
                  </g>
                )}
              </g>
            ) : (
              <path d="M 60 190 L 95 176 L 130 198 L 165 174 L 200 196 L 235 178 L 280 192" fill="none" stroke={OPTICS_COLORS.surfaceMid} strokeWidth="5" />
            )}
          </g>
        ))}
      </g>

      {/* Düşünme Süresi veya Cevap */}
      <g transform="translate(90, 514)">
        {!revealed ? (
          <g>
            <rect width="1100" height="120" rx="20" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
            <text x="550" y="52" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
              Düşünme Süresi ({Math.max(1, Math.ceil((1 - thinkP) * 3))} sn)
            </text>
            <rect x="250" y="76" width="600" height="14" rx="7" fill={OPTICS_COLORS.panelSoft} />
            <rect x="250" y="76" width={600 * thinkP} height="14" rx="7" fill={OPTICS_COLORS.yellow} />
          </g>
        ) : (
          <g>
            <rect width="1100" height="120" rx="20" fill={OPTICS_COLORS.cyanSoft} stroke={OPTICS_COLORS.success} strokeWidth="2.5" />
            <text x="550" y="48" textAnchor="middle" fill={OPTICS_COLORS.success} fontSize="24" fontWeight="900">
              Doğru cevap: Ayna
            </text>
            <text x="550" y="88" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="19" fontWeight="700">
              Düzgün ve parlak yüzeyler düzgün yansıma oluşturabilir.
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** SAHNE 16B — KONTROL SORUSU 2 (35° Gelme Açısı) */
export function IyScene16bSoru2(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const revealed = hasReachedCue(props, 'Doğru cevap', 0.55);
  const thinkP = revealed ? 1 : segment(progress, 0.04, 0.55);
  const animT = easeInOutCubic(cueProgress(props, 'Doğru cevap', 0.55, 0.92, 1.4));

  const cx = 340;
  const cy = 470;
  const rayLen = 240;
  const rad35 = (35 * Math.PI) / 180;
  const inX = Number((cx - rayLen * Math.sin(rad35)).toFixed(2));
  const inY = Number((cy - rayLen * Math.cos(rad35)).toFixed(2));
  const outX = Number((cx + rayLen * Math.sin(rad35)).toFixed(2));
  const outY = Number((cy - rayLen * Math.cos(rad35)).toFixed(2));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <text x="640" y="360" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="40" fontWeight="900">
          Kontrol Sorusu 2: 35° Yansıma
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader title="Kontrol Sorusu 2" subtitle="Yansıma kanununu uygula" thumbnail={thumbnail} accent={OPTICS_COLORS.yellow} />

      {/* Sol Diyagram */}
      <g>
        <FlatMirrorSurface x1={100} x2={580} y={cy} label="Ayna" />
        <NormalLine x={cx} y={cy} height={250} t={1} label="N" showRightAngle />
        <AngleArc cx={cx} cy={cy} radius={86} angleDeg={35} side="left" color={OPTICS_COLORS.yellow} t={1} label="35°" />
        <AnimatedRay x1={inX} y1={inY} x2={cx} y2={cy} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} arrowAtMid />
        {revealed && (
          <g>
            <AngleArc cx={cx} cy={cy} radius={86} angleDeg={35} side="right" color={OPTICS_COLORS.cyan} t={animT} label="35°" />
            <AnimatedRay x1={cx} y1={cy} x2={outX} y2={outY} t={animT} color={OPTICS_COLORS.cyan} strokeWidth={5} arrowAtMid />
          </g>
        )}
      </g>

      {/* Sağ Soru ve Cevap */}
      <g transform="translate(650, 150)">
        <rect width="540" height="190" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <foreignObject x="28" y="34" width="484" height="130">
          <div style={{ color: OPTICS_COLORS.white, fontSize: '25px', lineHeight: 1.4, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
            Gelme açısı 35 derece olan bir ışının yansıma açısı kaç derecedir?
          </div>
        </foreignObject>
      </g>

      <g transform="translate(650, 366)">
        {!revealed ? (
          <g>
            <rect width="540" height="160" rx="22" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
            <text x="270" y="66" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
              Düşünme Süresi ({Math.max(1, Math.ceil((1 - thinkP) * 3))} sn)
            </text>
            <rect x="60" y="96" width="420" height="14" rx="7" fill={OPTICS_COLORS.panelSoft} />
            <rect x="60" y="96" width={420 * thinkP} height="14" rx="7" fill={OPTICS_COLORS.yellow} />
          </g>
        ) : (
          <g>
            <rect width="540" height="160" rx="22" fill={OPTICS_COLORS.cyanSoft} stroke={OPTICS_COLORS.success} strokeWidth="2.5" />
            <text x="270" y="58" textAnchor="middle" fill={OPTICS_COLORS.success} fontSize="28" fontWeight="900">
              Doğru cevap: 35°
            </text>
            <text x="270" y="108" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="19" fontWeight="700">
              Gelme açısı her zaman yansıma açısına eşittir.
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** SAHNE 16C — KONTROL SORUSU 3 (Doğru mu, yanlış mı?) */
export function IyScene16cSoru3(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const revealed = hasReachedCue(props, 'Doğru cevap', 0.55);
  const thinkP = revealed ? 1 : segment(progress, 0.04, 0.55);
  const animT = easeInOutCubic(cueProgress(props, 'Doğru cevap', 0.55, 0.92, 1.4));

  const roughSegs = buildRoughSegments(690, 1140, 405, [12, -18, 20, -14, 22, -16, 12]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <text x="640" y="360" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="40" fontWeight="900">
          Kontrol Sorusu 3: Doğru mu, Yanlış mı?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader title="Kontrol Sorusu 3" subtitle="Doğru mu, yanlış mı?" thumbnail={thumbnail} accent={OPTICS_COLORS.cyan} />

      {/* Sol İfade ve Cevap */}
      <g transform="translate(64, 136)">
        <rect width="560" height="220" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <foreignObject x="28" y="38" width="504" height="150">
          <div style={{ color: OPTICS_COLORS.white, fontSize: '24px', lineHeight: 1.45, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
            &ldquo;Dağınık yansımada ışık ışınları yansıma kanunlarına uymaz.&rdquo;
          </div>
        </foreignObject>
      </g>

      <g transform="translate(64, 382)">
        {!revealed ? (
          <g>
            <rect width="560" height="200" rx="22" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
            <text x="280" y="76" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
              Düşünme Süresi ({Math.max(1, Math.ceil((1 - thinkP) * 3))} sn)
            </text>
            <rect x="70" y="112" width="420" height="14" rx="7" fill={OPTICS_COLORS.panelSoft} />
            <rect x="70" y="112" width={420 * thinkP} height="14" rx="7" fill={OPTICS_COLORS.yellow} />
          </g>
        ) : (
          <g>
            <rect width="560" height="200" rx="22" fill={OPTICS_COLORS.cyanSoft} stroke={OPTICS_COLORS.danger} strokeWidth="2.5" />
            <text x="280" y="58" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="28" fontWeight="900">
              Doğru cevap: YANLIŞ
            </text>
            <foreignObject x="28" y="78" width="504" height="106">
              <div style={{ color: OPTICS_COLORS.white, fontSize: '18.5px', lineHeight: 1.4, textAlign: 'center', fontWeight: 700, fontFamily: 'system-ui, sans-serif' }}>
                Dağınık yansımada da her ışın kendi yerel normaline göre yansıma kanunlarına uyar.
              </div>
            </foreignObject>
          </g>
        )}
      </g>

      {/* Sağ Görsel Kanıt */}
      <g transform="translate(656, 136)">
        <rect width="560" height="446" rx="22" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.border} strokeWidth="2.5" />
        <text x="280" y="42" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="18" fontWeight="800">
          Yerel Normallerle Doğrulama
        </text>
        <RoughMirrorSurface
          segments={roughSegs.map((s) => ({
            ...s,
            x1: s.x1 - 656,
            x2: s.x2 - 656,
            midX: s.midX - 656,
            y1: s.y1 - 136,
            y2: s.y2 - 136,
            midY: s.midY - 136,
          }))}
          baseY={269}
        />
        {[1, 3, 5].map((si) => {
          const seg = roughSegs[si];
          const mx = seg.midX - 656;
          const my = seg.midY - 136;
          const refl = computeReflection(0, 1, seg.nx, seg.ny);
          return (
            <g key={si}>
              <NormalLine x={mx} y={my} height={120} t={revealed ? animT : 0.25} label="" showRightAngle={false} angleDeg={seg.slopeDeg} />
              <AnimatedRay x1={mx} y1={75} x2={mx} y2={my} t={1} color={OPTICS_COLORS.yellow} strokeWidth={4} arrowAtMid />
              {revealed && (
                <AnimatedRay x1={mx} y1={my} x2={mx + refl.dx * 155} y2={my + refl.dy * 155} t={animT} color={OPTICS_COLORS.cyan} strokeWidth={4} arrowAtMid />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** SAHNE 17 — KAPANIŞ: HER ŞEY PÜRÜZSÜZ OLSAYDI? */
export function IyScene17Kapanis(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const rayT = easeInOutCubic(cueProgress(props, 'düzgün yansıma', 0.1, 0.72, 1.1));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <text x="640" y="360" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="42" fontWeight="900">
          Gözlemle, düşün, keşfet!
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader
        title="Her Şey Pürüzsüz Olsaydı?"
        subtitle="Dağınık yansımanın dünyamızı görmemizdeki rolü"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.cyan}
      />

      {/* Sol: Tamamen Pürüzsüz Dünya */}
      <g transform="translate(64, 118)">
        <rect width="560" height="404" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <text x="280" y="42" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="21" fontWeight="900">
          Yalnızca Düzgün Yansıma Olsaydı
        </text>
        <FlatMirrorSurface x1={70} x2={490} y={285} label="Ayna gibi parlayan her yüzey" />
        {[-95, 0, 95].map((off) => (
          <g key={off}>
            <AnimatedRay x1={280 + off - 75} y1={110} x2={280 + off} y2={285} t={segment(rayT, 0, 0.5)} color={OPTICS_COLORS.yellow} strokeWidth={4} arrowAtMid />
            <AnimatedRay x1={280 + off} y1={285} x2={280 + off + 75} y2={110} t={segment(rayT, 0.5, 1)} color={OPTICS_COLORS.cyan} strokeWidth={4} arrowAtMid />
          </g>
        ))}
        <text x="280" y="365" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="16" fontWeight="700">
          Işık yalnızca tek yöne gider; göz kamaşması artar.
        </text>
      </g>

      {/* Sağ: Normal Günlük Yaşam */}
      <g transform="translate(656, 118)">
        <rect width="560" height="404" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="280" y="42" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="21" fontWeight="900">
          Günlük Yaşam Ortamımız
        </text>
        <circle cx="280" cy="215" r="56" fill="#22C55E" stroke="#86EFAC" strokeWidth="3" />
        {[
          [-110, -85], [0, -110], [110, -85], [-120, 45], [120, 45],
        ].map(([dx, dy], idx) => (
          <AnimatedRay
            key={idx}
            x1={280}
            y1={215}
            x2={280 + dx}
            y2={215 + dy}
            t={rayT}
            color={OPTICS_COLORS.cyan}
            strokeWidth={3.5}
          />
        ))}
        <text x="280" y="365" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="16" fontWeight="700">
          Her yöne yansıyan ışık sayesinde renkleri ve ayrıntıları görürüz.
        </text>
      </g>

      {/* Son Ekran */}
      <g transform="translate(240, 556)">
        <rect width="800" height="84" rx="20" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.cyan} strokeWidth="3" />
        <text x="400" y="53" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="32" fontWeight="900">
          Gözlemle, düşün, keşfet!
        </text>
      </g>
    </svg>
  );
}
