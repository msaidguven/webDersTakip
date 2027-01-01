'use client';

import React from 'react';
import { PALETTE } from '../data';

/**
 * Çizgi, ok veya halka yakınındaki etiketlerin asla çizgiyle çakışmaması için
 * opak arka planlı rozet (pill).
 */
export function PillLabel({
  x,
  y,
  text,
  width,
  height = 32,
  bg = PALETTE.surface,
  border = PALETTE.border,
  textColor = PALETTE.ink,
  fontSize = 13.5,
  fontWeight = 800,
}: {
  x: number;
  y: number;
  text: string;
  width?: number;
  height?: number;
  bg?: string;
  border?: string;
  textColor?: string;
  fontSize?: number;
  fontWeight?: number;
}) {
  const computedW = width ?? Math.max(88, Math.round(text.length * (fontSize * 0.62) + 28));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-computedW / 2}
        y={-height / 2}
        width={computedW}
        height={height}
        rx={height / 2}
        fill={bg}
        stroke={border}
        strokeWidth="2"
      />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fontSize}
        fontWeight={fontWeight}
        fill={textColor}
      >
        {text}
      </text>
    </g>
  );
}

/**
 * Çok katmanlı dizüstü bilgisayar (Laptop) vektör illüstrasyonu.
 * Merkez (0, 0) ekranın yaklaşık ortasıdır.
 */
export function LaptopIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.cyan,
  label,
  subLabel,
  dark = false,
  children,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  label?: string;
  subLabel?: string;
  dark?: boolean;
  children?: React.ReactNode;
}) {
  const frameFill = dark ? '#334155' : '#1E293B';
  const screenBg = dark ? '#0F172A' : '#E0F2FE';
  const baseFill = dark ? '#475569' : '#64748B';
  const ink = dark ? PALETTE.inkLight : PALETTE.ink;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Hafif zemin gölgesi */}
      <ellipse cx="0" cy="54" rx="88" ry="10" fill="rgba(15, 23, 42, 0.14)" />
      {/* Kapak / Çerçeve */}
      <rect
        x="-74"
        y="-56"
        width="148"
        height="96"
        rx="10"
        fill={frameFill}
        stroke={accent}
        strokeWidth="2.8"
      />
      {/* Kamera noktası */}
      <circle cx="0" cy="-48" r="2.2" fill="#94A3B8" />
      {/* İç ekran */}
      <rect x="-64" y="-42" width="128" height="72" rx="4" fill={screenBg} />
      {/* Ekran içi dekor veya özel içerik */}
      {children ? (
        children
      ) : (
        <g>
          <rect x="-54" y="-34" width="108" height="10" rx="3" fill={accent} opacity="0.22" />
          <circle cx="-46" cy="-29" r="2.4" fill={PALETTE.coral} />
          <circle cx="-38" cy="-29" r="2.4" fill={PALETTE.amberBright} />
          <circle cx="-30" cy="-29" r="2.4" fill={PALETTE.green} />
          {label ? (
            <text
              y={subLabel ? -6 : 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="13.5"
              fontWeight="800"
              fill={ink}
            >
              {label}
            </text>
          ) : null}
          {subLabel ? (
            <text
              y="14"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="10.5"
              fontWeight="700"
              fill={accent}
            >
              {subLabel}
            </text>
          ) : null}
        </g>
      )}
      {/* Klavye tabanı */}
      <path
        d="M -92 40 H 92 L 82 52 H -82 Z"
        fill={baseFill}
        stroke={frameFill}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Trackpad çentiği */}
      <rect x="-18" y="40" width="36" height="4" rx="2" fill="#CBD5E1" opacity="0.85" />
    </g>
  );
}

/**
 * Antenli Modem / Router illüstrasyonu.
 * İstenirse eksik/kesik (ghost) modda gösterilebilir.
 */
