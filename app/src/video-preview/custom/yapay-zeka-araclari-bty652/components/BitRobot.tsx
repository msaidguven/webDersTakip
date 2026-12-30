import React from 'react';

interface BitRobotProps {
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  time: number;
  mood?: 'neutral' | 'curious' | 'happy' | 'alert' | 'inspect';
  lookDir?: number; // -1 left, 0 center, 1 right
  showScanner?: boolean;
  label?: boolean;
}

/**
 * BİT — videoyu birbirine bağlayan modern laboratuvar robotu rehberi.
 * Minimal, yetişkin-profesyonel çizgi; ortaokul seviyesine uygun.
 */
export const BitRobot: React.FC<BitRobotProps> = ({
  x,
  y,
  scale = 1,
  accent = '#0284c7',
  time,
  mood = 'neutral',
  lookDir = 0,
  showScanner = false,
  label = false,
}) => {
  const hoverY = Math.sin(time * 2.4) * 5;
  const tilt = lookDir * 4 + Math.sin(time * 1.4) * 1.5;
  const pupilX = lookDir * 6;
  const blink = Math.sin(time * 0.9) > 0.975 ? 0.15 : 1;

  const eyeColor =
    mood === 'alert' ? '#fb7185' : mood === 'happy' ? '#34d399' : '#38bdf8';

  return (
    <g
      transform={`translate(${x}, ${y + hoverY}) scale(${scale})`}
      style={{ pointerEvents: 'none' }}
    >
      {/* Yumuşak zemin gölgesi */}
      <ellipse
        cx={0}
        cy={62 - hoverY * 0.5}
        rx={28 - hoverY * 0.6}
        ry={7}
        fill="rgba(15, 23, 42, 0.12)"
      />

      {/* İsteğe bağlı tarama ışını */}
      {showScanner && (
        <polygon
          points={`18,-10 ${lookDir >= 0 ? 150 : -150},-58 ${lookDir >= 0 ? 150 : -150},38`}
          fill={accent}
          opacity={0.11 + Math.sin(time * 6) * 0.03}
        />
      )}

      {/* Gövde */}
      <g transform={`rotate(${tilt * 0.4})`}>
        {/* Alt itki halkası */}
        <ellipse cx={0} cy={36} rx={16} ry={5} fill="#334155" />
        <ellipse
          cx={0}
          cy={38}
          rx={10 + Math.sin(time * 10) * 1.5}
          ry={3}
          fill={accent}
          opacity={0.75}
        />

        {/* Ana kapsül gövde */}
        <path
          d="M -22 8 C -22 -4, 22 -4, 22 8 L 19 29 C 19 35, -19 35, -19 29 Z"
          fill="#ffffff"
          stroke="#1e293b"
          strokeWidth={2.2}
        />
        {/* Göğüs accent paneli */}
        <rect
          x={-11}
          y={11}
          width={22}
          height={12}
          rx={6}
          fill="#0f172a"
        />
        <circle cx={-4} cy={17} r={2.2} fill={accent} />
        <rect
          x={1}
          y={15.6}
          width={7}
          height={2.8}
          rx={1.4}
          fill={eyeColor}
          opacity={0.85}
        />

        {/* Yan eklemler / küçük kollar */}
        <g transform={`translate(-26, 12) rotate(${-12 + Math.sin(time * 2) * 4})`}>
          <rect x={-4} y={0} width={8} height={18} rx={4} fill="#e2e8f0" stroke="#1e293b" strokeWidth={1.8} />
        </g>
        <g
          transform={`translate(26, 12) rotate(${
            mood === 'inspect' ? -35 : mood === 'happy' ? -130 : 12 - Math.sin(time * 2) * 4
          })`}
        >
          <rect x={-4} y={0} width={8} height={18} rx={4} fill="#e2e8f0" stroke="#1e293b" strokeWidth={1.8} />
          {mood === 'inspect' && (
            <g transform="translate(0, 22)">
              <line x1={0} y1={-4} x2={0} y2={6} stroke="#334155" strokeWidth={2.4} />
              <circle cx={0} cy={14} r={9} fill="rgba(56,189,248,0.18)" stroke="#0f172a" strokeWidth={2.2} />
            </g>
          )}
        </g>
      </g>

      {/* Kafa */}
      <g transform={`translate(0, -18) rotate(${tilt})`}>
        {/* Anten */}
        <line x1={0} y1={-22} x2={0} y2={-33} stroke="#334155" strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={0} cy={-36} r={4.5} fill={accent} stroke="#1e293b" strokeWidth={1.8} />

        {/* Başlık */}
        <rect
          x={-30}
          y={-22}
          width={60}
          height={36}
          rx={16}
          fill="#f8fafc"
          stroke="#1e293b"
          strokeWidth={2.4}
        />
        {/* Yan kulaklık / sensör */}
        <rect x={-35} y={-9} width={6} height={12} rx={3} fill={accent} stroke="#1e293b" strokeWidth={1.6} />
        <rect x={29} y={-9} width={6} height={12} rx={3} fill={accent} stroke="#1e293b" strokeWidth={1.6} />

        {/* Vizör */}
        <rect x={-23} y={-14} width={46} height={22} rx={9} fill="#0f172a" />

        {/* Gözler */}
        {mood === 'curious' ? (
          <>
            <rect
              x={-13 + pupilX * 0.6}
              y={-7}
              width={7}
              height={9 * blink}
              rx={3.5}
              fill={eyeColor}
            />
            <circle
              cx={9 + pupilX * 0.6}
              cy={-2.5}
              r={4.8}
              fill="none"
              stroke={eyeColor}
              strokeWidth={2.6}
            />
          </>
        ) : mood === 'happy' ? (
          <>
            <path d={`M ${-15 + pupilX * 0.4} -1 Q ${-10 + pupilX * 0.4} -8 ${-5 + pupilX * 0.4} -1`} fill="none" stroke={eyeColor} strokeWidth={3} strokeLinecap="round" />
            <path d={`M ${5 + pupilX * 0.4} -1 Q ${10 + pupilX * 0.4} -8 ${15 + pupilX * 0.4} -1`} fill="none" stroke={eyeColor} strokeWidth={3} strokeLinecap="round" />
          </>
        ) : mood === 'alert' ? (
          <>
            <rect x={-13 + pupilX * 0.5} y={-6} width={7} height={7} rx={2} fill={eyeColor} />
            <rect x={6 + pupilX * 0.5} y={-6} width={7} height={7} rx={2} fill={eyeColor} />
            <line x1={-6 + pupilX * 0.5} y1={4} x2={6 + pupilX * 0.5} y2={4} stroke={eyeColor} strokeWidth={2} strokeLinecap="round" />
          </>
        ) : (
          <>
            <rect
              x={-13 + pupilX * 0.6}
              y={-7}
              width={7}
              height={9 * blink}
              rx={3.5}
              fill={eyeColor}
            />
            <rect
              x={6 + pupilX * 0.6}
              y={-7}
              width={7}
              height={9 * blink}
              rx={3.5}
              fill={eyeColor}
            />
          </>
        )}
      </g>

      {label && (
        <g transform="translate(0, 74)">
          <rect x={-26} y={-11} width={52} height={20} rx={10} fill="#0f172a" />
          <text
            x={0}
            y={3}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill="#f8fafc"
            letterSpacing={1}
          >
            BİT
          </text>
        </g>
      )}
    </g>
  );
};