export function ModemRouterIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.indigo,
  ledActive = true,
  ledWarningIndex = -1,
  ghost = false,
  showWifi = false,
  waveTime = 0,
  title = 'MODEM',
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  ledActive?: boolean;
  ledWarningIndex?: number;
  ghost?: boolean;
  showWifi?: boolean;
  waveTime?: number;
  title?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* İsteğe bağlı Wi-Fi radyo dalgaları */}
      {showWifi && !ghost && (
        <g>
          {[0, 1, 2].map((i) => {
            const phase = (waveTime * 0.9 + i * 0.33) % 1;
            const r = 24 + phase * 58;
            const alpha = Math.max(0.22, 0.9 - phase * 0.68);
            return (
              <path
                key={i}
                d={`M ${-r * 0.72} ${-76 - r * 0.48} A ${r} ${r} 0 0 1 ${r * 0.72} ${-76 - r * 0.48}`}
                fill="none"
                stroke={accent}
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity={alpha}
              />
            );
          })}
        </g>
      )}

      {/* Zemin gölgesi */}
      {!ghost && <ellipse cx="0" cy="40" rx="84" ry="9" fill="rgba(15, 23, 42, 0.16)" />}

      {/* Antenler */}
      <g opacity={ghost ? 0.55 : 1}>
        <line
          x1="-46"
          y1="-20"
          x2="-60"
          y2="-78"
          stroke={ghost ? PALETTE.coral : '#1E293B'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={ghost ? '7 6' : undefined}
        />
        <circle cx="-60" cy="-78" r="4.5" fill={ghost ? PALETTE.coral : accent} />
        <line
          x1="46"
          y1="-20"
          x2="60"
          y2="-78"
          stroke={ghost ? PALETTE.coral : '#1E293B'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={ghost ? '7 6' : undefined}
        />
        <circle cx="60" cy="-78" r="4.5" fill={ghost ? PALETTE.coral : accent} />
      </g>

      {/* Üst gövde */}
      <rect
        x="-78"
        y="-26"
        width="156"
        height="58"
        rx="12"
        fill={ghost ? '#FEE2E2' : '#0F172A'}
        stroke={ghost ? PALETTE.coral : accent}
        strokeWidth={ghost ? 3 : 3.2}
        strokeDasharray={ghost ? '9 7' : undefined}
      />

      {/* Ön panel bandı */}
      {!ghost && (
        <rect x="-66" y="-14" width="132" height="34" rx="7" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
      )}

      {/* Başlık */}
      <text
        y={ghost ? -2 : -2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={ghost ? 15 : 12.5}
        fontWeight="900"
        letterSpacing="1.2"
        fill={ghost ? PALETTE.coral : '#E2E8F0'}
      >
        {title}
      </text>

      {/* Durum LED'leri */}
      {!ghost && (
        <g transform="translate(0, 12)">
          {[-42, -20, 2, 24, 46].map((lx, idx) => {
            const isWarn = idx === ledWarningIndex;
            const fill = !ledActive
              ? '#475569'
              : isWarn
                ? PALETTE.coral
                : idx === 0
                  ? '#4ADE80'
                  : idx === 1
                    ? '#38BDF8'
                    : idx === 2
                      ? '#4ADE80'
                      : '#FBBF24';
            return (
              <g key={lx}>
                <circle cx={lx} cy="0" r="4" fill={fill} />
                {ledActive && (idx === 0 || isWarn) && (
                  <circle cx={lx} cy="0" r="7" fill={fill} opacity="0.28" />
                )}
              </g>
            );
          })}
        </g>
      )}

      {/* Alt ayaklar */}
      {!ghost && (
        <>
          <rect x="-58" y="32" width="18" height="6" rx="2" fill="#475569" />
          <rect x="40" y="32" width="18" height="6" rx="2" fill="#475569" />
        </>
      )}

      {/* Ghost durumunda X işareti */}
      {ghost && (
        <g transform="translate(0, 15)">
          <circle r="16" fill={PALETTE.coral} />
          <path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/**
 * LED ışıklı çok katmanlı Sunucu Rafı (Server Rack).
 */
export function ServerRackIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.teal,
  units = 4,
  pulseTime = 0,
  warningUnit = -1,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  units?: number;
  pulseTime?: number;
  warningUnit?: number;
}) {
  const unitH = 26;
  const gap = 8;
  const totalH = units * unitH + (units - 1) * gap + 28;
  const topY = -totalH / 2;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy={totalH / 2 + 8} rx="70" ry="9" fill="rgba(15, 23, 42, 0.2)" />
      {/* Ana kasa */}
      <rect
        x="-64"
        y={topY}
        width="128"
        height={totalH}
        rx="12"
        fill="#0F172A"
        stroke={accent}
        strokeWidth="3"
      />
      {/* Raf üniteleri */}
      {Array.from({ length: units }).map((_, i) => {
        const uy = topY + 14 + i * (unitH + gap);
        const blink = Math.sin(pulseTime * 3.8 + i * 1.7) > 0;
        const isWarn = i === warningUnit;
        return (
          <g key={i} transform={`translate(0, ${uy})`}>
            <rect
              x="-52"
              y="0"
              width="104"
              height={unitH}
              rx="5"
              fill="#1E293B"
              stroke={isWarn ? PALETTE.coral : '#334155'}
              strokeWidth="1.5"
            />
            {/* Havalandırma ızgarası */}
            {[16, 26, 36].map((vx) => (
              <line key={vx} x1={vx} y1="6" x2={vx} y2={unitH - 6} stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
            ))}
            {/* Durum LED'leri */}
            <circle cx="-38" cy={unitH / 2} r="3.8" fill={isWarn ? '#F87171' : '#4ADE80'} />
            <circle
              cx="-24"
              cy={unitH / 2}
              r="3.8"
              fill={isWarn ? '#FBBF24' : blink ? '#38BDF8' : '#0284C7'}
            />
            <rect x="-10" y={unitH / 2 - 3} width="18" height="6" rx="2" fill="#334155" />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Çok katmanlı Ağ Yazıcısı (Printer) — istenirse kağıt çıkarır.
 */
export function PrinterIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.amber,
  printingProgress = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  printingProgress?: number;
}) {
  const sheetOut = Math.max(0, Math.min(1, printingProgress));
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="48" rx="76" ry="9" fill="rgba(15, 23, 42, 0.14)" />
      {/* Arka kağıt tepsisi */}
      <rect x="-38" y="-56" width="76" height="36" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <line x1="-24" y1="-44" x2="24" y2="-44" stroke="#CBD5E1" strokeWidth="2.5" />
      <line x1="-24" y1="-34" x2="12" y2="-34" stroke="#CBD5E1" strokeWidth="2.5" />
      {/* Ana gövde */}
      <rect x="-66" y="-26" width="132" height="58" rx="12" fill="#334155" stroke={accent} strokeWidth="2.8" />
      <rect x="-54" y="-14" width="108" height="16" rx="4" fill="#475569" />
      {/* LED ve kontrol düğmesi */}
      <circle cx="38" cy="-6" r="4" fill="#4ADE80" />
      <circle cx="24" cy="-6" r="3" fill="#FBBF24" />
      {/* Kağıt çıkış yuvası */}
      <rect x="-42" y="16" width="84" height="10" rx="3" fill="#0F172A" />
      {/* Çıkan kağıt */}
      <g transform={`translate(0, ${sheetOut * 14})`}>
        <rect x="-34" y="20" width="68" height={24 + sheetOut * 12} rx="3" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
        <line x1="-22" y1="30" x2="22" y2="30" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
        <line x1="-22" y1="38" x2="10" y2="38" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </g>
  );
}

/**
 * Tablet illüstrasyonu.
 */
export function TabletIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.amber,
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  label?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="48" rx="54" ry="7" fill="rgba(15, 23, 42, 0.14)" />
      <rect x="-48" y="-38" width="96" height="78" rx="12" fill="#1E293B" stroke={accent} strokeWidth="2.6" />
      <circle cx="-40" cy="1" r="2.2" fill="#94A3B8" />
      <rect x="-34" y="-30" width="72" height="62" rx="5" fill="#F8FAFC" />
      <rect x="-26" y="-22" width="56" height="14" rx="3" fill={accent} opacity="0.22" />
      <line x1="-26" y1="2" x2="26" y2="2" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <line x1="-26" y1="12" x2="14" y2="12" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      {label && (
        <text y="24" textAnchor="middle" fontSize="10" fontWeight="800" fill={PALETTE.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Akıllı Telefon illüstrasyonu.
 */
export function SmartphoneIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.indigo,
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  label?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="48" rx="28" ry="6" fill="rgba(15, 23, 42, 0.15)" />
      <rect x="-24" y="-42" width="48" height="84" rx="10" fill="#1E293B" stroke={accent} strokeWidth="2.6" />
      <rect x="-8" y="-36" width="16" height="4" rx="2" fill="#475569" />
      <rect x="-18" y="-28" width="36" height="58" rx="4" fill="#F8FAFC" />
      <circle cx="0" cy="36" r="3" fill="#64748B" />
      <rect x="-12" y="-18" width="24" height="10" rx="3" fill={accent} opacity="0.28" />
      <rect x="-12" y="-2" width="24" height="6" rx="2" fill="#CBD5E1" />
      <rect x="-12" y="8" width="16" height="6" rx="2" fill="#CBD5E1" />
      {label && (
        <text y="24" textAnchor="middle" fontSize="8" fontWeight="800" fill={PALETTE.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Kompakt Switch / Ağ Anahtarı illüstrasyonu.
 */
export function SwitchHubIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.cyan,
  label = 'YEREL AĞ',
  overloaded = false,
  pulseTime = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  label?: string;
  overloaded?: boolean;
  pulseTime?: number;
}) {
  const borderCol = overloaded ? PALETTE.coral : accent;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="36" rx="84" ry="8" fill="rgba(15, 23, 42, 0.16)" />
      <rect x="-80" y="-26" width="160" height="56" rx="11" fill="#0F172A" stroke={borderCol} strokeWidth="3.2" />
      <text y="-9" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="900" letterSpacing="1" fill="#E2E8F0">
        {label}
      </text>
      {/* RJ45 Port sırası */}
      {[-56, -34, -12, 10, 32, 54].map((px, i) => {
        const blink = Math.sin(pulseTime * 5 + i * 1.4) > 0;
        return (
          <g key={px} transform={`translate(${px}, 11)`}>
            <rect x="-7" y="-7" width="14" height="14" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.2" />
            <circle cx="0" cy="-10" r="2.2" fill={overloaded ? (blink ? '#F87171' : '#FBBF24') : '#4ADE80'} />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Ağ Kartı (Ethernet NIC) donanım illüstrasyonu — PCIe pinleri, yonga, RJ45 girişi.
 */
export function NetworkCardIllustration({
  x,
  y,
  scale = 1,
  accent = PALETTE.indigo,
  pulseTime = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  pulseTime?: number;
}) {
  const blink = Math.sin(pulseTime * 6) > 0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Yeşil/petrol devre kartı */}
      <rect x="-86" y="-44" width="166" height="80" rx="8" fill="#0F766E" stroke="#0F172A" strokeWidth="3" />
      {/* Devre yolları */}
      <path d="M -64 -20 H -22 L -8 -6 H 38" fill="none" stroke="#5EEAD4" strokeWidth="2.2" opacity="0.7" />
      <path d="M -64 12 H -26 L -12 0 H 38" fill="none" stroke="#5EEAD4" strokeWidth="2.2" opacity="0.7" />
      {/* Ana kontrol yongası */}
      <rect x="-24" y="-20" width="46" height="40" rx="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <text x="-1" y="2" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fill="#E2E8F0">
        NIC
      </text>
      {/* Metal braket + RJ45 portu */}
      <rect x="74" y="-52" width="14" height="98" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
      <rect x="52" y="-24" width="32" height="44" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="2.2" />
      <rect x="64" y="-14" width="16" height="24" rx="2" fill="#0F172A" />
      <circle cx="58" cy="-16" r="3.4" fill={blink ? '#4ADE80' : '#16A34A'} />
      <circle cx="58" cy="12" r="3.4" fill={accent} />
      {/* Alt altın PCIe temas pinleri */}
      <g transform="translate(-52, 36)">
        <rect x="0" y="0" width="84" height="14" rx="3" fill="#0F172A" />
        {[6, 16, 26, 36, 46, 56, 66, 76].map((px) => (
          <rect key={px} x={px} y="2" width="6" height="10" rx="1" fill="#FBBF24" />
        ))}
      </g>
    </g>
  );
}

/**
 * Hareketli Wi-Fi yayılım halkaları (iki yönlü veya tek yönlü sinyal göstergesi).
 */
export function WifiArcs({
  x,
  y,
  direction = 'right',
  color = PALETTE.indigo,
  time = 0,
  count = 3,
  radiusBase = 18,
  gap = 18,
}: {
  x: number;
  y: number;
  direction?: 'right' | 'left' | 'up';
  color?: string;
  time?: number;
  count?: number;
  radiusBase?: number;
  gap?: number;
}) {
  const rot = direction === 'left' ? 180 : direction === 'up' ? -90 : 0;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      {Array.from({ length: count }).map((_, i) => {
        const r = radiusBase + i * gap;
        const wave = Math.sin(time * 4 - i * 1.1) * 0.5 + 0.5;
        return (
          <path
            key={i}
            d={`M ${r * 0.65} ${-r * 0.72} A ${r} ${r} 0 0 1 ${r * 0.65} ${r * 0.72}`}
            fill="none"
            stroke={color}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity={0.38 + wave * 0.56}
          />
        );
      })}
    </g>
  );
}
